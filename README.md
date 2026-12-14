# Flip Studio — 100 Unique 3D Card Flip UI Inventory

Live Demo: **[https://abitnav.github.io/flip/](https://abitnav.github.io/flip/)**

A zero-dependency, pure **HTML5 + CSS3 3D + Vanilla ES6** interactive showcase of **100 genuinely distinct 3D card flip designs** across 10 curated categories — complete with Dark/Light mode, live search, Hover/Click trigger switching, Flip All/Reset All, keyboard accessibility, and 1-click standalone HTML/CSS code copy.

## Highlights

- **100 Unique 3D Flip Designs (`.fl-001` – `.fl-100`)**: Each card features bespoke front & back micro-UI layouts (custom inline SVGs, specs, badges, code snippets, receipts, boarding passes, charts) paired with distinct 3D transforms, origins, perspective depths, and easing curves.
- **Material Design 3 + Glassmorphism Studio UI**: Dark Mode (default) & Light Mode persisted in `localStorage`, sticky glassmorphic toolbar, and responsive grid across desktop, tablet, and mobile.
- **Interactive Controls**:
  - Live instant search (`/` shortcut) across names, IDs, categories, kinetics, and tags.
  - Category filter pills with live counts.
  - **Hover / Click** trigger toggle (`localStorage` persisted).
  - **Flip All / Reset All** action for visible cards.
  - Full keyboard accessibility (`Tab`, `Enter`, `Space`, `aria-pressed`, `Escape`) plus `prefers-reduced-motion` support.
- **1-Click Copy Code Modal**: Inspect a live interactive preview alongside standalone copyable **Combined HTML + CSS**, **HTML**, and **CSS** snippets.
- **Zero Build Step**: Serves directly from `master` root (`/`) on GitHub Pages with zero external JavaScript libraries.

## 10 Curated Categories (10 Designs Each)

| # | Category | Range | Highlights |
|---|---|---|---|
| 1 | **Directional & Axis 3D** | `fl-001` – `fl-010` | Horizontal Y, Vertical X, Diagonal `rotate3d`, 540° Spin, Left/Top/Bottom Hinges, Z-Lift, Corner Pivot |
| 2 | **Glass & Aurora** | `fl-011` – `fl-020` | Frosted Acrylic, Aurora Mesh, Prism Iridescent, Smoked Obsidian, Crystal Ice, Liquid Neon, Holographic Foil |
| 3 | **Fintech & Passes** | `fl-021` – `fl-030` | Titanium Metal Card, Crypto Vault, Dynamic CVV Reveal, Boarding Pass, VIP Loyalty, Stock Ticker, Gift Unwrap |
| 4 | **Developer & Tech** | `fl-031` – `fl-040` | GitHub Badge, Terminal Bio, Tech Stack Matrix, API Key Reveal, Code → Output, System Architecture, Contact QR |
| 5 | **Product & Commerce** | `fl-041` – `fl-050` | Sneaker Specs, Monthly/Annual Pricing, Gadget Specs, Hardcover Book, Vinyl Sleeve, Coffee Roast, Floorplan, Watch Calibre |
| 6 | **Gaming & Collectibles** | `fl-051` – `fl-060` | RPG Hero Stats, Foil Trading Card, Tarot Arcana, Chess Mate-in-2, Trivia Q&A, Memory Tile, Achievement, Loot Box, Dice Roll |
| 7 | **Education & Flashcards** | `fl-061` – `fl-070` | Relativity Formula, Merge Sort Big-O, Japanese Kanji, Gold Periodic Element, Euler’s Identity, Guitar Chord, SQL, Regex, Hotkeys |
| 8 | **Editorial & Media** | `fl-071` – `fl-080` | Magazine Cover, Movie Poster, Podcast Waveform, Ramen Recipe, Kyoto Postcard, Quote/Author, Gallery Plaque, Concert Stub, Polaroid |
| 9 | **Tactile & Retro** | `fl-081` – `fl-090` | Neumorphic Soft, Claymorphic 3D, Brutalist Stark, 8-Bit `steps(8)` Pixel, Blueprint CAD, Newspaper, Kraft Tag, Woodgrain, Cassette |
| 10 | **Kinetic & Multi-Stage** | `fl-091` – `fl-100` | Split-Flap Departure Board, Book Page Unfold, Accordion Fold, True 90° 3D Cube, Peek-A-Boo Tilt, Glare Sweep, Spring Overshoot, Curtain Peel, Swinging Tag, Isometric Hover |

## Repository Structure

- [`index.html`](index.html) — Semantic studio application shell, sticky toolbar, gallery grid, and Copy Code modal.
- [`styles.css`](styles.css) — Material Design 3 + Glassmorphism UI theme tokens (Dark & Light) and responsive layout.
- [`flips.css`](flips.css) — Core 3D flip engine, micro-UI primitives, and 100 unique `.fl-001` – `.fl-100` stylesheets.
- [`flips-data.js`](flips-data.js) — Structured dataset for all 100 cards, categories, tags, and bespoke front/back HTML + inline SVGs.
- [`app.js`](app.js) — Vanilla ES6 controller for filtering, search, theme/mode persistence, keyboard accessibility, and standalone snippet extraction.
- [`Flip/flip.htm`](Flip/flip.htm) — Preserved original 2018 HTML/CSS 3D card flip prototype.

## Preview Locally

Serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## License

This project is licensed under the [MIT License](LICENSE).
