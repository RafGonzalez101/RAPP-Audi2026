# Design Importer Starter

A lightweight, brand-parameterized web starter for a Figma design importer.
One template serves every brand — set the name and accent color in
[`config.js`](config.js) instead of copying the folder.

## Rebrand

Edit the two values in `config.js`:

```js
window.BRAND = {
  name: 'Audi',       // e.g. 'Audi', 'Porsche'
  accent: '#e30613',  // primary/button color
};
```

`app.js` reads these at load time and sets the page title, heading, and the
`--accent` CSS variable. No other file needs to change.

## Contents

| File | Purpose |
|------|---------|
| `index.html` | Starter UI shell |
| `config.js` | Brand name + accent color (edit this) |
| `app.js` | Applies the brand config and runs the demo |
| `styles.css` | Basic styling (accent driven by `--accent`) |
| `figma-import.js` | Node stub that calls the Figma REST API |
| `package.json` | Scripts and the `undici` fetch fallback |

## How to use

1. Open `index.html` in a browser, or serve it with `npm start`
   (or VS Code Live Server).
2. Set your brand in `config.js`.
3. Replace the demo in `app.js` with your Figma importer / Codex-assisted code.
4. Run `npm run import` after setting `FIGMA_TOKEN` and replacing the Figma
   file key in `figma-import.js`.

## Figma design-library workflow

1. Create or open the Figma file containing your design system.
2. Organize components into published libraries and name them clearly.
3. Copy the file key or team-library URL for use in automation.
4. Call the Figma REST API to fetch library data (see `figma-import.js`).
5. Extract component metadata, styles, and assets from the library JSON.
6. Map Figma component names to your local UI model or design tokens.
7. Use `app.js` as the integration point for previewing extracted output.
8. Update the Figma library and rerun the import flow to test changes.

> Tip: start with a single Figma library page, then expand to multiple
> libraries once your importer works.
