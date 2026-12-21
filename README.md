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
- Optional effects: Depth & Parallax, Magnetic Snap, and Cascade Transition. Preferences are stored locally and respect global/system reduced-motion controls.
- Depth transforms run on a nested visual layer, separate from Motion's cascade transform, so pointer tilt and reveal animation no longer overwrite each other.
- Magnetic Snap displays a high-contrast alignment frame while a card is magnetically aligned.
- Cascade uses a per-card delay and a stronger transform/opacity reveal; it does not animate blur filters.
- Zoom Morph and the previous radial-ripple placeholder were removed because they did not deliver the intended transition quality.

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
