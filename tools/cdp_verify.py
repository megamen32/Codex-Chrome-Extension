"""Проверка распакованного расширения в headless Chrome через CDP.

Ставит расширение флагом --load-extension в отдельный профиль и снимает факты:
состояние в chrome://extensions, ID, ответы service worker, ошибки манифеста,
CSP-нарушения и исключения на странице side panel.

Важно: Chrome удаляет каталог _metadata при загрузке распакованного расширения,
поэтому проверять нужно копию, а не то дерево, которое пойдёт в пакет.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import websocket

BUILTIN_LOCATIONS = {"COMPONENT", "DEFAULT", "EXTERNAL_COMPONENT", "EXTERNAL_PREF"}

CHROME_CANDIDATES = (
    "/Applications/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "google-chrome-for-testing",
    "chrome-for-testing",
    "chromium",
    "chromium-browser",
)


class VerificationError(Exception):
    """Проверка не прошла."""


class CDP:
    def __init__(self, ws_url: str) -> None:
        self.ws = websocket.create_connection(ws_url, suppress_origin=True, timeout=30)
        self.msg_id = 0
        self.events: list[dict] = []

    def send(self, method: str, params: dict | None = None, session_id: str | None = None):
        self.msg_id += 1
        msg: dict = {"id": self.msg_id, "method": method, "params": params or {}}
        if session_id:
            msg["sessionId"] = session_id
        self.ws.send(json.dumps(msg))
        while True:
            data = json.loads(self.ws.recv())
            if data.get("id") == self.msg_id:
                if "error" in data:
                    raise RuntimeError(f"{method}: {data['error']}")
                return data.get("result", {})
            self.events.append(data)

    def drain(self, seconds: float) -> None:
        end = time.time() + seconds
        self.ws.settimeout(0.3)
        while time.time() < end:
            try:
                self.events.append(json.loads(self.ws.recv()))
            except Exception:  # noqa: BLE001
                pass
        self.ws.settimeout(30)

    def take_session_events(self, session_id: str) -> list[dict]:
        out, keep = [], []
        for ev in self.events:
            (out if ev.get("sessionId") == session_id else keep).append(ev)
        self.events = keep
        return out

    def close(self) -> None:
        try:
            self.ws.close()
        except Exception:  # noqa: BLE001
            pass


def find_chrome(explicit: str | None) -> str:
    for candidate in (explicit, os.environ.get("CHROME_BIN")):
        if candidate and Path(candidate).exists():
            return candidate
    for candidate in CHROME_CANDIDATES:
        if os.path.isabs(candidate):
            if Path(candidate).exists():
                return candidate
        else:
            found = shutil.which(candidate)
            if found:
                return found
    raise VerificationError(
        "не найден Chrome: задайте --chrome или переменную CHROME_BIN"
    )


def _http_json(url: str):
    with urllib.request.urlopen(url, timeout=5) as resp:
        return json.loads(resp.read().decode())


def _wait_devtools(port: int, timeout: float = 40.0) -> dict:
    deadline = time.time() + timeout
    last: Exception | None = None
    while time.time() < deadline:
        try:
            return _http_json(f"http://127.0.0.1:{port}/json/version")
        except Exception as exc:  # noqa: BLE001
            last = exc
            time.sleep(0.4)
    raise VerificationError(f"DevTools не поднялся на порту {port}: {last}")


def _evaluate(cdp: CDP, session_id: str, expression: str):
    res = cdp.send(
        "Runtime.evaluate",
        {"expression": expression, "awaitPromise": True, "returnByValue": True},
        session_id,
    )
    if "exceptionDetails" in res:
        return {"error": res["exceptionDetails"].get("text")}
    return res.get("result", {}).get("value")


def verify(
    ext_dir: Path,
    expect_id: str | None,
    expect_name: str | None = None,
    expect_version: str | None = None,
    sidepanel: str | None = None,
    chrome: str | None = None,
    port: int = 9377,
    profile: Path | None = None,
    strict: bool = True,
) -> dict:
    """Проверяет расширение в headless Chrome.

    expect_id=None — взять единственное не встроенное расширение профиля
    (нужно для контрольного прогона непатченной сборки).
    strict=False — вернуть сводку, не бросая исключение.
    """
    ext_dir = ext_dir.resolve()
    chrome_bin = find_chrome(chrome)
    if profile is None:
        profile = ext_dir.parent / f"cdp-profile-{port}"
    if profile.exists():
        shutil.rmtree(profile)
    profile.mkdir(parents=True)
    log_path = profile / "chrome.log"

    cmd = [
        chrome_bin,
        f"--user-data-dir={profile}",
        f"--load-extension={ext_dir}",
        f"--disable-extensions-except={ext_dir}",
        "--headless=new",
        f"--remote-debugging-port={port}",
        "--remote-allow-origins=*",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-gpu",
        "--disable-background-networking",
        "about:blank",
    ]
    # в CI-контейнерах и под root песочница Chrome не поднимается
    if os.environ.get("CDP_NO_SANDBOX") == "1" or getattr(os, "geteuid", lambda: 1)() == 0:
        cmd.insert(1, "--no-sandbox")
    # на Linux маленький /dev/shm роняет вкладки — пусть Chrome пишет в /tmp
    if sys.platform.startswith("linux"):
        cmd.insert(1, "--disable-dev-shm-usage")
    log_fh = open(log_path, "w", encoding="utf-8")
    proc = subprocess.Popen(cmd, stdout=log_fh, stderr=subprocess.STDOUT)
    summary: dict = {"ext": str(ext_dir), "chrome": chrome_bin, "checks": {}}
    cdp: CDP | None = None
    problems: list[str] = []
    try:
        version = _wait_devtools(port)
        summary["browser"] = version.get("Browser")
        cdp = CDP(version["webSocketDebuggerUrl"])

        tab = cdp.send("Target.createTarget", {"url": "chrome://extensions/"})["targetId"]
        tab_session = cdp.send(
            "Target.attachToTarget", {"targetId": tab, "flatten": True}
        )["sessionId"]
        cdp.send("Runtime.enable", {}, tab_session)

        dev_list: list[dict] | None = None
        for _ in range(40):
            time.sleep(0.5)
            raw = _evaluate(
                cdp,
                tab_session,
                "chrome.developerPrivate ? chrome.developerPrivate.getExtensionsInfo()"
                ".then(list => JSON.stringify(list.map(e => ({id: e.id, name: e.name,"
                " version: e.version, state: e.state, location: e.location,"
                " manifestErrors: e.manifestErrors || [], runtimeErrors: e.runtimeErrors || [],"
                " disableReasons: e.disableReasons || []})))) : 'no developerPrivate'",
            )
            if isinstance(raw, str) and raw.startswith("["):
                dev_list = json.loads(raw)
                if any(e.get("location") not in BUILTIN_LOCATIONS for e in dev_list):
                    break
        if dev_list is None:
            raise VerificationError("chrome://extensions не отдал список расширений")

        ours = None
        if expect_id:
            ours = next((e for e in dev_list if e.get("id") == expect_id), None)
            if ours is None:
                candidates = [e for e in dev_list if e.get("location") not in BUILTIN_LOCATIONS]
                raise VerificationError(
                    f"расширение с ID {expect_id} не найдено; в профиле: "
                    + json.dumps([{k: e.get(k) for k in ('id', 'name', 'location')} for e in candidates],
                                 ensure_ascii=False)
                )
        else:
            candidates = [e for e in dev_list if e.get("location") not in BUILTIN_LOCATIONS]
            if len(candidates) != 1:
                raise VerificationError(
                    "ожидалось ровно одно не встроенное расширение, найдено "
                    + json.dumps([{k: e.get(k) for k in ('id', 'name', 'location')} for e in candidates],
                                 ensure_ascii=False)
                )
            ours = candidates[0]
        ext_id = ours["id"]
        summary["extension"] = ours
        if ours.get("state") != "ENABLED":
            problems.append(f"state={ours.get('state')}, disableReasons={ours.get('disableReasons')}")
        if ours.get("manifestErrors"):
            problems.append(f"manifestErrors: {json.dumps(ours['manifestErrors'], ensure_ascii=False)[:400]}")
        if ours.get("runtimeErrors"):
            problems.append(f"runtimeErrors: {json.dumps(ours['runtimeErrors'], ensure_ascii=False)[:400]}")
        summary["checks"]["extension_card"] = "ok" if not problems else "fail"

        # service worker нашего расширения
        sw = None
        deadline = time.time() + 25
        while time.time() < deadline and sw is None:
            targets = cdp.send("Target.getTargets")["targetInfos"]
            sw = next(
                (
                    t for t in targets
                    if t.get("type") == "service_worker"
                    and t.get("url", "").startswith(f"chrome-extension://{ext_id}/")
                ),
                None,
            )
            if sw is None:
                time.sleep(0.5)
        if sw is None:
            problems.append("service worker расширения не появился в CDP")
            summary["checks"]["service_worker"] = "fail"
        else:
            sw_session = cdp.send(
                "Target.attachToTarget", {"targetId": sw["targetId"], "flatten": True}
            )["sessionId"]
            cdp.send("Runtime.enable", {}, sw_session)
            cdp.send("Log.enable", {}, sw_session)
            raw = _evaluate(
                cdp,
                sw_session,
                "JSON.stringify({id: chrome.runtime.id,"
                " name: chrome.runtime.getManifest().name,"
                " version: chrome.runtime.getManifest().version})",
            )
            sw_info = json.loads(raw) if isinstance(raw, str) else raw
            summary["service_worker"] = sw_info
            if not isinstance(sw_info, dict) or sw_info.get("id") != ext_id:
                problems.append(f"service worker ответил неожиданным: {sw_info}")
            if expect_name and isinstance(sw_info, dict) and sw_info.get("name") != expect_name:
                problems.append(f"имя в манифесте {sw_info.get('name')!r}, ожидалось {expect_name!r}")
            if expect_version and isinstance(sw_info, dict) and sw_info.get("version") != expect_version:
                problems.append(f"версия в манифесте {sw_info.get('version')!r}, ожидалось {expect_version!r}")
            cdp.drain(4.0)
            sw_exceptions = [
                str(ev.get("params", {}).get("exceptionDetails", {}).get("text", ""))[:300]
                for ev in cdp.take_session_events(sw_session)
                if ev.get("method") == "Runtime.exceptionThrown"
            ]
            summary["sw_exceptions"] = sw_exceptions
            if sw_exceptions:
                problems.append(f"исключения в service worker: {sw_exceptions[:3]}")
            summary["checks"]["service_worker"] = "ok" if not problems else "fail"

        # side panel: CSP-нарушения и исключения
        if sidepanel:
            url = f"chrome-extension://{ext_id}/{sidepanel}"
            side = cdp.send("Target.createTarget", {"url": url})["targetId"]
            side_session = cdp.send(
                "Target.attachToTarget", {"targetId": side, "flatten": True}
            )["sessionId"]
            cdp.send("Runtime.enable", {}, side_session)
            cdp.send("Log.enable", {}, side_session)
            cdp.drain(6.0)
            csp, exceptions, console_errors = [], [], []
            for ev in cdp.take_session_events(side_session):
                method, params = ev.get("method"), ev.get("params", {})
                if method == "Log.entryAdded":
                    entry = params.get("entry", {})
                    text = entry.get("text") or ""
                    if "Content Security Policy" in text:
                        csp.append(text[:400])
                    elif entry.get("level") == "error":
                        console_errors.append(text[:300])
                elif method == "Runtime.exceptionThrown":
                    exceptions.append(str(params.get("exceptionDetails", {}).get("text", ""))[:300])
                elif method == "Runtime.consoleAPICalled" and params.get("type") == "error":
                    args = " ".join(
                        str(a.get("value", a.get("description", ""))) for a in params.get("args", [])
                    )
                    console_errors.append(args[:300])
            page_raw = _evaluate(
                cdp,
                side_session,
                "JSON.stringify({title: document.title, ready: document.readyState})",
            )
            summary["sidepanel"] = {
                "url": url,
                "page": json.loads(page_raw) if isinstance(page_raw, str) else page_raw,
                "csp_violations": csp,
                "exceptions": exceptions,
                "console_errors": console_errors,
            }
            if csp:
                problems.append(f"CSP-нарушения в side panel: {csp[:2]}")
            if exceptions:
                problems.append(f"исключения в side panel: {exceptions[:2]}")
            summary["checks"]["sidepanel"] = "ok" if not (csp or exceptions) else "fail"

        try:
            cdp.send("Browser.close")
        except Exception:  # noqa: BLE001
            pass
    finally:
        if cdp:
            cdp.close()
        try:
            proc.wait(timeout=10)
        except Exception:  # noqa: BLE001
            proc.kill()
        log_fh.close()
        shutil.rmtree(profile, ignore_errors=True)

    summary["problems"] = problems
    summary["ok"] = not problems
    if problems and strict:
        raise VerificationError("; ".join(problems))
    return summary


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--ext", required=True)
    ap.add_argument("--expect-id", required=True)
    ap.add_argument("--expect-name")
    ap.add_argument("--expect-version")
    ap.add_argument("--sidepanel")
    ap.add_argument("--chrome")
    ap.add_argument("--port", type=int, default=9377)
    ap.add_argument("--profile")
    args = ap.parse_args()

    sidepanel = args.sidepanel
    if sidepanel is None:
        manifest_path = Path(args.ext) / "manifest.json"
        if manifest_path.exists():
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            sidepanel = (manifest.get("side_panel") or {}).get("default_path")

    try:
        summary = verify(
            Path(args.ext),
            expect_id=args.expect_id,
            expect_name=args.expect_name,
            expect_version=args.expect_version,
            sidepanel=sidepanel,
            chrome=args.chrome,
            port=args.port,
            profile=Path(args.profile) if args.profile else None,
        )
    except VerificationError as exc:
        print(json.dumps({"ok": False, "error": str(exc)}, ensure_ascii=False, indent=2))
        return 2
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
