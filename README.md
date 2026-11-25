# VegaBots Portfolio

A single-page marketing site for VegaBots, a personal AI-agent team. The page introduces the product,
shows off the 12 lead agents in an interactive lookbook, lists downloads, and features a static 3D
mascot.

Built with React 19, TypeScript, Vite, Tailwind CSS 3, and React Three Fiber (three.js).

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env   # then set your Windows/Android download URLs
npm run dev
```

Vite prints the dev URL (usually <http://localhost:5173>).

### Scripts

| Command           | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot module reloading |
| `npm run build`   | Typecheck with `tsc`, then build to `dist/`         |
| `npm run preview` | Serve the production build locally                  |

## What is on the page

- **Hero** — full-screen emerald stage with giant ghost typography and a static 3D Vega mascot.
- **Lookbook** (`#agents-lookbook`) — 12 orbital lead bots arranged on an open ellipse with spring
  physics and manual prev/next controls, plus drag and arrow-key navigation. A central Vega and
  every orbiting bot open a detail modal with mission, competencies, and a copyable starter prompt.
- **Why VegaBots** (`#why`) — five concise pillars: cross-device workspace, controlled agent
  orchestration, Vega Connect, hybrid execution, and the model gateway.
- **Vega Connect** (`#connect`) — the four connection paths (APIs/OAuth, MCP, isolated browser
  sessions, native mobile intents) plus approval gates, audit logs, and inspectable memory.
- **Download** (`#download`) — detects the visitor's OS and highlights the matching installer.
  Windows and Android are available; macOS, Linux, and iOS show "Coming soon".
- **Footer** — warm light-gray three-column layout with positioning copy, section links, a large
  static 3D mascot, contact copy, social links, and copyright.

## Project structure

```text
public/
  vega.glb                     # 3D mascot model
  vega_logo.png                # Logo used in the navbar and as the favicon
src/
  App.tsx                      # Page composition
  main.tsx                     # React root
  index.css                    # Tailwind entry point
  downloads.ts                 # Release builds + site metadata
  lib/os.ts                    # Browser OS detection
  data/botsData.ts             # Bot roster, colors, copy
  vite-env.d.ts                # Types for the download URL env vars
  sections/                    # Hero, Lookbook, Why, Connect, Download, Footer
  components/
    ui/LiquidButton.tsx        # Rounded glass download button/link
    layout/                    # Navbar, static footer mascot, nav links
    hero/                      # Hero atoms + 3D mascot and copy card
    lookbook/
      LookbookFigurines.tsx    # Shared offscreen WebGL sprite baker
      atoms/                   # Pills
      molecules/               # Ring items, figurine sprites
      organisms/               # Ring stage, detail modal
```

## Customizing

- **Bot roster** — edit `src/data/botsData.ts`. `ORBITAL_BOTS` drives the ring;
  `CAPTAIN_VEGA` is the center piece. Each bot has a name, role, color, tags, summary, and prompt.
- **Download links** — set `VITE_DOWNLOAD_URL_WINDOWS` and `VITE_DOWNLOAD_URL_ANDROID` in `.env`
  (see `.env.example`). A blank value makes that platform show "Coming soon". macOS, Linux, and
  iOS are hard-coded as coming soon in `builds` (`src/downloads.ts`).
- **Site name, year, and contact email** — edit `site` in `src/downloads.ts`. Social links are
  placeholders in `src/sections/Footer.tsx`.
- **3D model** — `public/vega.glb` is loaded once by the shared lookbook renderer, the hero, and
  the footer mascot. Keep the filename or update `modelUrl` / `MODEL_URL` in those components.
- **Logo** — the navbar and favicon use `public/vega_logo.png` (linked in `index.html`).
- **Colors and fonts** — theme tokens live in `tailwind.config.js`; Anton and Inter are loaded in
  `index.html`.

## Notes

- The lookbook uses **one** offscreen WebGL canvas (`LookbookFigurines.tsx`). It renders each
  tinted figurine once at 256×256, caches it as a transparent PNG, and every ring item and the
  detail modal display that image. Adding bots does not add WebGL contexts or per-frame renders.
- Page surfaces are white; the footer uses a warm light-gray surface so the dark mascot stays
  visible.
- Layouts are responsive from 320px up: the navbar collapses to a menu under `sm`, the lookbook
  ring and figurines shrink on narrow screens, the detail modal scrolls within the viewport, and
  the footer stacks its three columns.
- The hero, lookbook sprite baker, and footer mascot each use one WebGL canvas. The figurine
  sprites are static images with a CSS float animation; reduced motion disables that animation.
  The footer mascot is rendered from `vega.glb` and never rotates.
- Model loading is suspended and uses meshopt decompression.
- `VITE_*` variables are compiled into the browser bundle. They keep URLs out of the source code,
  but a determined visitor can still read them in DevTools. Use a server redirect or signed URL
  if the links must be genuinely private.
- Deploy `dist/` to any static host. Since navigation is all in-page anchors, no SPA rewrite rules
  are required, but the download URLs must be reachable.
