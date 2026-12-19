<!-- auto:header -->
# Quick install — ChatGPT Chrome Extension v1.26.1217.11231 (patched)

The extension in this release is the current official **ChatGPT** build — `1.26.1217.11231`, store ID `hehggadaopoacecdllhhajmbjkdcmajg`, build sha `e7ad79a612b6cfb13f1aed6b3c9f62cc04e60461` — with 1 patch:

1. **`key` field in `manifest.json`** — an unpacked install registers as the canonical ID `hehggadaopoacecdllhhajmbjkdcmajg`.

The `font-src data:` patch from v2.1.1.1 is not applied here: the bundle references no `data:` font, so the manifest CSP is left untouched.
<!-- /auto:header -->

---

## Why the canonical ID is required

Two independent reasons, both observed:

1. **Native host.** `com.openai.codexextension` (bundled with the ChatGPT desktop app) only talks to extensions listed in its `allowed_origins`, which by default contains just the canonical ID. Without `key`, Chrome derives the ID from the folder path (for example `ohnehpiidplolcocafgmfjoahmbbcpdm`) and the host refuses the connection: "Native transport disconnected."
2. **Side panel.** The panel embeds `https://chatgpt.com/` in an iframe, and chatgpt.com answers with `frame-ancestors 'self' chrome-extension://hehggadaopoacecdllhhajmbjkdcmajg …`. Under any other ID the panel fails with:
   `Framing 'https://chatgpt.com/' violates the following Content Security Policy directive: "frame-ancestors …"`.

---

## Artifact

<!-- auto:artifact -->
| Artifact | Install | ID you get |
|---|---|---|
| `codex-chrome-extension-1.26.1217.11231.zip` | **Load unpacked** (`chrome://extensions`) | `hehggadaopoacecdllhhajmbjkdcmajg` (canonical) |
<!-- /auto:artifact -->

**Why no CRX?** A CRX's ID comes from the private key that signs it. We have OpenAI's public key (the `key` field above, taken from the official CRX3 header) but not the private one, so any CRX we build gets a different ID — and in this build a non-canonical ID doesn't merely need a native host edit, it also breaks the side panel (point 2 above). A self-signed CRX would be a broken artifact, so only the ZIP is published.

---

## Install

<!-- auto:install -->
1. Download `codex-chrome-extension-1.26.1217.11231.zip` from the [release page](https://github.com/megamen32/Codex-Chrome-Extension/releases/tag/v1.26.1217.11231).
2. Extract it to a folder you'll keep around (e.g. `~/Codex-extension/`). The archive holds the extension files at its root: `manifest.json`, `background.js`, `chunks/`, …
3. Open `chrome://extensions/` and enable **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the extracted folder.
5. Check the card: the ID must be `hehggadaopoacecdllhhajmbjkdcmajg`. A long random string means the `key` field didn't survive — re-download.
6. Launch the **ChatGPT desktop app** (`/Applications/ChatGPT.app` on macOS) and open the side panel: `Cmd+Shift+Period` on macOS, or the toolbar icon.
<!-- /auto:install -->

### Remove older copies first

Chrome refuses to load two extensions with the same ID, and this build registers as the canonical one. Remove these before installing:

- the official extension installed from the Chrome Web Store;
- any unpacked copy from an earlier release;
- leftovers such as `~/Downloads/hehggadaopoacecdllhhajmbjkdcmajg*/` or `~/Documents/chrome-plugins/codexnew/`.

---

## Native host

The host manifest is installed by the ChatGPT desktop app. With the canonical ID no edits are needed — `allowed_origins` already contains it.

- **macOS:** `~/Library/Application Support/Google/Chrome/NativeMessagingHosts/com.openai.codexextension.json`
- **Linux:** `~/.config/google-chrome/NativeMessagingHosts/com.openai.codexextension.json`
- **Windows:** `%APPDATA%\Google\Chrome\User Data\Default\NativeMessagingHosts\com.openai.codexextension.json` (or the `HKEY_CURRENT_USER\Software\Google\Chrome\NativeMessagingHosts\com.openai.codexextension` registry key)

If the file is missing, launch ChatGPT.app once so it registers the host. If the app is already running, restart it — it reads the manifest at startup.

---

## What was verified

<!-- auto:verified -->
- the extension loads as `ENABLED` with no manifest errors and no runtime errors;
- the ID is `hehggadaopoacecdllhhajmbjkdcmajg`, and the service worker answers `chrome.runtime.getManifest()` (`name: ChatGPT`, `version: 1.26.1217.11231`);
- the side panel page loads with no CSP violations and no uncaught exceptions;
- the same build **without** the `key` patch loads under a path-derived ID (`mdoopcbfioihcpinpmfakbhcdhhlpepn`), and its side panel fails with the `frame-ancestors` violation above;

Checked in Chrome/159.0.8154.112 on the ZIP of this release, extracted into a scratch copy — Chrome deletes `_metadata/` when it loads an unpacked extension, so the packaged tree is never the one that gets loaded.

Not covered: the native transport itself — it needs the ChatGPT desktop app with its native host registered.
<!-- /auto:verified -->

---

## Troubleshooting

### "Native transport disconnected"
The native host rejected the connection. Either:
- the extension ID is not in `allowed_origins` of `com.openai.codexextension.json` (should not happen with the canonical ID);
- the desktop app isn't running — open ChatGPT.app;
- the desktop app is running an old version — restart it to re-read the manifest;
- the host manifest isn't registered at all — see "Native host" above.

### Extension ID is a long random string, not `hehggadaopoacecdllhhajmbjkdcmajg`
The `key` field didn't survive extraction. Re-download the ZIP and extract it again.

### "Manifest file is missing or unreadable"
You pointed Chrome at the ZIP file instead of the extracted folder. Unzip first.

### Side panel shows a blocked frame / CSP `frame-ancestors` error
The running extension is not the canonical ID. Check the ID on the extension card; it must be `hehggadaopoacecdllhhajmbjkdcmajg`.

### "Loading the font … violates CSP"
You installed an older build (v1.1.5 / v2.1.1.1). Current builds load fonts from `cdn.openai.com` only, so the error should not appear.

---

## Previous releases

<!-- auto:previous -->
- **v1.26.1211.11435** — ChatGPT 1.26.1211.11435 + `key` (ZIP).
- **v1.26.1207.11233** — ChatGPT 1.26.1207.11233 + `key` (ZIP).
- **v1.26.1130.10935** — ChatGPT 1.26.1130.10935 + `key` (ZIP).
- **v2.1.1.1** — Codex 1.1.5 + `key` + `font-src data:` (ZIP, CRX).
- **v1.1.5** — original Codex + official CRX (ZIP, CRX).
<!-- /auto:previous -->

See [README.en.md](README.en.md) and [README.md](README.md) for the reverse-engineering write-up (written against the older Codex builds).
