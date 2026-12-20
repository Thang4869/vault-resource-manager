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

## Source layout

- `src/App.jsx` — application state and board composition.
- `src/components/ResourceCardContent.jsx` — resource card rendering.
- `src/components/Toast.jsx` — toast and undo feedback.
- `src/constants/board.js` — initial board data and swatches.
- `src/utils/boardUtils.js` — storage, parsing, URL, clipboard and layout helpers.
- `src/styles/index.css` — Tailwind entry point.

The original uploaded source is retained at the repository root as `Vault Board.jsx` for reference. The split keeps its existing interaction and visual logic; no TypeScript conversion or feature redesign is included.
