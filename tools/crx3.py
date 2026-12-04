"""Разбор и проверка CRX3 — формата пакетов Chrome Web Store.

Схема подписи взята из components/crx_file/crx_verifier.cc (VerifyCrx3):
подпись покрывает [kSignatureContext][uint32 LE: размер signed_header_data]
[signed_header_data][архив]. Алгоритмы: RSA PKCS#1 v1.5 + SHA-256,
ECDSA P-256 + SHA-256.
"""
from __future__ import annotations

import hashlib
import io
import struct
import zipfile
from dataclasses import dataclass, field

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, padding, rsa, utils

CRX_MAGIC = b"Cr24"
SIGNATURE_CONTEXT = b"CRX3 SignedData\x00"  # crx_file::kSignatureContext


class CrxError(Exception):
    """Пакет не похож на CRX3 или заголовок не читается."""


def ext_id_from_der(der: bytes) -> str:
    """ID расширения = первые 128 бит SHA-256 от DER SPKI, в алфавите a-p."""
    digest = hashlib.sha256(der).hexdigest()[:32]
    return "".join(chr(ord("a") + int(ch, 16)) for ch in digest)


def _read_varint(buf: bytes, pos: int) -> tuple[int, int]:
    result = shift = 0
    while True:
        byte = buf[pos]
        pos += 1
        result |= (byte & 0x7F) << shift
        if not byte & 0x80:
            return result, pos
        shift += 7


def _parse_pb(buf: bytes) -> list[tuple[int, int, object]]:
    out: list[tuple[int, int, object]] = []
    pos = 0
    while pos < len(buf):
        key, pos = _read_varint(buf, pos)
        field_no, wire = key >> 3, key & 7
        if wire == 0:
            value, pos = _read_varint(buf, pos)
            out.append((field_no, wire, value))
        elif wire == 2:
            length, pos = _read_varint(buf, pos)
            out.append((field_no, wire, buf[pos:pos + length]))
            pos += length
        elif wire == 5:
            out.append((field_no, wire, buf[pos:pos + 4]))
            pos += 4
        elif wire == 1:
            out.append((field_no, wire, buf[pos:pos + 8]))
            pos += 8
        else:
            raise CrxError(f"неизвестный wire type {wire} в заголовке")
    return out


@dataclass
class Proof:
    alg: str  # "rsa" | "ecdsa"
    public_key: bytes
    signature: bytes


@dataclass
class Crx:
    version: int
    header: bytes
    signed_header_data: bytes
    crx_id: str
    proofs: list[Proof]
    payload: bytes
    raw: bytes = field(repr=False, default=b"")


def parse(data: bytes) -> Crx:
    if data[:4] != CRX_MAGIC:
        raise CrxError("нет магии Cr24 — это не CRX")
    version, header_len = struct.unpack("<II", data[4:12])
    if version != 3:
        raise CrxError(f"поддерживается только CRX3, получена версия {version}")
    header = data[12:12 + header_len]
    payload = data[12 + header_len:]

    proofs: list[Proof] = []
    signed_header_data: bytes | None = None
    for field_no, wire, value in _parse_pb(header):
        if wire != 2:
            continue
        if field_no in (2, 3):
            sub = _parse_pb(value)  # type: ignore[arg-type]
            pub = next((v for f, w, v in sub if f == 1 and w == 2), None)
            sig = next((v for f, w, v in sub if f == 2 and w == 2), None)
            if pub and sig:
                proofs.append(Proof("rsa" if field_no == 2 else "ecdsa", pub, sig))  # type: ignore[arg-type]
        elif field_no == 10000:
            signed_header_data = value  # type: ignore[assignment]

    if signed_header_data is None:
        raise CrxError("в заголовке нет signed_header_data")
    crx_id_raw = next(
        (v for f, w, v in _parse_pb(signed_header_data) if f == 1 and w == 2), None
    )
    if not crx_id_raw or len(crx_id_raw) != 16:  # type: ignore[arg-type]
        raise CrxError("signed_header_data не содержит crx_id длиной 16 байт")
    crx_id = "".join(chr(ord("a") + int(ch, 16)) for ch in crx_id_raw.hex())  # type: ignore[union-attr]

    return Crx(
        version=version,
        header=header,
        signed_header_data=signed_header_data,
        crx_id=crx_id,
        proofs=proofs,
        payload=payload,
        raw=data,
    )


def signature_input(crx: Crx) -> bytes:
    return (
        SIGNATURE_CONTEXT
        + struct.pack("<I", len(crx.signed_header_data))
        + crx.signed_header_data
        + crx.payload
    )


def _verify_one(proof: Proof, data: bytes) -> bool:
    try:
        pub = serialization.load_der_public_key(proof.public_key)
    except Exception:  # noqa: BLE001
        return False
    try:
        if isinstance(pub, rsa.RSAPublicKey):
            pub.verify(proof.signature, data, padding.PKCS1v15(), hashes.SHA256())
            return True
        if isinstance(pub, ec.EllipticCurvePublicKey):
            try:
                pub.verify(proof.signature, data, ec.ECDSA(hashes.SHA256()))
                return True
            except InvalidSignature:
                if len(proof.signature) != 64:
                    return False
                r = int.from_bytes(proof.signature[:32], "big")
                s = int.from_bytes(proof.signature[32:], "big")
                pub.verify(utils.encode_dss_signature(r, s), data, ec.ECDSA(hashes.SHA256()))
                return True
    except InvalidSignature:
        return False
    except Exception:  # noqa: BLE001
        return False
    return False


def verify_proofs(crx: Crx) -> list[bool]:
    """По одному флагу на каждый proof в заголовке."""
    data = signature_input(crx)
    return [_verify_one(proof, data) for proof in crx.proofs]


def verify_signed_by(crx: Crx, expected_public_key: bytes) -> bool:
    """True, если в заголовке есть валидный RSA-proof с ровно этим ключом."""
    data = signature_input(crx)
    return any(
        proof.alg == "rsa"
        and proof.public_key == expected_public_key
        and _verify_one(proof, data)
        for proof in crx.proofs
    )


def payload_zip(crx: Crx) -> zipfile.ZipFile:
    return zipfile.ZipFile(io.BytesIO(crx.payload))


def unsafe_entries(names: list[str]) -> list[str]:
    """Пути, которые нельзя извлекать (абсолютные и с выходом вверх)."""
    bad = []
    for name in names:
        parts = name.replace("\\", "/").split("/")
        if name.startswith("/") or ".." in parts:
            bad.append(name)
    return bad
