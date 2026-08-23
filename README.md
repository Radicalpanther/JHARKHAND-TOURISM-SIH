# Johar Jharkhand: Smart Digital Platform for Eco & Cultural Tourism

> **A Next-Generation, Community-Centric Tourism Ecosystem for the State of Jharkhand**  
> *Developed for College Hackathon / Smart India Hackathon Submission*  
> **Problem Statement:** Smart Digital Platform to Promote Eco & Cultural Tourism (Govt. of Jharkhand)

---

## Executive Summary

Jharkhand is endowed with over 29% forest cover, sacred Sal groves (*Sarna Sthals*), millennia-old tribal crafts (GI-tagged Sohrai & Khovar art, Dokra metalcasting), and cascading waterfalls. **Johar Jharkhand** bridges the gap between travelers and indigenous ecosystems through a carbon-conscious, culturally respectful, and editorial digital experience inspired by international benchmarks (Japan Tourism and Switzerland Tourism).

The platform is a production-ready single-page application covering **all 24 districts**, five administrative divisions, living heritage, eco-trails, seasonal travel advisory, and a downloadable **Digital Eco-Pass**.

---

## Comprehensive Tech Stack & Architecture

### Frontend & Visual Layer

| Layer | Choice | Why it is here |
|---|---|---|
| Core | **React 19 + Vite 6** | Fast HMR, static production build for Vercel |
| Routing | **React Router 7** | Dedicated pages for eco, culture, districts, pledge |
| Styling | **Tailwind CSS v4** | Editorial design tokens, no leftover utility soup |
| Primitives | **Radix UI** | Accessible dialogs, drawers, and mobile sheet |
| Icons | **Lucide React** | Clean line iconography (Compass, TreePine, Palette) |
| Motion | **Framer Motion** | 60fps hover, stagger reveals, map card transitions |

**Regional colour tokens**

- `Forest Green` (`#164A32`) — Sal canopies and primary headings  
- `Terracotta Clay` (`#C65D3A`) — Sohrai earth murals, primary CTAs  
- `Tribal Gold` (`#C89B3C` / `#D99B26`) — *Sarhul*, *Karam*, GI badges  
- `Warm Cream Canvas` (`#F7F1E3`) — High-contrast editorial negative space  
- `Charcoal Slate` (`#1A2421`) — Body copy on cream  

**Typography:** Outfit (display headings), Fraunces (cultural titles), Plus Jakarta Sans (body).

### Interactivity, Media & Data

- **Geospatial engine:** Bundled Jharkhand district GeoJSON projected with **d3-geo** into a tiless SVG map. Hover/click syncs all 24 districts to a live metadata card (eco spots + cultural spots from `src/data/districts.json`).
- **Media:** Auto-looping HTML5 hero video with dark editorial scrims so overlay type stays `#FFFFFF`.
- **Backend:** Lightweight **Express 5** API (`server/index.js`) for search, filters, Eco-Pass issuance, and workshop bookings. The client **falls back to local JSON** if the API is offline — so the Vercel static deploy still works.

```
Browser (Vite / Vercel dist)
    │  React Router pages
    │  /api  ──proxy──►  Express :8787   (dev)
    │                    JSON file store (pledges, bookings)
    └── fallback ──────►  src/data/districts.json + content.js
```

---

## Key Platform Capabilities

1. **Cinematic hero** — Full-viewport looping landscape video, glass navigation that appears on scroll, single CTA into the map.
2. **Interactive 24-district hub** — Japan-style split view: district card + SVG map, five-division mega menu, dynamic `/destinations/:district` guides.
3. **Living heritage & GI crafts** — Sohrai, Khovar, Paitkar/Dokra, Mandar with artisan workshop booking.
4. **Seasonal festival carousel** — *Sarhul*, *Karam*, Sohrai mural season, *Tusu Parab*.
5. **Seasonal travel advisory** — Best visiting months, Sarna grove sanctity, forest-permit notices (separate from the Eco-Pledge).
6. **Digital Eco-Pass** — Name + three tenets (Leave No Trace, Support Artisans, Respect Sarna). Printable / downloadable certificate via `POST /api/pledge`.
7. **Official portals** — Footer links to [Department of Tourism, Govt. of Jharkhand](https://tourism.jharkhand.gov.in/) and [JTDCL](https://jtdcl.jharkhand.gov.in/).

---

## Application Routes

| Path | Purpose |
|---|---|
| `/` | Home — hero, map, festivals, popular places, crafts, advisory, Eco-Pledge |
| `/eco-tourism` | Filterable waterfalls, wildlife, hill treks |
| `/cultural-heritage` | Art, dance, food, festivals, temples, museums |
| `/destinations` | 24 districts grouped by 5 divisions |
| `/destinations/:district` | District guide (example: `/destinations/ranchi`) |
| `/pledge` | Full Eco-Pass form |

---

## HTTP API

Base URL in development: `http://localhost:8787`

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | Liveness + district count |
| `GET` | `/api/districts` | All 24 districts |
| `GET` | `/api/districts/:slug` | One district |
| `GET` | `/api/search?q=` | Districts + eco + cultural catalog |
| `GET` | `/api/eco?category=` | `waterfalls` \| `wildlife` \| `hills` |
| `GET` | `/api/cultural?category=` | `art` \| `dance` \| `food` \| `festival` \| `temple` \| `museum` |
| `POST` | `/api/pledge` | Issue Digital Eco-Pass |
| `POST` | `/api/bookings` | Artisan workshop / homestay enquiry |

---

## Local Development Setup

```bash
# Clone the repository
git clone https://github.com/Perry-code03/johar-jharkhand.git

# Enter the project
cd johar-jharkhand

# Install dependencies
npm install

# Run Vite (port 5173) + Express API (port 8787) together
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Client + API (recommended) |
| `npm run dev:client` | Vite only |
| `npm run dev:server` | Express only |
| `npm run build` | Production bundle → `dist/` |
| `npm start` | Serve `dist/` + API from Express (after build) |

Open **http://localhost:5173**. API health: **http://localhost:8787/api/health**.

**Node.js 18+** is required (ESM, `type: "module"`).

---

## Deploy on Vercel

This app is a Vite SPA. Vercel builds `dist/` and the included `vercel.json` rewrites all paths to `index.html` so client-side routes work.

1. Push this repository to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new) — framework preset **Vite**.
3. Leave **Build Command** as `npm run build` and **Output Directory** as `dist`.
4. Deploy.

The UI does not require the Express process on Vercel: district data and catalogs ship with the client. Eco-Pass / booking POSTs no-op gracefully if `/api` is unavailable; for a live API, run `npm start` on a Node host (Render, Railway, or a VPS) and point a rewrite at it.

---

## Repository Layout

```
johar-jharkhand/
├── public/
│   ├── images/              # Destination, craft, festival photography
│   ├── video/hero.mp4       # Cinematic hero loop
│   └── favicon.svg
├── src/
│   ├── components/          # Hero, map, bento, crafts, pledge, layout
│   ├── context/             # Persona + UI drawers
│   ├── data/
│   │   ├── districts.json   # 24-district dataset (problem-statement payload)
│   │   ├── jharkhand-districts.json
│   │   └── content.js       # Festivals, crafts, eco & cultural catalogs
│   ├── lib/                 # API client, slugs, d3-geo projection
│   ├── pages/               # Route-level screens
│   ├── App.jsx
│   └── index.css            # Design tokens
├── server/
│   └── index.js             # Express API
├── vercel.json
├── package.json
└── README.md
```

---

## Alignment with the Govt. of Jharkhand Problem Statement

| Mandate | How the product answers it |
|---|---|
| Promote **eco-tourism** | Waterfall / wildlife / hill filters, forest-permit advisory, Betla–Saranda–Dalma coverage |
| Promote **cultural tourism** | GI crafts, Chhau/Paika/Santhali, cuisine, Jyotirlinga & terracotta temples |
| **District-level discovery** | All 24 districts, 5 divisions, interactive map + dedicated guides |
| **Community benefit** | Homestay and artisan workshop booking; Eco-Pass tenets route spend to makers |
| **Responsible travel** | Sarna code, zero-plastic pledge, seasonal safety |

---

## Design References

Layout geometry and motion language draw from **japan.travel** (split map, mega menu, 3:4 highlight rail, bento collage) and **myswitzerland.com** (immersive hero, practical tip cards). Content is grounded in project research notes on temples, festivals, crafts, hills, waterfalls, and wildlife of Jharkhand.

---

## License

Private hackathon submission. Source photography and research remain with the project team and cited cultural communities. Official tourism URLs belong to the Government of Jharkhand / JTDCL.
# JHARKHAND-TOURISM-SIH
