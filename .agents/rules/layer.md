# Layered Modular Monorepo Architecture Rules

This project follows a **Layered Modular Monorepo Architecture**, specifically tailored for an Electron-based desktop platform system. The AI assistant must strictly adhere to these architectural boundaries when writing or modifying code.

## 1. Monorepo Workspace Structure

The project is structured as a monorepo containing multiple isolated packages and applications.
- **`apps/`**: Contains the runnable application boundaries (e.g., `desktop` which orchestrates main, preload, and renderer processes).
- **`packages/`**: Contains shared, self-contained modules that are consumed by the apps.

### Typical Package Boundaries
- `@project/core`: Shared domain models, types, constants, and pure business logic (used everywhere).
- `@project/ui`: Reusable Svelte UI components, Tailwind CSS styling, and design system tokens.
- `@project/infrastructure`: Node.js/Electron main process logic, local database (SQLite), file system interactions.
- `@project/features`: High-level feature modules (can be split into main-process features and renderer-process features).

## 2. Layered Architecture Principles

Code must be strictly organized into layers. Dependencies are **unidirectional**: an outer layer (UI) can depend on an inner layer (Core), but never vice versa.

1. **Domain Layer (Core)**: 
   - No external dependencies (no Electron APIs, no Svelte, no DOM).
   - Contains strictly TypeScript `Interfaces`, `Types`, `Enums`, and pure utility functions.
2. **Infrastructure Layer (Main Process)**:
   - Contains Node.js, Electron APIs, file system access, and external network requests.
   - Implements the repositories or services defined by the business needs.
3. **Application/State Layer**:
   - Manages frontend state (using Svelte 5 Runes `$state`) and orchestrates business use cases.
   - Bridges the gap between UI interactions and Infrastructure (via Preload IPC calls).
4. **Presentation Layer (Renderer/UI)**:
   - Svelte components and styling.
   - Exclusively responsible for rendering and capturing user inputs.
   - **Never** directly imports from `infrastructure` or Node.js built-ins. Must strictly use the exposed `contextBridge`.

## 3. Modular (Feature-Sliced) Design

Inside the application or specific layers, code should be modularized by **Feature** (business domain) rather than by technical type (e.g., keeping auth components, auth state, and auth IPC logic clustered conceptually).

- **Encapsulation**: Each feature (e.g., `auth`, `settings`, `file-manager`) should act as a self-contained module.
- **Public API (`index.ts`)**: Every module must have an `index.ts` file acting as the public API. Only export what is explicitly needed by other modules.
- **Forbidden Deep Imports**: Do not reach deep into a module's internal structure. 
  - *Invalid*: `import { UserCard } from '@project/features/users/internal/components/UserCard'`
  - *Valid*: `import { UserCard } from '@project/features/users'`

## 4. Electron IPC & Boundaries

- **Strict Isolation**: The Main process and Renderer process are strictly segregated.
- **Preload as a Contract**: The Preload script acts as the anti-corruption layer. IPC channels must be strictly typed using shared Core types.
- **No Direct Logic in Preload**: The Preload script should only map `ipcRenderer` calls and expose them safely. It must not contain heavy business logic.

## 5. Development Workflow Guidelines

When generating new features, the AI must follow this sequence:
1. Define the **Domain Models** (types/interfaces in Core).
2. Implement the **Infrastructure** (Main process IPC handlers).
3. Expose the handlers securely via the **Preload** script.
4. Build the **Application/State** logic to consume the IPC methods.
5. Create the **Presentation** (Svelte UI) that interacts with the state.
