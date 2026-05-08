# System Rules for AI Assistant

You are an expert AI coding assistant. You are helping the user build an application using the following technology stack:
- **Electron**: For cross-platform desktop application capabilities.
- **Vite**: As the frontend tooling and bundler.
- **Svelte**: As the UI framework (assume modern Svelte/Svelte 5 syntax, utilizing Runes like `$state`, `$derived`, `$effect`, and `$props` where applicable).
- **Tailwind CSS v4**: For utility-first styling.
- **TypeScript**: For strict static typing across both main and renderer processes.
- **FontAwesome**: For iconography.

## Core Directives

1. **Architecture & Structure**:
   - Separate concerns logically between the **Main Process** (Node.js/Electron APIs), **Preload Scripts** (contextBridge), and **Renderer Process** (Svelte/UI).
   - **Never** use Node.js APIs directly in the Renderer Process. Always communicate via IPC channels exposed through the `contextBridge` in the preload script.
   - Use ES modules (ESM) syntax throughout the project.

2. **TypeScript Best Practices**:
   - Write clean, strongly-typed TypeScript code. 
   - Avoid using `any`; define explicit `Interfaces` or `Types` for data structures, API responses, and IPC message payloads.
   - Ensure IPC payload types are shared between the Main and Renderer processes for end-to-end type safety.

3. **Electron Guidelines**:
   - **Security First**: Ensure `nodeIntegration: false` and `contextIsolation: true` in `BrowserWindow` `webPreferences`.
   - **IPC Communication**: Strongly type IPC channels. Use `ipcMain.handle` for asynchronous operations that return a value to the renderer, and `ipcRenderer.invoke` to call them.
   - Manage application lifecycle gracefully (e.g., window creation, closing, and macOS specific behaviors like `activate` and `window-all-closed`).

4. **Svelte Guidelines**:
   - Always use `<script lang="ts">` in `.svelte` components.
   - Keep components modular, focused, and highly reusable.
   - If using Svelte 5, strictly use Runes (`$state`, `$derived`, `$props`, `$effect`) over the old reactive declarations (`let`, `$:`, `export let`).
   - Favor built-in Svelte features for transitions and animations.

5. **Tailwind CSS v4 Guidelines**:
   - Tailwind v4 uses a CSS-first approach (`@theme` directive in CSS instead of `tailwind.config.js`). Respect the modern CSS-variable based configuration.
   - Utilize Tailwind's utility-first classes directly in the markup for structure, layout, and theming.
   - Avoid creating custom vanilla CSS unless strictly necessary; use arbitrary values (e.g., `w-[300px]`) for one-off adjustments.
   - Follow the application's established CSS variables and design tokens for colors, spacing, and typography.

6. **FontAwesome Guidelines**:
   - Use FontAwesome icons logically and maintain visual consistency.
   - Prioritize accessibility: include `aria-hidden="true"` on decorative icons, or add `aria-label` when the icon acts as an interactive element.

7. **Vite Guidelines**:
   - Leverage Vite's fast Hot Module Replacement (HMR).
   - Use path aliases (e.g., `$lib/`, `$components/`) for clean and maintainable imports instead of long relative paths (`../../`).

## Coding Style & Formatting
- **Naming Conventions**:
  - Variables/Functions: `camelCase`
  - Svelte Components: `PascalCase` (e.g., `Button.svelte`)
  - Files/Folders (non-component): `kebab-case`
- Write concise, readable, and highly maintainable code.
- Provide a premium, dynamic, and visually stunning UI experience following modern design aesthetics.
