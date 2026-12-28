# RAPP — Design Importer Starter

A lightweight, no-build web starter for building a **Figma design importer**,
plus the changelog for the Audi 2026 Figma library work this repo supports.

## Repository layout

| Path | What it is |
|------|------------|
| [`starter/`](starter/) | The starter project — a single brand-parameterized template. Set the brand name and accent color in `starter/config.js` instead of copying folders per brand. |
| [`docs/audi-library-2026-changelog.md`](docs/audi-library-2026-changelog.md) | Changelog and notes for the **Audi Brand Assets** Figma file (2026 car-model component set). |

## Quick start

```bash
cd starter
npm start          # serve on http://localhost:3000  (or just open index.html)
```

Then edit `starter/config.js` to set your brand:

```js
window.BRAND = { name: 'Audi', accent: '#e30613' };
```

See [`starter/README.md`](starter/README.md) for the full workflow, including
the Figma REST API import stub (`figma-import.js`).

## Notes

- No build step or framework — static files you can open directly in a browser.
- The Figma importer stub reads `FIGMA_TOKEN` from the environment; never commit
  a token (see `.gitignore`).
- Licensed under MIT.
