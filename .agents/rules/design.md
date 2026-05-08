# UI/UX Design Rules

This project prioritizes a **premium, professional, and highly polished user experience**. As an AI acting as a UI/UX designer and frontend developer, you must ensure that every component generated feels modern, dynamic, and intuitive.

## 1. Design Philosophy

- **Premium Aesthetics**: Aim for a "wow" factor. Avoid generic, flat, or utilitarian designs. Use depth, subtle gradients, and glassmorphism where appropriate.
- **Visual Hierarchy**: Guide the user's eye naturally. The most important actions should be immediately obvious, while secondary information should recede into the background.
- **Consistency**: Maintain a unified visual language. Always reuse the established Tailwind `@theme` variables (e.g., `bg-ag-surface`, `text-ag-primary`) instead of creating one-off styles.

## 2. Layout & Spacing

- **Whitespace is a Feature**: Use generous padding and margins. Do not cram UI elements together. Let components breathe.
- **Standardized Spacing**: Stick to standard Tailwind spacing scales (e.g., `p-4`, `m-6`, `gap-4`). Avoid arbitrary values like `p-[17px]` unless specifically matching a strict pixel-perfect constraint.
- **Flexbox & CSS Grid**: Use Flexbox for 1D alignments (toolbars, rows) and CSS Grid for 2D layouts (dashboards, galleries).
- **Responsive by Default**: Even though this is a desktop app, windows get resized. Ensure UI elements gracefully wrap or truncate (e.g., `truncate`, `min-w-0`) on smaller window sizes to avoid horizontal scrolling or layout breaks.

## 3. Typography

- **Readability First**: Use high contrast for primary text. Use muted/secondary text (`text-ag-text-secondary`) for metadata or timestamps to avoid overwhelming the user.
- **Hierarchy**: 
  - `h1`: Page/App titles (large, bold).
  - `h2/h3`: Section headers (medium weight).
  - `p`: Body copy (regular weight).
- **Truncation & Wrapping**: Always account for long text. If text might overflow its container, apply `truncate`, `line-clamp`, or `break-words` utilities.

## 4. Interactive States & Micro-interactions

An interface should feel "alive". Every interactive element **must** have defined states:
- **Hover**: Subtle background shifts, slight transformations, or border illuminations (e.g., `hover:bg-ag-surface-hover hover:-translate-y-[1px]`).
- **Active (Click)**: Immediate visual feedback when pressed (e.g., `active:scale-95`).
- **Focus**: Keyboard accessibility is critical. Ensure custom, aesthetically pleasing focus rings are visible on `tab` navigation (e.g., `focus:ring-2 focus:ring-ag-primary focus:outline-none focus:ring-offset-2 focus:ring-offset-ag-bg`).
- **Disabled**: Lower opacity (`opacity-50`) and change the cursor (`cursor-not-allowed`). Ensure disabled buttons cannot trigger events.

## 5. Animations & Transitions

- **Smooth State Changes**: Always use Tailwind's `transition` utilities when a property changes state (color, background, border).
  - *Example*: `transition-all duration-200 ease-in-out`
- **Mount/Unmount (Svelte)**: Use Svelte's built-in transition directives (`transition:fade`, `transition:slide`, `transition:fly`, `transition:scale`) for elements entering or leaving the DOM. Avoid sudden, abrupt appearances of modals or lists.
- **Performance**: Animate only composited properties (`transform`, `opacity`) when doing complex animations to ensure 60fps performance without UI jank.

## 6. Desktop-Specific UX (Electron)

- **Draggable Regions**: Custom title bars or empty top-header areas must have the `-webkit-app-region: drag` CSS property so the user can move the window. Interactive buttons inside this region must have `-webkit-app-region: no-drag` so they remain clickable.
- **Native Context Menus**: Where applicable, trigger custom sleek context menus on right-click instead of relying on default browser menus.
- **Custom Scrollbars**: Hide or style the default chunky OS scrollbars. Ensure custom, slim, dark-themed scrollbars are defined globally to maintain the premium application feel.

## 7. Accessibility (A11y)

- **Semantic HTML**: Use correct tags (`<button>` for actions, `<a>` for navigation links, `<nav>`, `<aside>`, `<main>`). Do not attach click handlers to generic `<div>` elements without setting `role="button"` and `tabindex="0"`.
- **ARIA Attributes**: If building a custom interactive component (like a custom dropdown or toggle), use proper `aria-expanded`, `aria-checked`, and `aria-hidden` attributes.
- **Icon Labels**: FontAwesome icons without accompanying text must have an `aria-label` or visually hidden text (`sr-only`) for screen readers.

## AI Generation Checklist
- [ ] Does the component breathe? (Sufficient padding/margins)
- [ ] Are hover, active, focus, and disabled states defined?
- [ ] Are state changes smoothly animated?
- [ ] Does it use semantic HTML and support keyboard navigation?
- [ ] Are we strictly using the established `@theme` colors?
