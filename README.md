# VegaBots website

A single-page site for VegaBots. Built with React 19, TypeScript, Vite and Tailwind CSS 3.
The mascot is rendered ahead of time in Blender, so the site ships images and no WebGL.

## Run it

```bash
npm install
cp .env.example .env   # add your Windows and Android download links
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`.

## The page

| Section | File | What it does |
| --- | --- | --- |
| Hero | `src/sections/Hero.tsx` | Scrolling scrubs a camera move around the mascot |
| Bots | `src/sections/Team.tsx` | Catalogue of 13 bots, filtered by team (`?team=research`) |
| Approvals | `src/sections/Approvals.tsx` | An example task that stops to ask before sending |
| Features | `src/sections/Features.tsx` | Feature list and the four ways to connect apps |
| Download | `src/sections/Download.tsx` | Platforms, with the visitor's own first |

With reduced motion turned on, the hero is a still image and nothing animates.

## Change things

- **Bots:** `src/data/botsData.ts`
- **Download links:** `.env` (`VITE_*` values are public in the built bundle)
- **Contact email and year:** `src/downloads.ts`
- **Colours and type:** `tailwind.config.js` and `src/index.css`. The interface is black, white and grey.
  Colour is only used on the bots: slate is research, clay is go to market, moss is engineering,
  sand is operations.

## Re-render the mascot

Needs Python 3.11 or newer with `pip install bpy pillow numpy`. No GPU is needed; on two CPU cores it
takes about 40 minutes.

```bash
npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer
node scripts/decode_model.mjs assets/vega.glb /tmp/vega_raw.glb
python scripts/render_mascot.py /tmp/vega_raw.glb public/renders            # everything
python scripts/render_mascot.py /tmp/vega_raw.glb public/renders --only bots
```

If you change the camera path in `HERO_PATH`, update `STARTS` in `Hero.tsx` to match.
