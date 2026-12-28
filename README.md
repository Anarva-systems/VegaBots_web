# VegaBots website

A single-page site for VegaBots. Built with React 19, TypeScript, Vite and Tailwind CSS 3.
The hero and footer mascot is drawn live with three.js; the team cards use images rendered in Blender.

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
| Hero | `src/sections/HeroSection.tsx` | 3D mascot that follows the pointer, rising headline |
| How it works | `src/sections/Story.tsx` | A laptop that opens as you scroll and runs one task through the Notch |
| Phone and more | `src/sections/Features.tsx` | The phone scene, chat, history and routines |
| Teams | `src/sections/Teams.tsx` | The app's twelve ready teams (`?team=sales`) |
| Connect | `src/sections/Connect.tsx` | Models and apps |
| Download | `src/sections/Download.tsx` | Platforms, with the visitor's own first |
| Footer | `src/sections/Footer.tsx` | Contact details and a second 3D mascot |

With reduced motion turned on, nothing animates and the mascot holds still.

## Keep it up to date

- **The laptop and its screen:** `src/components/laptop/`. The phone scene is in `src/components/demos/`.
- **Ready teams:** `src/data/teams.ts` (mirrors `app/library/teams` in the app)
- **Download links:** `.env` (`VITE_*` values are public in the built bundle)
- **Contact email and year:** `src/downloads.ts`
- **Colours and type:** `tailwind.config.js` and `src/index.css`

## The mascot model

`assets/vega.glb` is the source model. `public/vega.glb` is the smaller copy the site loads.
After changing the source, rebuild the copy:

```bash
npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer
node scripts/decode_model.mjs assets/vega.glb /tmp/vega_raw.glb
npx @gltf-transform/cli@4 optimize /tmp/vega_raw.glb public/vega.glb \
  --compress meshopt --texture-compress webp --texture-size 1024 \
  --simplify true --simplify-ratio 0.1 --simplify-error 0.001
```

To re-render the team images (Python 3.11+ with `pip install bpy pillow numpy`, no GPU needed):

```bash
python scripts/render_mascot.py /tmp/vega_raw.glb public/renders
```
