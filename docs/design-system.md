# VAULT Design System — Paper Note & Selective Glass

## Design intent

Use the supplied Paper Note reference as the visual direction: warm parchment, linen, restrained sepia accents, tactile paper cards, and selective liquid-glass surfaces. The application remains React + TypeScript with its existing domain, hooks, and Dexie persistence architecture; visual styling must not introduce a second imperative rendering system.

## Surface hierarchy

| Surface | Material | Rule |
| --- | --- | --- |
| Workspace background | Paper / linen | Warm layered color and subtle texture; never compete with content. |
| Resource cards | Open canvas | Keep cards borderless and transparent; use typography, spacing, and small color cues rather than boxed panels. |
| Header / navigation | Selective glass | Transparency is allowed when the backdrop is visually quiet and text contrast remains strong. |
| Menus, selects, popovers, context menus | Near-opaque glass | Surface alpha at least 0.95, dedicated border and shadow, modest blur. Background content must not visually bleed through options. |
| Modal/dialog | Solid paper panel | Clear separation from the dimmed backdrop; bounded height and internal scrolling. |
| Inputs | Opaque paper | Focus ring and border carry state; do not place options over a translucent field. |

A glass effect is not a default for every component. Prefer an opaque surface whenever users must compare, read, or select several options.

## Density and content layout

- The selected grid preset defines the exact number of columns and rows at every viewport size, including the Flyout. Do not silently reduce its dimensions at responsive breakpoints.
- Each grid position is a fixed square cell. Empty positions remain available for arranging, but have no visible border or fill.
- Resource cards stay within their cells without internal scrollbars. Content previews clamp cleanly (URLs stay on one ellipsized line); selecting the title opens the full editor for the complete text, code, URL, or metadata.
- Keep card padding compact and consistent; group related metadata closely and scale typography and spacing with grid density.
- Separate title, description, body, and tags with whitespace and typography, not divider lines or nested background panels.
- Long titles and URLs wrap safely when there is room; titles remain actionable to reveal the complete resource.
- Image previews use `object-fit: contain`; metadata stays outside the image frame.
- Compact density reduces spacing and typography, not the selected row/column count.
- Reordering is opt-in. Support pointer drag-and-drop and Alt + arrow-key movement, and animate position changes with transform/opacity while respecting `prefers-reduced-motion`.

## Layering and overflow

- Interactive overlays use a consistent elevated layer and a near-opaque surface.
- Popovers and dialogs are constrained to the visual viewport and scroll internally.
- Portaled context menus are positioned inside the viewport and remain above cards.
- Portaled menus must remain above the grid; scrollable card content must not cause the card or page to overflow horizontally.
- Text containers use min-width: 0 and safe wrapping to prevent flex/grid overflow.
- Modal content must remain reachable with the virtual keyboard and on short viewports.

## Motion

- Use existing motion tokens; favor transform and opacity.
- Keep feedback short and subtle. Avoid continuous layout animation and heavy blur.
- Respect prefers-reduced-motion. Motion must never be the only way to communicate state.

## Accessibility and acceptance

- Keep visible keyboard focus and semantic roles/labels.
- Menus, dialogs, and controls must remain operable by keyboard and touch.
- `npm run preview` builds the current source before serving production assets so it stays in sync with `npm run dev`.
- Check light and dark themes, narrow and short viewports, and all resource types.
- E2E coverage verifies exact row/column counts, square fixed cells, viewport bounds, accessible full-resource editing, and no horizontal page overflow.
- Physical iPhone Safari acceptance remains a separate device check; automated Chromium coverage is not proof of Safari behavior.
