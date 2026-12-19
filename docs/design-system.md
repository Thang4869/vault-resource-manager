# VAULT Design System — Paper Note & Selective Glass

## Design intent

Use the supplied Paper Note reference as the visual direction: warm parchment, linen, restrained sepia accents, tactile paper cards, and selective liquid-glass surfaces. The application remains React + TypeScript with its existing domain, hooks, and Dexie persistence architecture; visual styling must not introduce a second imperative rendering system.

## Surface hierarchy

| Surface | Material | Rule |
| --- | --- | --- |
| Workspace background | Paper / linen | Warm layered color and subtle texture; never compete with content. |
| Resource cards | Opaque paper | Preserve each resource's paper tone. Do not blur content behind cards. |
| Header / navigation | Selective glass | Transparency is allowed when the backdrop is visually quiet and text contrast remains strong. |
| Menus, selects, popovers, context menus | Near-opaque glass | Surface alpha at least 0.95, dedicated border and shadow, modest blur. Background content must not visually bleed through options. |
| Modal/dialog | Solid paper panel | Clear separation from the dimmed backdrop; bounded height and internal scrolling. |
| Inputs | Opaque paper | Focus ring and border carry state; do not place options over a translucent field. |

A glass effect is not a default for every component. Prefer an opaque surface whenever users must compare, read, or select several options.

## Density and content layout

- Aim for 75–85% useful content occupancy inside resource cards (the user's 15–17/20-area target).
- The selected grid preset is the maximum column count. The workspace caps columns at each viewport breakpoint to keep cards readable; narrow phones use one column, and the desktop flyout fits one or two columns to its available width.
- Grid rows define a minimum tile rhythm, not a fixed height. A card grows to fit its content and the page or flyout scrolls instead of clipping the card.
- Keep card padding compact and consistent; group related metadata closely.
- Preserve intentional separation between title, description, body, and tags.
- Do not reserve large blank areas merely to make cards look spacious.
- Show the complete title, description, body, color values, code, URL, image metadata, and tags at every density. Do not hide fields, clamp text, or suppress copy/open controls to fit a tile.
- Long titles and URLs wrap safely and leave room for the card menu.
- Image previews use `object-fit: contain`; metadata stays outside the image frame.
- Compact density reduces spacing, not type size, content, or touch target size.

On the desktop flyout, the resource grid fits one or two readable columns based on panel width rather than shrinking cards to the selected desktop column count. The grid preset still sets the minimum row rhythm, and the flyout scrolls vertically when content needs more space.

## Layering and overflow

- Interactive overlays use a consistent elevated layer and a near-opaque surface.
- Popovers and dialogs are constrained to the visual viewport and scroll internally.
- Portaled context menus are positioned inside the viewport and remain above cards.
- Parent cards must not clip menus, focus rings, or their own content.
- Text containers use min-width: 0 and safe wrapping to prevent flex/grid overflow.
- Modal content must remain reachable with the virtual keyboard and on short viewports.

## Motion

- Use existing motion tokens; favor transform and opacity.
- Keep feedback short and subtle. Avoid continuous layout animation and heavy blur.
- Respect prefers-reduced-motion. Motion must never be the only way to communicate state.

## Accessibility and acceptance

- Keep visible keyboard focus and semantic roles/labels.
- Menus, dialogs, and controls must remain operable by keyboard and touch.
- Check light and dark themes, narrow and short viewports, and all resource types.
- E2E coverage verifies overlay opacity, viewport bounds, no horizontal overflow, and no card-content clipping.
- Physical iPhone Safari acceptance remains a separate device check; automated Chromium coverage is not proof of Safari behavior.
