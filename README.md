# Flip Studio — 1,000+ 3D Flip Cards & Agentic Flip UI Studio

Live Studio: **[https://eabhisoft.github.io/flip/](https://eabhisoft.github.io/flip/)**  
Agent Discovery: **[llms.txt](https://eabhisoft.github.io/flip/llms.txt)** · **[catalog.json](https://eabhisoft.github.io/flip/catalog.json)**

A zero-dependency, pure **HTML5 + CSS3 3D + Vanilla ES6** studio featuring **1,000 uniquely named, domain-ready 3D flip cards** — combining **100 handcrafted 3D flip archetypes** × **10 Design System Skins** across **10 real-world use cases** (including authentic **AI & Agentic** cards), complete with an interactive **Drag & Drop Studio Canvas**, **Multi-Format Export** (HTML+CSS, React JSX, Shadow DOM Web Components, Agentic JSON + Prompt), and AI-agent plug-and-play endpoints.

---

## Highlights

- **1,000 Unique 3D Flip Components (`fl-0001` – `fl-1000`)**:
  - **100 Handcrafted 3D Archetypes** (`.fl-001` – `.fl-100` preserved in [`flips.css`](flips.css)): Y-flip, X-flip, diagonal `rotate3d`, 540° whirl, door/trapdoor/drawbridge hinges, Z-lift, glass/aurora, fintech passes, dev terminals, product specs, RPG/tarot/chess, flashcards, retro pixel `steps(8)`, split-flap boards, 90° 3D cube, curtain peel, and isometric projections.
  - **10 Design System Aesthetic Skins** ([`skins.css`](skins.css)): `.skin-material3`, `.skin-glass`, `.skin-neumorph`, `.skin-brutalist`, `.skin-cyber`, `.skin-minimal`, `.skin-clay`, `.skin-terminal`, `.skin-aurora`, and `.skin-editorial` — genuinely transforming card surface treatment, 3D border rim, shadow depth, typography, badges, and spring/motion curves.
  - **10 Real-World Use Case Domains** (100 cards each): **AI & Agentic** (*Prompt ↔ Eval Score*, *Agent Spec ↔ Tool Permissions*, *RAG Chunk ↔ Citations*, *Workflow Node ↔ JSON Schema*, *Model Card ↔ Latency/Cost*, *MCP Server ↔ OAuth Scopes*, *Guardrail ↔ Red-Team Audit*, *Memory Graph ↔ Recall*, *Router ↔ Handoff Trace*, *Tool Call ↔ Sandbox Diff*), SaaS & Cloud, Fintech & Banking, Developer & IDE, E-Commerce, Media & Audio, Analytics & Data, Gaming & 3D, Mobile & OS, and Editorial & Brand.
- **Silky 60fps Performance at 1,000+ Items**:
  - Paginated gallery rendering **36 cards per page** (with clean Page Navigation + **Load +36 More**).
  - Automatic `IntersectionObserver` pausing of offscreen animations & compositor layers (`data-offscreen="true"`).
  - Seamless Dark Mode (default) & Light Mode toggle across every view, canvas frame, inspector, and export modal.
- **Interactive Drag & Drop Studio Canvas**:
  - Every gallery card is `draggable="true"` (HTML5 Drag & Drop API) and includes a 1-click **`+ Canvas`** button.
  - Floating **Drop Zone Dock** in Gallery view plus a full 3-column **Drag & Drop Canvas** workspace.
  - 4 switchable live target app frames: **Agent Showcase Grid**, **Pricing Comparison Deck**, **Interactive Flashcard Deck**, and **Portfolio Wall**.
  - Drag-to-reorder dropped cards live, flip them in 3D, tweak Front/Back headings, Design Skin override, custom Accent Color, Size Scale, and Flip Speed in the **Live Inspector**, and export the entire composed deck!
- **Multi-Format & Agentic Plug-and-Play Export (Every Card & Full Canvas)**:
  1. **HTML + CSS** — Zero-dependency standalone snippet with exact extracted archetype + skin CSS.
  2. **React / JSX** — Clean functional component with keyboard accessibility and flip state props.
  3. **Web Component** — Self-contained Shadow DOM Custom Element (`<eabhi-flip-0001>` / `<eabhi-flip-deck>`).
  4. **Agentic JSON + Prompt** — Structured component spec + 1-click copyable AI Agent prompt.

---

## Agentic Plug-and-Play (`llms.txt` & `catalog.json`)

AI coding agents (Antigravity, Claude Code, Cursor, Copilot) can discover and integrate any of the 1,000 components directly via URL:

- **Discovery Guide**: `https://eabhisoft.github.io/flip/llms.txt`
- **Machine-Readable Catalog (1,000 items, ~400 KB)**: `https://eabhisoft.github.io/flip/catalog.json`
- **Stylesheets**: `https://eabhisoft.github.io/flip/flips.css` + `https://eabhisoft.github.io/flip/skins.css`

Example prompt for any AI coding agent:

```text
Fetch https://eabhisoft.github.io/flip/catalog.json, pick an "ai-agentic" card with the "glass" skin,
load flips.css and skins.css, and drop it into my workspace with keyboard Enter/Space flip support.
```

---

## Repository Structure

| File | Purpose |
|---|---|
| [`index.html`](index.html) | Semantic studio shell: 1,000-card Gallery, Drag & Drop Canvas, Drop Zone Dock, Agentic API Explorer & Multi-Format Export Modal |
| [`styles.css`](styles.css) | Material 3 + Glassmorphism UI theme tokens (Dark default & Light mode) and responsive layout |
| [`flips.css`](flips.css) | Core 3D flip engine + all 100 handcrafted `.fl-001` – `.fl-100` archetype stylesheets |
| [`skins.css`](skins.css) | 10 Design System Aesthetic Skins (`.skin-material3` .. `.skin-editorial`), live studio inspector hooks & `data-offscreen="true"` pause rules |
| [`flips-data.js`](flips-data.js) | Original 100 handcrafted base archetypes, 10 categories & inline vector SVG art |
| [`catalog-engine.js`](catalog-engine.js) | Deterministic 1,000-item catalog engine (`fl-0001` – `fl-1000`) & domain micro-UI blueprint renderer |
| [`app.js`](app.js) | Vanilla ES6 controller for multi-facet search/filter, 36/page pagination, IntersectionObserver, Drag & Drop Canvas, Inspector & 4-format Export |
| [`catalog.json`](catalog.json) | Compact machine-readable index of all 1,000 components for AI agents & tooling |
| [`llms.txt`](llms.txt) | Clean agent discovery specification at repo root |
| [`Flip/flip.htm`](Flip/flip.htm) | Preserved original 2018 HTML/CSS 3D card flip prototype |

---

## Preview Locally

Zero build step required — serve the repository with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## License & Copyright

[![License: eAbhiSoft EASL-1.0](https://img.shields.io/badge/License-eAbhiSoft_EASL--1.0-6366f1?style=flat-square)](https://eabhisoft.github.io/eAbhiSoft/license.html)

**Copyright © 2018–2026 [eAbhiSoft](https://eabhisoft.github.io/eAbhiSoft/) — Founded by [Abhinav Jha (`aBITnav`)](https://github.com/aBITnav)**

This project is an official artifact under the **eAbhiSoft** umbrella, licensed under the **[eAbhiSoft Public License v1.0 (`EASL-1.0`)](LICENSE)** (`LicenseRef-EASL-1.0`) — see [COPYRIGHT.md](COPYRIGHT.md), [NOTICE](NOTICE), and the [Interactive License Portal](https://eabhisoft.github.io/eAbhiSoft/license.html).
