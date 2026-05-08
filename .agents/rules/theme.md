# Theme & Color Palette Rules

This project uses a custom, highly-polished dark mode theme inspired by the **Google Antigravity IDE** interface. It emphasizes a sleek, modern, and immersive dark environment with vibrant, futuristic AI-themed accents.

When writing or modifying Svelte UI components and Tailwind CSS v4 styles, the AI assistant must strictly adhere to these semantic design tokens. Avoid hardcoding arbitrary hex colors directly into components.

## 1. Core Color Palette

The palette is built on deep, neutral darks layered with elegant Google-inspired accents.

### Backgrounds & Surfaces
- **Base Background (`bg-ag-bg`)**: `#131314` — The absolute bottom layer of the application window.
- **Surface (`bg-ag-surface`)**: `#1e1e1e` — Used for main content cards, sidebars, and elevated containers.
- **Surface Hover/Active (`bg-ag-surface-hover`)**: `#2b2d31` — For interactive elements like list items and buttons on hover.
- **Border/Divider (`border-ag-border`)**: `#3c4043` — Used for subtle separation of components.

### Text & Typography
- **Primary Text (`text-ag-text-primary`)**: `#e8eaed` — Main headings, paragraphs, and active text.
- **Secondary Text (`text-ag-text-secondary`)**: `#9aa0a6` — Subtitles, inactive tabs, placeholder text, and timestamps.
- **Typography Font**: Use clean sans-serif system fonts (Inter, Roboto, or similar) with smooth anti-aliasing.

### Accents & Brand Colors
- **Primary Blue (`text-ag-primary`, `bg-ag-primary`)**: `#8ab4f8` — Used for primary actions, active states, focus rings, and links. (Hover state: `#aecbfa`)
- **AI Accent Purple (`text-ag-accent`, `bg-ag-accent`)**: `#d7aefb` — Used exclusively for AI-driven features, smart suggestions, and magical interactions.
- **Success (`text-ag-success`)**: `#81c995`
- **Warning (`text-ag-warning`)**: `#fde293`
- **Error (`text-ag-error`)**: `#f28b82`

## 2. Tailwind v4 Integration Guidelines

In Tailwind CSS v4, we define our custom tokens in the global CSS file using the `@theme` directive. 

When generating or updating the root `index.css`, you must implement these tokens as follows:

```css
@theme {
  /* Backgrounds */
  --color-ag-bg: #131314;
  --color-ag-surface: #1e1e1e;
  --color-ag-surface-hover: #2b2d31;
  --color-ag-border: #3c4043;
  
  /* Text */
  --color-ag-text-primary: #e8eaed;
  --color-ag-text-secondary: #9aa0a6;
  
  /* Brand/Accents */
  --color-ag-primary: #8ab4f8;
  --color-ag-primary-hover: #aecbfa;
  --color-ag-accent: #d7aefb;
  
  /* Status */
  --color-ag-success: #81c995;
  --color-ag-warning: #fde293;
  --color-ag-error: #f28b82;
}
```

Usage in Svelte markup must use these semantic variables seamlessly.
- **Example**: `<button class="bg-ag-primary text-ag-bg hover:bg-ag-primary-hover transition-colors px-4 py-2 rounded-md">Save</button>`

## 3. UI/UX & Interaction Principles

- **Layering & Depth**: Always separate dark surfaces using subtle borders (`border-ag-border`). Use minimal box-shadows since shadow dropoffs are hard to see on dark backgrounds.
- **Glassmorphism**: Use subtle opacity and backdrop blurs (`bg-ag-surface/80 backdrop-blur-md`) for overlays, modals, and sticky headers.
- **Micro-Animations**: Include smooth transitions for all clickable or interactive elements. E.g., `transition-all duration-200 ease-in-out`.
- **Focus Accessibility**: Ensure all interactive inputs and buttons have a clear focus ring using the primary Antigravity Blue (e.g., `focus:ring-2 focus:ring-ag-primary focus:outline-none`).
