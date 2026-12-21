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
- `src/motion/MotionResourceCard.jsx` — reusable 3D card-face transition and depth layer.
- `src/utils/magneticSnap.js` — pure edge/center magnetic alignment calculation.
- Six optional effects: Zoom Morph, Liquid Distortion, 3D Card Flip, Depth & Parallax, Magnetic Snap, and Cascade Transition. Each preference is stored locally and respects global/system reduced-motion controls.

## Source layout

- `src/App.jsx` — application state and board composition.
- `src/components/ResourceCardContent.jsx` — resource card rendering.
- `src/components/Toast.jsx` — toast and undo feedback.
- `src/constants/board.js` — initial board data and swatches.
- `src/utils/boardUtils.js` — storage, parsing, URL, clipboard and layout helpers.
- `src/styles/index.css` — Tailwind entry point.

The original uploaded source is retained at the repository root as `Vault Board.jsx` for reference. The split keeps its existing interaction and visual logic; no TypeScript conversion or feature redesign is included.
