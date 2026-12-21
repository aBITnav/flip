/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Flip Studio — 100 Unique 3D Card Flip Inventory Data
   10 Curated Categories × 10 Bespoke Interactive Cards = 100 Unique Styles
   ========================================================================== */

(function (root) {
  "use strict";

  // Compact reusable inline SVG builders for crisp vector art inside cards
  const svg = {
    chip: `<svg width="30" height="22" viewBox="0 0 30 22" fill="none" aria-hidden="true"><rect x="1" y="1" width="28" height="20" rx="4" fill="rgba(251,191,36,0.28)" stroke="currentColor" stroke-width="1.3"/><path d="M1 8H10M20 8H29M1 14H10M20 14H29M10 1V21M20 1V21" stroke="currentColor" stroke-width="1.1" opacity="0.75"/></svg>`,
    qr: `<svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 2h7v7H2V2zm2 2v3h3V4H4zm11-2h7v7h-7V2zm2 2v3h3V4h-3zM2 15h7v7H2v-7zm2 2v3h3v-3H4zm11-2h2v2h-2v-2zm4 0h3v2h-3v-2zm-4 4h2v3h-2v-3zm4 2h3v1h-3v-1zm-2-4h2v2h-2v-2zm-6-6h2v2h-2v-2zm0 4h2v2h-2v-2zm4-4h2v2h-2v-2z"/></svg>`,
    axisY: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4v24" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><ellipse cx="16" cy="16" rx="12" ry="5" stroke="currentColor" stroke-width="1.6"/><path d="M24 12.5l4 3.5-4 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    axisX: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4 16h24" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><ellipse cx="16" cy="16" rx="5" ry="12" stroke="currentColor" stroke-width="1.6"/><path d="M12.5 8l3.5-4 3.5 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    axisDiag: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 6L26 26" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="16" cy="16" r="10" stroke="currentColor" stroke-width="1.5" opacity="0.6"/><path d="M22 6l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    spark: `<svg width="100%" height="36" viewBox="0 0 220 36" fill="none" aria-hidden="true"><polyline points="2,30 28,24 52,27 78,16 105,20 132,10 162,14 190,6 218,3" stroke="#4ade80" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="218" cy="3" r="3" fill="#4ade80"/></svg>`,
    sun: `<svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="6" fill="#fde047"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8" stroke="#fde047" stroke-width="2" stroke-linecap="round"/></svg>`,
    wave: `<svg width="100%" height="26" viewBox="0 0 220 26" fill="none" aria-hidden="true"><path d="M4 13h6M16 8v10M28 4v18M40 9v8M52 2v22M64 7v12M76 11v4M88 5v16M100 9v8M112 3v20M124 8v10M136 6v14M148 10v6M160 4v18M172 9v8M184 7v12M196 11v4M208 8v10" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.88"/></svg>`,
    barcode: `<svg width="100%" height="26" viewBox="0 0 220 26" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="3" height="22"/><rect x="8" y="2" width="1.5" height="22"/><rect x="13" y="2" width="4" height="22"/><rect x="21" y="2" width="2" height="22"/><rect x="27" y="2" width="5" height="22"/><rect x="36" y="2" width="2" height="22"/><rect x="42" y="2" width="3" height="22"/><rect x="49" y="2" width="1.5" height="22"/><rect x="55" y="2" width="4" height="22"/><rect x="63" y="2" width="2" height="22"/><rect x="69" y="2" width="4" height="22"/><rect x="78" y="2" width="2" height="22"/><rect x="84" y="2" width="5" height="22"/><rect x="93" y="2" width="2" height="22"/><rect x="99" y="2" width="3" height="22"/><rect x="107" y="2" width="1.5" height="22"/><rect x="113" y="2" width="4" height="22"/><rect x="122" y="2" width="2" height="22"/><rect x="128" y="2" width="5" height="22"/><rect x="138" y="2" width="2" height="22"/><rect x="145" y="2" width="3" height="22"/><rect x="153" y="2" width="4" height="22"/><rect x="161" y="2" width="2" height="22"/><rect x="168" y="2" width="3" height="22"/><rect x="176" y="2" width="5" height="22"/><rect x="186" y="2" width="2" height="22"/><rect x="193" y="2" width="3" height="22"/><rect x="201" y="2" width="4" height="22"/><rect x="210" y="2" width="3" height="22"/></svg>`,
    sneaker: `<svg width="64" height="34" viewBox="0 0 64 34" fill="none" aria-hidden="true"><path d="M5 25c0-6 5-12 9-16l8 5c5 2 10 1 15-3l6 6c7 2 16 3 16 8v4H5v-4z" fill="rgba(255,255,255,0.22)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 29h54" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M23 17l5 4M29 15l5 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    floorplan: `<svg width="100%" height="74" viewBox="0 0 220 74" fill="none" aria-hidden="true"><rect x="6" y="6" width="208" height="62" stroke="currentColor" stroke-width="1.6"/><line x1="86" y1="6" x2="86" y2="48" stroke="currentColor" stroke-width="1.4"/><line x1="150" y1="26" x2="150" y2="68" stroke="currentColor" stroke-width="1.4"/><line x1="86" y1="36" x2="132" y2="36" stroke="currentColor" stroke-width="1.4"/><text x="20" y="32" fill="currentColor" font-size="9" font-family="monospace">LIVING 24m²</text><text x="96" y="24" fill="currentColor" font-size="8" font-family="monospace">KITCHEN</text><text x="160" y="48" fill="currentColor" font-size="8" font-family="monospace">SUITE</text></svg>`,
    watch: `<svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true"><circle cx="23" cy="23" r="18" stroke="currentColor" stroke-width="1.8"/><circle cx="23" cy="23" r="14" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/><path d="M23 13v10l7 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23" cy="23" r="2" fill="currentColor"/></svg>`,
    gear: `<svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true"><circle cx="23" cy="23" r="15" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="23" cy="23" r="8" stroke="currentColor" stroke-width="1.5"/><circle cx="23" cy="23" r="2.5" fill="currentColor"/><path d="M23 4v7M23 35v7M4 23h7M35 23h7" stroke="currentColor" stroke-width="1.5"/></svg>`,
    chess: `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="4" stroke="currentColor" stroke-width="1.5"/><rect x="17" y="2" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="47" y="2" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="2" y="17" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="32" y="17" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="17" y="32" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="47" y="32" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="2" y="47" width="15" height="15" fill="rgba(255,255,255,0.18)"/><rect x="32" y="47" width="15" height="15" fill="rgba(255,255,255,0.18)"/><text x="20" y="14" fill="#fbbf24" font-size="13">♛</text><text x="35" y="44" fill="#f8fafc" font-size="13">♞</text><text x="50" y="14" fill="#f87171" font-size="13">♚</text></svg>`,
    chord: `<svg width="78" height="66" viewBox="0 0 78 66" fill="none" aria-hidden="true"><line x1="10" y1="12" x2="68" y2="12" stroke="currentColor" stroke-width="2.5"/><line x1="10" y1="24" x2="68" y2="24" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="10" y1="36" x2="68" y2="36" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="10" y1="48" x2="68" y2="48" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="10" y1="60" x2="68" y2="60" stroke="currentColor" stroke-width="1" opacity="0.6"/><line x1="10" y1="12" x2="10" y2="60" stroke="currentColor" stroke-width="1.2"/><line x1="21.6" y1="12" x2="21.6" y2="60" stroke="currentColor" stroke-width="1.2"/><line x1="33.2" y1="12" x2="33.2" y2="60" stroke="currentColor" stroke-width="1.2"/><line x1="44.8" y1="12" x2="44.8" y2="60" stroke="currentColor" stroke-width="1.2"/><line x1="56.4" y1="12" x2="56.4" y2="60" stroke="currentColor" stroke-width="1.2"/><line x1="68" y1="12" x2="68" y2="60" stroke="currentColor" stroke-width="1.2"/><circle cx="21.6" cy="42" r="4.2" fill="#fb923c"/><circle cx="33.2" cy="30" r="4.2" fill="#fb923c"/><circle cx="56.4" cy="18" r="4.2" fill="#fb923c"/></svg>`,
    cassette: `<svg width="100%" height="46" viewBox="0 0 210 46" fill="none" aria-hidden="true"><rect x="8" y="4" width="194" height="38" rx="6" stroke="currentColor" stroke-width="1.6"/><circle cx="64" cy="23" r="10" stroke="currentColor" stroke-width="1.6"/><circle cx="64" cy="23" r="3.5" fill="currentColor"/><circle cx="146" cy="23" r="10" stroke="currentColor" stroke-width="1.6"/><circle cx="146" cy="23" r="3.5" fill="currentColor"/><rect x="84" y="16" width="42" height="14" rx="2" stroke="currentColor" stroke-width="1.3"/></svg>`,
    dice5: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect x="4" y="4" width="48" height="48" rx="10" stroke="currentColor" stroke-width="2.2"/><circle cx="17" cy="17" r="4" fill="currentColor"/><circle cx="39" cy="17" r="4" fill="currentColor"/><circle cx="28" cy="28" r="4" fill="currentColor"/><circle cx="17" cy="39" r="4" fill="currentColor"/><circle cx="39" cy="39" r="4" fill="currentColor"/></svg>`,
    dice6: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect x="4" y="4" width="48" height="48" rx="10" stroke="currentColor" stroke-width="2.2"/><circle cx="18" cy="15" r="4" fill="currentColor"/><circle cx="38" cy="15" r="4" fill="currentColor"/><circle cx="18" cy="28" r="4" fill="currentColor"/><circle cx="38" cy="28" r="4" fill="currentColor"/><circle cx="18" cy="41" r="4" fill="currentColor"/><circle cx="38" cy="41" r="4" fill="currentColor"/></svg>`,
    cube: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true"><polygon points="18,4 31,11 31,25 18,32 5,25 5,11" stroke="currentColor" stroke-width="1.7" fill="rgba(255,255,255,0.1)"/><path d="M5 11l13 7 13-7M18 18v14" stroke="currentColor" stroke-width="1.7"/></svg>`
  };

  const FLIP_CATEGORIES = [
    { id: "all", name: "All Designs" },
    { id: "directional", name: "Directional & Axis 3D" },
    { id: "glass", name: "Glass & Aurora" },
    { id: "fintech", name: "Fintech & Passes" },
    { id: "developer", name: "Developer & Tech" },
    { id: "commerce", name: "Product & Commerce" },
    { id: "gaming", name: "Gaming & Collectibles" },
    { id: "education", name: "Education & Flashcards" },
    { id: "editorial", name: "Editorial & Media" },
    { id: "tactile", name: "Tactile & Retro" },
    { id: "kinetic", name: "Kinetic & Multi-Stage" }
  ];

  const FLIP_CARDS = [
    /* ======================================================================
       1. DIRECTIONAL & AXIS 3D (fl-001 .. fl-010)
       ====================================================================== */
    {
      id: "fl-001", num: "001", name: "Horizontal Y-Flip", category: "directional",
      kinetic: "rotateY(180deg)", timing: "0.70s · Y-Axis",
      tags: ["horizontal", "y-axis", "classic", "3d", "rotateY"],
      front: `
        <div class="f-top"><span class="f-badge">AXIS · Y</span><span class="f-tag">0° → 180°</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">Classic Y-Rotation</h3><p class="f-sub">Balanced horizontal flip on a 1000px perspective plane.</p></div>
          <div class="f-icon-box">${svg.axisY}</div>
        </div>
        <div class="f-foot"><span>cubic-bezier(0.22, 1, 0.36, 1)</span><span>FRONT</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">REVERSED</span><span class="f-tag">180° Y</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Perspective</span><strong>1000px</strong></div>
          <div class="f-kv"><span>Transform</span><strong>rotateY(180°)</strong></div>
          <div class="f-kv"><span>Origin</span><strong>50% 50%</strong></div>
          <div class="f-kv"><span>Backface</span><strong>hidden</strong></div>
        </div>
        <div class="f-foot"><span>Pure CSS preserve-3d</span><span>BACK</span></div>`
    },
    {
      id: "fl-002", num: "002", name: "Vertical X-Flip", category: "directional",
      kinetic: "rotateX(180deg)", timing: "0.72s · X-Axis",
      tags: ["vertical", "x-axis", "pitch", "rotateX"],
      front: `
        <div class="f-top"><span class="f-badge">AXIS · X</span><span class="f-tag">PITCH 180°</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">Vertical Pitch Flip</h3><p class="f-sub">Over-the-top somersault rotation around the horizontal X-axis.</p></div>
          <div class="f-icon-box">${svg.axisX}</div>
        </div>
        <div class="f-foot"><span>perspective: 950px</span><span>FLIP UP</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">X-MATRIX</span><span class="f-tag">UPRIGHT</span></div>
        <div class="f-code">.fl-card { transform: rotateX(180deg); }\n.fl-back { transform: rotateX(180deg); }</div>
        <div class="f-foot"><span>Zero upside-down mirroring</span><span>BACK</span></div>`
    },
    {
      id: "fl-003", num: "003", name: "Diagonal Axis Flip", category: "directional",
      kinetic: "rotate3d(1,1,0)", timing: "0.85s · Diagonal",
      tags: ["diagonal", "vector", "rotate3d", "skew"],
      front: `
        <div class="f-top"><span class="f-badge">VECTOR (1,1,0)</span><span class="f-tag">45° AXIS</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">Diagonal 3D Vector</h3><p class="f-sub">Spins smoothly along the 45° diagonal vector using rotate3d.</p></div>
          <div class="f-icon-box">${svg.axisDiag}</div>
        </div>
        <div class="f-foot"><span>rotate3d(1, 1, 0, 180deg)</span><span>DIAGONAL</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SELF-INVERSE</span><span class="f-tag">R² = I</span></div>
        <p class="f-sub">Applying the exact same <code>rotate3d(1,1,0,180deg)</code> to the back face guarantees an upright, legible reverse plane.</p>
        <div class="f-foot"><span>Perspective: 1100px</span><span>BACK</span></div>`
    },
    {
      id: "fl-004", num: "004", name: "Reverse Spin", category: "directional",
      kinetic: "rotateY(-180deg)", timing: "0.76s · Counter-CW",
      tags: ["reverse", "counterclockwise", "negative", "rotateY"],
      front: `
        <div class="f-top"><span class="f-badge">COUNTER-CW</span><span class="f-tag">-180° Y</span></div>
        <div class="f-stack"><h3 class="f-title">Reverse Spin Reveal</h3><p class="f-sub">Rotates backward counter-clockwise for distinct directional cadence.</p></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Angle</span><strong>-180 deg</strong></div>
          <div class="f-kv"><span>Ease</span><strong>cubic-out</strong></div>
        </div>`,
      back: `
        <div class="f-top"><span class="f-badge">MIRROR SAFE</span><span class="f-tag">NET 0°</span></div>
        <p class="f-sub">Negative rotation pairs cleanly with <code>+180deg</code> back orientation so text snaps upright.</p>
        <div class="f-foot"><span>transform: rotateY(-180deg)</span><span>BACK</span></div>`
    },
    {
      id: "fl-005", num: "005", name: "Double 540° Spin", category: "directional",
      kinetic: "rotateY(540deg)", timing: "1.15s · 1.5 Turns",
      tags: ["double", "540", "spin", "whirl", "dramatic"],
      front: `
        <div class="f-top"><span class="f-badge">1.5× ROTATION</span><span class="f-tag">540° SPIN</span></div>
        <div class="f-stack"><h3 class="f-lg">540° Whirl</h3><p class="f-sub">Full 360° flourish plus 180° landing with exponential deceleration.</p></div>
        <div class="f-foot"><span>Duration: 1.15s</span><span>HIGH ENERGY</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">LANDED · 540°</span><span class="f-tag">MOD 360 = 180</span></div>
        <div class="f-grid3">
          <div class="f-kv"><span>Turns</span><strong>1.5×</strong></div>
          <div class="f-kv"><span>FOV</span><strong>1200px</strong></div>
          <div class="f-kv"><span>Curve</span><strong>Expo Out</strong></div>
        </div>
        <div class="f-foot"><span>Ideal for reveal badges &amp; awards</span><span>BACK</span></div>`
    },
    {
      id: "fl-006", num: "006", name: "Left Door Hinge", category: "directional",
      kinetic: "hinge-left", timing: "0.88s · Left Pivot",
      tags: ["door", "hinge", "left", "book", "pivot"],
      front: `
        <div class="f-top"><span class="f-badge">HINGE · LEFT</span><span class="f-tag">ORIGIN 0%</span></div>
        <div class="f-stack"><h3 class="f-title">Anchored Door Swing</h3><p class="f-sub">Pivots cleanly around the left spine while translating to stay framed.</p></div>
        <div class="f-foot"><span>transform-origin: left center</span><span>OPEN →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">IN-PLACE HINGE</span><span class="f-tag">100% WIDTH</span></div>
        <div class="f-code">transform-origin: left center;\ntransform: translateX(100%) rotateY(-180deg);</div>
        <div class="f-foot"><span>Zero layout overflow</span><span>OPENED</span></div>`
    },
    {
      id: "fl-007", num: "007", name: "Top Trapdoor Hinge", category: "directional",
      kinetic: "hinge-top", timing: "0.85s · Top Pivot",
      tags: ["trapdoor", "top", "hinge", "hatch", "rotateX"],
      front: `
        <div class="f-top"><span class="f-badge">HINGE · TOP</span><span class="f-tag">TRAPDOOR</span></div>
        <div class="f-stack"><h3 class="f-title">Overhead Hatch Flip</h3><p class="f-sub">Anchored at the upper bezel and drops down smoothly around X.</p></div>
        <div class="f-foot"><span>origin: center top</span><span>RELEASE ↓</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">HATCH OPEN</span><span class="f-tag">translateY 100%</span></div>
        <div class="f-code">transform-origin: center top;\ntransform: translateY(100%) rotateX(-180deg);</div>
        <div class="f-foot"><span>Stays locked inside tile bounds</span><span>BACK</span></div>`
    },
    {
      id: "fl-008", num: "008", name: "Bottom Drawbridge", category: "directional",
      kinetic: "hinge-bottom", timing: "0.88s · Bottom Pivot",
      tags: ["drawbridge", "bottom", "hinge", "lower"],
      front: `
        <div class="f-top"><span class="f-badge">HINGE · BOTTOM</span><span class="f-tag">DRAWBRIDGE</span></div>
        <div class="f-stack"><h3 class="f-title">Base Pivot Bridge</h3><p class="f-sub">Lifts upward from the bottom edge like a mechanical deck panel.</p></div>
        <div class="f-foot"><span>origin: center bottom</span><span>LIFT ↑</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">DECK LOWERED</span><span class="f-tag">translateY -100%</span></div>
        <div class="f-code">transform-origin: center bottom;\ntransform: translateY(-100%) rotateX(180deg);</div>
        <div class="f-foot"><span>Smooth 1100px perspective</span><span>BACK</span></div>`
    },
    {
      id: "fl-009", num: "009", name: "Depth Z-Lift Flip", category: "directional",
      kinetic: "translateZ(+46px)", timing: "0.80s · Z-Elevation",
      tags: ["depth", "z-lift", "elevation", "float", "shadow"],
      front: `
        <div class="f-top"><span class="f-badge">Z-ELEVATION</span><span class="f-tag">+46px Z</span></div>
        <div class="f-stack"><h3 class="f-title">Spatial Z-Lift Flip</h3><p class="f-sub">Rises toward the viewer along the Z-axis as it rotates into focus.</p></div>
        <div class="f-foot"><span>translateZ(46px) rotateY(180deg)</span><span>LIFT</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ELEVATED</span><span class="f-tag">DEPTH LAYER</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Z-Offset</span><strong>+46px</strong></div>
          <div class="f-kv"><span>Camera</span><strong>900px</strong></div>
        </div>
        <div class="f-foot"><span>Deepened ambient cyan glow</span><span>BACK</span></div>`
    },
    {
      id: "fl-010", num: "010", name: "Corner Pivot Flip", category: "directional",
      kinetic: "rotate3d(1,-1,0)", timing: "0.90s · Off-Center",
      tags: ["corner", "pivot", "asymmetric", "rotate3d"],
      front: `
        <div class="f-top"><span class="f-badge">OFF-CENTER</span><span class="f-tag">42% · 42%</span></div>
        <div class="f-stack"><h3 class="f-title">Asymmetric Corner Pivot</h3><p class="f-sub">Shifts the transform origin toward the corner for an organic toss feel.</p></div>
        <div class="f-foot"><span>rotate3d(1, -1, 0, 180deg)</span><span>PIVOT</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">PIVOTED</span><span class="f-tag">ANTI-DIAG</span></div>
        <p class="f-sub">Combines an offset origin <code>42% 42%</code> with a subtle spring overshoot curve <code>(0.34, 1.35, 0.64, 1)</code>.</p>
        <div class="f-foot"><span>Upright reverse projection</span><span>BACK</span></div>`
    },

    /* ======================================================================
       2. GLASS & AURORA (fl-011 .. fl-020)
       ====================================================================== */
    {
      id: "fl-011", num: "011", name: "Frosted Glass Card", category: "glass",
      kinetic: "backdrop-blur", timing: "0.78s · Frosted Y",
      tags: ["frosted", "glassmorphism", "blur", "translucent"],
      front: `
        <div class="f-top"><span class="f-badge">GLASSMORPHISM</span><span class="f-tag">BLUR 18px</span></div>
        <div class="f-stack"><h3 class="f-title">Frosted Acrylic Surface</h3><p class="f-sub">Translucent specular rim highlight with layered backdrop blur.</p></div>
        <div class="f-foot"><span>rgba(255,255,255,0.20)</span><span>FROSTED</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SPECULAR BACK</span><span class="f-tag">INDIGO TINT</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Blur</span><strong>20px</strong></div>
          <div class="f-kv"><span>Border</span><strong>1px rim</strong></div>
          <div class="f-kv"><span>Specular</span><strong>inset 1px</strong></div>
          <div class="f-kv"><span>Opacity</span><strong>32% tint</strong></div>
        </div>
        <div class="f-foot"><span>Adapts to Dark &amp; Light themes</span><span>GLASS</span></div>`
    },
    {
      id: "fl-012", num: "012", name: "Aurora Mesh Flip", category: "glass",
      kinetic: "mesh + Z-lift", timing: "0.85s · Reverse Y",
      tags: ["aurora", "mesh", "gradient", "northern lights"],
      front: `
        <div class="f-top"><span class="f-badge">AURORA MESH</span><span class="f-tag">68°N · ARCTIC</span></div>
        <div class="f-stack"><h3 class="f-lg">Borealis UI</h3><p class="f-sub">Multi-stop radial gradient mesh blending teal, indigo, and rose.</p></div>
        <div class="f-foot"><span>3-Point CSS Mesh · 0 Images</span><span>MESH</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">COLOR STOPS</span><span class="f-tag">CSS RADIAL</span></div>
        <div class="f-chips"><span class="f-chip">#2DD4BF</span><span class="f-chip">#818CF8</span><span class="f-chip">#F472B6</span><span class="f-chip">#0F172A</span></div>
        <p class="f-sub">Reverses at -180° with +16px Z-float for liquid depth.</p>
        <div class="f-foot"><span>Zero SVG filter overhead</span><span>AURORA</span></div>`
    },
    {
      id: "fl-013", num: "013", name: "Prism Iridescent", category: "glass",
      kinetic: "prism X-flip", timing: "0.82s · Spring X",
      tags: ["prism", "iridescent", "rainbow", "chromatic"],
      front: `
        <div class="f-top"><span class="f-badge">PRISM · 400nm</span><span class="f-tag">CHROMATIC</span></div>
        <div class="f-stack"><h3 class="f-title">Spectral Refraction</h3><p class="f-sub">High-chroma spectrum sheen flipping vertically into ultraviolet night.</p></div>
        <div class="f-foot"><span>125° 4-Stop Dispersion</span><span>PRISM</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ULTRAVIOLET</span><span class="f-tag">DARK MODE</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Index</span><strong>n = 1.52</strong></div>
          <div class="f-kv"><span>Shift</span><strong>+180° X</strong></div>
        </div>
        <div class="f-foot"><span>High-contrast reverse face</span><span>BACK</span></div>`
    },
    {
      id: "fl-014", num: "014", name: "Smoked Obsidian", category: "glass",
      kinetic: "obsidian Y", timing: "0.78s · Matte Dark",
      tags: ["obsidian", "dark", "stealth", "monochrome", "smoked"],
      front: `
        <div class="f-top"><span class="f-badge">OBSIDIAN</span><span class="f-tag">STEALTH</span></div>
        <div class="f-stack"><h3 class="f-title">Smoked Carbon Glass</h3><p class="f-sub">Minimalist architectural dark surface with crisp top-edge bevel.</p></div>
        <div class="f-foot"><span>#09090B · #27272A</span><span>MATTE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SPEC SHEET</span><span class="f-tag">GRADE A</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Finish</span><strong>Anodized Smoke</strong></div>
          <div class="f-list-item"><span>Contrast Ratio</span><strong>14.8 : 1</strong></div>
          <div class="f-list-item"><span>Bevel</span><strong>1px Specular</strong></div>
        </div>
        <div class="f-foot"><span>Ultra-low visual noise</span><span>BACK</span></div>`
    },
    {
      id: "fl-015", num: "015", name: "Crystal Ice", category: "glass",
      kinetic: "crystal diag", timing: "0.80s · Diagonal",
      tags: ["crystal", "ice", "glacial", "frosted", "blue"],
      front: `
        <div class="f-top"><span class="f-badge">GLACIAL · 0°C</span><span class="f-tag">CRISP</span></div>
        <div class="f-stack"><h3 class="f-title">Crystalline Frost</h3><p class="f-sub">Bright Arctic surface with luminous inner white glow and diagonal flip.</p></div>
        <div class="f-foot"><span>inset 0 0 24px #FFF</span><span>ICE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">DEEP FJORD</span><span class="f-tag">-12°C</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Clarity</span><strong>98.4%</strong></div>
          <div class="f-kv"><span>Axis</span><strong>(1,1,0)</strong></div>
        </div>
        <div class="f-foot"><span>Transitions from ice to abyssal blue</span><span>BACK</span></div>`
    },
    {
      id: "fl-016", num: "016", name: "Liquid Neon Edge", category: "glass",
      kinetic: "neon spring", timing: "0.74s · Cyber Y",
      tags: ["neon", "cyberpunk", "glow", "cyan", "magenta"],
      front: `
        <div class="f-top"><span class="f-badge">NEON · CYAN</span><span class="f-tag">240V</span></div>
        <div class="f-stack"><h3 class="f-title">Liquid Plasma Rim</h3><p class="f-sub">Dual inner + outer neon tube luminescence flipping cyan to magenta.</p></div>
        <div class="f-foot"><span>#22D3EE → #E879F9</span><span>LIVE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">NEON · MAGENTA</span><span class="f-tag">OVERDRIVE</span></div>
        <div class="f-code">border: 2px solid #e879f9;\nbox-shadow: 0 0 22px #e879f966;</div>
        <div class="f-foot"><span>Spring bounce landing</span><span>ACTIVE</span></div>`
    },
    {
      id: "fl-017", num: "017", name: "Holographic Foil", category: "glass",
      kinetic: "holo Z-lift", timing: "0.90s · Foil Y",
      tags: ["holographic", "foil", "iridescent", "shimmer"],
      front: `
        <div class="f-top"><span class="f-badge">HOLOFOIL</span><span class="f-tag">EDITION 01</span></div>
        <div class="f-stack"><h3 class="f-title">Security Micro-Foil</h3><p class="f-sub">Repeating 115° specular diffraction stripes over a deep cosmic wash.</p></div>
        <div class="f-foot"><span>Verified Authentic</span><span>HOLO</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CERTIFICATE</span><span class="f-tag">#HF-9021</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Angle</span><strong>±115°</strong></div>
          <div class="f-kv"><span>Z-Lift</span><strong>+20px</strong></div>
        </div>
        <div class="f-foot"><span>Pure CSS repeating-linear-gradient</span><span>BACK</span></div>`
    },
    {
      id: "fl-018", num: "018", name: "Translucent ID Badge", category: "glass",
      kinetic: "lanyard Y", timing: "0.84s · Top-Anchor",
      tags: ["badge", "id", "lanyard", "conference", "pass"],
      front: `
        <div class="f-top"><span class="f-badge">ALL ACCESS</span><span class="f-tag">DEVCONF 26</span></div>
        <div class="f-stack"><h3 class="f-title">Maya Lin</h3><p class="f-sub">Staff Systems Designer · Keynote Speaker</p></div>
        <div class="f-foot"><span><span class="f-dot"></span> Verified Attendee</span><span>ID #4089</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SECURITY</span><span class="f-tag">ZONE A + B</span></div>
        <div class="f-row">
          <div class="f-stack"><span class="f-sub">Scan at Stage 1 &amp; Speaker Lounge.</span><strong class="f-mono">VALID DEC 12–15</strong></div>
          <div>${svg.qr}</div>
        </div>
        <div class="f-foot"><span>San Francisco, CA</span><span>RETURN IF FOUND</span></div>`
    },
    {
      id: "fl-019", num: "019", name: "Frosted Weather Flip", category: "glass",
      kinetic: "forecast -X", timing: "0.76s · Weather X",
      tags: ["weather", "forecast", "temperature", "frosted"],
      front: `
        <div class="f-top"><span class="f-badge">SAN FRANCISCO</span><span class="f-tag">NOW</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-lg">22°C</h3><p class="f-sub">Partly Sunny · H:24° L:15°</p></div>
          <div>${svg.sun}</div>
        </div>
        <div class="f-foot"><span>UV Index 5 · Wind 12 km/h</span><span>7-DAY →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">OUTLOOK</span><span class="f-tag">TONIGHT · 16°C</span></div>
        <div class="f-grid3">
          <div class="f-kv"><span>Thu</span><strong>21°C</strong></div>
          <div class="f-kv"><span>Fri</span><strong>19°C</strong></div>
          <div class="f-kv"><span>Sat</span><strong>23°C</strong></div>
        </div>
        <div class="f-foot"><span>Humidity 58% · Dew 12°</span><span>CLEAR</span></div>`
    },
    {
      id: "fl-020", num: "020", name: "Bioluminescent Glow", category: "glass",
      kinetic: "bio-scale Y", timing: "0.88s · Deep Glow",
      tags: ["bioluminescent", "emerald", "glow", "deep sea"],
      front: `
        <div class="f-top"><span class="f-badge">ABYSSAL · 800m</span><span class="f-tag">510nm</span></div>
        <div class="f-stack"><h3 class="f-title">Bioluminescent Pulse</h3><p class="f-sub">Deep-ocean emerald aura emerging from pitch-black obsidian.</p></div>
        <div class="f-foot"><span>scale(1.02) + rotateY(180°)</span><span>GLOW</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">EMISSION</span><span class="f-tag">LUCIFERIN</span></div>
        <div class="f-stack">
          <div class="f-row"><span class="f-sub">Luminance</span><strong class="f-mono">94%</strong></div>
          <div class="f-bar" style="color:#34d399"><span class="f-bar-fill" style="width:94%"></span></div>
        </div>
        <div class="f-foot"><span>Organic radial field illumination</span><span>BACK</span></div>`
    },

    /* ======================================================================
       3. FINTECH & PASSES (fl-021 .. fl-030)
       ====================================================================== */
    {
      id: "fl-021", num: "021", name: "Titanium Metal Card", category: "fintech",
      kinetic: "metal Y-flip", timing: "0.82s · Brushed",
      tags: ["titanium", "credit card", "metal", "banking", "fintech"],
      front: `
        <div class="f-top"><span class="f-badge">TITANIUM</span>${svg.chip}</div>
        <div class="f-stack"><span class="f-num">4921 •••• •••• 8842</span><span class="f-sub">ABHINAV JHA · MEMBER SINCE 21</span></div>
        <div class="f-foot"><span>NO FX FEES · WORLD ELITE</span><span>VISA</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">MAGSTRIPE · EMV</span><span class="f-tag">24/7 CONCIERGE</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Valid Thru</span><strong>09 / 29</strong></div>
          <div class="f-kv"><span>Security CVV</span><strong>742</strong></div>
        </div>
        <div class="f-foot"><span>Laser-etched brushed alloy</span><span>AUTHORIZED</span></div>`
    },
    {
      id: "fl-022", num: "022", name: "Crypto Vault Card", category: "fintech",
      kinetic: "vault -Y", timing: "0.78s · Reverse Y",
      tags: ["crypto", "vault", "hardware wallet", "web3", "cold storage"],
      front: `
        <div class="f-top"><span class="f-badge">COLD VAULT</span><span class="f-tag">MULTISIG 2/3</span></div>
        <div class="f-stack"><h3 class="f-lg">4.285 BTC</h3><p class="f-sub">bc1q9x...7k4m · Air-Gapped Hardware Key</p></div>
        <div class="f-foot"><span><span class="f-dot"></span> NFC Tap Ready</span><span>VAULT #04</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">KEY FINGERPRINT</span><span class="f-tag">BIP-39</span></div>
        <div class="f-code">SHA-256: 9f86d081884c7d65\nDerivation: m/84'/0'/0'/0/0</div>
        <div class="f-foot"><span>Never share recovery phrase</span><span>SEALED</span></div>`
    },
    {
      id: "fl-023", num: "023", name: "Virtual Debit CVV Reveal", category: "fintech",
      kinetic: "cvv reveal Y", timing: "0.68s · Snappy Y",
      tags: ["debit", "virtual card", "cvv", "payment", "reveal"],
      front: `
        <div class="f-top"><span class="f-badge">VIRTUAL DEBIT</span><span class="f-tag">SINGLE-USE</span></div>
        <div class="f-stack"><span class="f-num">5391 2048 7710 0419</span><span class="f-sub">Limit: $500.00 · Auto-locks in 24h</span></div>
        <div class="f-foot"><span>Flip to reveal dynamic CVV</span><span>PROTECTED</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">DYNAMIC CVV</span><span class="f-tag">ROTATES 60m</span></div>
        <div class="f-grid3">
          <div class="f-kv"><span>CVV2</span><strong>839</strong></div>
          <div class="f-kv"><span>EXP</span><strong>11/28</strong></div>
          <div class="f-kv"><span>ZIP</span><strong>94107</strong></div>
        </div>
        <div class="f-foot"><span>Instant freeze enabled</span><span>ACTIVE</span></div>`
    },
    {
      id: "fl-024", num: "024", name: "Boarding Pass Flip", category: "fintech",
      kinetic: "pass hinge-L", timing: "0.84s · Left Hinge",
      tags: ["boarding pass", "flight", "airline", "ticket", "travel"],
      front: `
        <div class="f-top"><strong class="f-mono" style="font-size:11px">PACIFIC AIR · PA 402</strong><span class="f-tag">GATE B18</span></div>
        <div class="f-row" style="margin-top:6px">
          <div><div class="f-lg">SFO</div><span class="f-sub">10:45 AM</span></div>
          <span class="f-mono" style="font-size:16px">✈</span>
          <div style="text-align:right"><div class="f-lg">HND</div><span class="f-sub">03:10 PM +1</span></div>
        </div>
        <div class="f-grid3">
          <div class="f-kv"><span>Seat</span><strong>14A</strong></div>
          <div class="f-kv"><span>Zone</span><strong>Group 1</strong></div>
          <div class="f-kv"><span>Class</span><strong>Business</strong></div>
        </div>`,
      back: `
        <div class="f-top"><span class="f-badge">E-TICKET</span><span class="f-tag">PNR · K8M4QX</span></div>
        <div class="f-stack">${svg.barcode}<span class="f-sub" style="text-align:center">016-2490817263 · TSA PreCheck</span></div>
        <div class="f-foot"><span>Boarding closes 15m prior</span><span>BON VOYAGE</span></div>`
    },
    {
      id: "fl-025", num: "025", name: "VIP Loyalty Card", category: "fintech",
      kinetic: "gold spring Y", timing: "0.85s · Spring Y",
      tags: ["vip", "loyalty", "gold", "membership", "rewards"],
      front: `
        <div class="f-top"><span class="f-badge">GOLD RESERVE</span><span class="f-tag">TIER IV</span></div>
        <div class="f-stack"><h3 class="f-lg">48,250 PTS</h3><p class="f-sub">Priority Lounge · 3× Dining Multiplier</p></div>
        <div class="f-foot"><span>Member #VIP-90412</span><span>ELITE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">REWARDS</span><span class="f-tag">REDEEMABLE</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Suite Upgrade</span><strong>15,000 pts</strong></div>
          <div class="f-list-item"><span>Flight Credit $250</span><strong>22,000 pts</strong></div>
          <div class="f-list-item"><span>Private Transfer</span><strong>8,500 pts</strong></div>
        </div>
        <div class="f-foot"><span>Points never expire</span><span>CONCIERGE</span></div>`
    },
    {
      id: "fl-026", num: "026", name: "Receipt Summary", category: "fintech",
      kinetic: "receipt X", timing: "0.74s · X-Flip",
      tags: ["receipt", "pos", "invoice", "commerce", "summary"],
      front: `
        <div class="f-top"><span class="f-badge">PAID · #4821</span><span class="f-tag">DEC 13</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Matcha Cortado</span><strong>$5.50</strong></div>
          <div class="f-list-item"><span>Almond Croissant</span><strong>$4.75</strong></div>
          <div class="f-list-item"><span>Tax (8.625%)</span><strong>$0.88</strong></div>
        </div>
        <div class="f-foot"><strong>TOTAL PAID</strong><strong>$11.13</strong></div>`,
      back: `
        <div class="f-top"><span class="f-badge">AUDIT LOG</span><span class="f-tag">APPLE PAY</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Auth Code</span><strong>09481A</strong></div>
          <div class="f-kv"><span>Card</span><strong>•••• 8842</strong></div>
        </div>
        <div class="f-foot"><span>Digital copy emailed</span><span>VERIFIED</span></div>`
    },
    {
      id: "fl-027", num: "027", name: "Stock Ticker Flip", category: "fintech",
      kinetic: "ticker -X", timing: "0.65s · Fast -X",
      tags: ["stock", "ticker", "trading", "finance", "chart"],
      front: `
        <div class="f-top"><span class="f-badge">NASDAQ · NVDA</span><span class="f-tag">+4.82% ▲</span></div>
        <div class="f-row"><h3 class="f-lg">$148.62</h3><span class="f-mono" style="font-size:11px;color:#4ade80">+$6.84</span></div>
        <div>${svg.spark}</div>
        <div class="f-foot"><span>Vol 48.2M · Mkt Cap $3.6T</span><span>LIVE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">FUNDAMENTALS</span><span class="f-tag">Q4 FY26</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>52W High</span><strong>$152.89</strong></div>
          <div class="f-kv"><span>52W Low</span><strong>$86.62</strong></div>
          <div class="f-kv"><span>P/E Ratio</span><strong>46.4×</strong></div>
          <div class="f-kv"><span>EPS</span><strong>$3.20</strong></div>
        </div>
        <div class="f-foot"><span>Informational demo data</span><span>STATS</span></div>`
    },
    {
      id: "fl-028", num: "028", name: "SaaS Tier Flip", category: "fintech",
      kinetic: "plan Y-flip", timing: "0.78s · Smooth Y",
      tags: ["saas", "pricing", "subscription", "tier", "enterprise"],
      front: `
        <div class="f-top"><span class="f-badge">PRO TEAM</span><span class="f-tag">POPULAR</span></div>
        <div class="f-stack"><h3 class="f-lg">$29<span style="font-size:12px;font-weight:500">/seat</span></h3><p class="f-sub">Unlimited workspaces, SSO, audit trails, and priority support.</p></div>
        <div class="f-foot"><span>Flip for SLA &amp; quotas</span><span>COMPARE →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">QUOTAS</span><span class="f-tag">99.99% SLA</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>API Requests</span><strong>10M / mo</strong></div>
          <div class="f-list-item"><span>Log Retention</span><strong>365 Days</strong></div>
          <div class="f-list-item"><span>Dedicated Support</span><strong>&lt; 2h Response</strong></div>
        </div>
        <div class="f-foot"><span>SOC2 Type II Certified</span><span>ENTERPRISE</span></div>`
    },
    {
      id: "fl-029", num: "029", name: "Invoice Card", category: "fintech",
      kinetic: "invoice -Y", timing: "0.76s · Reverse Y",
      tags: ["invoice", "billing", "net30", "finance", "paid"],
      front: `
        <div class="f-top"><span class="f-badge">INV-2026-089</span><span class="f-tag">DUE NET 15</span></div>
        <div class="f-stack"><h3 class="f-lg">$4,800.00</h3><p class="f-sub">Design System Architecture · Milestone 2</p></div>
        <div class="f-foot"><span>Client: Northstar Labs</span><span>WIRE / ACH</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SETTLED</span><span class="f-tag">PAID IN FULL</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Method</span><strong>ACH Direct</strong></div>
          <div class="f-kv"><span>Ref ID</span><strong>TX-77401</strong></div>
        </div>
        <div class="f-foot"><span>Tax ID: 84-2910482</span><span>RECEIPT OK</span></div>`
    },
    {
      id: "fl-030", num: "030", name: "Gift Card Unwrap", category: "fintech",
      kinetic: "unwrap diag", timing: "0.88s · Spring Diag",
      tags: ["gift card", "voucher", "unwrap", "promo", "present"],
      front: `
        <div class="f-top"><span class="f-badge">GIFT VOUCHER</span><span class="f-tag">★ SPECIAL</span></div>
        <div class="f-stack"><h3 class="f-lg">$150.00</h3><p class="f-sub">“Enjoy your next creative upgrade!” — From Alex</p></div>
        <div class="f-foot"><span>Flip to unwrap claim code</span><span>UNWRAP ✦</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CLAIM CODE</span><span class="f-tag">NO EXPIRY</span></div>
        <div class="f-code" style="text-align:center;font-size:13px;letter-spacing:0.12em">FLIP-94K2-M8X7-2026</div>
        <div class="f-foot"><span>Redeemable online &amp; in-app</span><span>READY</span></div>`
    },

    /* ======================================================================
       4. DEVELOPER & TECH (fl-031 .. fl-040)
       ====================================================================== */
    {
      id: "fl-031", num: "031", name: "GitHub Profile Badge", category: "developer",
      kinetic: "profile Y", timing: "0.72s · Y-Axis",
      tags: ["github", "developer", "profile", "open source", "stats"],
      front: `
        <div class="f-top"><span class="f-badge">@aBITnav</span><span class="f-tag">PRO</span></div>
        <div class="f-stack"><h3 class="f-title">Abhinav Jha</h3><p class="f-sub">Building interactive UI systems, developer tools &amp; fast web apps.</p></div>
        <div class="f-grid3">
          <div class="f-kv"><span>Repos</span><strong>64</strong></div>
          <div class="f-kv"><span>Stars</span><strong>1.2k</strong></div>
          <div class="f-kv"><span>Streak</span><strong>42d</strong></div>
        </div>`,
      back: `
        <div class="f-top"><span class="f-badge">TOP LANGUAGES</span><span class="f-tag">2026</span></div>
        <div class="f-stack" style="gap:6px">
          <div class="f-row"><span class="f-mono" style="font-size:10px">TypeScript</span><span class="f-mono" style="font-size:10px">48%</span></div>
          <div class="f-bar" style="color:#38bdf8"><span class="f-bar-fill" style="width:48%"></span></div>
          <div class="f-row"><span class="f-mono" style="font-size:10px">CSS / WebGL</span><span class="f-mono" style="font-size:10px">32%</span></div>
          <div class="f-bar" style="color:#a855f7"><span class="f-bar-fill" style="width:32%"></span></div>
        </div>
        <div class="f-foot"><span>github.com/aBITnav</span><span>OPEN SOURCE</span></div>`
    },
    {
      id: "fl-032", num: "032", name: "Terminal Bio Flip", category: "developer",
      kinetic: "tty X-flip", timing: "0.68s · Terminal X",
      tags: ["terminal", "cli", "bash", "shell", "bio"],
      front: `
        <div class="f-top"><span class="f-badge">zsh · ~/dev</span><span class="f-tag">● ● ●</span></div>
        <div class="f-code">$ whoami\nabhinav · systems_ui_eng\n$ uptime\n99.98% caffeine-powered</div>
        <div class="f-foot"><span>exit 0</span><span>$ flip --info</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">STDOUT</span><span class="f-tag">PID 4096</span></div>
        <div class="f-code">focus: ["3D CSS", "Design Systems",\n        "Zero-Build Web Apps"]\nlocation: "Earth / UTC-8"</div>
        <div class="f-foot"><span>0.4ms execution</span><span>EOF</span></div>`
    },
    {
      id: "fl-033", num: "033", name: "Tech Stack Matrix", category: "developer",
      kinetic: "matrix -Y", timing: "0.80s · Reverse Y",
      tags: ["tech stack", "skills", "frontend", "backend", "matrix"],
      front: `
        <div class="f-top"><span class="f-badge">STACK MATRIX</span><span class="f-tag">FULL-STACK</span></div>
        <div class="f-chips">
          <span class="f-chip">TypeScript</span><span class="f-chip">CSS 3D</span><span class="f-chip">Rust</span>
          <span class="f-chip">Postgres</span><span class="f-chip">WebGPU</span><span class="f-chip">Go</span>
        </div>
        <div class="f-foot"><span>Flip for architecture depth</span><span>6 CORE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">PROFICIENCY</span><span class="f-tag">PRODUCTION</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>UI Engineering</span><strong>Principal</strong></div>
          <div class="f-list-item"><span>Distributed APIs</span><strong>Senior</strong></div>
          <div class="f-list-item"><span>Performance / A11y</span><strong>Core</strong></div>
        </div>
        <div class="f-foot"><span>Zero-dependency enthusiast</span><span>VERIFIED</span></div>`
    },
    {
      id: "fl-034", num: "034", name: "API Key Reveal", category: "developer",
      kinetic: "secret -X", timing: "0.66s · Spring -X",
      tags: ["api key", "token", "secret", "auth", "security"],
      front: `
        <div class="f-top"><span class="f-badge">PROD TOKEN</span><span class="f-tag">READ + WRITE</span></div>
        <div class="f-code">sk_live_••••••••••••••••••••9a4f</div>
        <div class="f-foot"><span>Last rotated 12d ago</span><span>REVEAL KEY</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SCOPED KEY</span><span class="f-tag">TLS 1.3</span></div>
        <div class="f-code">sk_demo_7f92c810e4b629a4f\nRate Limit: 2,500 req/min</div>
        <div class="f-foot"><span>Demo key only · Safe to share</span><span>ACTIVE</span></div>`
    },
    {
      id: "fl-035", num: "035", name: "Code → Output Flip", category: "developer",
      kinetic: "eval Y-flip", timing: "0.74s · Code Y",
      tags: ["code", "output", "javascript", "snippet", "eval"],
      front: `
        <div class="f-top"><span class="f-badge">INPUT · ES6</span><span class="f-tag">RUN ▶</span></div>
        <div class="f-code">[1, 2, 3, 4]\n  .filter(n => n % 2 === 0)\n  .map(n => n ** 3);</div>
        <div class="f-foot"><span>Flip to evaluate expression</span><span>JS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">OUTPUT</span><span class="f-tag">0.02ms</span></div>
        <div class="f-code">// Result:\n[ 8, 64 ]\n// length: 2 · pure function</div>
        <div class="f-foot"><span>Zero side effects</span><span>PASS ✓</span></div>`
    },
    {
      id: "fl-036", num: "036", name: "System Architecture Card", category: "developer",
      kinetic: "arch Z-lift", timing: "0.85s · Z-Depth",
      tags: ["architecture", "cloud", "system design", "cdn", "edge"],
      front: `
        <div class="f-top"><span class="f-badge">EDGE TOPOLOGY</span><span class="f-tag">P99 18ms</span></div>
        <div class="f-code">[Client] ──▶ [CDN Edge]\n               │\n      [Worker] ┴▶ [KV Cache]</div>
        <div class="f-foot"><span>310 Global PoPs</span><span>SYSTEMS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">TELEMETRY</span><span class="f-tag">HEALTHY</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Hit Rate</span><strong>97.4%</strong></div>
          <div class="f-kv"><span>Throughput</span><strong>140k rps</strong></div>
          <div class="f-kv"><span>Cold Start</span><strong>0.8ms</strong></div>
          <div class="f-kv"><span>Uptime</span><strong>99.995%</strong></div>
        </div>
        <div class="f-foot"><span>Multi-region failover active</span><span>BACK</span></div>`
    },
    {
      id: "fl-037", num: "037", name: "Mini Resume Card", category: "developer",
      kinetic: "cv hinge-L", timing: "0.86s · Left Hinge",
      tags: ["resume", "cv", "career", "portfolio", "hiring"],
      front: `
        <div class="f-top"><span class="f-badge">CURRICULUM VITAE</span><span class="f-tag">6+ YRS</span></div>
        <div class="f-stack"><h3 class="f-title">Senior Design Engineer</h3><p class="f-sub">Bridging motion craft, accessibility, and production frontend systems.</p></div>
        <div class="f-foot"><span>Open card for highlights</span><span>CV →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">HIGHLIGHTS</span><span class="f-tag">IMPACT</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Design System</span><strong>120+ Components</strong></div>
          <div class="f-list-item"><span>Core Web Vitals</span><strong>99 Lighthouse</strong></div>
          <div class="f-list-item"><span>Bundle Cut</span><strong>-64% JS</strong></div>
        </div>
        <div class="f-foot"><span>Available for advisory</span><span>2026</span></div>`
    },
    {
      id: "fl-038", num: "038", name: "Hackathon Trophy", category: "developer",
      kinetic: "trophy 540°", timing: "0.90s · Victory Spin",
      tags: ["hackathon", "trophy", "winner", "award", "gold"],
      front: `
        <div class="f-top"><span class="f-badge">1ST PLACE 🏆</span><span class="f-tag">GLOBAL HACK</span></div>
        <div class="f-stack"><h3 class="f-lg">Best UI Craft</h3><p class="f-sub">Shipped in 36 hours · Selected from 1,400+ submissions.</p></div>
        <div class="f-foot"><span>Team: Kinetic Four</span><span>WINNER</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">JUDGES SCORE</span><span class="f-tag">98 / 100</span></div>
        <div class="f-grid3">
          <div class="f-kv"><span>Design</span><strong>10/10</strong></div>
          <div class="f-kv"><span>Speed</span><strong>9.8/10</strong></div>
          <div class="f-kv"><span>Novelty</span><strong>9.7/10</strong></div>
        </div>
        <div class="f-foot"><span>540° celebratory spin</span><span>CHAMPION</span></div>`
    },
    {
      id: "fl-039", num: "039", name: "OSS Maintainer Card", category: "developer",
      kinetic: "oss Y-flip", timing: "0.74s · Y-Axis",
      tags: ["oss", "open source", "maintainer", "npm", "mit"],
      front: `
        <div class="f-top"><span class="f-badge">MIT LICENSE</span><span class="f-tag">v3.4.0</span></div>
        <div class="f-stack"><h3 class="f-title">Core Maintainer</h3><p class="f-sub">Zero-dependency CSS 3D component primitives for the open web.</p></div>
        <div class="f-foot"><span>42 Contributors · 0 CVEs</span><span>OSS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">PACKAGE STATS</span><span class="f-tag">ESM READY</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Weekly DL</span><strong>184k</strong></div>
          <div class="f-kv"><span>Gzipped</span><strong>2.4 KB</strong></div>
          <div class="f-kv"><span>PR Merge</span><strong>&lt; 6 hrs</strong></div>
          <div class="f-kv"><span>Tests</span><strong>100% Pass</strong></div>
        </div>
        <div class="f-foot"><span>Sponsored by community</span><span>BACK</span></div>`
    },
    {
      id: "fl-040", num: "040", name: "Contact QR Flip", category: "developer",
      kinetic: "qr anti-diag", timing: "0.72s · Diagonal",
      tags: ["contact", "qr", "vcard", "business card", "networking"],
      front: `
        <div class="f-top"><span class="f-badge">DIGITAL VCARD</span><span class="f-tag">NFC + QR</span></div>
        <div class="f-stack"><h3 class="f-title">Let’s Connect</h3><p class="f-sub">hello@flipstudio.dev · Portfolio &amp; GitHub</p></div>
        <div class="f-foot"><span>Flip for instant QR scan</span><span>SCAN →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SCAN ME</span><span class="f-tag">VCARD 4.0</span></div>
        <div class="f-row">
          <div class="f-stack"><strong style="font-size:13px">abitnav.github.io/flip</strong><span class="f-sub">Save contact &amp; live showcase URL directly.</span></div>
          <div>${svg.qr}</div>
        </div>
        <div class="f-foot"><span>High-contrast white back</span><span>QR OK</span></div>`
    },

    /* ======================================================================
       5. PRODUCT & COMMERCE (fl-041 .. fl-050)
       ====================================================================== */
    {
      id: "fl-041", num: "041", name: "Sneaker Specs Flip", category: "commerce",
      kinetic: "drop Z-flip", timing: "0.78s · Spring Z",
      tags: ["sneaker", "shoes", "ecommerce", "product", "specs"],
      front: `
        <div class="f-top"><span class="f-badge">LIMITED DROP</span><span class="f-tag">$185</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">AeroPulse 98</h3><p class="f-sub">Solar Flare / Carbon Plate</p></div>
          <div>${svg.sneaker}</div>
        </div>
        <div class="f-foot"><span>US 7 – 13 In Stock</span><span>SPECS →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">TECH SPECS</span><span class="f-tag">218g</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Foam</span><strong>Pebax Nitrogen</strong></div>
          <div class="f-kv"><span>Drop</span><strong>8mm Heel</strong></div>
          <div class="f-kv"><span>Upper</span><strong>Mono-Mesh</strong></div>
          <div class="f-kv"><span>Grip</span><strong>Wet-Traction</strong></div>
        </div>
        <div class="f-foot"><span>Free 30-day wear test</span><span>ADD CART</span></div>`
    },
    {
      id: "fl-042", num: "042", name: "Pricing Monthly/Annual", category: "commerce",
      kinetic: "billing X", timing: "0.70s · Toggle X",
      tags: ["pricing", "monthly", "annual", "discount", "billing"],
      front: `
        <div class="f-top"><span class="f-badge">MONTHLY BILLING</span><span class="f-tag">FLEXIBLE</span></div>
        <div class="f-stack"><h3 class="f-lg">$24<span style="font-size:12px">/mo</span></h3><p class="f-sub">Cancel anytime. Flip to preview 25% Annual savings!</p></div>
        <div class="f-foot"><span>Billed $288/year</span><span>SWITCH →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ANNUAL · SAVE 25%</span><span class="f-tag">BEST VALUE</span></div>
        <div class="f-stack"><h3 class="f-lg">$18<span style="font-size:12px">/mo</span></h3><p class="f-sub">Billed $216/year — you save $72 every 12 months.</p></div>
        <div class="f-foot"><span>Includes 2 free bonus months</span><span>ANNUAL</span></div>`
    },
    {
      id: "fl-043", num: "043", name: "Gadget Tech-Specs", category: "commerce",
      kinetic: "hardware -Y", timing: "0.75s · Reverse Y",
      tags: ["gadget", "headphones", "hardware", "tech", "specs"],
      front: `
        <div class="f-top"><span class="f-badge">AUDIO PRO</span><span class="f-tag">$349</span></div>
        <div class="f-stack"><h3 class="f-title">StudioPods Max ANC</h3><p class="f-sub">45mm Beryllium Drivers · Spatial Head Tracking</p></div>
        <div class="f-foot"><span>48h Battery · USB-C Lossless</span><span>DETAILS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ACOUSTICS</span><span class="f-tag">HI-RES</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>ANC Depth</span><strong>-46 dB</strong></div>
          <div class="f-kv"><span>Codec</span><strong>LDAC / aptX</strong></div>
          <div class="f-kv"><span>Weight</span><strong>264 g</strong></div>
          <div class="f-kv"><span>Latency</span><strong>28 ms</strong></div>
        </div>
        <div class="f-foot"><span>2-Year Hardware Warranty</span><span>SPECS</span></div>`
    },
    {
      id: "fl-044", num: "044", name: "Book Cover / Blurb", category: "commerce",
      kinetic: "cover hinge-L", timing: "0.90s · Hardcover",
      tags: ["book", "cover", "blurb", "publishing", "hardcover"],
      front: `
        <div class="f-top"><span class="f-badge">2ND EDITION</span><span class="f-tag">HARDCOVER</span></div>
        <div class="f-stack"><h3 class="f-title">The Spatial Interface</h3><p class="f-sub">Principles of Depth, Motion &amp; Tactile Web Craft</p></div>
        <div class="f-foot"><span>By Elena Rostova</span><span>OPEN →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SYNOPSIS</span><span class="f-tag">★ 4.9 / 5</span></div>
        <p class="f-sub">“An indispensable field guide to building tactile, joyful 3D interfaces that respect performance and human cognition.”</p>
        <div class="f-foot"><span>384 Pages · ISBN 978-1-9482</span><span>$34.00</span></div>`
    },
    {
      id: "fl-045", num: "045", name: "Vinyl Sleeve / Tracklist", category: "commerce",
      kinetic: "sleeve Y", timing: "0.82s · LP Flip",
      tags: ["vinyl", "record", "music", "tracklist", "album"],
      front: `
        <div class="f-top"><span class="f-badge">180G VINYL</span><span class="f-tag">33 RPM</span></div>
        <div class="f-stack"><h3 class="f-title">Midnight Synth</h3><p class="f-sub">Neon Horizon Quartet · Gatefold LP</p></div>
        <div class="f-foot"><span>Side A + B · 44:12</span><span>TRACKLIST</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SIDE A TRACKS</span><span class="f-tag">STEREO</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>01. Starlight Boulevard</span><strong>4:18</strong></div>
          <div class="f-list-item"><span>02. Chrome Reflections</span><strong>5:02</strong></div>
          <div class="f-list-item"><span>03. Analog Rain</span><strong>3:47</strong></div>
        </div>
        <div class="f-foot"><span>Mastered at Abbey Road</span><span>LP-045</span></div>`
    },
    {
      id: "fl-046", num: "046", name: "Coffee Roast Notes", category: "commerce",
      kinetic: "roast -X", timing: "0.78s · Bean -X",
      tags: ["coffee", "roast", "espresso", "tasting", "beverage"],
      front: `
        <div class="f-top"><span class="f-badge">SINGLE ORIGIN</span><span class="f-tag">LIGHT ROAST</span></div>
        <div class="f-stack"><h3 class="f-title">Ethiopia Yirgacheffe</h3><p class="f-sub">Washed Process · 2,150m Elevation</p></div>
        <div class="f-chips"><span class="f-chip">Bergamot</span><span class="f-chip">Jasmine</span><span class="f-chip">White Peach</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">BREW GUIDE</span><span class="f-tag">V60 POUR</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Dose</span><strong>18 g</strong></div>
          <div class="f-kv"><span>Water</span><strong>300 ml</strong></div>
          <div class="f-kv"><span>Temp</span><strong>93 °C</strong></div>
          <div class="f-kv"><span>Time</span><strong>2:45</strong></div>
        </div>
        <div class="f-foot"><span>Roasted fresh every Tuesday</span><span>340G BAG</span></div>`
    },
    {
      id: "fl-047", num: "047", name: "Real Estate Floorplan", category: "commerce",
      kinetic: "plan Y-flip", timing: "0.82s · Blueprint Y",
      tags: ["real estate", "floorplan", "architecture", "property", "home"],
      front: `
        <div class="f-top"><span class="f-badge">PENTHOUSE 12B</span><span class="f-tag">$1.45M</span></div>
        <div class="f-stack"><h3 class="f-title">Skyline Glass Loft</h3><p class="f-sub">2 Bed · 2.5 Bath · 1,420 sq ft · South Terrace</p></div>
        <div class="f-foot"><span>Flip for architectural floorplan</span><span>TOUR →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">FLOORPLAN</span><span class="f-tag">SCALE 1:100</span></div>
        <div>${svg.floorplan}</div>
        <div class="f-foot"><span>Ceiling Height: 11.5 ft</span><span>NORTH ↑</span></div>`
    },
    {
      id: "fl-048", num: "048", name: "Watch Calibre Reveal", category: "commerce",
      kinetic: "caseback Y", timing: "0.92s · Horology",
      tags: ["watch", "horology", "calibre", "luxury", "mechanical"],
      front: `
        <div class="f-top"><span class="f-badge">CHRONOMETER</span><span class="f-tag">39MM</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">Aethelgard No. 4</h3><p class="f-sub">Sapphire Dial · 100m WR</p></div>
          <div>${svg.watch}</div>
        </div>
        <div class="f-foot"><span>Flip for sapphire exhibition back</span><span>SWISS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CAL. 8900</span><span class="f-tag">31 JEWELS</span></div>
        <div class="f-row">
          <div class="f-stack"><strong class="f-mono">72h Power Reserve</strong><span class="f-sub">28,800 vph · Silicon hairspring</span></div>
          <div>${svg.gear}</div>
        </div>
        <div class="f-foot"><span>COSC Certified -1/+2 s/day</span><span>BACK</span></div>`
    },
    {
      id: "fl-049", num: "049", name: "Fragrance Notes", category: "commerce",
      kinetic: "scent diag", timing: "0.85s · Diagonal",
      tags: ["fragrance", "perfume", "notes", "luxury", "botanical"],
      front: `
        <div class="f-top"><span class="f-badge">EAU DE PARFUM</span><span class="f-tag">100 ML</span></div>
        <div class="f-stack"><h3 class="f-title">Velvet Santal 09</h3><p class="f-sub">Warm woody floral crafted in Grasse, France.</p></div>
        <div class="f-foot"><span>Longevity: 10+ hours</span><span>PYRAMID →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">OLFACTORY PYRAMID</span><span class="f-tag">NOTES</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Top</span><strong>Pink Pepper · Fig</strong></div>
          <div class="f-list-item"><span>Heart</span><strong>Iris · Damascus Rose</strong></div>
          <div class="f-list-item"><span>Base</span><strong>Sandalwood · Amber</strong></div>
        </div>
        <div class="f-foot"><span>Cruelty-free &amp; refillable</span><span>GRASSE</span></div>`
    },
    {
      id: "fl-050", num: "050", name: "Course Syllabus", category: "commerce",
      kinetic: "syllabus Y", timing: "0.74s · Y-Axis",
      tags: ["course", "syllabus", "education", "bootcamp", "cohort"],
      front: `
        <div class="f-top"><span class="f-badge">COHORT · LIVE</span><span class="f-tag">6 WEEKS</span></div>
        <div class="f-stack"><h3 class="f-title">Creative CSS 3D Lab</h3><p class="f-sub">Master transforms, perspective math, and motion polish.</p></div>
        <div class="f-foot"><span>4.9★ (2,140 Students)</span><span>SYLLABUS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">MODULES</span><span class="f-tag">24 LESSONS</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Wk 1–2</span><strong>Perspective &amp; Matrices</strong></div>
          <div class="f-list-item"><span>Wk 3–4</span><strong>Hinges, Cubes &amp; Springs</strong></div>
          <div class="f-list-item"><span>Wk 5–6</span><strong>A11y &amp; 60fps Audit</strong></div>
        </div>
        <div class="f-foot"><span>Certificate included</span><span>ENROLL</span></div>`
    },

    /* ======================================================================
       6. GAMING & COLLECTIBLES (fl-051 .. fl-060)
       ====================================================================== */
    {
      id: "fl-051", num: "051", name: "RPG Hero Stats", category: "gaming",
      kinetic: "hero spring Y", timing: "0.80s · Spring Y",
      tags: ["rpg", "hero", "stats", "game", "character"],
      front: `
        <div class="f-top"><span class="f-badge">LVL 80 · MAGE</span><span class="f-tag">SSR</span></div>
        <div class="f-stack"><h3 class="f-title">Lyra, Astral Weaver</h3><p class="f-sub">Arcane Tempest · Cosmic Barrier</p></div>
        <div class="f-grid3">
          <div class="f-kv"><span>ATK</span><strong>940</strong></div>
          <div class="f-kv"><span>INT</span><strong>995</strong></div>
          <div class="f-kv"><span>SPD</span><strong>860</strong></div>
        </div>`,
      back: `
        <div class="f-top"><span class="f-badge">SKILL TREE</span><span class="f-tag">ULTIMATE</span></div>
        <div class="f-stack" style="gap:5px">
          <div class="f-row"><span class="f-sub">Starfall Nova (CD 8s)</span><strong class="f-mono">420% DMG</strong></div>
          <div class="f-bar" style="color:#c4b5fd"><span class="f-bar-fill" style="width:92%"></span></div>
          <p class="f-sub">Passive: Restores 15% mana on every critical strike.</p>
        </div>
        <div class="f-foot"><span>Guild: Obsidian Order</span><span>EQUIPPED</span></div>`
    },
    {
      id: "fl-052", num: "052", name: "Foil Trading Card", category: "gaming",
      kinetic: "foil Z-lift", timing: "0.88s · Holo Z",
      tags: ["trading card", "tcg", "foil", "collectible", "rare"],
      front: `
        <div class="f-top"><span class="f-badge">MYTHIC FOIL</span><span class="f-tag">#001/100</span></div>
        <div class="f-stack"><h3 class="f-lg">Solaris Dragon</h3><p class="f-sub">Flying · Haste · Prism Breath</p></div>
        <div class="f-foot"><span>MINT PSA 10</span><span>★ 9/9</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CARD LORE</span><span class="f-tag">1ST PRINT</span></div>
        <p class="f-sub">“Born where two suns collide, its scales refract time itself into molten spectra.”</p>
        <div class="f-foot"><span>Illus. K. Takahashi · 2026</span><span>MYTHIC</span></div>`
    },
    {
      id: "fl-053", num: "053", name: "Tarot Arcana Flip", category: "gaming",
      kinetic: "arcana -Y", timing: "0.96s · Mystic -Y",
      tags: ["tarot", "arcana", "mystic", "fortune", "star"],
      front: `
        <div class="f-top"><span class="f-badge">MAJOR ARCANA</span><span class="f-tag">XVII</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg">✦ THE STAR ✦</h3><p class="f-sub">Hope · Renewal · Cosmic Alignment</p></div>
        <div class="f-foot"><span>Aquarius · Air Element</span><span>UPRIGHT</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">INTERPRETATION</span><span class="f-tag">READING</span></div>
        <p class="f-sub">Signals clarity after storm, creative inspiration, and steady trust in the path unfolding ahead.</p>
        <div class="f-foot"><span>Key Themes: Vision, Calm, Grace</span><span>XVII</span></div>`
    },
    {
      id: "fl-054", num: "054", name: "Chess Puzzle / Move", category: "gaming",
      kinetic: "tactic X", timing: "0.72s · Board X",
      tags: ["chess", "puzzle", "checkmate", "strategy", "board"],
      front: `
        <div class="f-top"><span class="f-badge">WHITE TO MOVE</span><span class="f-tag">ELO 1950</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">Mate in 2</h3><p class="f-sub">Find the quiet queen sacrifice forcing checkmate.</p></div>
          <div>${svg.chess}</div>
        </div>
        <div class="f-foot"><span>Flip for winning line</span><span>PUZZLE #54</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SOLUTION ✓</span><span class="f-tag">CHECKMATE</span></div>
        <div class="f-code">1. Qxh7+! Kxh7\n2. Nf6# (Double Check Mate)</div>
        <div class="f-foot"><span>Smothered diagonal motif</span><span>1–0</span></div>`
    },
    {
      id: "fl-055", num: "055", name: "Trivia Q&A Card", category: "gaming",
      kinetic: "quiz spring Y", timing: "0.72s · Quiz Y",
      tags: ["trivia", "quiz", "question", "answer", "game"],
      front: `
        <div class="f-top"><span class="f-badge">SPACE TRIVIA</span><span class="f-tag">200 PTS</span></div>
        <div class="f-stack"><h3 class="f-title">Which planet spins clockwise (retrograde) on its axis?</h3><p class="f-sub">A) Mars · B) Venus · C) Jupiter</p></div>
        <div class="f-foot"><span>Flip to check answer</span><span>QUESTION</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CORRECT · B</span><span class="f-tag">+200 PTS</span></div>
        <div class="f-stack"><h3 class="f-lg">Venus</h3><p class="f-sub">On Venus, the Sun rises in the west and sets in the east—a day lasts 243 Earth days!</p></div>
        <div class="f-foot"><span>Fun fact: Uranus tilts 98°</span><span>ANSWER</span></div>`
    },
    {
      id: "fl-056", num: "056", name: "Memory Tile", category: "gaming",
      kinetic: "match snap Y", timing: "0.60s · Snap Y",
      tags: ["memory", "match", "tile", "game", "pair"],
      front: `
        <div class="f-top"><span class="f-badge">TILE #09</span><span class="f-tag">HIDDEN</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg">? ? ?</h3><p class="f-sub">Tap or hover to flip and match the twin icon.</p></div>
        <div class="f-foot"><span>Moves: 4 · Pairs: 3/8</span><span>MEMORY</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">MATCHED!</span><span class="f-tag">+100 XP</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg">⚡ GOLDEN BOLT</h3><p class="f-sub">Combo ×3 Streak Bonus Activated!</p></div>
        <div class="f-foot"><span>Snappy 0.60s spring flip</span><span>FOUND</span></div>`
    },
    {
      id: "fl-057", num: "057", name: "Achievement Unlock", category: "gaming",
      kinetic: "unlock -X", timing: "0.80s · Trophy -X",
      tags: ["achievement", "badge", "unlock", "gaming", "xbox"],
      front: `
        <div class="f-top"><span class="f-badge">LOCKED</span><span class="f-tag">RARE · 2.4%</span></div>
        <div class="f-stack"><h3 class="f-title">Zero-Hit Speedrun</h3><p class="f-sub">Complete Chapter 7 under 12:00 without taking damage.</p></div>
        <div class="f-foot"><span>Flip to unlock trophy</span><span>100G</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">UNLOCKED ★</span><span class="f-tag">+100G</span></div>
        <div class="f-stack"><h3 class="f-title">Untouchable Legend</h3><p class="f-sub">Clear Time: 10:42.8 · Unlocked Dec 13, 2026</p></div>
        <div class="f-foot"><span>Platinum Progress: 94%</span><span>EARNED</span></div>`
    },
    {
      id: "fl-058", num: "058", name: "Loot Box Reveal", category: "gaming",
      kinetic: "loot diag", timing: "0.90s · Bounce Diag",
      tags: ["loot box", "chest", "legendary", "reward", "drop"],
      front: `
        <div class="f-top"><span class="f-badge">MYSTERY CRATE</span><span class="f-tag">TIER S</span></div>
        <div class="f-stack"><h3 class="f-lg">SEALED CHEST</h3><p class="f-sub">Contains 1 guaranteed Epic or Legendary cosmetic item.</p></div>
        <div class="f-foot"><span>Flip to break seal</span><span>OPEN ✦</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">LEGENDARY DROP</span><span class="f-tag">0.5% ODDS</span></div>
        <div class="f-stack"><h3 class="f-title">Sunforged Wings</h3><p class="f-sub">+15% Glide Velocity · Radiant Trail VFX</p></div>
        <div class="f-foot"><span>Added to Inventory</span><span>CLAIM</span></div>`
    },
    {
      id: "fl-059", num: "059", name: "Dice Roll Face", category: "gaming",
      kinetic: "roll 540°", timing: "0.85s · Tumble",
      tags: ["dice", "roll", "tabletop", "rpg", "random"],
      front: `
        <div class="f-top"><span class="f-badge">D6 · ROLL</span><span class="f-tag">FACE 5</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-title">Roll the Die</h3><p class="f-sub">540° tumble spin reveals your high-roll critical face.</p></div>
          <div>${svg.dice5}</div>
        </div>
        <div class="f-foot"><span>Tabletop Kinetic Flip</span><span>ROLL →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">MAX ROLL!</span><span class="f-tag">FACE 6</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-lg">CRITICAL 6</h3><p class="f-sub">Bonus action unlocked for your party.</p></div>
          <div>${svg.dice6}</div>
        </div>
        <div class="f-foot"><span>1.5× high-velocity spin</span><span>NAT MAX</span></div>`
    },
    {
      id: "fl-060", num: "060", name: "Quest Briefing", category: "gaming",
      kinetic: "scroll hinge-T", timing: "0.85s · Top Hinge",
      tags: ["quest", "rpg", "mission", "bounty", "briefing"],
      front: `
        <div class="f-top"><span class="f-badge">BOUNTY #14</span><span class="f-tag">HARD</span></div>
        <div class="f-stack"><h3 class="f-title">The Sunken Observatory</h3><p class="f-sub">Recover the brass astrolabe from the flooded catacombs.</p></div>
        <div class="f-foot"><span>Reward: 2,500 Gold</span><span>BRIEFING ↓</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">OBJECTIVES</span><span class="f-tag">3 STEPS</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>1. Locate Tidal Gate</span><strong>0 / 1</strong></div>
          <div class="f-list-item"><span>2. Align Prism Mirrors</span><strong>0 / 3</strong></div>
          <div class="f-list-item"><span>3. Return to Archivist</span><strong>Pending</strong></div>
        </div>
        <div class="f-foot"><span>+1,200 XP · Guild Rep +50</span><span>ACCEPT</span></div>`
    },

    /* ======================================================================
       7. EDUCATION & FLASHCARDS (fl-061 .. fl-070)
       ====================================================================== */
    {
      id: "fl-061", num: "061", name: "Physics Formula / Proof", category: "education",
      kinetic: "study Y", timing: "0.72s · Y-Axis",
      tags: ["physics", "formula", "relativity", "flashcard", "science"],
      front: `
        <div class="f-top"><span class="f-badge">PHYSICS</span><span class="f-tag">RELATIVITY</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg f-mono">E² = (pc)² + (mc²)²</h3><p class="f-sub">Energy–Momentum Relation</p></div>
        <div class="f-foot"><span>Flip for resting &amp; massless limits</span><span>PROOF →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">DERIVATION</span><span class="f-tag">TWO LIMITS</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>At rest (p = 0)</span><strong>E = mc²</strong></div>
          <div class="f-list-item"><span>Photon (m = 0)</span><strong>E = pc</strong></div>
          <div class="f-list-item"><span>4-Momentum</span><strong>invariant norm</strong></div>
        </div>
        <div class="f-foot"><span>Special Relativity · 1905</span><span>MASTERED</span></div>`
    },
    {
      id: "fl-062", num: "062", name: "Algorithm / Big-O", category: "education",
      kinetic: "algo X-flip", timing: "0.70s · X-Axis",
      tags: ["algorithm", "big-o", "cs", "sorting", "complexity"],
      front: `
        <div class="f-top"><span class="f-badge">ALGORITHMS</span><span class="f-tag">DIVIDE &amp; CONQUER</span></div>
        <div class="f-stack"><h3 class="f-lg">Merge Sort</h3><p class="f-sub">What are its worst-case time, space, and stability properties?</p></div>
        <div class="f-foot"><span>Flip to verify Big-O bounds</span><span>CS 101</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">COMPLEXITY</span><span class="f-tag">STABLE ✓</span></div>
        <div class="f-grid3">
          <div class="f-kv"><span>Best</span><strong>O(n log n)</strong></div>
          <div class="f-kv"><span>Worst</span><strong>O(n log n)</strong></div>
          <div class="f-kv"><span>Space</span><strong>O(n)</strong></div>
        </div>
        <div class="f-foot"><span>Recurrence: T(n) = 2T(n/2) + O(n)</span><span>VERIFIED</span></div>`
    },
    {
      id: "fl-063", num: "063", name: "Language Flashcard", category: "education",
      kinetic: "vocab -Y", timing: "0.68s · Spring -Y",
      tags: ["language", "japanese", "flashcard", "vocabulary", "study"],
      front: `
        <div class="f-top"><span class="f-badge">JAPANESE · N4</span><span class="f-tag">KANJI</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg" style="font-size:28px">木漏れ日</h3><p class="f-sub">こもれび · Komorebi</p></div>
        <div class="f-foot"><span>Flip for English translation</span><span>DECK 12</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">MEANING</span><span class="f-tag">NOUN</span></div>
        <div class="f-stack"><h3 class="f-title">Sunlight filtering through leaves</h3><p class="f-sub">Literally: tree (木) + leak (漏れ) + sun (日).</p></div>
        <div class="f-foot"><span>Interval: Review in 4 days</span><span>KNOWN ✓</span></div>`
    },
    {
      id: "fl-064", num: "064", name: "Periodic Element", category: "education",
      kinetic: "element Y", timing: "0.76s · Y-Axis",
      tags: ["chemistry", "periodic table", "element", "science", "atom"],
      front: `
        <div class="f-top"><span class="f-badge">ATOMIC · 79</span><span class="f-tag">196.97 u</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg" style="font-size:34px">Au</h3><p class="f-sub">Gold · Transition Metal</p></div>
        <div class="f-foot"><span>Group 11 · Period 6</span><span>PROPS →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ELECTRON SHELL</span><span class="f-tag">[Xe] 4f¹⁴5d¹⁰6s¹</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Melt Point</span><strong>1,064 °C</strong></div>
          <div class="f-kv"><span>Density</span><strong>19.3 g/cm³</strong></div>
        </div>
        <div class="f-foot"><span>Latin: Aurum (shining dawn)</span><span>CHEMISTRY</span></div>`
    },
    {
      id: "fl-065", num: "065", name: "Math Theorem", category: "education",
      kinetic: "euler diag", timing: "0.78s · Diagonal",
      tags: ["math", "theorem", "euler", "calculus", "identity"],
      front: `
        <div class="f-top"><span class="f-badge">COMPLEX ANALYSIS</span><span class="f-tag">IDENTITY</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg f-mono">e^(iπ) + 1 = 0</h3><p class="f-sub">Euler’s Identity · Five Fundamental Constants</p></div>
        <div class="f-foot"><span>Flip for trigonometric proof</span><span>Q.E.D.</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">PROOF</span><span class="f-tag">θ = π</span></div>
        <div class="f-code">e^(iθ) = cos(θ) + i·sin(θ)\nSet θ = π ⇒ cos(π) + i·sin(π)\n= -1 + 0i ⇒ e^(iπ) + 1 = 0  ∎</div>
        <div class="f-foot"><span>Links e, i, π, 1, and 0</span><span>PROVEN</span></div>`
    },
    {
      id: "fl-066", num: "066", name: "Music Chord Chart", category: "education",
      kinetic: "chord Y", timing: "0.75s · Y-Axis",
      tags: ["music", "guitar", "chord", "theory", "chart"],
      front: `
        <div class="f-top"><span class="f-badge">GUITAR CHORD</span><span class="f-tag">OPEN VOICING</span></div>
        <div class="f-row">
          <div class="f-stack"><h3 class="f-lg">C Major</h3><p class="f-sub">Notes: C · E · G</p><span class="f-tag">x 3 2 0 1 0</span></div>
          <div>${svg.chord}</div>
        </div>
        <div class="f-foot"><span>Flip for intervals &amp; relative minor</span><span>MUSIC</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">THEORY</span><span class="f-tag">IONIAN</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Formula</span><strong>1 – 3 – 5</strong></div>
          <div class="f-kv"><span>Rel. Minor</span><strong>A Minor</strong></div>
          <div class="f-kv"><span>Dominant</span><strong>G7</strong></div>
          <div class="f-kv"><span>Subdom.</span><strong>F Major</strong></div>
        </div>
        <div class="f-foot"><span>Zero sharps or flats</span><span>KEY OF C</span></div>`
    },
    {
      id: "fl-067", num: "067", name: "History Date / Event", category: "education",
      kinetic: "chronicle hinge-L", timing: "0.86s · Left Hinge",
      tags: ["history", "timeline", "date", "apollo", "flashcard"],
      front: `
        <div class="f-top"><span class="f-badge">TIMELINE</span><span class="f-tag">20TH CENTURY</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg">July 20, 1969</h3><p class="f-sub">20:17 UTC · Sea of Tranquility</p></div>
        <div class="f-foot"><span>Flip to reveal historic milestone</span><span>DATE</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">APOLLO 11</span><span class="f-tag">NASA</span></div>
        <div class="f-stack"><h3 class="f-title">First Crewed Moon Landing</h3><p class="f-sub">Lunar Module Eagle touched down with Neil Armstrong &amp; Buzz Aldrin aboard.</p></div>
        <div class="f-foot"><span>Guidance Computer: 72 KB ROM</span><span>HISTORY</span></div>`
    },
    {
      id: "fl-068", num: "068", name: "SQL Query / Output", category: "education",
      kinetic: "sql -X", timing: "0.70s · Query -X",
      tags: ["sql", "database", "query", "postgres", "table"],
      front: `
        <div class="f-top"><span class="f-badge">POSTGRESQL</span><span class="f-tag">WINDOW FN</span></div>
        <div class="f-code">SELECT dept, AVG(ms) AS p50,\n  RANK() OVER (ORDER BY AVG(ms))\nFROM traces GROUP BY dept;</div>
        <div class="f-foot"><span>Flip to inspect result set</span><span>RUN SQL</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">RESULT · 3 ROWS</span><span class="f-tag">1.4ms</span></div>
        <div class="f-code">dept   | p50  | rank\n-------+------+-----\nedge   | 12ms |  1\nsearch | 29ms |  2\nml_api | 64ms |  3</div>
        <div class="f-foot"><span>Index Scan on traces_dept_idx</span><span>OK</span></div>`
    },
    {
      id: "fl-069", num: "069", name: "Regex / Match", category: "education",
      kinetic: "regex Y", timing: "0.72s · Y-Axis",
      tags: ["regex", "pattern", "match", "parser", "developer"],
      front: `
        <div class="f-top"><span class="f-badge">REGEX LAB</span><span class="f-tag">ECMA /g</span></div>
        <div class="f-code">/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/</div>
        <p class="f-sub">Matches strict 3-digit or 6-digit CSS hexadecimal color strings.</p>
        <div class="f-foot"><span>Flip for test cases</span><span>TEST →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">TEST SUITE</span><span class="f-tag">4 / 4</span></div>
        <div class="f-list">
          <div class="f-list-item"><code>#6366F1</code><strong style="color:#4ade80">MATCH ✓</strong></div>
          <div class="f-list-item"><code>#0FA</code><strong style="color:#4ade80">MATCH ✓</strong></div>
          <div class="f-list-item"><code>#12345</code><strong style="color:#f87171">REJECT ✗</strong></div>
        </div>
        <div class="f-foot"><span>Anchored with ^ and $</span><span>VALID</span></div>`
    },
    {
      id: "fl-070", num: "070", name: "Shortcut Cheat Card", category: "education",
      kinetic: "hotkey -Y", timing: "0.66s · Snappy -Y",
      tags: ["shortcut", "keyboard", "vscode", "cheatsheet", "productivity"],
      front: `
        <div class="f-top"><span class="f-badge">HOTKEYS</span><span class="f-tag">IDE · MAC</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Command Palette</span><strong>⌘ ⇧ P</strong></div>
          <div class="f-list-item"><span>Multi-Cursor Select</span><strong>⌘ D</strong></div>
          <div class="f-list-item"><span>Quick Open File</span><strong>⌘ P</strong></div>
        </div>
        <div class="f-foot"><span>Flip for Linux / Windows keys</span><span>MACOS</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">WIN / LINUX</span><span class="f-tag">EQUIVALENT</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Command Palette</span><strong>Ctrl ⇧ P</strong></div>
          <div class="f-list-item"><span>Multi-Cursor Select</span><strong>Ctrl D</strong></div>
          <div class="f-list-item"><span>Quick Open File</span><strong>Ctrl P</strong></div>
        </div>
        <div class="f-foot"><span>Save 20+ mins every day</span><span>CHEATSHEET</span></div>`
    },

    /* ======================================================================
       8. EDITORIAL & MEDIA (fl-071 .. fl-080)
       ====================================================================== */
    {
      id: "fl-071", num: "071", name: "Magazine Cover / Lead", category: "editorial",
      kinetic: "issue hinge-L", timing: "0.88s · Page Turn",
      tags: ["magazine", "editorial", "cover", "article", "design"],
      front: `
        <div class="f-top"><span class="f-badge">ISSUE 48</span><span class="f-tag">WINTER 2026</span></div>
        <div class="f-stack"><h3 class="f-lg">MONOLITH</h3><p class="f-sub">The Return of Tactile Computing &amp; Spatial Typography</p></div>
        <div class="f-foot"><span>Feature Essay · Page 14</span><span>READ →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">EDITOR’S LEAD</span><span class="f-tag">6 MIN READ</span></div>
        <p class="f-sub">“Flat screens spent a decade hiding physics. Today’s best interfaces restore subtle mass, light, and momentum without visual clutter.”</p>
        <div class="f-foot"><span>By Clara Vance · Zurich</span><span>P. 14</span></div>`
    },
    {
      id: "fl-072", num: "072", name: "Movie Poster / Cast", category: "editorial",
      kinetic: "cinema Y", timing: "0.82s · Cinema Y",
      tags: ["movie", "film", "poster", "cast", "cinema"],
      front: `
        <div class="f-top"><span class="f-badge">IMAX 70MM</span><span class="f-tag">★ 8.8</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg">SOLARIS ECHO</h3><p class="f-sub">A Sci-Fi Odyssey Across Event Horizons</p></div>
        <div class="f-foot"><span>2h 28m · PG-13</span><span>CAST →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CREDITS</span><span class="f-tag">2026</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Director</span><strong>D. Villeneuve</strong></div>
          <div class="f-list-item"><span>Score</span><strong>H. Zimmer</strong></div>
          <div class="f-list-item"><span>Cinematography</span><strong>G. Fraser</strong></div>
        </div>
        <div class="f-foot"><span>Official Festival Selection</span><span>DOLBY ATMOS</span></div>`
    },
    {
      id: "fl-073", num: "073", name: "Podcast / Show Notes", category: "editorial",
      kinetic: "audio X-flip", timing: "0.74s · Audio X",
      tags: ["podcast", "audio", "episode", "show notes", "waveform"],
      front: `
        <div class="f-top"><span class="f-badge">EP. 142</span><span class="f-tag">42:18</span></div>
        <div class="f-stack"><h3 class="f-title">Designing at 120 FPS</h3>${svg.wave}</div>
        <div class="f-foot"><span>The Craft Podcast</span><span>NOTES →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CHAPTERS</span><span class="f-tag">TIMESTAMPS</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>00:00</span><strong>Spring Physics Myths</strong></div>
          <div class="f-list-item"><span>16:40</span><strong>GPU Compositor Layers</strong></div>
          <div class="f-list-item"><span>31:15</span><strong>Accessible Motion</strong></div>
        </div>
        <div class="f-foot"><span>Transcript available</span><span>LISTEN</span></div>`
    },
    {
      id: "fl-074", num: "074", name: "Recipe / Ingredients", category: "editorial",
      kinetic: "recipe -Y", timing: "0.78s · Kitchen -Y",
      tags: ["recipe", "food", "cooking", "ingredients", "card"],
      front: `
        <div class="f-top"><span class="f-badge">20 MIN</span><span class="f-tag">SERVES 2</span></div>
        <div class="f-stack"><h3 class="f-title">Spicy Miso Ramen</h3><p class="f-sub">Rich sesame tare, charred scallion oil &amp; soft jammy egg.</p></div>
        <div class="f-foot"><span>Flip for ingredients list</span><span>COOK →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">INGREDIENTS</span><span class="f-tag">PREP 8M</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Red Miso + Tahini</span><strong>2 tbsp</strong></div>
          <div class="f-list-item"><span>Fresh Ramen Noodles</span><strong>220 g</strong></div>
          <div class="f-list-item"><span>Dashi Broth + Chili Oil</span><strong>700 ml</strong></div>
        </div>
        <div class="f-foot"><span>Simmer 6m · Top with nori</span><span>BON APPÉTIT</span></div>`
    },
    {
      id: "fl-075", num: "075", name: "Travel Postcard / Stamp", category: "editorial",
      kinetic: "airmail Y", timing: "0.84s · Postcard Y",
      tags: ["postcard", "travel", "stamp", "kyoto", "mail"],
      front: `
        <div class="f-top"><span class="f-badge">GREETINGS FROM</span><span class="f-tag">35°N 135°E</span></div>
        <div class="f-stack"><h3 class="f-lg">KYOTO</h3><p class="f-sub">Golden lantern alleys &amp; cedar temples at dusk.</p></div>
        <div class="f-foot"><span>AIR MAIL · PAR AVION</span><span>STAMP →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">POSTMARKED</span><span class="f-tag">¥100 STAMP</span></div>
        <p class="f-sub">“Walked 18km through Arashiyama bamboo groves and drank matcha overlooking the river. Wish you were here!”</p>
        <div class="f-foot"><span>To: Studio Friends, SF</span><span>DEC 2026</span></div>`
    },
    {
      id: "fl-076", num: "076", name: "Quote / Author", category: "editorial",
      kinetic: "quote diag", timing: "0.80s · Anti-Diag",
      tags: ["quote", "author", "typography", "editorial", "wisdom"],
      front: `
        <div class="f-top"><span class="f-badge">QUOTE</span><span class="f-tag">DESIGN</span></div>
        <div class="f-stack"><h3 class="f-title">“Details are not the details. They make the design.”</h3></div>
        <div class="f-foot"><span>Flip for author bio</span><span>“ ”</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">AUTHOR</span><span class="f-tag">1907–1978</span></div>
        <div class="f-stack"><h3 class="f-title">Charles Eames</h3><p class="f-sub">Pioneering American designer &amp; architect whose molded plywood &amp; films reshaped modern craft.</p></div>
        <div class="f-foot"><span>Eames Office · Los Angeles</span><span>ARCHIVE</span></div>`
    },
    {
      id: "fl-077", num: "077", name: "Gallery Art / Plaque", category: "editorial",
      kinetic: "frame Y", timing: "0.88s · Framed Y",
      tags: ["gallery", "art", "plaque", "painting", "exhibition"],
      front: `
        <div class="f-top"><span class="f-badge">EXHIBIT 07</span><span class="f-tag">ACRYLIC</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg">Chromatic Vortex</h3><p class="f-sub">Conic Color Field Study</p></div>
        <div class="f-foot"><span>Flip for museum plaque</span><span>WING B</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">WALL PLAQUE</span><span class="f-tag">2026</span></div>
        <div class="f-stack"><h3 class="f-title">Chromatic Vortex (No. 4)</h3><p class="f-sub">Pure CSS conic-gradient light study exploring rotational color balance on digital canvas.</p></div>
        <div class="f-foot"><span>Permanent Digital Collection</span><span>40 × 60 cm</span></div>`
    },
    {
      id: "fl-078", num: "078", name: "Concert Ticket / Seat", category: "editorial",
      kinetic: "stub -X", timing: "0.76s · Stub -X",
      tags: ["concert", "ticket", "music", "live", "seat"],
      front: `
        <div class="f-top"><span class="f-badge">ADMIT ONE</span><span class="f-tag">DOORS 7PM</span></div>
        <div class="f-stack"><h3 class="f-lg">NOVA LIVE</h3><p class="f-sub">World Synth Tour · Civic Auditorium</p></div>
        <div class="f-foot"><span>SEC A · ROW 4 · SEAT 12</span><span>STUB →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ENTRY PASS</span><span class="f-tag">FLOOR VIP</span></div>
        <div class="f-stack">${svg.barcode}<span class="f-sub" style="text-align:center">GATE 2 · SOUNDCHECK ACCESS 5:30 PM</span></div>
        <div class="f-foot"><span>Non-transferable digital stub</span><span>VERIFIED</span></div>`
    },
    {
      id: "fl-079", num: "079", name: "Museum Artifact", category: "editorial",
      kinetic: "curate Y", timing: "0.86s · Archive Y",
      tags: ["museum", "artifact", "antiquity", "archive", "history"],
      front: `
        <div class="f-top"><span class="f-badge">CATALOG #A-304</span><span class="f-tag">c. 150 BCE</span></div>
        <div class="f-stack"><h3 class="f-title">Antikythera Mechanism</h3><p class="f-sub">Bronze astronomical geared calculator recovered off Greece.</p></div>
        <div class="f-foot"><span>Flip for conservation notes</span><span>GALLERY 3</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">CONSERVATION</span><span class="f-tag">BRONZE</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Gears</span><strong>30+ Meshed</strong></div>
          <div class="f-kv"><span>Cycle</span><strong>19-Yr Metonic</strong></div>
        </div>
        <div class="f-foot"><span>National Archaeological Museum</span><span>ARCHIVE</span></div>`
    },
    {
      id: "fl-080", num: "080", name: "Polaroid Back-Note", category: "editorial",
      kinetic: "polaroid tilt", timing: "0.80s · -Y + Tilt",
      tags: ["polaroid", "photo", "snapshot", "memory", "handwritten"],
      front: `
        <div style="flex:1;border-radius:4px;background:linear-gradient(160deg,#0284c7,#f97316 68%,#7c2d12);padding:10px;display:flex;align-items:flex-end;color:#fff">
          <span class="f-badge">BIG SUR · 6:42 PM</span>
        </div>
        <div class="f-row" style="margin-top:8px"><strong style="font-size:12px">Pacific Coast Sunset ✦</strong><span class="f-tag">35mm</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">BACK NOTE</span><span class="f-tag">OCT 18, 2026</span></div>
        <p class="f-sub" style="font-style:italic">“Pulled over at Bixby Bridge right as the fog cleared and the entire ocean turned copper gold.”</p>
        <div class="f-foot"><span>Shot on SX-70 Instant Film</span><span>#080</span></div>`
    },

    /* ======================================================================
       9. TACTILE & RETRO (fl-081 .. fl-090)
       ====================================================================== */
    {
      id: "fl-081", num: "081", name: "Neumorphic Soft Flip", category: "tactile",
      kinetic: "soft-ui Y", timing: "0.78s · Soft Y",
      tags: ["neumorphic", "soft ui", "tactile", "embossed", "extruded"],
      front: `
        <div class="f-top"><span class="f-badge">NEUMORPHISM</span><span class="f-tag">SOFT UI</span></div>
        <div class="f-stack"><h3 class="f-title">Extruded Tactile Pad</h3><p class="f-sub">Dual opposing light &amp; dark shadows sculpted from a matte surface.</p></div>
        <div class="f-foot"><span>Light Extrude → Dark Deboss</span><span>SOFT</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">INSET DEBOSS</span><span class="f-tag">DARK SLATE</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Light</span><strong>-6px -6px</strong></div>
          <div class="f-kv"><span>Shadow</span><strong>+9px +9px</strong></div>
        </div>
        <div class="f-foot"><span>Smooth pillow radius 22px</span><span>DEBOSSED</span></div>`
    },
    {
      id: "fl-082", num: "082", name: "Claymorphic 3D", category: "tactile",
      kinetic: "clay bounce Y", timing: "0.82s · Clay Spring",
      tags: ["claymorphic", "clay", "3d", "plush", "puffy"],
      front: `
        <div class="f-top"><span class="f-badge">CLAY 3D</span><span class="f-tag">RADIUS 28px</span></div>
        <div class="f-stack"><h3 class="f-lg">Puffy Clay Card</h3><p class="f-sub">Soft sculptural inner highlights &amp; deep underside occlusion.</p></div>
        <div class="f-foot"><span>Indigo → Flamingo Clay</span><span>SQUISHY</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SCULPTED</span><span class="f-tag">3 SHADOWS</span></div>
        <p class="f-sub">Combines top-left white inner gloss, bottom-right shade, and floating drop shadow with elastic bounce.</p>
        <div class="f-foot"><span>scale(1.02) spring flip</span><span>BACK</span></div>`
    },
    {
      id: "fl-083", num: "083", name: "Brutalist Stark Card", category: "tactile",
      kinetic: "brutal snap", timing: "0.52s · Hard Snap",
      tags: ["brutalist", "neo-brutalism", "stark", "yellow", "bold"],
      front: `
        <div class="f-top"><span class="f-badge">RAW / 083</span><span class="f-tag">NO BLUR</span></div>
        <div class="f-stack"><h3 class="f-lg">BRUTALIST UI</h3><p class="f-sub">3px solid ink borders, 7px hard offset shadow, zero softness.</p></div>
        <div class="f-foot"><strong>0.52S SNAPPY</strong><strong>FLIP!</strong></div>`,
      back: `
        <div class="f-top"><span class="f-badge">INVERTED</span><span class="f-tag">100% INK</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Border</span><strong>3px #09090B</strong></div>
          <div class="f-kv"><span>Shadow</span><strong>7px 7px 0</strong></div>
        </div>
        <div class="f-foot"><strong>HIGH CONTRAST</strong><strong>RAW</strong></div>`
    },
    {
      id: "fl-084", num: "084", name: "Retro Pixel Card", category: "tactile",
      kinetic: "steps(8) Y", timing: "0.65s · 8-Bit Steps",
      tags: ["retro", "pixel", "8-bit", "arcade", "steps"],
      front: `
        <div class="f-top"><span class="f-badge">8-BIT ARCADE</span><span class="f-tag">HI 99400</span></div>
        <div class="f-stack"><h3 class="f-title">INSERT COIN ▶</h3><p class="f-sub">Uses CSS steps(8, end) for choppy vintage 1986 frame-rate flip!</p></div>
        <div class="f-foot"><span>1P START</span><span>CREDITS 03</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">STAGE CLEAR!</span><span class="f-tag">+5000 PTS</span></div>
        <div class="f-code">HP: [██████████] 100%\nMP: [██████░░░░]  60%</div>
        <div class="f-foot"><span>PRESS ENTER TO CONTINUE</span><span>GG</span></div>`
    },
    {
      id: "fl-085", num: "085", name: "Blueprint Schematic", category: "tactile",
      kinetic: "cad X-flip", timing: "0.78s · CAD X",
      tags: ["blueprint", "schematic", "cad", "engineering", "grid"],
      front: `
        <div class="f-top"><span class="f-badge">DWG NO. 85-B</span><span class="f-tag">REV 4</span></div>
        <div class="f-stack"><h3 class="f-title">3D Hinged Assembly</h3><p class="f-sub">Cyanotype 16px orthogonal drafting grid with technical callouts.</p></div>
        <div class="f-foot"><span>TOLERANCE ±0.02mm</span><span>SEC A–A</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SPEC TABLE</span><span class="f-tag">ISO-2768</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Width</span><strong>288 px</strong></div>
          <div class="f-kv"><span>Height</span><strong>224 px</strong></div>
          <div class="f-kv"><span>Depth</span><strong>1050 px</strong></div>
          <div class="f-kv"><span>Axis</span><strong>X-180°</strong></div>
        </div>
        <div class="f-foot"><span>APPROVED FOR PRODUCTION</span><span>CAD</span></div>`
    },
    {
      id: "fl-086", num: "086", name: "Newspaper Clipping", category: "tactile",
      kinetic: "press hinge-L", timing: "0.85s · Broadsheet",
      tags: ["newspaper", "press", "print", "serif", "vintage"],
      front: `
        <div class="f-top"><span class="f-badge">THE DAILY PIXEL</span><span class="f-tag">VOL. XCII</span></div>
        <div class="f-stack"><h3 class="f-title">CSS 3D Ushers New Era of Web Craft</h3><p class="f-sub">Zero-library flip cards sweep studios worldwide overnight.</p></div>
        <div class="f-foot"><span>EST. 1924 · 25¢</span><span>CONT. P.2 →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">PAGE 2 · COLUMN B</span><span class="f-tag">ARCHIVE</span></div>
        <p class="f-sub">Engineers praised pure stylesheet perspective transforms for delivering crisp 60fps legibility across mobile and desktop broadsheets alike.</p>
        <div class="f-foot"><span>Printed on Warm Newsprint</span><span>END</span></div>`
    },
    {
      id: "fl-087", num: "087", name: "Kraft Paper Tag", category: "tactile",
      kinetic: "tag -Y", timing: "0.80s · Craft -Y",
      tags: ["kraft", "paper", "tag", "organic", "handmade"],
      front: `
        <div class="f-top"><span class="f-badge">HANDCRAFTED</span><span class="f-tag">BATCH 09</span></div>
        <div class="f-stack"><h3 class="f-title">Recycled Kraft Stock</h3><p class="f-sub">Stitched dashed border &amp; warm natural fiber grain texture.</p></div>
        <div class="f-foot"><span>100% Post-Consumer Paper</span><span>CARE →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">ORIGIN &amp; CARE</span><span class="f-tag">ECO</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Weight</span><strong>320 GSM Uncoated</strong></div>
          <div class="f-list-item"><span>Ink</span><strong>Soy-Based Matte</strong></div>
          <div class="f-list-item"><span>Studio</span><strong>Portland, OR</strong></div>
        </div>
        <div class="f-foot"><span>Keep dry &amp; recycle</span><span>VERIFIED</span></div>`
    },
    {
      id: "fl-088", num: "088", name: "Woodgrain Plaque", category: "tactile",
      kinetic: "timber -X", timing: "0.90s · Heavy -X",
      tags: ["wood", "woodgrain", "plaque", "walnut", "tactile"],
      front: `
        <div class="f-top"><span class="f-badge">WALNUT</span><span class="f-tag">EST. 2018</span></div>
        <div class="f-stack"><h3 class="f-title">Engraved Workshop Sign</h3><p class="f-sub">CSS linear woodgrain striations with weighty 0.90s X-rotation.</p></div>
        <div class="f-foot"><span>Hand-oiled American Walnut</span><span>STAMP →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">MAKER’S MARK</span><span class="f-tag">NO. 088</span></div>
        <div class="f-stack"><h3 class="f-title">Built to Endure</h3><p class="f-sub">Crafted without image assets using layered CSS repeating gradients.</p></div>
        <div class="f-foot"><span>Signed by Workshop</span><span>BACK</span></div>`
    },
    {
      id: "fl-089", num: "089", name: "Instant Film", category: "tactile",
      kinetic: "shutter Y", timing: "0.78s · Film Y",
      tags: ["instant film", "camera", "analog", "frame", "photo"],
      front: `
        <div class="f-top"><span class="f-badge">ISO 640</span><span class="f-tag">EXP 08/10</span></div>
        <div class="f-stack"><h3 class="f-title">Neon Alley · Rain</h3><p class="f-sub">High-contrast instant matte frame with glossy shutter bezel.</p></div>
        <div class="f-foot"><span>f/2.8 · 1/60s</span><span>EXIF →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">FILM METADATA</span><span class="f-tag">ANALOG</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Stock</span><strong>Instant 600</strong></div>
          <div class="f-kv"><span>Lens</span><strong>95mm Glass</strong></div>
          <div class="f-kv"><span>Dev Time</span><strong>12 mins</strong></div>
          <div class="f-kv"><span>Temp</span><strong>21 °C</strong></div>
        </div>
        <div class="f-foot"><span>Store away from direct sun</span><span>FRAME 08</span></div>`
    },
    {
      id: "fl-090", num: "090", name: "Cassette J-Card", category: "tactile",
      kinetic: "deck hinge-B", timing: "0.85s · Bottom Hinge",
      tags: ["cassette", "mixtape", "retro", "80s", "music"],
      front: `
        <div class="f-top"><strong class="f-mono" style="font-size:11px">SIDE A · C-90 CHROME</strong><span class="f-tag">DOLBY B</span></div>
        <div style="margin:6px 0">${svg.cassette}</div>
        <div class="f-foot"><strong>SUMMER DRIVE MIX ’88</strong><span>FLIP B ↑</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SIDE B · 45 MIN</span><span class="f-tag">TYPE II</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>B1. Nightcall Highway</span><strong>4:19</strong></div>
          <div class="f-list-item"><span>B2. Sunset Overdrive</span><strong>3:54</strong></div>
          <div class="f-list-item"><span>B3. Tape Hiss Finale</span><strong>5:12</strong></div>
        </div>
        <div class="f-foot"><span>Rewind with pencil if needed</span><span>HIGH BIAS</span></div>`
    },

    /* ======================================================================
       10. KINETIC & MULTI-STAGE (fl-091 .. fl-100)
       ====================================================================== */
    {
      id: "fl-091", num: "091", name: "Split-Flap Departure Board", category: "kinetic",
      kinetic: "split-flap -X", timing: "0.56s · Mechanical",
      tags: ["split-flap", "airport", "departure", "mechanical", "solari"],
      front: `
        <div class="f-top"><span class="f-badge">DEPARTURES</span><span class="f-tag">14:25</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg" style="letter-spacing:0.14em">TOKYO · NRT</h3><p class="f-sub">FLIGHT JL 001 · GATE C12</p></div>
        <div class="f-foot"><span>STATUS: ON TIME</span><span>CLACK ▾</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">BOARDING NOW</span><span class="f-tag">GATE C12</span></div>
        <div class="f-stack" style="text-align:center"><h3 class="f-lg" style="letter-spacing:0.12em">FINAL CALL</h3><p class="f-sub">PASSENGERS PROCEED TO JETWAY</p></div>
        <div class="f-foot"><span>MECHANICAL SPLIT SEAM</span><span>LIVE</span></div>`
    },
    {
      id: "fl-092", num: "092", name: "Book Page Unfold", category: "kinetic",
      kinetic: "folio hinge-L", timing: "0.92s · Deep 1300px",
      tags: ["book", "page", "unfold", "folio", "spine"],
      front: `
        <div class="f-top"><span class="f-badge">CHAPTER IV</span><span class="f-tag">PAGE 84</span></div>
        <div class="f-stack"><h3 class="f-title">Kinetic Page Unfold</h3><p class="f-sub">Deep 1300px spine perspective simulates turning a crisp linen folio leaf.</p></div>
        <div class="f-foot"><span>Left-bound spine gutter</span><span>TURN →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">VERSO</span><span class="f-tag">PAGE 85</span></div>
        <p class="f-sub">“Every turn of the page reveals a second layer of context while keeping the reader spatially anchored.”</p>
        <div class="f-foot"><span>Right-bound reverse gutter</span><span>P. 85</span></div>`
    },
    {
      id: "fl-093", num: "093", name: "Accordion Fold", category: "kinetic",
      kinetic: "scaleX + Y", timing: "0.86s · Pleated",
      tags: ["accordion", "fold", "pleat", "origami", "brochure"],
      front: `
        <div class="f-top"><span class="f-badge">3-PANEL PLEAT</span><span class="f-tag">ORIGAMI</span></div>
        <div class="f-stack"><h3 class="f-title">Accordion Fold Card</h3><p class="f-sub">Simulated pleated light-shadow creases compress slightly as it flips.</p></div>
        <div class="f-foot"><span>scaleX(0.96) rotateY(180°)</span><span>FOLD</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">UNFOLDED</span><span class="f-tag">PANEL B</span></div>
        <div class="f-grid3">
          <div class="f-kv"><span>Panel 1</span><strong>Intro</strong></div>
          <div class="f-kv"><span>Panel 2</span><strong>Specs</strong></div>
          <div class="f-kv"><span>Panel 3</span><strong>Map</strong></div>
        </div>
        <div class="f-foot"><span>Brochure lighting creases</span><span>BACK</span></div>`
    },
    {
      id: "fl-094", num: "094", name: "Cube 90° Turn", category: "kinetic",
      kinetic: "cube -90deg", timing: "0.80s · 3D Prism",
      tags: ["cube", "90deg", "prism", "box", "3d"],
      front: `
        <div class="f-top"><span class="f-badge">FACE · 0°</span>${svg.cube}</div>
        <div class="f-stack"><h3 class="f-title">True 90° 3D Cube</h3><p class="f-sub">Front &amp; adjacent right face sit on orthogonal Z-planes (±130px).</p></div>
        <div class="f-foot"><span>rotateY(-90deg)</span><span>TURN 90°</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">FACE · 90°</span><span class="f-tag">ORTHOGONAL</span></div>
        <div class="f-code">front: rotateY(0) translateZ(130px)\nback:  rotateY(90°) translateZ(130px)</div>
        <div class="f-foot"><span>Crisp Z=0 landing plane</span><span>CUBE</span></div>`
    },
    {
      id: "fl-095", num: "095", name: "Peek-A-Boo Tilt", category: "kinetic",
      kinetic: "resting tilt Y", timing: "0.78s · Spring Tilt",
      tags: ["peek", "tilt", "angled", "3d", "resting"],
      front: `
        <div class="f-top"><span class="f-badge">RESTING TILT</span><span class="f-tag">-10° Y · 4° X</span></div>
        <div class="f-stack"><h3 class="f-title">Peek-A-Boo Angle</h3><p class="f-sub">Rests slightly turned in 3D space to invite interaction, then levels out on flip.</p></div>
        <div class="f-foot"><span>Natural affordance cue</span><span>PEEK →</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SQUARED UP</span><span class="f-tag">0° X · 180° Y</span></div>
        <p class="f-sub">Snaps flat to the viewport plane on the back side so dense details stay razor sharp and readable.</p>
        <div class="f-foot"><span>Spring overshoot settle</span><span>LEVEL</span></div>`
    },
    {
      id: "fl-096", num: "096", name: "Glare Shine + Flip", category: "kinetic",
      kinetic: "specular sweep", timing: "0.82s · Glare + Y",
      tags: ["glare", "shine", "specular", "sheen", "gloss"],
      front: `
        <div class="f-top"><span class="f-badge">SPECULAR</span><span class="f-tag">GLARE SWEEP</span></div>
        <div class="f-stack"><h3 class="f-title">Light Sweep + Flip</h3><p class="f-sub">A diagonal specular glare sweeps across the glass right as the card turns.</p></div>
        <div class="f-foot"><span>::after 115° light beam</span><span>SHINE ✦</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">COATED GLASS</span><span class="f-tag">ANTI-GLARE</span></div>
        <div class="f-code">.fl-front::after {\n  background: linear-gradient(115deg,\n    transparent, #fff7, transparent);\n}</div>
        <div class="f-foot"><span>Synchronized 0.75s sweep</span><span>BACK</span></div>`
    },
    {
      id: "fl-097", num: "097", name: "Spring Overshoot Flip", category: "kinetic",
      kinetic: "bezier(1.56)", timing: "0.95s · Elastic Y",
      tags: ["spring", "overshoot", "elastic", "bounce", "physics"],
      front: `
        <div class="f-top"><span class="f-badge">SPRING PHYSICS</span><span class="f-tag">BOUNCE 1.56</span></div>
        <div class="f-stack"><h3 class="f-title">Elastic Overshoot</h3><p class="f-sub">Overshoots past 180° with joyful kinetic rebound and +3% scale pop.</p></div>
        <div class="f-foot"><span>cubic-bezier(0.34, 1.56, 0.64, 1)</span><span>BOING</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">SETTLED</span><span class="f-tag">DAMPING ζ=0.6</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Overshoot</span><strong>~14°</strong></div>
          <div class="f-kv"><span>Scale Pop</span><strong>1.03×</strong></div>
        </div>
        <div class="f-foot"><span>Pure CSS — no JS physics loop</span><span>SPRING</span></div>`
    },
    {
      id: "fl-098", num: "098", name: "Curtain Peel", category: "kinetic",
      kinetic: "hinge-right", timing: "0.88s · Right Peel",
      tags: ["curtain", "peel", "right", "hinge", "stage"],
      front: `
        <div class="f-top"><span class="f-badge">STAGE CURTAIN</span><span class="f-tag">ORIGIN RIGHT</span></div>
        <div class="f-stack"><h3 class="f-title">Right-Edge Curtain Peel</h3><p class="f-sub">Peels open from left to right around the anchored right stage rail.</p></div>
        <div class="f-foot"><span>translateX(-100%) rotateY(180°)</span><span>← PEEL</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">BACKSTAGE</span><span class="f-tag">REVEALED</span></div>
        <div class="f-code">transform-origin: right center;\ntransform: translateX(-100%) rotateY(180deg);</div>
        <div class="f-foot"><span>Mirrors Left Door Hinge</span><span>STAGE</span></div>`
    },
    {
      id: "fl-099", num: "099", name: "Swinging Tag", category: "kinetic",
      kinetic: "pendulum Y+Z", timing: "0.92s · Top Swing",
      tags: ["swinging", "tag", "pendulum", "hangtag", "boutique"],
      front: `
        <div class="f-top"><span class="f-badge">HANG TAG</span><span class="f-tag">● EYELET</span></div>
        <div class="f-stack"><h3 class="f-title">Pendulum Swing Flip</h3><p class="f-sub">Suspended from top-center with spring overshoot and slight 2° Z sway.</p></div>
        <div class="f-foot"><span>origin: center top · rotateZ(2°)</span><span>SWING</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">EDITION TAG</span><span class="f-tag">#099 / 100</span></div>
        <div class="f-list">
          <div class="f-list-item"><span>Material</span><strong>Heavy Amber Card</strong></div>
          <div class="f-list-item"><span>Motion</span><strong>Pendulum Spring</strong></div>
        </div>
        <div class="f-foot"><span>Playful retail hangtag motion</span><span>TAGGED</span></div>`
    },
    {
      id: "fl-100", num: "100", name: "Isometric Hover Flip", category: "kinetic",
      kinetic: "iso → flat Y", timing: "0.85s · Isometric",
      tags: ["isometric", "3d", "hover", "spatial", "finale"],
      front: `
        <div class="f-top"><span class="f-badge">ISOMETRIC · #100</span><span class="f-tag">14°X · -5°Z</span></div>
        <div class="f-stack"><h3 class="f-lg">Spatial Finale</h3><p class="f-sub">Floats in an isometric projection plane, then flattens cleanly into the reverse view.</p></div>
        <div class="f-foot"><span>rotateX(14°) rotateZ(-5°)</span><span>ISO 3D</span></div>`,
      back: `
        <div class="f-top"><span class="f-badge">100 / 100 COMPLETE</span><span class="f-tag">PURE CSS3</span></div>
        <div class="f-grid2">
          <div class="f-kv"><span>Rest</span><strong>Iso Plane</strong></div>
          <div class="f-kv"><span>Flipped</span><strong>Flat 180° Y</strong></div>
        </div>
        <div class="f-foot"><span>Zero JS libs · Flip Studio</span><span>FINALE ✦</span></div>`
    }
  ];

  root.FLIP_CATEGORIES = FLIP_CATEGORIES;
  root.FLIP_CARDS = FLIP_CARDS;
})(typeof window !== "undefined" ? window : globalThis);
