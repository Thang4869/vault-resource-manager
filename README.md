# VAULT — Paper Board

A React + Vite implementation of the supplied **Vault Board.jsx** source.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Motion library

- `src/motion/MotionProvider.jsx` — shared Motion configuration and layout group.
- `src/motion/MotionResourceCard.jsx` — lightweight depth layer and per-card cascade transitions.
- `src/utils/magneticSnap.js` — pure edge/center magnetic alignment calculation.
- Optional effects: Zoom Morph, Liquid Distortion, Depth & Parallax, Magnetic Snap, and Cascade Transition. Preferences are stored locally and respect global/system reduced-motion controls.
- Dragging updates the card visually through CSS transforms and commits resource coordinates once on pointer release, avoiding a full React list update for every pointer event.
- Liquid Distortion uses a radial ripple overlay; Cascade animates small groups of cards with transform/opacity rather than blur filters.

## Source layout

- `src/App.jsx` — application composition and interaction orchestration.
- `src/domain/resource/ResourceValidator.js` — resource input invariants.
- `src/domain/resource/ResourceService.js` — resource creation, update, filtering and counts.
- `src/infrastructure/storage/LocalResourceRepository.js` — isolated localStorage persistence.
- `src/app/hooks/useResourceCollection.js` — collection state, derived views and persistence lifecycle.
- `src/components/ResourceCardContent.jsx` — resource card rendering.
- `src/components/Toast.jsx` — toast and undo feedback.
- `src/constants/board.js` — initial board data and swatches.
- `src/utils/boardUtils.js` — storage, parsing, URL, clipboard and layout helpers.
- `src/styles/index.css` — Tailwind entry point.

The original uploaded source is retained at the repository root as `Vault Board.jsx` for reference. The split keeps its existing interaction and visual logic; no TypeScript conversion or feature redesign is included.
