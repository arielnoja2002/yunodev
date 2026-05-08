---
trigger: always_on
---

# Application Security Rules

This project is an Electron-based desktop application using Vite and Svelte. Security is the highest priority because an exploit in an Electron renderer process can lead directly to **Remote Code Execution (RCE)** on the user's machine.

The AI assistant must strictly follow these security protocols when generating or modifying code.

## 1. Electron Main Process Security

### 1.1 Secure `webPreferences`
Every time a `BrowserWindow` or `BrowserView` is created, the following `webPreferences` **must** be strictly enforced:
- `nodeIntegration: false`: Never expose Node.js APIs (like `fs` or `child_process`) directly to the renderer.
- `contextIsolation: true`: Ensures the preload script and renderer run in separate JavaScript contexts to prevent prototype pollution attacks.
- `sandbox: true`: Enables Chromium's OS-level sandbox for the renderer, vastly reducing the impact of renderer vulnerabilities.
- `webSecurity: true`: Do not disable CORS or same-origin policies.
- `allowRunningInsecureContent: false`: Never load `http://` content on secure pages.
- `enableRemoteModule: false` (if applicable/older versions): Never use the deprecated `remote` module.

### 1.2 Restricting Navigation & New Windows
- **Prevent Unintended Navigation**: Intercept the `will-navigate` event to prevent the app from navigating away from the local bundle to untrusted external URLs.
- **Secure Window Opening**: Use `webContents.setWindowOpenHandler()` to intercept new window creations (e.g., target="_blank"). Deny the creation of new Electron windows and instead route safe external links to the OS's default browser using `shell.openExternal()`.

## 2. IPC (Inter-Process Communication) Security

The `Preload` script (via `contextBridge`) is the primary boundary between the untrusted UI and the privileged OS.

- **Never Trust the Renderer**: The Main process (`ipcMain`) must aggressively validate and sanitize all arguments received from the renderer. Do not assume the renderer sends well-formed or safe data.
- **Never Expose Generic Executors**: Do not expose raw, generic wrappers around Node.js APIs.
  - [BAD] *Insecure*: Exposing `fs.readFile(path)` or `exec(command)`.
  - [GOOD] *Secure*: Exposing specific use cases like `readUserConfig()` or `saveProfileImage(buffer)`.
- **Event Scoping**: Ensure IPC channel names are strictly typed and unique to prevent channel spoofing.

## 3. Web & Svelte UI Security

### 3.1 Cross-Site Scripting (XSS) Prevention
- Svelte automatically escapes standard template variables (`{variable}`). Rely on this behavior.
- **Ban `{@html ...}`**: Avoid using Svelte's raw HTML rendering tag.
- If raw HTML *must* be rendered (e.g., parsing Markdown), the raw string must be thoroughly sanitized using a trusted library like `DOMPurify` **before** it hits Svelte's `{@html}`.

### 3.2 Content Security Policy (CSP)
- A strict Content Security Policy must be implemented via the `index.html` `<meta>` tag or Electron's `session.webRequest.onHeadersReceived`.
- The CSP should restrict external scripts, disallow `unsafe-eval` (in production), and lock down `connect-src` to known APIs.

## 4. Dependencies & Secrets Management

- **No Secrets in the Renderer**: Never hardcode or bundle API keys, database credentials, or secret tokens into the Svelte/Vite application or the Preload script.
- **Main Process Secrets**: Environment variables (`.env`) containing secrets must only be read and utilized by the **Main Process**.
- **Supply Chain**: Minimize third-party dependencies to reduce supply chain attack vectors.

## AI Generation Checklist
When writing code, ensure you implicitly check:
- [ ] Are inputs from the renderer strictly validated in the main process?
- [ ] Is `contextIsolation` preserved without leaking raw Node APIs?
- [ ] Is navigation locked down?
- [ ] Are we avoiding Svelte's `{@html}` feature?
