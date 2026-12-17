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
- Keep card padding compact and consistent; group related metadata closely.
- Preserve intentional separation between title, description, body, and tags.
- Do not reserve large blank areas merely to make cards look spacious.
- Card height grows with content. Grid sizing must not clip text, controls, or media.
- Long titles and URLs wrap or truncate deliberately; they must not cover actions.
- Image previews may crop inside their own media frame, never the whole resource card.
- Compact density reduces spacing, not legibility or touch target size.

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
