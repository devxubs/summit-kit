# Summit — outdoor kit shop (React + TypeScript + MUI)

One-screen mountain outfitter hero with a scan-line try-on, fabric hotspots, close-up zoom,
weather picker with fit check, buy/rent, sizes, single pieces, bag drawer and a portrait dock layout.

## Run it (Node.js 22.12+)

```powershell
npm install
npm run assets      # downloads and SHA-256 verifies the 41 images into public/img
npm run dev         # http://localhost:5173
npm run build       # verifies assets, type-checks, builds dist/
npm run preview
```

`dist/` is a static site (relative base), so it can be served from any folder.

## Structure

- `src/data.ts` – kits, prices, weather, fabric hotspot coordinates (sample content: edit here)
- `src/hooks.tsx` – stage scaling, price count-up, word/letter rise
- `src/components/ModelStage.tsx` – scan-line reveal, close-up zoom, fabric points, macro card
- `src/components/Panels.tsx` – header, weather, strip, buy panel, bag drawer
- `src/App.tsx` – state, keyboard (arrows, Esc), parallax, dock measurement
- `src/styles.css` – design tokens, layout, motion
- `assets.json` + `scripts/assets.mjs` – media manifest and downloader

Prices, weights, ratings and policies are sample content. Checkout, search, account and menu links are inert.
# summit-kit
