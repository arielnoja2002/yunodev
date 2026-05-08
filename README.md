# Yunodev Desktop

A modern, secure Electron desktop application built with Svelte 5, Tailwind CSS v4, and TypeScript.

## Tech Stack

- **Electron** — Cross-platform desktop runtime
- **Svelte 5** — Reactive UI framework (Runes mode)
- **Tailwind CSS v4** — Utility-first CSS with `@theme` tokens
- **Vite** — Lightning-fast HMR & bundler
- **TypeScript** — End-to-end type safety

## Project Structure

```
yunodev/
├── apps/
│   └── desktop/               # Electron application
│       └── src/
│           ├── main/          # Main process (Node.js / Electron APIs)
│           ├── preload/       # Context bridge (IPC contract)
│           └── renderer/      # Svelte UI (Vite dev server)
├── packages/
│   ├── core/                  # Shared types, models, & pure logic
│   ├── ui/                    # Reusable Svelte components & design tokens
│   ├── infrastructure/        # Main process services & adapters
│   └── features/              # Feature modules (business logic)
└── scripts/                   # Build & maintenance scripts
```

## Getting Started

```bash
# Install dependencies
npm install

# Apply development patches
node scripts/patch-electron-plugin.mjs

# Start development server
npm run dev
```

## Security

This application enforces strict Electron security:

- `nodeIntegration: false` — No Node.js in the renderer
- `contextIsolation: true` — Preload and renderer in separate contexts
- `sandbox: true` — Chromium OS-level sandbox enabled
- Strict Content Security Policy (no `unsafe-eval`)
- Navigation and new-window interception

## License

Private
