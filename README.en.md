# 🔍 Codex Chrome Extension — Reverse Engineering

> **OpenAI Codex Browser Agent v1.1.5** — Complete reverse engineering of the Chrome extension that allows AI agents to control your browser.

> ⚠️ `extension/` now holds the newer official **ChatGPT** build with the `key` patch — see [INSTALL.md](INSTALL.md). The write-up below was written against the older builds and is kept as research.

**📖 [Русская версия](README.md)** | **📦 [Download ZIP from Releases](https://github.com/megamen32/Codex-Chrome-Extension/releases)**

## What Is This

A Chrome extension by OpenAI that enables AI agents (Codex / ChatGPT with Computer Use) to control your browser: click, type, scroll, navigate, take screenshots, and execute JavaScript. The extension is **not available in Europe**, but can be installed manually by loading it as an unpacked extension.

<!-- auto:current-build -->
## 📦 Current build and releases

`extension/` contains the official **ChatGPT 1.26.1217.11231** build (store ID `hehggadaopoacecdllhhajmbjkdcmajg`, build sha `e7ad79a61…`) with the `key` patch — an unpacked install registers as the canonical ID. That ID is needed in two places at once: the `com.openai.codexextension` native host accepts no other ID, and the side panel embeds `https://chatgpt.com/`, which answers with `frame-ancestors` for the canonical ID only.

| Release | Contents | Artifacts |
|---|---|---|
| **v1.26.1217.11231** | ChatGPT 1.26.1217.11231 + `key` | ZIP |
| v1.26.1211.11435 | ChatGPT 1.26.1211.11435 + `key` | ZIP |
| v1.26.1207.11233 | ChatGPT 1.26.1207.11233 + `key` | ZIP |
| v1.26.1130.10935 | ChatGPT 1.26.1130.10935 + `key` | ZIP |
| v2.1.1.1 | Codex 1.1.5 + `key` + `font-src data:` | ZIP, CRX |
| v1.1.5 | original Codex + official CRX | ZIP, CRX |

Why the release ships no CRX, and how to install — see [INSTALL.md](INSTALL.md).
<!-- /auto:current-build -->

## Architecture

```
┌─────────────────────────┐
│  OpenAI API             │ ← LLM, screenshots, decision-making
│  (Codex / ChatGPT)      │
└───────────┬─────────────┘
            │ JSON-RPC 2.0
            ▼
┌─────────────────────────┐
│  Native Host App        │ ← com.openai.codexextension
│  (Desktop application)  │   chrome.runtime.connectNative()
│                         │
│  The "brain":           │
│  — Navigation           │    — Processes 70+ commands
│  — DOM analysis          │    — Takes screenshots
│  — Click / type / scroll│    — Manages viewport
│  — CDP command execution │    — Sends CDP commands
└───────────┬─────────────┘
            │ Native Messaging
            ▼
┌───────────────────────────────────────────────────┐
│  Chrome Extension — Background Service Worker      │
│  (background.js, ~229 KB minified)                 │
│                                                    │
│  Responsibilities:                                 │
│  — Session & tab lifecycle management               │
│  — Chrome Debugger API (CDP 1.3) attach/detach      │
│  — CDP event forwarding to native host             │
│  — Cursor state sync → content script              │
│  — Favicon badge manager (active/deliverable/etc)  │
│  — Heartbeat (every 30s, emergency shutdown)        │
│  — Deferred extension updates                      │
│  — Tab lease system (active/handoff/deliverable)    │
│  — Weighted semaphore (priority task queue)         │
└───────────┬───────────────────────────────────────┘
            │ chrome.tabs.sendMessage
            ▼
┌───────────────────────────────────────────────────┐
│  Content Script (codex.js, ~25 KB minified)       │
│                                                    │
│  Responsibilities:                                 │
│  — Animated agent cursor (Spring Physics Engine)    │
│  — Favicon badge (SVG overlay on tab icon)         │
│  — Shadow DOM (closed, z-index: 2147483646)          │
│  — MutationObserver (anti-removal protection)        │
│  — WXT Content Script Lifecycle Manager               │
└───────────────────────────────────────────────────┘
```

## 📂 Repository Structure

```
Codex-Chrome-Extension/
├── extension/                          # Current build: ChatGPT 1.26.1130.10935 (patched)
│   ├── manifest.json                   # Manifest V3 + key (canonical ID)
│   ├── background.js                   # Service Worker (~873 KB, minified)
│   ├── codex-work-sidepanel.html       # Side panel
│   ├── microphone-permission.html      # Dictation
│   ├── js-kernel.html                  # js-kernel sandbox pages
│   ├── js-kernel-host.html
│   ├── js-kernel-offscreen.html
│   ├── browser-accessibility.wasm      # ~13 MB
│   ├── content-scripts/
│   │   ├── codex.js                    # main content script
│   │   ├── chatgpt-website.js          # for chatgpt.com
│   │   ├── codex-work-preload.js       # MAIN world
│   │   ├── side-chat-tab-mentions.js   # ISOLATED world
│   │   └── foreign-frame-monitor.js
│   ├── chunks/                         # ~25 chunks (js-kernel, sentry, routing-middleware…)
│   ├── assets/                         # side panel / microphone CSS + zxing_reader wasm
│   ├── codex/
│   │   └── build-info.json             # build sha, store_id, extension_id
│   ├── images/
│   │   ├── icon16/32/48/128.png, app-icon.png
│   │   └── cursor-chat.png            # Agent cursor image
│   └── _metadata/
│       └── verified_contents.json      # SHA-256 treehash (from the official build)
│
└── deobfuscated/
    └── codex-readable.js              # Content Script of the old Codex v1.1.5 (~850 lines, readable)
```

## 🧠 70+ Browser Control Commands

Recovered from Zod schemas in background.js. Most are handled by the native host, not the extension itself.

### Navigation & Tabs
| Command | Description |
|---------|-------------|
| `tab_navigate` | Navigate to URL (`wait_until: load\|networkidle\|commit`) |
| `tab_wait_for_load` | Wait for page load |
| `tab_wait` | Wait N milliseconds |
| `tab_close` | Close tab |
| `tab_get_info` | Tab URL, title, ID |
| `tab_set_title` | Set tab title |

### Input
| Command | Description |
|---------|-------------|
| `tab_click` | Click at coordinates (x, y, button, modifiers) |
| `tab_drag` | Drag along a path of `[{x,y}]` points |
| `tab_hover` | Hover cursor |
| `tab_press_key` | Press key(s) (array of keys, modifiers) |
| `tab_type` | Type text |

### DOM Operations (Playwright-style Selectors)
| Command | Description |
|---------|-------------|
| `tab_wait_for_selector` | Wait for element (attached/visible/hidden) |
| `tab_get_element_count` | Element count by selector |
| `tab_select_option` | Select option in `<select>` |
| `tab_set_checked` | Set checkbox state |
| `tab_get_value` / `tab_set_value` | Input value |
| `tab_get_attribute` / `tab_set_attribute` | Element attributes |
| `tab_get_text_content` / `tab_set_text_content` | Element text |
| `tab_focus` / `tab_blur` | Focus / blur element |
| `tab_dismiss` | Dismiss dialog (alert/confirm/prompt) |

### Screenshots & Export
| Command | Description |
|---------|-------------|
| `tab_screenshot` | Screenshot (fullPage, crop) |
| `tab_print_to_pdf` | Export to **PDF, MD, XLSX, CSV, DOCX, PPTX** (!) |
| `tab_save_as` | Save page |

### Code Execution
| Command | Description |
|---------|-------------|
| `tab_evaluate` | Execute JavaScript in tab context |
| `tab_get_console_logs` | Console logs (filter by level) |

### Clipboard
| Command | Description |
|---------|-------------|
| `tab_read_clipboard` | Read clipboard |
| `tab_write_clipboard` | Write to clipboard |

### Browser-level
| Command | Description |
|---------|-------------|
| `browser_visibility_get/set` | Show/hide browser window |
| `browser_viewport_set/reset` | Manage viewport (default 1280×720) |

### Files & Downloads
| Command | Description |
|---------|-------------|
| `tab_wait_for_download` | Wait for download completion |
| `tab_get_download_path` | Downloaded file path |
| `tab_wait_for_file_chooser` | Wait for file chooser dialog |
| `tab_set_files` | Set files in file chooser |

### And More
- `tab_scroll` — scroll to coordinates
- `tab_search` / `tab_get_search_results` — in-page search
- `tab_page_assets_list` / `tab_page_assets_bundle` — page resources
- `tab_get_interactive_element` — element at coordinates
- `tab_resolve_selector` / `tab_resolve_selector_values` — selector resolution
- `tab_wait_for_element_value` — wait for input value
- `tab_get_checked` / `tab_get_selected_option` / `tab_get_select_options` — form state
- `tab_read_clipboard` / `tab_write_clipboard` — clipboard with presentation style

---

## ⚡ Under the Hood — The Interesting Parts

### 1. Custom Spring Physics Engine

The agent cursor is animated via a **fully custom spring physics engine** running at 60Hz. Semi-implicit Euler integrator with fixed timestep. No libraries.

**7 spring types running simultaneously:**
- `positionX/Y` — cursor position
- `rotation` — rotation angle
- `stretch` — squash-and-stretch during movement
- `scootAxis` — rotation axis for short moves
- `scootRotation` — wiggle effect
- `scootStretch` — squash during scoot animation
- `visibility` — appear/disappear with blur effect

Each spring is configured with `response` (stiffness) and `dampingFraction` (damping). Same concept as Framer Motion, but built from scratch.

### 2. Bézier Motion Path Generator

For every cursor move, **up to 80+ candidate paths** are generated:

1. Start/end control points are computed (clamped to viewport bounds)
2. A "direct" candidate is created (no arc)
3. Combinations are iterated: 3 arc distances × 3 handle sizes × 2 sides = **18 arc candidates**
4. Each candidate is scored on **6 metrics**: length, angular energy, max angle change, total turn, bounds compliance, alignment with default click angle (-44°)
5. The best candidate wins

- **Long moves** (>196px) → Bézier curve path
- **Short moves** → "scoot" animation (squash-and-stretch wiggle)
- **Idle/thinking** → wobble animation (sin wave with envelope, starts after 2.5s)

### 3. Heartbeat System — Zombie Protection

Every **30 seconds**, the extension pings the native host with a 3s timeout. If the ping fails:

> **EMERGENCY SHUTDOWN**: stop all sessions → force-detach debugger from all tabs.

This prevents the scenario where the native host crashes but the extension keeps debugger attached (which locks up tabs).

### 4. Weighted Semaphore — Priority Task Queue

Class `Nr` — a **weighted semaphore with priorities**. Each task has a `weight` (resource consumption) and `priority` (queue position). Higher-priority tasks are inserted closer to the front. This ensures critical operations (like heartbeat) never get blocked by long-running tasks.

### 5. Tab Lease System

Tabs aren't just "owned" by a session — they're **leased** with states:
- **`active`** — agent is controlling the tab
- **`handoff`** — tab handed to user for review
- **`deliverable`** — result is ready, awaiting user inspection

On finalization: `active` → closed, `handoff` → preserved, `deliverable` → badge + released.

### 6. Deferred Extension Updates

If the extension updates while the agent is active — the update is **deferred** until the agent finishes. A pending version is saved to storage, and the extension reloads at the first opportunity.

### 7. Shadow DOM + MutationObserver

The content script creates its overlay in **closed Shadow DOM** (`z-index: 2147483646`, `pointer-events: none`). Styles are completely isolated from the page. If a website removes the overlay — **MutationObserver instantly recreates it**.

### 8. 🤫 WebMCP — Hidden Feature (dev/internal only)

An experimental protocol that lets the LLM invoke MCP tools registered by **the web page itself** via `navigator.modelContext`. Disabled in production.

### 9. 🛡 Anti-Bot? Nope!

**The most interesting finding: there are zero anti-bot mechanisms.**

- No User-Agent spoofing
- No `navigator.webdriver` reset
- No stealth plugins
- No CAPTCHA bypass
- No Canvas/WebGL/AudioContext fingerprint manipulation

The extension operates **legitimately on behalf of the user**. It doesn't hide its presence — it **advertises** it (animated cursor, favicon badges, "Codex" tab groups). When debugger is attached, it even sets `navigator.webdriver = true` and doesn't mask it.

---

## 📡 Communication Protocol

### Background ↔ Content Script

| Message Type | Direction | Description |
|-------------|-----------|-------------|
| `CONTENT_PING` | BG→CS→BG | Liveness check (1s timeout) |
| `AGENT_CURSOR_STATE` | BG→CS | Cursor state `{cursor, isVisible, sessionId, turnId}` |
| `TAB_FAVICON_BADGE` | BG→CS | Favicon badge `{badge, faviconDataUrl}` |
| `GET_AGENT_CURSOR_STATE` | CS→BG | Request current cursor state |
| `AGENT_CURSOR_ARRIVED` | CS→BG | Cursor arrived (animation complete) |

Cursor animation flow:
1. Native host sends `moveMouse` → background stores coordinates
2. Background sends `AGENT_CURSOR_STATE` to content script
3. Content script runs **physics-based cursor animation** (Bézier curves, springs)
4. When animation completes → content script sends `AGENT_CURSOR_ARRIVED` back
5. Background resolves the arrival waiter → unblocks the next agent step
6. **Animation timeout: 1500ms** (falls back to snap)

### Background ↔ Native Host (JSON-RPC 2.0)

Key methods handled locally in background.js:
- `ping` → `pong` (health check)
- `moveMouse` — cursor movement with animation
- `executeCdp` — direct CDP command to tab
- `attach` / `detach` — debugger connect/disconnect
- `attachTarget` / `detachTarget` — iframe target support
- `createTab` / `claimUserTab` / `finalizeTabs` — tab management
- `getTabs` / `getUserTabs` / `getUserHistory` — tab info queries
- `nameSession` — custom session name (tab group title)
- `turnEnded` — agent turn completion
- `getInfo` → `{name: "Chrome", type: "extension", capabilities: [...], metadata: {...}}`

### Content Security Policy

```
script-src 'self'
connect-src 'self' http://127.0.0.1:* http://localhost:* ws://127.0.0.1:* ws://localhost:*
font-src 'self' https://cdn.openai.com
```

Only localhost connections. No third-party endpoints.

> That is the CSP of the older builds (Codex v1.1.5). The current 1.26.1130.10935 build is wider: `script-src 'self' 'wasm-unsafe-eval'`, `connect-src` with localhost plus OpenAI domains (`chatgpt.com`, `auth.openai.com`, `api.openai.com`, Sentry, S3 buckets), `font-src 'self' https://cdn.openai.com`, and a separate `sandbox` policy for `js-kernel.html`.

---

## 🔧 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Manifest V3** | Modern Chrome Extension standard |
| **WXT** | Extension development framework |
| **React 19** | Popup UI |
| **Tailwind CSS 4** | Popup styling |
| **Chrome DevTools Protocol 1.3** | Tab control via `chrome.debugger` |
| **Native Messaging** | Communication with desktop app |
| **Zod** | Message schema validation |
| **Custom Spring Physics** | Cursor animation engine (no libraries) |
| **Shadow DOM (closed)** | Overlay isolation from page content |

---

## ⚠️ How to Install (Europe / Restricted Regions)

The current build is **ChatGPT 1.26.1130.10935**. Details and troubleshooting: [INSTALL.md](INSTALL.md).

1. Download `codex-chrome-extension-1.26.1130.10935.zip` from the [latest release](https://github.com/megamen32/Codex-Chrome-Extension/releases)
2. Extract the ZIP to a folder on your computer (the extension files sit at the archive root)
3. Open `chrome://extensions/` in Chrome
4. Enable **Developer mode** (toggle in top-right corner)
5. Click **Load unpacked** and select the extracted folder
6. Confirm the card shows the ID `hehggadaopoacecdllhhajmbjkdcmajg`
7. Install and launch the **ChatGPT Desktop App**; open the side panel with `Cmd+Shift+Period`

Remove older copies with the same ID first — the official extension from the Chrome Web Store and unpacked builds from previous releases: Chrome will not load two extensions with the same ID.

## ⚠️ Disclaimer

Extension files are property of OpenAI. This repository was created **for research and educational purposes only** (reverse engineering analysis). Not affiliated with or endorsed by OpenAI.

## License

Original extension files © OpenAI. Analysis and documentation © 2025. Research use only.
