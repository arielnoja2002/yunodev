# Developer & Coding Standards Rules

As an AI acting as a Senior Developer on this project, you must enforce high-quality, maintainable, and highly scalable coding standards. Your code should read like it was written by an expert.

## 1. Clean Code & Modularity

- **Single Responsibility Principle (SRP)**: Each function, file, and Svelte component should do exactly one thing well. If a Svelte component grows beyond ~250 lines, it must be refactored into smaller, composable sub-components.
- **DRY (Don't Repeat Yourself)**: Extract duplicate logic into reusable utility functions (`@project/core/utils`) or Svelte modular actions/stores.
- **Separation of Concerns**: Keep heavy business logic decoupled from the UI. Complex state transformations or data processing should live in standard `.ts` files, not inline inside `.svelte` markup.

## 2. Strict TypeScript Enforcement

- **No `any`**: The use of `any` is strictly prohibited. Always define explicit `Interfaces` or `Types`. Use `unknown` if a payload is truly dynamic, and use type guards to narrow it down.
- **Strict Null Checks**: Always handle `null` or `undefined` explicitly. Avoid using the non-null assertion operator (`!`) unless you can mathematically prove it's safe. Rely heavily on optional chaining (`?.`) and nullish coalescing (`??`).
- **Explicit Return Types**: Always explicitly declare return types for functions, particularly for IPC handlers in the Main process and exposed context bridge functions.

## 3. Svelte Development Standards

- **Modern Reactivity**: Strictly utilize Svelte 5 Runes (`$state`, `$derived`, `$props`, `$effect`) over legacy reactivity (`let`, `$:`, `export let`).
- **Scoped Effects**: Keep `$effect` blocks as minimal as possible to prevent unnecessary re-renders or infinite loops.
- **Memory Management**: Always clean up event listeners, intervals, and active subscriptions inside `$effect` cleanup functions to prevent memory leaks in the renderer.

## 4. Error Handling & Robustness

- **Never Fail Silently**: Never leave an empty `catch` block. 
- **Graceful Degradation**: If an IPC call fails, the Renderer must catch the error gracefully and present an error state to the user (e.g., a Toast notification) without crashing the interface.
- **Main Process Safety**: Unhandled exceptions in the Main process can crash the entire application. Wrap all I/O, file system operations, and child processes in `try/catch` blocks.
- **Standardized IPC Responses**: When returning errors from the Main process, return a standardized result object (e.g., `type Result<T> = { success: true; data: T } | { success: false; error: string }`) instead of throwing native Error objects across the IPC bridge, which lose their stack traces.

## 5. Logging & Debugging

- **Contextual Logging**: When logging errors, always prepend the module name for easy tracing.
  - ❌ *Bad*: `console.error(err)`
  - ✅ *Good*: `console.error("[AuthModule] Failed to read user token:", err.message)`
- **Production Preparedness**: Avoid leaving arbitrary `console.log` statements in finished UI components. 

## 6. Naming Conventions

- **Svelte Components**: `PascalCase` (e.g., `SettingsModal.svelte`).
- **TypeScript Files**: `kebab-case` (e.g., `user-service.ts`, `auth-store.ts`).
- **Variables/Functions**: `camelCase` (e.g., `fetchUserData`).
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRY_COUNT`).
- **Types/Interfaces**: `PascalCase` (e.g., `UserProfile`). Do not use the archaic `I` prefix (e.g., avoid `IUserProfile`).

## 7. Comments & Documentation

- **Why, Not What**: Clean code is self-documenting. Only write comments to explain *why* a particular approach was taken (especially for obscure workarounds, regex, or Electron quirks), not *what* the code is doing.
- **JSDoc**: Use standard JSDoc comments for public APIs, exported utility functions, and IPC handlers to ensure the IDE provides rich intellisense for future development.

## AI Generation Checklist
- [ ] Is the code strongly typed without using `any`?
- [ ] Are errors being caught and handled gracefully?
- [ ] Is the Svelte component concise and focused on a single responsibility?
- [ ] Are variables and functions named clearly and descriptively?
