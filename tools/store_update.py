#!/usr/bin/env python3
"""Автообновление расширения из Chrome Web Store.

Поток `apply`:
  1. дешёвая проверка — один HEAD-запрос к сервису обновлений, версия берётся
     из имени файла в редиректе (тело не качается);
  2. если версия новее — скачивается официальный CRX;
  3. проверяется подпись CRX3 ключом разработчика (ID должен быть каноническим);
  4. распаковывается payload, в manifest.json добавляется `key`
     (и `data:` в font-src, только если сборка реально грузит data:-шрифты);
  5. собирается детерминированный ZIP;
  6. ZIP проверяется в headless Chrome: канонический ID, состояние ENABLED,
     пустые manifestErrors/runtimeErrors, ответ service worker, отсутствие
     CSP-нарушений и исключений в side panel;
  7. обновляются дерево extension/, tools/releases.json и документация;
  8. при --publish — коммит, push и релиз на GitHub.

Проверка всегда идёт по копии: Chrome удаляет каталог _metadata при загрузке
распакованного расширения, поэтому упакованное дерево трогать нельзя.
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import http.client
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

# cryptography и websocket-client нужны только полному потоку. `check` обязан
# работать на чистом stdlib: в CI он идёт до установки зависимостей.
cdp_verify = None  # type: ignore[assignment]
crx3 = None  # type: ignore[assignment]
_MODULE_ERRORS: tuple[type[BaseException], ...] = ()


def load_modules() -> None:
    """Подгружает тяжёлые модули (и их исключения) для полного потока."""
    global cdp_verify, crx3, _MODULE_ERRORS
    if cdp_verify is not None and crx3 is not None:
        return
    try:
        import cdp_verify as _cdp_verify
        import crx3 as _crx3
    except ImportError as exc:
        raise PipelineError(
            "нужны зависимости: pip install cryptography websocket-client "
            f"({exc})"
        ) from exc
    cdp_verify, crx3 = _cdp_verify, _crx3
    _MODULE_ERRORS = (_cdp_verify.VerificationError, _crx3.CrxError)

EXT_ID = "hehggadaopoacecdllhhajmbjkdcmajg"
CANONICAL_KEY_B64 = (
    "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAr5M/DZ28sAuOnk9v8C2IPTLNEZ0F0pv9qwRzMAbGbE0NB6I6T+wS6Na2n0sbQOK98iezN2FX26dsBWMELXtf4YCETdRiFSBOnNhZObZdrxeTTrhk1AhKA/Id5vgDWfSZ3Q+9BjBWHYK9yuTGo3PMK/yOW/CH6cSn07btvn7Aq+t+KrAwGOJewCN7gGojOrshJs/YwdxwxpUnb7s6QbFGkPKg9G6as4y4ipQ8fiQHRAcKm+mUK/CoCVSL+c4Yog0CSJqEEaruOeh8CgM4V0LX4kw5rs/4THAvTwtYRsW0n3faVR7uGj1eadsWuKciQHxpRMI9I4EE7yuaxavv3Agf6QIDAQAB"
)
CANONICAL_KEY_DER = base64.b64decode(CANONICAL_KEY_B64)
# Магазин отдаёт 204, если prodversion ниже 88 — держим заведомо высокую.
PRODVERSION = "9999.0.9999.0"
UPDATE_HOST = "clients2.google.com"
UPDATE_PATH = "/service/update2/crx"
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/156.0.0.0 Safari/537.36"
)
FONT_DATA_RE = re.compile(r"data:(?:font|application/font|application/x-font)", re.I)
TEXT_SUFFIXES = {".js", ".mjs", ".css", ".html", ".json"}


class PipelineError(Exception):
    """Шаг потока завершился ошибкой; публиковать нельзя."""


# --------------------------------------------------------------------------- #
# магазин
# --------------------------------------------------------------------------- #
def update_url(ext_id: str = EXT_ID, prodversion: str = PRODVERSION) -> str:
    query = {
        "response": "redirect",
        "os": "mac",
        "arch": "arm64",
        "prod": "chromecrx",
        "prodchannel": "unknown",
        "prodversion": prodversion,
        "acceptformat": "crx2,crx3",
        "x": f"id={ext_id}&uc",
    }
    return f"https://{UPDATE_HOST}{UPDATE_PATH}?" + urllib.parse.urlencode(query)


def version_from_location(location: str, ext_id: str = EXT_ID) -> str:
    """Версия сидит в имени файла редиректа: <ID>_<1_26_1130_10935>.crx."""
    match = re.search(rf"/{ext_id.upper()}_([0-9]+(?:_[0-9]+)*)\.crx", location)
    if not match:
        raise PipelineError(f"не удалось вытащить версию из редиректа: {location}")
    return match.group(1).replace("_", ".")


def store_version(ext_id: str = EXT_ID) -> str:
    """HEAD-запрос без тела: версия магазина либо ошибка."""
    url = update_url(ext_id)
    conn = http.client.HTTPSConnection(UPDATE_HOST, timeout=30)
    try:
        conn.request("HEAD", url.split(UPDATE_HOST, 1)[1], headers={"User-Agent": USER_AGENT})
        resp = conn.getresponse()
        location = resp.getheader("Location") or ""
        if resp.status == 204:
            raise PipelineError(
                "магазин ответил 204: параметры запроса не приняты "
                "(обычно prodversion ниже 88)"
            )
        if resp.status not in (301, 302, 303, 307, 308):
            raise PipelineError(f"неожиданный ответ магазина: {resp.status}")
        return version_from_location(location, ext_id)
    finally:
        conn.close()


def download_crx(dest: Path, ext_id: str = EXT_ID) -> str:
    """Скачивает CRX по редиректу, возвращает sha256."""
    request = urllib.request.Request(update_url(ext_id), headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request, timeout=180) as resp:  # noqa: S310
        data = resp.read()
    if data[:4] != crx3.CRX_MAGIC:
        raise PipelineError("скачанный файл не начинается с Cr24")
    dest.write_bytes(data)
    return hashlib.sha256(data).hexdigest()


# --------------------------------------------------------------------------- #
# версии
# --------------------------------------------------------------------------- #
def version_tuple(version: str) -> tuple[int, ...]:
    try:
        return tuple(int(part) for part in version.split("."))
    except ValueError as exc:
        raise PipelineError(f"нечисловая версия {version!r}") from exc


# --------------------------------------------------------------------------- #
# дерево расширения
# --------------------------------------------------------------------------- #
def extract_payload(crx: crx3.Crx, dest: Path) -> list[str]:
    zf = crx3.payload_zip(crx)
    names = zf.namelist()
    bad = crx3.unsafe_entries(names)
    if bad:
        raise PipelineError(f"в архиве небезопасные пути: {bad[:5]}")
    dest.mkdir(parents=True, exist_ok=True)
    zf.extractall(dest)
    return names


def tree_references_data_fonts(tree: Path) -> bool:
    for path in tree.rglob("*"):
        if not path.is_file() or path.suffix.lower() not in TEXT_SUFFIXES:
            continue
        try:
            text = path.read_text(encoding="utf-8", errors="replace")
        except Exception:  # noqa: BLE001
            continue
        if FONT_DATA_RE.search(text):
            return True
    return False


def patch_manifest(tree: Path, font_src_data: bool) -> dict:
    """Добавляет key (и при необходимости data: в font-src). Возвращает список правок."""
    manifest_path = tree / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    changes: list[str] = []

    existing = manifest.get("key")
    if existing and existing != CANONICAL_KEY_B64:
        raise PipelineError("в манифесте уже есть чужой key — сборка не та, что ожидалась")
    if existing != CANONICAL_KEY_B64:
        manifest["key"] = CANONICAL_KEY_B64
        changes.append("key")

    if font_src_data:
        csp = manifest.get("content_security_policy", {})
        pages = csp.get("extension_pages", "")
        if "font-src" in pages:
            head, tail = pages.split("font-src", 1)
            tail = tail.lstrip()
            if tail.startswith("'self'") and "data:" not in tail.split(";", 1)[0]:
                csp["extension_pages"] = head + "font-src 'self' data: " + tail[len("'self'"):].lstrip()
                changes.append("font-src data:")

    manifest_path.write_text(
        json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    return {"changes": changes, "manifest": manifest}


def build_zip(tree: Path, dest: Path) -> str:
    """Детерминированный ZIP: файлы в корне, сортировка, фиксированные даты."""
    files = sorted(
        path
        for path in tree.rglob("*")
        if path.is_file() and path.name != ".DS_Store" and "__MACOSX" not in path.parts
    )
    dest.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for path in files:
            rel = path.relative_to(tree).as_posix()
            info = zipfile.ZipInfo(rel, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            zf.writestr(info, path.read_bytes())
    return hashlib.sha256(dest.read_bytes()).hexdigest()


def build_info(tree: Path) -> dict:
    path = tree / "codex" / "build-info.json"
    if not path.exists():
        return {}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return {}


# --------------------------------------------------------------------------- #
# документация
# --------------------------------------------------------------------------- #
def replace_block(text: str, name: str, content: str) -> str:
    start, end = f"<!-- auto:{name} -->", f"<!-- /auto:{name} -->"
    if start not in text or end not in text:
        raise PipelineError(f"в документе нет блока {start} … {end}")
    head, rest = text.split(start, 1)
    _, tail = rest.split(end, 1)
    return f"{head}{start}\n{content.rstrip()}\n{end}{tail}"


def patch_words(patches: list[str]) -> str:
    if not patches:
        return "no patches"
    return ", ".join(f"`{p}`" for p in patches)


def patch_phrase(patches: list[str]) -> str:
    if not patches:
        return "no patches"
    return f"{len(patches)} patch{'es' if len(patches) != 1 else ''}"


def patch_list_md(patches: list[str], ext_id: str) -> str:
    lines = []
    if "key" in patches:
        lines.append(
            f"1. **`key` field in `manifest.json`** — an unpacked install registers as "
            f"the canonical ID `{ext_id}`."
        )
    else:
        lines.append(
            f"1. **No ID patch needed** — this build already ships the canonical `key` "
            f"(`{ext_id}`)."
        )
    if "font-src data:" in patches:
        lines.append(
            "2. **CSP `font-src` now allows `data:` URIs** — this build references an "
            "inline `data:` font, which the default policy blocks."
        )
    else:
        lines.append("")
        lines.append(
            "The `font-src data:` patch from v2.1.1.1 is not applied here: the bundle "
            "references no `data:` font, so the manifest CSP is left untouched."
        )
    return "\n".join(lines)


def render_install(state: dict, repo_slug: str) -> dict[str, str]:
    cur = state["current"]
    version, ext_id = cur["version"], EXT_ID
    asset = f"codex-chrome-extension-{version}.zip"
    tag = f"v{version}"
    patches = cur.get("patches", [])
    verified = cur.get("verified", {})
    blocked = verified.get("unpatched_sidepanel_blocked")

    header = f"""# Quick install — ChatGPT Chrome Extension {tag} (patched)

The extension in this release is the current official **ChatGPT** build — `{version}`, store ID `{ext_id}`, build sha `{cur.get('build_sha', 'unknown')}` — with {patch_phrase(patches)}:

{patch_list_md(patches, ext_id)}
"""

    artifact = f"""| Artifact | Install | ID you get |
|---|---|---|
| `{asset}` | **Load unpacked** (`chrome://extensions`) | `{ext_id}` (canonical) |"""

    install = f"""1. Download `{asset}` from the [release page](https://github.com/{repo_slug}/releases/tag/{tag}).
2. Extract it to a folder you'll keep around (e.g. `~/Codex-extension/`). The archive holds the extension files at its root: `manifest.json`, `background.js`, `chunks/`, …
3. Open `chrome://extensions/` and enable **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the extracted folder.
5. Check the card: the ID must be `{ext_id}`. A long random string means the `key` field didn't survive — re-download.
6. Launch the **ChatGPT desktop app** (`/Applications/ChatGPT.app` on macOS) and open the side panel: `Cmd+Shift+Period` on macOS, or the toolbar icon."""

    unpatched_line = (
        f"the same build **without** the `key` patch loads under a path-derived ID "
        f"(`{verified.get('unpatched_id')}`)"
        + (
            ", and its side panel fails with the `frame-ancestors` violation above;"
            if blocked
            else ";"
        )
        if verified.get("unpatched_id")
        else "the unpatched build was not checked in this run;"
    )
    verified_block = f"""- the extension loads as `ENABLED` with no manifest errors and no runtime errors;
- the ID is `{ext_id}`, and the service worker answers `chrome.runtime.getManifest()` (`name: {cur.get('name', 'ChatGPT')}`, `version: {version}`);
- the side panel page loads with no CSP violations and no uncaught exceptions;
- {unpatched_line}

Checked in {verified.get('browser', 'headless Chrome')} on the ZIP of this release, extracted into a scratch copy — Chrome deletes `_metadata/` when it loads an unpacked extension, so the packaged tree is never the one that gets loaded.

Not covered: the native transport itself — it needs the ChatGPT desktop app with its native host registered."""

    previous = "\n".join(
        f"- **{entry['tag']}** — {entry['en']} ({entry['artifacts']})."
        for entry in state.get("history", [])
    )
    return {
        "header": header,
        "artifact": artifact,
        "install": install,
        "verified": verified_block,
        "previous": previous or "- (none)",
    }


def render_readme(state: dict, lang: str) -> str:
    cur = state["current"]
    version = cur["version"]
    short_sha = (cur.get("build_sha") or "")[:9]
    patches = cur.get("patches", [])
    rows = [
        f"| **{cur['tag']}** | ChatGPT {version} + {patch_words(patches)} | ZIP |"
    ]
    for entry in state.get("history", []):
        summary = entry["ru"] if lang == "ru" else entry["en"]
        rows.append(f"| {entry['tag']} | {summary} | {entry['artifacts']} |")
    table = "\n".join(rows)

    if lang == "ru":
        return f"""## 📦 Текущая сборка и релизы

В `extension/` лежит официальная сборка **ChatGPT {version}** (store ID `{EXT_ID}`, build sha `{short_sha}…`) с патчем {patch_words(patches)} — распакованная установка получает канонический ID. Он нужен в двух местах сразу: native host'у `com.openai.codexextension` (другой ID он не принимает) и side panel — `chatgpt.com` отдаёт `frame-ancestors` только для канонического ID, иначе панель показывает заблокированный фрейм.

| Релиз | Что внутри | Артефакты |
|---|---|---|
{table}

Почему в релизе нет CRX и как ставить — в [INSTALL.md](INSTALL.md)."""

    return f"""## 📦 Current build and releases

`extension/` contains the official **ChatGPT {version}** build (store ID `{EXT_ID}`, build sha `{short_sha}…`) with the {patch_words(patches)} patch — an unpacked install registers as the canonical ID. That ID is needed in two places at once: the `com.openai.codexextension` native host accepts no other ID, and the side panel embeds `https://chatgpt.com/`, which answers with `frame-ancestors` for the canonical ID only.

| Release | Contents | Artifacts |
|---|---|---|
{table}

Why the release ships no CRX, and how to install — see [INSTALL.md](INSTALL.md)."""


def render_notes(state: dict, repo_slug: str, crx_sha256: str) -> str:
    cur = state["current"]
    version = cur["version"]
    tag = cur["tag"]
    asset = f"codex-chrome-extension-{version}.zip"
    verified = cur.get("verified", {})
    blocked = verified.get("unpatched_sidepanel_blocked")
    patches = cur.get("patches", [])

    unpatched = (
        f"the same build **without** the `key` patch loads under a path-derived ID "
        f"(`{verified.get('unpatched_id')}`)"
        + (
            ", and its side panel fails with the `frame-ancestors` violation above."
            if blocked
            else "."
        )
        if verified.get("unpatched_id")
        else "the unpatched build was not checked in this run."
    )

    return f"""## What's in {tag}

The current official **ChatGPT** extension build — `{version}`, store ID `{EXT_ID}`, build sha `{cur.get('build_sha', 'unknown')}` — with {patch_phrase(patches)}:

{patch_list_md(patches, EXT_ID)}

The ZIP holds the full upstream file set — including `_metadata/verified_contents.json` — plus the patched `manifest.json`.

### Why the canonical ID is required

1. **Native host.** `com.openai.codexextension` (bundled with the ChatGPT desktop app) only accepts the canonical ID in its `allowed_origins`. Without `key`, Chrome derives the ID from the folder path and the host refuses the connection with "Native transport disconnected."
2. **Side panel.** The panel embeds `https://chatgpt.com/` in an iframe, and chatgpt.com answers with `frame-ancestors 'self' chrome-extension://{EXT_ID} …`. Any other ID gets a blocked frame:

   ```
   Framing 'https://chatgpt.com/' violates the following Content Security Policy
   directive: "frame-ancestors 'self' chrome-extension://{EXT_ID} …"
   ```

---

## Install (ZIP, unpacked)

1. Download `{asset}` below.
2. Extract it to a stable folder — the extension files are at the archive root (`manifest.json`, `background.js`, `chunks/`, …).
3. `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select the extracted folder.
4. Verify the card shows ID `{EXT_ID}`.
5. Launch the ChatGPT desktop app and open the side panel (`Cmd+Shift+Period` on macOS).

**Remove older copies first** — Chrome refuses to load two extensions with the same ID: the official extension from the Chrome Web Store, unpacked builds from earlier releases, leftovers such as `~/Downloads/{EXT_ID}*/`.

---

## Why there is no CRX in this release

A CRX's ID comes from the private key that signs it. We have OpenAI's public key (the `key` field above, taken from the official CRX3 header) but not the private one, so any CRX we build gets a different ID — and in this build a non-canonical ID doesn't merely require a native host edit, it also breaks the side panel (point 2 above). Only the ZIP preserves the canonical ID.

---

## Verified

{verified.get('browser', 'Headless Chrome')}, unpacked install of this exact ZIP:

- the extension loads as `ENABLED` with no manifest errors and no runtime errors;
- the ID is `{EXT_ID}`, and the service worker answers `chrome.runtime.getManifest()` (`name: {cur.get('name', 'ChatGPT')}`, `version: {version}`);
- the side panel page loads with no CSP violations and no uncaught exceptions;
- {unpatched}

The check runs on a copy of the extracted ZIP: Chrome deletes the `_metadata/` directory when it loads an unpacked extension, so the packaged tree must not be the one that was loaded.

The source CRX was verified before unpacking: CRX3 signature by the developer key that derives `{EXT_ID}`, `crx_id` in the signed header matches (`sha256: {crx_sha256}`).

Not covered by these checks: the native transport itself — it needs the ChatGPT desktop app with its native host registered.

ZIP `sha256`: `{cur.get('zip_sha256', '')}`

Full instructions and troubleshooting: [INSTALL.md](https://github.com/{repo_slug}/blob/main/INSTALL.md).

---

⚠️ Extension files are property of OpenAI. Provided for research and educational purposes only.
"""


def apply_docs(repo: Path, state: dict, repo_slug: str, crx_sha256: str = "") -> None:
    install = repo / "INSTALL.md"
    text = install.read_text(encoding="utf-8")
    blocks = render_install(state, repo_slug)
    for name, content in blocks.items():
        text = replace_block(text, name, content)
    install.write_text(text, encoding="utf-8")

    for filename, lang in (("README.md", "ru"), ("README.en.md", "en")):
        path = repo / filename
        text = path.read_text(encoding="utf-8")
        text = replace_block(text, "current-build", render_readme(state, lang))
        path.write_text(text, encoding="utf-8")


# --------------------------------------------------------------------------- #
# состояние репозитория
# --------------------------------------------------------------------------- #
def load_state(repo: Path) -> dict:
    path = repo / "tools" / "releases.json"
    return json.loads(path.read_text(encoding="utf-8"))


def save_state(repo: Path, state: dict) -> None:
    path = repo / "tools" / "releases.json"
    path.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def repo_version(repo: Path) -> str:
    manifest = json.loads((repo / "extension" / "manifest.json").read_text(encoding="utf-8"))
    return str(manifest.get("version", ""))


def repo_slug(repo: Path) -> str:
    env = os.environ.get("GITHUB_REPOSITORY")
    if env:
        return env
    out = subprocess.run(
        ["git", "-C", str(repo), "remote", "get-url", "origin"],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    match = re.search(r"github\.com[:/](?P<slug>[^/]+/[^/.]+?)(?:\.git)?$", out)
    if not match:
        raise PipelineError(f"не удалось определить репозиторий из {out!r}")
    return match.group("slug")


def tag_exists(repo: Path, tag: str) -> bool:
    out = subprocess.run(
        ["git", "-C", str(repo), "ls-remote", "--tags", "origin", f"refs/tags/{tag}"],
        capture_output=True, text=True, check=False,
    ).stdout
    return bool(out.strip())


def run(cmd: list[str], cwd: Path, check: bool = True) -> subprocess.CompletedProcess:
    proc = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True)
    if check and proc.returncode != 0:
        raise PipelineError(
            f"команда {cmd[0]} завершилась с кодом {proc.returncode}: "
            f"{(proc.stderr or proc.stdout).strip()[:600]}"
        )
    return proc


# --------------------------------------------------------------------------- #
# команды
# --------------------------------------------------------------------------- #
def cmd_check(args: argparse.Namespace) -> int:
    repo = Path(args.repo).resolve()
    local = repo_version(repo)
    remote = store_version()
    available = version_tuple(remote) > version_tuple(local)
    # --force: прогнать полный поток, даже если версия не новее (проверка CI и
    # dry-run). Реальное сравнение остаётся в payload.
    run_full = available or args.force
    payload = {
        "store_version": remote,
        "repo_version": local,
        "update_available": available,
        "forced": bool(args.force),
    }
    print(json.dumps(payload, ensure_ascii=False))
    if args.github_output:
        with open(args.github_output, "a", encoding="utf-8") as fh:
            fh.write(f"available={'true' if run_full else 'false'}\n")
            fh.write(f"store_version={remote}\n")
        return 0
    return 10 if run_full else 0


def cmd_render_docs(args: argparse.Namespace) -> int:
    repo = Path(args.repo).resolve()
    state = load_state(repo)
    apply_docs(repo, state, repo_slug(repo))
    print("документация перерисована из tools/releases.json")
    return 0


def prepare_release(args: argparse.Namespace, repo: Path, work: Path) -> dict:
    """Всё до публикации: скачивание, проверка, патч, ZIP, браузер, документы."""
    load_modules()
    state = load_state(repo)
    local = repo_version(repo)
    remote = store_version()
    print(f"магазин: {remote} | в репозитории: {local}")
    if version_tuple(remote) <= version_tuple(local) and not args.force:
        print("новой версии нет — выходим")
        return {"published": False, "store_version": remote, "repo_version": local}

    tag = f"v{remote}"
    if tag_exists(repo, tag):
        if args.publish:
            raise PipelineError(f"тег {tag} уже существует на origin")
        print(f"ВНИМАНИЕ: тег {tag} уже есть на origin — продолжаем без публикации")

    crx_path = work / f"{EXT_ID}-{remote}.crx"
    crx_sha = download_crx(crx_path)
    crx = crx3.parse(crx_path.read_bytes())

    if crx.crx_id != EXT_ID:
        raise PipelineError(f"crx_id в подписанном заголовке = {crx.crx_id}, ожидался {EXT_ID}")
    if not crx3.verify_signed_by(crx, CANONICAL_KEY_DER):
        raise PipelineError("нет валидной подписи ключом разработчика (канонический ID)")
    proofs_ok = crx3.verify_proofs(crx)
    print(f"CRX3: подписей {len(crx.proofs)}, валидны {sum(proofs_ok)}; sha256 {crx_sha}")

    pristine = work / "pristine"
    names = extract_payload(crx, pristine)
    manifest = json.loads((pristine / "manifest.json").read_text(encoding="utf-8"))
    if str(manifest.get("version")) != remote:
        raise PipelineError(
            f"версия в манифесте {manifest.get('version')} не совпадает с магазином {remote}"
        )
    info = build_info(pristine)
    for field_name in ("extension_id", "store_id"):
        if info.get(field_name) and info[field_name] != EXT_ID:
            raise PipelineError(f"build-info.json: {field_name}={info[field_name]}")

    patched = work / "patched"
    shutil.copytree(pristine, patched)
    font_data = tree_references_data_fonts(patched)
    patch_result = patch_manifest(patched, font_src_data=font_data)
    patches = patch_result["changes"]
    manifest = patch_result["manifest"]
    print(f"патчи: {patches or 'нет'}; файлов в пакете: {len(names)}")

    asset = f"codex-chrome-extension-{remote}.zip"
    out_dir = work / "out"
    zip_path = out_dir / asset
    zip_sha = build_zip(patched, zip_path)
    print(f"ZIP: {zip_path} sha256 {zip_sha}")

    # проверка — только на копиях
    verify_copy = work / "verify-patched"
    with zipfile.ZipFile(zip_path) as zf:
        zf.extractall(verify_copy)
    sidepanel = (manifest.get("side_panel") or {}).get("default_path")

    if args.no_browser:
        print("проверка в браузере пропущена (--no-browser)")
        verified = {"browser": "skipped", "unpatched_id": None, "unpatched_sidepanel_blocked": None}
    else:
        summary = cdp_verify.verify(
            verify_copy,
            expect_id=EXT_ID,
            expect_name=manifest.get("name"),
            expect_version=remote,
            sidepanel=sidepanel,
            chrome=args.chrome,
        )
        print(f"браузер: {summary['browser']} — канонический ID, ENABLED, side panel чистый")

        unpatched_copy = work / "verify-unpatched"
        shutil.copytree(pristine, unpatched_copy)
        unpatched = cdp_verify.verify(
            unpatched_copy,
            expect_id=None,
            expect_name=manifest.get("name"),
            expect_version=remote,
            sidepanel=sidepanel,
            chrome=args.chrome,
            strict=False,
        )
        blocked = bool((unpatched.get("sidepanel") or {}).get("csp_violations"))
        verified = {
            "browser": summary["browser"],
            "unpatched_id": unpatched.get("extension", {}).get("id"),
            "unpatched_sidepanel_blocked": blocked,
        }
        print(
            f"без патча: ID {verified['unpatched_id']}, "
            f"side panel заблокирован CSP: {blocked}"
        )

    new_state = json.loads(json.dumps(state))
    previous = state["current"]
    history = [
        e
        for e in state.get("history", [])
        if e["version"] not in (remote, previous["version"])
    ]
    if previous["version"] != remote:
        # прежняя сборка уезжает в историю; повторный прогон той же версии
        # (--force) запись не дублирует
        history.insert(
            0,
            {
                "version": previous["version"],
                "tag": previous["tag"],
                "ru": f"ChatGPT {previous['version']} + {patch_words(previous.get('patches', []))}",
                "en": f"ChatGPT {previous['version']} + {patch_words(previous.get('patches', []))}",
                "artifacts": "ZIP",
            },
        )
    new_state["history"] = history
    new_state["current"] = {
        "version": remote,
        "tag": tag,
        "name": manifest.get("name", "ChatGPT"),
        "build_sha": info.get("sha", ""),
        "patches": patches,
        "zip_sha256": zip_sha,
        "verified": verified,
    }

    slug = repo_slug(repo)
    notes = render_notes(new_state, slug, crx_sha)
    notes_path = out_dir / f"release-notes-{tag}.md"
    notes_path.write_text(notes, encoding="utf-8")

    return {
        "published": False,
        "update": True,
        "version": remote,
        "tag": tag,
        "asset": asset,
        "zip_path": zip_path,
        "zip_sha256": zip_sha,
        "notes_path": notes_path,
        "patched_tree": patched,
        "state": new_state,
        "patches": patches,
        "verified": verified,
        "repo_slug": slug,
    }


def reset_work(work: Path) -> None:
    """Рабочий каталог может переиспользоваться (--keep-work, self-hosted
    раннер): убираем всё, что осталось от прошлого прогона."""
    for name in ("pristine", "patched", "verify-patched", "verify-unpatched", "out"):
        shutil.rmtree(work / name, ignore_errors=True)
    for path in work.glob(f"{EXT_ID}-*.crx"):
        path.unlink(missing_ok=True)


def cmd_apply(args: argparse.Namespace) -> int:
    repo = Path(args.repo).resolve()
    work = Path(args.work).resolve() if args.work else Path(tempfile.mkdtemp(prefix="store-update-"))
    work.mkdir(parents=True, exist_ok=True)
    reset_work(work)
    try:
        result = prepare_release(args, repo, work)
        if not result.get("update"):
            return 0

        print(f"готово к публикации: {result['tag']} ({result['asset']})")
        if args.dry_run:
            print("dry-run: репозиторий не тронут")
            return 0

        # 1) дерево расширения
        ext = repo / "extension"
        shutil.rmtree(ext)
        shutil.copytree(result["patched_tree"], ext)
        # 2) состояние и документация
        save_state(repo, result["state"])
        apply_docs(repo, result["state"], result["repo_slug"], "")
        # 3) заметки релиза — в рабочий каталог репозитория (не коммитим)
        notes_out = repo / ".release-notes.md"
        if args.publish and not args.skip_release:
            shutil.copyfile(result["notes_path"], notes_out)

        if not args.publish:
            print("дерево, releases.json и документация обновлены; публикация не запускалась")
            return 0

        if os.environ.get("GITHUB_ACTIONS"):
            run(["git", "config", "user.name", "github-actions[bot]"], repo)
            run(
                ["git", "config", "user.email",
                 "41898282+github-actions[bot]@users.noreply.github.com"],
                repo,
            )

        version = result["version"]
        patches = ", ".join(result["patches"]) or "none"
        message = (
            f"Update extension to ChatGPT {version} (auto)\n\n"
            f"Downloaded from the Chrome Web Store, CRX3 signature verified against\n"
            f"the developer key that derives {EXT_ID}. Patches: {patches}.\n"
            f"Verified in {result['verified'].get('browser')}: canonical ID, ENABLED,\n"
            f"no manifest or runtime errors, side panel free of CSP violations.\n"
        )
        run(["git", "add", "-A", "extension", "tools", "INSTALL.md", "README.md",
             "README.en.md", ".gitignore"], repo)
        staged = subprocess.run(
            ["git", "diff", "--cached", "--quiet"], cwd=str(repo), capture_output=True, text=True
        )
        if staged.returncode not in (0, 1):
            raise PipelineError(f"git diff --cached: {(staged.stderr or staged.stdout)[:300]}")
        if staged.returncode == 0:
            # Дерево уже совпадает с собранным: прошлый прогон мог закоммитить
            # и запушить, но упасть на создании релиза — тогда релиз надо доделать.
            tree_manifest = json.loads(
                (repo / "extension" / "manifest.json").read_text(encoding="utf-8")
            )
            if (
                str(tree_manifest.get("version")) != version
                or tree_manifest.get("key") != CANONICAL_KEY_B64
            ):
                raise PipelineError("нечего коммитить: дерево и документы не изменились")
            print("дерево уже совпадает с собранным — коммит пропущен")
        else:
            commit = subprocess.run(
                ["git", "commit", "-F", "-"], cwd=str(repo), input=message,
                capture_output=True, text=True,
            )
            if commit.returncode != 0:
                raise PipelineError(f"git commit: {(commit.stderr or commit.stdout)[:400]}")
            print("коммит создан")

        if not args.skip_push:
            # при «нечего коммитить» push — no-op, если origin уже содержит коммит
            run(["git", "push", "origin", "HEAD:main"], repo)
            print("push выполнен")

        if not args.skip_release:
            cmd = [
                "gh", "release", "create", result["tag"], str(result["zip_path"]),
                "-R", result["repo_slug"],
                "--title",
                f"ChatGPT Chrome Extension {result['tag']} — canonical ID patch (ZIP, recommended install)",
                "--notes-file", str(notes_out),
            ]
            if args.draft:
                cmd.append("--draft")
            run(cmd, repo)
            print(f"релиз {result['tag']} создан")

        notes_out.unlink(missing_ok=True)
        return 0
    finally:
        if not args.keep_work:
            shutil.rmtree(work, ignore_errors=True)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    default_repo = Path(__file__).resolve().parent.parent
    sub = ap.add_subparsers(dest="command", required=True)

    p_check = sub.add_parser("check", help="только дешёвая проверка версии в магазине")
    p_check.add_argument("--repo", default=str(default_repo))
    p_check.add_argument("--github-output", help="файл для GITHUB_OUTPUT")
    p_check.add_argument(
        "--force",
        action="store_true",
        help="считать, что обновление есть, даже если версия не новее (проверка CI)",
    )
    p_check.set_defaults(func=cmd_check)

    p_docs = sub.add_parser("render-docs", help="перерисовать блоки документации из releases.json")
    p_docs.add_argument("--repo", default=str(default_repo))
    p_docs.set_defaults(func=cmd_render_docs)

    p_apply = sub.add_parser("apply", help="полный поток: проверка → патч → верификация → публикация")
    p_apply.add_argument("--repo", default=str(default_repo))
    p_apply.add_argument("--work", help="рабочий каталог (по умолчанию временный)")
    p_apply.add_argument("--keep-work", action="store_true")
    p_apply.add_argument("--dry-run", action="store_true", help="ничего не менять в репозитории")
    p_apply.add_argument("--force", action="store_true", help="игнорировать, что версия не новее (для тестов)")
    p_apply.add_argument("--publish", action="store_true", help="коммит, push и релиз")
    p_apply.add_argument("--skip-push", action="store_true")
    p_apply.add_argument("--skip-release", action="store_true")
    p_apply.add_argument("--draft", action="store_true")
    p_apply.add_argument("--no-browser", action="store_true", help="не проверять в браузере (отладка)")
    p_apply.add_argument("--chrome", help="путь к Chrome (иначе CHROME_BIN)")
    p_apply.set_defaults(func=cmd_apply)

    args = ap.parse_args()
    try:
        return args.func(args)
    except PipelineError as exc:
        print(f"ОШИБКА: {exc}", file=sys.stderr)
        return 1
    except Exception as exc:
        if _MODULE_ERRORS and isinstance(exc, _MODULE_ERRORS):
            print(f"ОШИБКА: {exc}", file=sys.stderr)
            return 1
        raise


if __name__ == "__main__":
    sys.exit(main())
