# Design System — Khmer Map Book

## Design Philosophy

Khmer Map Book follows an **editorial cartographic aesthetic** inspired by fine print atlases, digital museum archives, and contemporary interactive maps. The interactive map of Cambodia is always the visual protagonist.

### Intentional Restraint
- Warm Ivory (`#F7F5EF`) paper surfaces and crisp `1px` borders in Light Mode.
- Purpose-built Forest-Charcoal (`#101715` / `#17211E`) surfaces with Sandstone (`#C6AD8B`) accents in Dark Mode — never a crude color inversion.
- Translucent backdrop blur used selectively only on floating map controls over the live canvas.
- Zero neon glows, zero purple-blue gradients, zero emoji icons, zero decorative filler cards.

## Layout Patterns

- **Desktop (`≥ 768px`):** Compact `56px` top bar, `64px` vertical navigation rail, collapsible `390px–420px` editorial sidebar, and full-bleed interactive map canvas.
- **Mobile (`< 768px`):** Compact top bar, full-screen touch map, three-position draggable bottom sheet (`peek`, `half`, `full`), and safe-area bottom navigation bar.
- **Map Book Mode:** Focused single-column editorial reading layout (`max-w-4xl`) with generous rhythm, full-width cover photography, structured data ledgers, and one-click return to the exact map location.

## Accessibility Standards

- Semantic landmarks (`<header>`, `<nav>`, `<aside>`, `<main>`, `<article>`, `<footer>`).
- Visible `:focus-visible` bronze focus rings across all interactive elements.
- Full list-based discovery of all 25 provinces, 197 districts, and 65 landmarks for keyboard and screen-reader users who do not interact with the WebGL map canvas.
- Full non-3D photography gallery alternative for all 3D heritage scans.
- `prefers-reduced-motion` respected globally in `src/styles/index.css`.
