/* ==========================================================================
   Flip Studio — Interactive Gallery Controller (Vanilla ES6, Zero Deps)
   ========================================================================== */

(function () {
  "use strict";

  const CATEGORIES = window.FLIP_CATEGORIES || [];
  const CARDS = window.FLIP_CARDS || [];

  const THEME_KEY = "flip-studio-theme";
  const MODE_KEY = "flip-studio-mode";

  const state = {
    theme: "dark",
    mode: "hover", // "hover" | "click"
    category: "all",
    query: "",
    allFlipped: false,
    flippedIds: new Set(),
    activeModalCard: null,
    activeCodeTab: "combined",
    lastFocused: null
  };

  // DOM References
  const el = {
    html: document.documentElement,
    themeMeta: document.querySelector('meta[name="theme-color"]'),
    themeToggle: document.getElementById("theme-toggle"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    modeHoverBtn: document.getElementById("mode-hover-btn"),
    modeClickBtn: document.getElementById("mode-click-btn"),
    flipAllBtn: document.getElementById("flip-all-btn"),
    flipAllLabel: document.getElementById("flip-all-label"),
    categoryPills: document.getElementById("category-pills"),
    resultsCount: document.getElementById("results-count"),
    statTotal: document.getElementById("stat-total"),
    grid: document.getElementById("flip-grid"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    modal: document.getElementById("code-modal"),
    modalBadge: document.getElementById("modal-badge"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalClose: document.getElementById("modal-close"),
    modalPreviewStage: document.getElementById("modal-preview-stage"),
    modalPreviewFlip: document.getElementById("modal-preview-flip"),
    modalCodeOutput: document.getElementById("modal-code-output"),
    codeTabs: document.querySelectorAll(".code-tab"),
    copyCodeBtn: document.getElementById("copy-code-btn"),
    copyCodeLabel: document.getElementById("copy-code-label"),
    toast: document.getElementById("toast")
  };

  const categoryNameMap = new Map(CATEGORIES.map((c) => [c.id, c.name]));

  // Cached stylesheet text for fast, accurate standalone CSS extraction
  let cachedFlipsCssText = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Theme & Mode Persistence
     ------------------------------------------------------------------------ */
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    el.html.setAttribute("data-theme", state.theme);
    if (el.themeMeta) {
      el.themeMeta.setAttribute("content", state.theme === "light" ? "#f3f6fc" : "#070b14");
    }
    if (el.themeToggle) {
      el.themeToggle.setAttribute(
        "aria-label",
        state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    safeStorageSet(THEME_KEY, state.theme);
  }

  function applyMode(mode) {
    state.mode = mode === "click" ? "click" : "hover";
    const isHover = state.mode === "hover";

    el.grid.classList.toggle("mode-hover", isHover);
    el.grid.classList.toggle("mode-click", !isHover);
    if (el.modalPreviewStage) {
      el.modalPreviewStage.classList.toggle("mode-hover", isHover);
      el.modalPreviewStage.classList.toggle("mode-click", !isHover);
    }

    el.modeHoverBtn.classList.toggle("is-active", isHover);
    el.modeHoverBtn.setAttribute("aria-pressed", String(isHover));
    el.modeClickBtn.classList.toggle("is-active", !isHover);
    el.modeClickBtn.setAttribute("aria-pressed", String(!isHover));

    safeStorageSet(MODE_KEY, state.mode);
  }

  /* ------------------------------------------------------------------------
     Filtering & Counts
     ------------------------------------------------------------------------ */
  function getCategoryCount(catId) {
    if (catId === "all") return CARDS.length;
    return CARDS.filter((card) => card.category === catId).length;
  }

  function getFilteredCards() {
    const q = state.query.trim().toLowerCase();
    return CARDS.filter((card) => {
      if (state.category !== "all" && card.category !== state.category) {
        return false;
      }
      if (!q) return true;
      const catName = (categoryNameMap.get(card.category) || "").toLowerCase();
      const haystack = [
        card.id,
        card.num,
        card.name,
        catName,
        card.kinetic,
        card.timing,
        ...(card.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCategoryPills() {
    const frag = document.createDocumentFragment();
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (state.category === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.dataset.category = cat.id;

      const label = document.createElement("span");
      label.textContent = cat.name;

      const count = document.createElement("span");
      count.className = "cat-count";
      count.textContent = String(getCategoryCount(cat.id));

      btn.appendChild(label);
      btn.appendChild(count);
      frag.appendChild(btn);
    });

    el.categoryPills.innerHTML = "";
    el.categoryPills.appendChild(frag);
  }

  function updateCategoryPillsActive() {
    const pills = el.categoryPills.querySelectorAll(".cat-pill");
    pills.forEach((pill) => {
      const active = pill.dataset.category === state.category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
  }

  /* ------------------------------------------------------------------------
     Card Scene Builder
     ------------------------------------------------------------------------ */
  function buildSceneElement(card, isFlipped) {
    const scene = document.createElement("div");
    scene.className = `fl-scene ${card.id}` + (isFlipped ? " is-flipped" : "");
    scene.setAttribute("tabindex", "0");
    scene.setAttribute("role", "button");
    scene.setAttribute("aria-pressed", String(Boolean(isFlipped)));
    scene.setAttribute(
      "aria-label",
      `${card.name} 3D flip card. Press Enter, Space, or click to flip.`
    );
    scene.dataset.cardId = card.id;

    scene.innerHTML = `
      <div class="fl-card">
        <div class="fl-face fl-front">${card.front}</div>
        <div class="fl-face fl-back">${card.back}</div>
      </div>
    `;
    return scene;
  }

  function setCardFlippedUI(tileEl, flipped) {
    const scene = tileEl.querySelector(".fl-scene");
    const flipBtn = tileEl.querySelector(".tile-flip-btn");
    if (scene) {
      scene.classList.toggle("is-flipped", flipped);
      scene.setAttribute("aria-pressed", String(flipped));
    }
    if (flipBtn) {
      flipBtn.classList.toggle("is-flipped-btn", flipped);
      flipBtn.textContent = flipped ? "Reset" : "Flip";
      flipBtn.setAttribute("aria-pressed", String(flipped));
    }
  }

  function toggleCardFlip(cardId, tileEl) {
    const nowFlipped = !state.flippedIds.has(cardId);
    if (nowFlipped) {
      state.flippedIds.add(cardId);
    } else {
      state.flippedIds.delete(cardId);
    }
    if (tileEl) {
      setCardFlippedUI(tileEl, nowFlipped);
    }
    syncFlipAllButtonState();
  }

  function syncFlipAllButtonState() {
    const visible = getFilteredCards();
    const allVisibleFlipped =
      visible.length > 0 && visible.every((c) => state.flippedIds.has(c.id));
    state.allFlipped = allVisibleFlipped;
    el.flipAllBtn.classList.toggle("is-active", allVisibleFlipped);
    el.flipAllBtn.setAttribute("aria-pressed", String(allVisibleFlipped));
    el.flipAllLabel.textContent = allVisibleFlipped ? "Reset All" : "Flip All";
  }

  /* ------------------------------------------------------------------------
     Render Gallery Grid
     ------------------------------------------------------------------------ */
  function renderGrid() {
    const filtered = getFilteredCards();
    el.resultsCount.textContent = `Showing ${filtered.length} of ${CARDS.length} flips`;

    if (filtered.length === 0) {
      el.grid.innerHTML = "";
      el.emptyState.hidden = false;
      syncFlipAllButtonState();
      return;
    }

    el.emptyState.hidden = true;
    const frag = document.createDocumentFragment();

    filtered.forEach((card) => {
      const isFlipped = state.flippedIds.has(card.id);
      const catLabel = categoryNameMap.get(card.category) || card.category;

      const tile = document.createElement("article");
      tile.className = "studio-tile";
      tile.dataset.cardId = card.id;

      // Header
      const head = document.createElement("div");
      head.className = "tile-head";
      head.innerHTML = `
        <div class="tile-title-wrap">
          <div class="tile-meta-row">
            <span class="tile-id">#${card.num}</span>
            <span class="tile-cat">${catLabel}</span>
          </div>
          <h2 class="tile-name">${card.name}</h2>
        </div>
        <span class="tile-kinetic-tag">${card.kinetic}</span>
      `;

      // Stage
      const stage = document.createElement("div");
      stage.className = "tile-stage";
      const scene = buildSceneElement(card, isFlipped);
      stage.appendChild(scene);

      // Footer
      const foot = document.createElement("div");
      foot.className = "tile-foot";
      foot.innerHTML = `
        <span class="tile-timing">${card.timing}</span>
        <div class="tile-actions">
          <button type="button" class="chip-btn tile-flip-btn${isFlipped ? " is-flipped-btn" : ""}" aria-pressed="${isFlipped}">${isFlipped ? "Reset" : "Flip"}</button>
          <button type="button" class="chip-btn copy-btn" data-copy-id="${card.id}">&lt;/&gt; Copy Code</button>
        </div>
      `;

      tile.appendChild(head);
      tile.appendChild(stage);
      tile.appendChild(foot);
      frag.appendChild(tile);
    });

    el.grid.innerHTML = "";
    el.grid.appendChild(frag);
    syncFlipAllButtonState();
  }

  /* ------------------------------------------------------------------------
     Standalone HTML + CSS Snippet Generator
     ------------------------------------------------------------------------ */
  const BASE_STANDALONE_CSS = `/* Base 3D Flip Structure */
.fl-scene {
  position: relative;
  width: 288px;
  height: 224px;
  perspective: 1000px;
  cursor: pointer;
}
.fl-card {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
}
.fl-face {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  overflow: hidden;
  box-sizing: border-box;
  font-family: "Plus Jakarta Sans", system-ui, sans-serif;
  box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.52);
}
.fl-front { z-index: 2; }
.fl-back { transform: rotateY(180deg); }

/* Micro-UI Helpers */
.f-top, .f-row, .f-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.f-stack { display: flex; flex-direction: column; gap: 4px; }
.f-badge { font-family: ui-monospace, monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 3px 8px; border-radius: 999px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.18); }
.f-tag { font-family: ui-monospace, monospace; font-size: 10px; font-weight: 600; opacity: 0.82; }
.f-title { margin: 0; font-size: 16px; font-weight: 800; line-height: 1.22; }
.f-lg { margin: 0; font-size: 22px; font-weight: 800; line-height: 1.1; }
.f-sub { margin: 0; font-size: 11.5px; line-height: 1.38; opacity: 0.84; }
.f-mono, .f-num { font-family: ui-monospace, monospace; }
.f-num { font-size: 13px; font-weight: 700; letter-spacing: 0.1em; }
.f-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.f-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.f-kv { display: flex; flex-direction: column; padding: 5px 7px; border-radius: 8px; background: rgba(0,0,0,0.18); border: 1px solid rgba(255,255,255,0.09); }
.f-kv span { font-size: 9px; text-transform: uppercase; opacity: 0.7; }
.f-kv strong { font-family: ui-monospace, monospace; font-size: 11px; }
.f-list { display: flex; flex-direction: column; gap: 4px; font-size: 11px; }
.f-list-item { display: flex; justify-content: space-between; gap: 8px; padding: 3px 0; border-bottom: 1px dashed rgba(255,255,255,0.14); }
.f-list-item:last-child { border-bottom: none; }
.f-bar { width: 100%; height: 5px; border-radius: 999px; background: rgba(255,255,255,0.16); overflow: hidden; }
.f-bar-fill { display: block; height: 100%; border-radius: 999px; background: currentColor; }
.f-code { font-family: ui-monospace, monospace; font-size: 10px; line-height: 1.45; padding: 7px 9px; border-radius: 9px; background: rgba(0,0,0,0.34); white-space: pre-wrap; }
.f-chips { display: flex; flex-wrap: wrap; gap: 4px; }
.f-chip { font-family: ui-monospace, monospace; font-size: 9.5px; padding: 2px 7px; border-radius: 6px; background: rgba(255,255,255,0.12); }
.f-foot { font-size: 10px; opacity: 0.82; padding-top: 6px; border-top: 1px solid rgba(255,255,255,0.12); }
.f-icon-box { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: rgba(255,255,255,0.14); }
.f-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; background: #34d399; }`;

  function extractCardCssRules(cardId) {
    const collected = [];

    // 1. Try reading directly from loaded flips.css stylesheet via CSSOM
    try {
      for (const sheet of Array.from(document.styleSheets)) {
        let rules;
        try {
          rules = sheet.cssRules;
        } catch (_) {
          continue;
        }
        if (!rules) continue;
        for (const rule of Array.from(rules)) {
          if (rule.selectorText && rule.selectorText.includes(`.${cardId}`)) {
            // Strip .mode-hover prefix so standalone snippet works immediately on hover + click
            const cleaned = rule.cssText
              .replace(/\.mode-hover\s+/g, "")
              .replace(/\[data-theme="light"\]\s+/g, "");
            collected.push(cleaned);
          }
        }
      }
    } catch (_) {
      // Fallback handled below
    }

    if (collected.length > 0) {
      return collected.join("\n");
    }

    // 2. Fallback: parse cached flips.css text if fetched
    if (cachedFlipsCssText) {
      const escaped = cardId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`[^\\n]*\\.${escaped}[^\\n]*`, "g");
      const matches = cachedFlipsCssText.match(re);
      if (matches && matches.length > 0) {
        return matches
          .filter((line) => !line.trim().startsWith("/*"))
          .map((line) => line.replace(/\.mode-hover\s+/g, ""))
          .join("\n");
      }
    }

    // 3. Minimal guaranteed working fallback
    return `.${cardId}:hover .fl-card, .${cardId}.is-flipped .fl-card { transform: rotateY(180deg); }`;
  }

  function formatHtmlSnippet(card) {
    const cleanFront = card.front.trim().replace(/\n\s+/g, "\n      ");
    const cleanBack = card.back.trim().replace(/\n\s+/g, "\n      ");
    return `<div class="fl-scene ${card.id}" tabindex="0" role="button" aria-pressed="false"
     onclick="this.classList.toggle('is-flipped'); this.setAttribute('aria-pressed', this.classList.contains('is-flipped'));"
     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
  <div class="fl-card">
    <div class="fl-face fl-front">
      ${cleanFront}
    </div>
    <div class="fl-face fl-back">
      ${cleanBack}
    </div>
  </div>
</div>`;
  }

  function formatCssSnippet(card) {
    const cardRules = extractCardCssRules(card.id);
    return `${BASE_STANDALONE_CSS}\n\n/* #${card.num} ${card.name} (.${card.id}) */\n${cardRules}`;
  }

  function formatCombinedSnippet(card) {
    const html = formatHtmlSnippet(card);
    const css = formatCssSnippet(card);
    return `<!-- #${card.num} ${card.name} — Standalone 3D Flip Card -->\n${html}\n\n<style>\n${css}\n</style>`;
  }

  function getActiveModalCode() {
    const card = state.activeModalCard;
    if (!card) return "";
    if (state.activeCodeTab === "html") return formatHtmlSnippet(card);
    if (state.activeCodeTab === "css") return formatCssSnippet(card);
    return formatCombinedSnippet(card);
  }

  function updateModalCodeDisplay() {
    el.modalCodeOutput.textContent = getActiveModalCode();
    el.codeTabs.forEach((tab) => {
      const active = tab.dataset.tab === state.activeCodeTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  /* ------------------------------------------------------------------------
     Modal Lifecycle
     ------------------------------------------------------------------------ */
  function openCodeModal(cardId) {
    const card = CARDS.find((c) => c.id === cardId);
    if (!card) return;

    state.activeModalCard = card;
    state.activeCodeTab = "combined";
    state.lastFocused = document.activeElement;

    const catLabel = categoryNameMap.get(card.category) || card.category;
    el.modalBadge.textContent = `#${card.num}`;
    el.modalTitle.textContent = card.name;
    el.modalSubtitle.textContent = `${catLabel} · ${card.kinetic} · ${card.timing}`;

    // Render live interactive preview inside modal
    el.modalPreviewStage.innerHTML = "";
    const previewScene = buildSceneElement(card, false);
    el.modalPreviewStage.appendChild(previewScene);
    el.modalPreviewFlip.textContent = "Flip Card";

    updateModalCodeDisplay();
    el.copyCodeLabel.textContent = "Copy Snippet";

    el.modal.hidden = false;
    document.body.style.overflow = "hidden";
    el.modalClose.focus();
  }

  function closeCodeModal() {
    if (el.modal.hidden) return;
    el.modal.hidden = true;
    document.body.style.overflow = "";
    state.activeModalCard = null;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Theme toggle
    el.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Trigger mode toggle
    el.modeHoverBtn.addEventListener("click", () => {
      applyMode("hover");
      showToast("Trigger mode: Hover + Click");
    });
    el.modeClickBtn.addEventListener("click", () => {
      applyMode("click");
      showToast("Trigger mode: Click / Keyboard only");
    });

    // Flip All / Reset All
    el.flipAllBtn.addEventListener("click", () => {
      const visible = getFilteredCards();
      const targetFlip = !state.allFlipped;
      visible.forEach((card) => {
        if (targetFlip) {
          state.flippedIds.add(card.id);
        } else {
          state.flippedIds.delete(card.id);
        }
      });

      const tiles = el.grid.querySelectorAll(".studio-tile");
      tiles.forEach((tile) => {
        const id = tile.dataset.cardId;
        setCardFlippedUI(tile, state.flippedIds.has(id));
      });

      syncFlipAllButtonState();
      showToast(
        targetFlip
          ? `Flipped all ${visible.length} visible cards`
          : `Reset all ${visible.length} visible cards`
      );
    });

    // Search input
    el.searchInput.addEventListener("input", () => {
      state.query = el.searchInput.value;
      el.searchClear.hidden = state.query.length === 0;
      renderGrid();
    });

    el.searchClear.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      renderGrid();
      el.searchInput.focus();
    });

    el.resetFiltersBtn.addEventListener("click", () => {
      state.category = "all";
      state.query = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      updateCategoryPillsActive();
      renderGrid();
    });

    // Category filter pills delegation
    el.categoryPills.addEventListener("click", (event) => {
      const pill = event.target.closest(".cat-pill");
      if (!pill) return;
      state.category = pill.dataset.category || "all";
      updateCategoryPillsActive();
      renderGrid();
    });

    // Gallery interactions (Card click, Tile Flip button, Copy Code button)
    el.grid.addEventListener("click", (event) => {
      const copyBtn = event.target.closest(".copy-btn");
      if (copyBtn) {
        openCodeModal(copyBtn.dataset.copyId);
        return;
      }

      const flipBtn = event.target.closest(".tile-flip-btn");
      if (flipBtn) {
        const tile = flipBtn.closest(".studio-tile");
        if (tile) toggleCardFlip(tile.dataset.cardId, tile);
        return;
      }

      const scene = event.target.closest(".fl-scene");
      if (scene) {
        const tile = scene.closest(".studio-tile");
        toggleCardFlip(scene.dataset.cardId, tile);
      }
    });

    // Keyboard flip on Enter / Space for every .fl-scene
    el.grid.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const scene = event.target.closest(".fl-scene");
      if (!scene) return;
      event.preventDefault();
      const tile = scene.closest(".studio-tile");
      toggleCardFlip(scene.dataset.cardId, tile);
    });

    // Modal preview flip (click, keyboard, or preview button)
    el.modalPreviewStage.addEventListener("click", (event) => {
      const scene = event.target.closest(".fl-scene");
      if (!scene) return;
      const flipped = scene.classList.toggle("is-flipped");
      scene.setAttribute("aria-pressed", String(flipped));
      el.modalPreviewFlip.textContent = flipped ? "Reset Card" : "Flip Card";
    });

    el.modalPreviewStage.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const scene = event.target.closest(".fl-scene");
      if (!scene) return;
      event.preventDefault();
      const flipped = scene.classList.toggle("is-flipped");
      scene.setAttribute("aria-pressed", String(flipped));
      el.modalPreviewFlip.textContent = flipped ? "Reset Card" : "Flip Card";
    });

    el.modalPreviewFlip.addEventListener("click", () => {
      const scene = el.modalPreviewStage.querySelector(".fl-scene");
      if (!scene) return;
      const flipped = scene.classList.toggle("is-flipped");
      scene.setAttribute("aria-pressed", String(flipped));
      el.modalPreviewFlip.textContent = flipped ? "Reset Card" : "Flip Card";
    });

    // Modal code tabs
    el.codeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeCodeTab = tab.dataset.tab;
        updateModalCodeDisplay();
      });
    });

    // Copy snippet button
    el.copyCodeBtn.addEventListener("click", async () => {
      const code = getActiveModalCode();
      try {
        await copyTextToClipboard(code);
        el.copyCodeLabel.textContent = "Copied!";
        showToast(`Copied ${state.activeCodeTab.toUpperCase()} for ${state.activeModalCard.name}`);
        setTimeout(() => {
          el.copyCodeLabel.textContent = "Copy Snippet";
        }, 1800);
      } catch (_) {
        showToast("Clipboard unavailable — select code manually");
      }
    });

    // Modal close handlers
    el.modalClose.addEventListener("click", closeCodeModal);
    el.modal.addEventListener("click", (event) => {
      if (event.target === el.modal) closeCodeModal();
    });

    // Global keyboard shortcuts ("/" to search, "Escape" to close modal)
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!el.modal.hidden) {
          closeCodeModal();
        } else if (document.activeElement === el.searchInput && state.query) {
          el.searchClear.click();
        }
        return;
      }

      if (
        event.key === "/" &&
        el.modal.hidden &&
        document.activeElement !== el.searchInput &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        event.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialization
     ------------------------------------------------------------------------ */
  function init() {
    if (el.statTotal) {
      el.statTotal.textContent = String(CARDS.length);
    }

    const savedTheme = safeStorageGet(THEME_KEY);
    applyTheme(savedTheme || "dark");

    const savedMode = safeStorageGet(MODE_KEY);
    applyMode(savedMode || "hover");

    renderCategoryPills();
    renderGrid();
    bindEvents();

    // Opportunistically cache flips.css text over HTTP(S) as a backup for CSSOM extraction
    if (window.location.protocol.startsWith("http")) {
      fetch("flips.css")
        .then((res) => (res.ok ? res.text() : null))
        .then((txt) => {
          if (txt) cachedFlipsCssText = txt;
        })
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
