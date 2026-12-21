/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Flip Studio — 1,000+ 3D Flip Cards & Agentic UI Studio Controller
   Pure Vanilla ES6 · Zero Dependencies · Paginated 60fps + IntersectionObserver
   ========================================================================== */

(function () {
  "use strict";

  const CATEGORIES = window.FLIP_CATEGORIES || [];
  const SKINS = window.FLIP_SKINS || [];
  const USE_CASES = window.FLIP_USE_CASES || [];
  const CATALOG = window.FLIP_CATALOG || [];
  const renderFaces = window.renderFlipItemFaces;

  const THEME_KEY = "flip-studio-theme";
  const MODE_KEY = "flip-studio-mode";
  const PAGE_SIZE = 36;
  const BASE_PAGES_URL = "https://eabhisoft.github.io/flip/";

  const categoryNameMap = new Map(CATEGORIES.map((c) => [c.id, c.name]));
  const skinMap = new Map(SKINS.map((s) => [s.id, s]));
  const useCaseNameMap = new Map(USE_CASES.map((u) => [u.id, u.name]));
  const catalogMap = new Map(CATALOG.map((item) => [item.id, item]));

  const FRAME_META = {
    agent: {
      className: "frame-agent",
      title: "AI Agent Workspace · Live Showcase Grid",
      sub: "Drop AI & Agentic cards here · Drag to reorder · Click to inspect",
      presetUseCase: "ai-agentic"
    },
    pricing: {
      className: "frame-pricing",
      title: "SaaS Pricing & SLA Comparison Deck",
      sub: "Interactive flip tiers with SLA quotas & custom branding",
      presetUseCase: "saas-cloud"
    },
    flashcard: {
      className: "frame-flashcard",
      title: "Interactive Study & Eval Flashcard Deck",
      sub: "Flip cards via hover, click, or keyboard Space / Enter",
      presetUseCase: "developer-ide"
    },
    portfolio: {
      className: "frame-portfolio",
      title: "Editorial Showcase & Portfolio Wall",
      sub: "Curate a bespoke 3D flip gallery and export in 4 formats",
      presetUseCase: "editorial-brand"
    }
  };

  let uidCounter = 1;
  function makeCanvasItem(cardId, overrides) {
    const card = catalogMap.get(cardId) || CATALOG[0];
    if (!card) return null;
    return {
      uid: `ci-${uidCounter++}`,
      cardId: card.id,
      skinOverride: (overrides && overrides.skinOverride) || card.skin,
      frontTitle: (overrides && overrides.frontTitle) || "",
      backTitle: (overrides && overrides.backTitle) || "",
      accent: (overrides && overrides.accent) || "",
      scale: (overrides && overrides.scale) || 1,
      speed: (overrides && overrides.speed) || 0.72,
      flipped: false
    };
  }

  function getStarterIdsForFrame(frameKey) {
    const meta = FRAME_META[frameKey] || FRAME_META.agent;
    const matches = CATALOG.filter((c) => c.useCase === meta.presetUseCase);
    const picks = [];
    const seenArch = new Set();
    for (const item of matches) {
      if (!seenArch.has(item.archetype)) {
        picks.push(item.id);
        seenArch.add(item.archetype);
      }
      if (picks.length >= 3) break;
    }
    return picks.length ? picks : CATALOG.slice(0, 3).map((c) => c.id);
  }

  const state = {
    theme: "dark",
    mode: "hover",
    view: "gallery", // "gallery" | "studio" | "agentic"
    useCase: "all",
    skin: "all",
    category: "all",
    query: "",
    currentPage: 1,
    extraLoaded: 0, // incremented by +36 when user clicks "Load +36 More"
    flippedIds: new Set(),
    allPageFlipped: false,
    canvasFrame: "agent",
    canvasItems: [],
    selectedCanvasUid: null,
    paletteQuery: "",
    paletteUseCase: "all",
    paletteSkin: "all",
    apiUseCase: "ai-agentic",
    apiSkin: "all",
    modalTarget: null, // { type: "card", card, custom } | { type: "canvas" }
    activeCodeTab: "html",
    lastFocused: null
  };

  // DOM References
  const el = {
    html: document.documentElement,
    themeMeta: document.querySelector('meta[name="theme-color"]'),
    brandHome: document.getElementById("brand-home"),
    brandPillCount: document.getElementById("brand-pill-count"),
    statTotal: document.getElementById("stat-total"),
    themeToggle: document.getElementById("theme-toggle"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    modeHoverBtn: document.getElementById("mode-hover-btn"),
    modeClickBtn: document.getElementById("mode-click-btn"),
    flipAllBtn: document.getElementById("flip-all-btn"),
    flipAllLabel: document.getElementById("flip-all-label"),
    topbarStudioBtn: document.getElementById("topbar-studio-btn"),
    topbarCanvasBadge: document.getElementById("topbar-canvas-badge"),
    studioTabCount: document.getElementById("studio-tab-count"),
    viewTabs: document.querySelectorAll(".view-tab"),
    viewGallery: document.getElementById("view-gallery"),
    viewStudio: document.getElementById("view-studio"),
    viewAgentic: document.getElementById("view-agentic"),
    usecasePills: document.getElementById("usecase-pills"),
    skinPills: document.getElementById("skin-pills"),
    categoryPills: document.getElementById("category-pills"),
    clearAllFilters: document.getElementById("clear-all-filters"),
    resultsCount: document.getElementById("results-count"),
    grid: document.getElementById("flip-grid"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    paginationBar: document.getElementById("pagination-bar"),
    paginationInfo: document.getElementById("pagination-info"),
    pagePrevBtn: document.getElementById("page-prev-btn"),
    pageNextBtn: document.getElementById("page-next-btn"),
    pageNumbers: document.getElementById("page-numbers"),
    loadMoreBtn: document.getElementById("load-more-btn"),
    dropDock: document.getElementById("drop-dock"),
    dockHint: document.getElementById("dock-hint"),
    dockChips: document.getElementById("dock-chips"),
    dockOpenStudio: document.getElementById("dock-open-studio"),
    dockExportDeck: document.getElementById("dock-export-deck"),
    paletteSearch: document.getElementById("palette-search"),
    paletteUsecase: document.getElementById("palette-usecase"),
    paletteSkin: document.getElementById("palette-skin"),
    paletteList: document.getElementById("palette-list"),
    frameBtns: document.querySelectorAll(".frame-btn"),
    appFrameShell: document.getElementById("app-frame-shell"),
    frameChromeTitle: document.getElementById("frame-chrome-title"),
    frameChromeSub: document.getElementById("frame-chrome-sub"),
    canvasDropzone: document.getElementById("canvas-dropzone"),
    canvasFlipAllBtn: document.getElementById("canvas-flip-all-btn"),
    canvasPresetBtn: document.getElementById("canvas-preset-btn"),
    canvasClearBtn: document.getElementById("canvas-clear-btn"),
    canvasExportBtn: document.getElementById("canvas-export-btn"),
    inspCardRef: document.getElementById("insp-card-ref"),
    inspEmpty: document.getElementById("insp-empty"),
    inspForm: document.getElementById("insp-form"),
    inspFrontTitle: document.getElementById("insp-front-title"),
    inspBackTitle: document.getElementById("insp-back-title"),
    inspSkin: document.getElementById("insp-skin"),
    inspAccent: document.getElementById("insp-accent"),
    inspAccentReset: document.getElementById("insp-accent-reset"),
    inspScale: document.getElementById("insp-scale"),
    inspScaleVal: document.getElementById("insp-scale-val"),
    inspSpeed: document.getElementById("insp-speed"),
    inspSpeedVal: document.getElementById("insp-speed-val"),
    inspFlipBtn: document.getElementById("insp-flip-btn"),
    inspExportBtn: document.getElementById("insp-export-btn"),
    inspRemoveBtn: document.getElementById("insp-remove-btn"),
    swatchDots: document.querySelectorAll(".swatch-dot"),
    agentGlobalPrompt: document.getElementById("agent-global-prompt"),
    copyAgentPromptBtn: document.getElementById("copy-agent-prompt-btn"),
    apiUsecase: document.getElementById("api-usecase"),
    apiSkin: document.getElementById("api-skin"),
    apiMatchSummary: document.getElementById("api-match-summary"),
    apiJsonPreview: document.getElementById("api-json-preview"),
    copyApiJsonBtn: document.getElementById("copy-api-json-btn"),
    copyStaticBtns: document.querySelectorAll(".copy-static-btn"),
    modal: document.getElementById("code-modal"),
    modalBadge: document.getElementById("modal-badge"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalClose: document.getElementById("modal-close"),
    modalPreviewLabel: document.getElementById("modal-preview-label"),
    modalPreviewStage: document.getElementById("modal-preview-stage"),
    modalPreviewFlip: document.getElementById("modal-preview-flip"),
    modalPreviewNote: document.getElementById("modal-preview-note"),
    modalAddCanvasBtn: document.getElementById("modal-add-canvas-btn"),
    modalCodeOutput: document.getElementById("modal-code-output"),
    codeTabs: document.querySelectorAll(".code-tab"),
    copyCodeBtn: document.getElementById("copy-code-btn"),
    copyCodeLabel: document.getElementById("copy-code-label"),
    toast: document.getElementById("toast")
  };

  let cachedFlipsCssText = null;
  let cachedSkinsCssText = null;
  let toastTimer = null;
  let searchDebounce = null;
  let tileObserver = null;

  /* ------------------------------------------------------------------------
     Helpers: Toast, Storage, Theme, Trigger Mode, Clipboard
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
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

    [el.grid, el.canvasDropzone, el.modalPreviewStage].forEach((node) => {
      if (!node) return;
      node.classList.toggle("mode-hover", isHover);
      node.classList.toggle("mode-click", !isHover);
    });

    el.modeHoverBtn.classList.toggle("is-active", isHover);
    el.modeHoverBtn.setAttribute("aria-pressed", String(isHover));
    el.modeClickBtn.classList.toggle("is-active", !isHover);
    el.modeClickBtn.setAttribute("aria-pressed", String(!isHover));

    safeStorageSet(MODE_KEY, state.mode);
  }

  /* ------------------------------------------------------------------------
     Studio View Switcher (Gallery | Drag & Drop Canvas | Agentic API)
     ------------------------------------------------------------------------ */
  function setActiveView(viewName) {
    state.view = ["gallery", "studio", "agentic"].includes(viewName) ? viewName : "gallery";

    el.viewGallery.hidden = state.view !== "gallery";
    el.viewStudio.hidden = state.view !== "studio";
    el.viewAgentic.hidden = state.view !== "agentic";
    el.dropDock.hidden = state.view !== "gallery";

    el.viewTabs.forEach((tab) => {
      const active = tab.dataset.view === state.view;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (state.view === "studio") {
      renderPaletteList();
      renderCanvasStage();
      renderInspector();
    } else if (state.view === "agentic") {
      renderAgenticExplorer();
    }
  }

  /* ------------------------------------------------------------------------
     IntersectionObserver for 60fps Offscreen Animation Pausing
     ------------------------------------------------------------------------ */
  function setupIntersectionObserver() {
    if (tileObserver) {
      tileObserver.disconnect();
    }
    if (typeof window.IntersectionObserver !== "function") return;

    tileObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.dataset.offscreen = entry.isIntersecting ? "false" : "true";
        }
      },
      { rootMargin: "120px 0px" }
    );

    const tiles = el.grid.querySelectorAll(".studio-tile");
    tiles.forEach((tile) => {
      tile.dataset.offscreen = "false";
      tileObserver.observe(tile);
    });
  }

  /* ------------------------------------------------------------------------
     Multi-Facet Filtering & Pagination (36 cards/page)
     ------------------------------------------------------------------------ */
  function matchesQuery(item, q) {
    if (!q) return true;
    const catName = (categoryNameMap.get(item.category) || "").toLowerCase();
    const haystack = [
      item.id,
      item.num,
      item.name,
      item.archetype,
      item.archetypeName,
      catName,
      item.skin,
      item.skinName,
      item.useCase,
      item.useCaseName,
      item.kinetic,
      ...(item.tags || [])
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (state.useCase !== "all" && item.useCase !== state.useCase) return false;
      if (state.skin !== "all" && item.skin !== state.skin) return false;
      if (state.category !== "all" && item.category !== state.category) return false;
      return matchesQuery(item, q);
    });
  }

  function getVisibleSlice(filtered) {
    const start = (state.currentPage - 1) * PAGE_SIZE;
    const end = Math.min(filtered.length, start + PAGE_SIZE + state.extraLoaded);
    return {
      start,
      end,
      items: filtered.slice(start, end)
    };
  }

  function hasActiveFilters() {
    return (
      state.useCase !== "all" ||
      state.skin !== "all" ||
      state.category !== "all" ||
      state.query.trim().length > 0
    );
  }

  function renderFilterPills() {
    // Use Case Pills
    const uFrag = document.createDocumentFragment();
    USE_CASES.forEach((uc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isAi = uc.id === "ai-agentic";
      btn.className =
        "cat-pill" +
        (isAi ? " is-ai-pill" : "") +
        (state.useCase === uc.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.useCase === uc.id));
      btn.dataset.usecase = uc.id;
      const count = uc.id === "all" ? CATALOG.length : CATALOG.filter((i) => i.useCase === uc.id).length;
      btn.innerHTML = `<span>${uc.name}</span><span class="cat-count">${count}</span>`;
      uFrag.appendChild(btn);
    });
    el.usecasePills.innerHTML = "";
    el.usecasePills.appendChild(uFrag);

    // Skin Pills
    const sFrag = document.createDocumentFragment();
    const allSkinBtn = document.createElement("button");
    allSkinBtn.type = "button";
    allSkinBtn.className = "cat-pill" + (state.skin === "all" ? " is-active" : "");
    allSkinBtn.setAttribute("role", "tab");
    allSkinBtn.setAttribute("aria-selected", String(state.skin === "all"));
    allSkinBtn.dataset.skin = "all";
    allSkinBtn.innerHTML = `<span>All Skins</span><span class="cat-count">${CATALOG.length}</span>`;
    sFrag.appendChild(allSkinBtn);

    SKINS.forEach((sk) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (state.skin === sk.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.skin === sk.id));
      btn.dataset.skin = sk.id;
      const count = CATALOG.filter((i) => i.skin === sk.id).length;
      btn.innerHTML = `<span class="skin-dot" style="background:${sk.accent}"></span><span>${sk.name}</span><span class="cat-count">${count}</span>`;
      sFrag.appendChild(btn);
    });
    el.skinPills.innerHTML = "";
    el.skinPills.appendChild(sFrag);

    // 3D Category Pills
    const cFrag = document.createDocumentFragment();
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (state.category === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.dataset.category = cat.id;
      const count = cat.id === "all" ? CATALOG.length : CATALOG.filter((i) => i.category === cat.id).length;
      btn.innerHTML = `<span>${cat.name}</span><span class="cat-count">${count}</span>`;
      cFrag.appendChild(btn);
    });
    el.categoryPills.innerHTML = "";
    el.categoryPills.appendChild(cFrag);
  }

  function syncFilterPillsActive() {
    el.usecasePills.querySelectorAll(".cat-pill").forEach((pill) => {
      const active = pill.dataset.usecase === state.useCase;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    el.skinPills.querySelectorAll(".cat-pill").forEach((pill) => {
      const active = pill.dataset.skin === state.skin;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    el.categoryPills.querySelectorAll(".cat-pill").forEach((pill) => {
      const active = pill.dataset.category === state.category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    el.clearAllFilters.hidden = !hasActiveFilters();
  }

  /* ------------------------------------------------------------------------
     3D Card Scene Builder
     ------------------------------------------------------------------------ */
  function buildSceneElement(card, isFlipped, custom) {
    const skinId = (custom && custom.skinOverride) || card.skin;
    const skinObj = skinMap.get(skinId) || SKINS[0];
    const effectiveCard = skinId === card.skin ? card : Object.assign({}, card, { skin: skinObj.id, skinClass: skinObj.className, skinName: skinObj.name });

    const faces = renderFaces(effectiveCard, custom);
    const scene = document.createElement("div");
    scene.className = `fl-scene ${card.archetype} ${skinObj.className}` + (isFlipped ? " is-flipped" : "");
    scene.setAttribute("tabindex", "0");
    scene.setAttribute("role", "button");
    scene.setAttribute("aria-pressed", String(Boolean(isFlipped)));
    scene.setAttribute(
      "aria-label",
      `${card.name} 3D flip card. Press Enter, Space, or click to flip.`
    );
    scene.dataset.cardId = card.id;

    if (custom) {
      if (custom.accent) {
        scene.dataset.customAccent = "true";
        scene.style.setProperty("--studio-accent", custom.accent);
      }
      if (custom.scale && Number(custom.scale) !== 1) {
        scene.dataset.customScale = "true";
        scene.style.setProperty("--studio-scale", String(custom.scale));
      }
      if (custom.speed && Math.abs(Number(custom.speed) - 0.72) > 0.01) {
        scene.dataset.customSpeed = "true";
        scene.style.setProperty("--studio-speed", `${custom.speed}s`);
      }
    }

    scene.innerHTML = `
      <div class="fl-card">
        <div class="fl-face fl-front">${faces.front}</div>
        <div class="fl-face fl-back">${faces.back}</div>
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
    if (nowFlipped) state.flippedIds.add(cardId);
    else state.flippedIds.delete(cardId);
    if (tileEl) setCardFlippedUI(tileEl, nowFlipped);
    syncFlipAllButtonState();
  }

  function syncFlipAllButtonState() {
    const filtered = getFilteredItems();
    const slice = getVisibleSlice(filtered).items;
    const allFlipped = slice.length > 0 && slice.every((c) => state.flippedIds.has(c.id));
    state.allPageFlipped = allFlipped;
    el.flipAllBtn.classList.toggle("is-active", allFlipped);
    el.flipAllBtn.setAttribute("aria-pressed", String(allFlipped));
    el.flipAllLabel.textContent = allFlipped ? "Reset Page" : "Flip Page";
  }

  /* ------------------------------------------------------------------------
     Render Gallery Grid + Pagination
     ------------------------------------------------------------------------ */
  function renderPagination(filteredTotal, sliceStart, sliceEnd) {
    const totalPages = Math.max(1, Math.ceil(filteredTotal / PAGE_SIZE));
    el.paginationBar.hidden = filteredTotal === 0;
    if (filteredTotal === 0) return;

    el.paginationInfo.textContent = `Page ${state.currentPage} of ${totalPages} · ${PAGE_SIZE}/page`;
    el.pagePrevBtn.disabled = state.currentPage <= 1;
    el.pageNextBtn.disabled = state.currentPage >= totalPages;

    const remaining = filteredTotal - sliceEnd;
    el.loadMoreBtn.hidden = remaining <= 0;
    el.loadMoreBtn.textContent = remaining > 0 ? `Load +${Math.min(PAGE_SIZE, remaining)} More` : "All Loaded";

    // Build compact page number buttons (1 ... curr-1 curr curr+1 ... last)
    const pages = [];
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || Math.abs(p - state.currentPage) <= 1) {
        pages.push(p);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }

    const frag = document.createDocumentFragment();
    pages.forEach((p) => {
      if (p === "...") {
        const sp = document.createElement("span");
        sp.className = "page-ellipsis";
        sp.textContent = "…";
        frag.appendChild(sp);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "page-btn" + (p === state.currentPage ? " is-active" : "");
        btn.dataset.page = String(p);
        btn.textContent = String(p);
        btn.setAttribute("aria-label", `Go to page ${p}`);
        if (p === state.currentPage) btn.setAttribute("aria-current", "page");
        frag.appendChild(btn);
      }
    });
    el.pageNumbers.innerHTML = "";
    el.pageNumbers.appendChild(frag);
  }

  function renderGrid() {
    const filtered = getFilteredItems();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.currentPage > totalPages) state.currentPage = 1;

    const { start, end, items } = getVisibleSlice(filtered);

    if (filtered.length === 0) {
      el.resultsCount.textContent = `Showing 0 of ${CATALOG.length.toLocaleString()} styles`;
      el.grid.innerHTML = "";
      el.emptyState.hidden = false;
      renderPagination(0, 0, 0);
      syncFlipAllButtonState();
      return;
    }

    el.resultsCount.textContent = `Showing ${start + 1}–${end} of ${filtered.length.toLocaleString()} styles`;
    el.emptyState.hidden = true;

    const frag = document.createDocumentFragment();
    items.forEach((card) => {
      const isFlipped = state.flippedIds.has(card.id);
      const isAi = card.useCase === "ai-agentic";
      const catLabel = categoryNameMap.get(card.category) || card.category;

      const tile = document.createElement("article");
      tile.className = "studio-tile";
      tile.dataset.cardId = card.id;
      tile.setAttribute("draggable", "true");

      const head = document.createElement("div");
      head.className = "tile-head";
      head.innerHTML = `
        <div class="tile-title-wrap">
          <div class="tile-badges-row">
            <span class="tile-id">#${card.num}</span>
            <span class="tile-use-badge${isAi ? " is-ai" : ""}">${card.useCaseName}</span>
            <span class="tile-skin-badge">${card.skinName}</span>
          </div>
          <h2 class="tile-name">${escapeHtml(card.name)}</h2>
        </div>
        <span class="tile-kinetic-tag" title="${catLabel}">${card.kinetic}</span>
      `;

      const stage = document.createElement("div");
      stage.className = "tile-stage";
      stage.appendChild(buildSceneElement(card, isFlipped));

      const foot = document.createElement("div");
      foot.className = "tile-foot";
      foot.innerHTML = `
        <span class="tile-timing">${card.archetype} · ${card.timing}</span>
        <div class="tile-actions">
          <button type="button" class="chip-btn tile-flip-btn${isFlipped ? " is-flipped-btn" : ""}" aria-pressed="${isFlipped}">${isFlipped ? "Reset" : "Flip"}</button>
          <button type="button" class="chip-btn add-canvas-btn" data-add-id="${card.id}" title="Add to Drag &amp; Drop Canvas">+ Canvas</button>
          <button type="button" class="chip-btn copy-btn" data-copy-id="${card.id}">&lt;/&gt; Export</button>
        </div>
      `;

      tile.appendChild(head);
      tile.appendChild(stage);
      tile.appendChild(foot);
      frag.appendChild(tile);
    });

    el.grid.innerHTML = "";
    el.grid.appendChild(frag);
    renderPagination(filtered.length, start, end);
    syncFlipAllButtonState();
    setupIntersectionObserver();
  }

  /* ------------------------------------------------------------------------
     Drag & Drop Studio Canvas + Drop Zone Dock + Live Property Inspector
     ------------------------------------------------------------------------ */
  function syncCanvasCounts() {
    const n = state.canvasItems.length;
    el.topbarCanvasBadge.textContent = String(n);
    el.studioTabCount.textContent = String(n);
    el.dockHint.textContent =
      n > 0
        ? `${n} card${n === 1 ? "" : "s"} on Canvas · Drag more or open Studio`
        : "Drag any flip card here or click + Canvas";

    const frag = document.createDocumentFragment();
    state.canvasItems.slice(0, 8).forEach((ci) => {
      const card = catalogMap.get(ci.cardId);
      if (!card) return;
      const chip = document.createElement("span");
      chip.className = "dock-chip";
      chip.innerHTML = `<span>#${card.num} ${escapeHtml(card.blueprintLabel)}</span><button type="button" class="dock-chip-rm" data-rm-uid="${ci.uid}" aria-label="Remove #${card.num}">&times;</button>`;
      frag.appendChild(chip);
    });
    if (n > 8) {
      const more = document.createElement("span");
      more.className = "dock-chip";
      more.textContent = `+${n - 8} more`;
      frag.appendChild(more);
    }
    el.dockChips.innerHTML = "";
    el.dockChips.appendChild(frag);
  }

  function addCardToCanvas(cardId, notify) {
    const ci = makeCanvasItem(cardId);
    if (!ci) return;
    state.canvasItems.push(ci);
    state.selectedCanvasUid = ci.uid;
    syncCanvasCounts();
    if (state.view === "studio") {
      renderCanvasStage();
      renderInspector();
    }
    if (notify !== false) {
      const card = catalogMap.get(cardId);
      showToast(`Added #${card ? card.num : cardId} to Canvas Studio`);
    }
  }

  function removeCanvasItem(uid) {
    state.canvasItems = state.canvasItems.filter((c) => c.uid !== uid);
    if (state.selectedCanvasUid === uid) {
      state.selectedCanvasUid = state.canvasItems.length ? state.canvasItems[0].uid : null;
    }
    syncCanvasCounts();
    if (state.view === "studio") {
      renderCanvasStage();
      renderInspector();
    }
  }

  function reorderCanvasItems(sourceUid, targetUid) {
    if (!sourceUid || !targetUid || sourceUid === targetUid) return;
    const fromIdx = state.canvasItems.findIndex((i) => i.uid === sourceUid);
    const toIdx = state.canvasItems.findIndex((i) => i.uid === targetUid);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = state.canvasItems.splice(fromIdx, 1);
    state.canvasItems.splice(toIdx, 0, moved);
    syncCanvasCounts();
    renderCanvasStage();
    showToast("Reordered canvas cards");
  }

  function setCanvasFrame(frameKey) {
    const meta = FRAME_META[frameKey] || FRAME_META.agent;
    state.canvasFrame = frameKey;
    el.appFrameShell.className = `app-frame-shell ${meta.className}`;
    el.frameChromeTitle.textContent = meta.title;
    el.frameChromeSub.textContent = meta.sub;
    el.frameBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.frame === frameKey));
  }

  function populateStudioSelects() {
    // Palette Use Cases
    el.paletteUsecase.innerHTML = USE_CASES.map(
      (u) => `<option value="${u.id}">${u.name}</option>`
    ).join("");
    el.paletteSkin.innerHTML =
      `<option value="all">All Skins</option>` +
      SKINS.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");

    // Inspector Skin Override
    el.inspSkin.innerHTML = SKINS.map(
      (s) => `<option value="${s.id}">${s.name}</option>`
    ).join("");

    // Agentic API Explorer Selects
    el.apiUsecase.innerHTML = USE_CASES.map(
      (u) => `<option value="${u.id}"${u.id === state.apiUseCase ? " selected" : ""}>${u.name}</option>`
    ).join("");
    el.apiSkin.innerHTML =
      `<option value="all">All Skins</option>` +
      SKINS.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");
  }

  function renderPaletteList() {
    const q = state.paletteQuery.trim().toLowerCase();
    const matches = CATALOG.filter((item) => {
      if (state.paletteUseCase !== "all" && item.useCase !== state.paletteUseCase) return false;
      if (state.paletteSkin !== "all" && item.skin !== state.paletteSkin) return false;
      return matchesQuery(item, q);
    }).slice(0, 30);

    const frag = document.createDocumentFragment();
    matches.forEach((card) => {
      const row = document.createElement("div");
      row.className = "palette-item";
      row.setAttribute("draggable", "true");
      row.dataset.cardId = card.id;
      row.innerHTML = `
        <div class="palette-item-meta">
          <div class="palette-item-title">#${card.num} ${escapeHtml(card.blueprintLabel)}</div>
          <div class="palette-item-sub">${card.skinName} · ${card.archetype}</div>
        </div>
        <button type="button" class="palette-add-btn" data-palette-add="${card.id}" aria-label="Add #${card.num} to canvas">+</button>
      `;
      frag.appendChild(row);
    });

    el.paletteList.innerHTML = "";
    el.paletteList.appendChild(frag);
  }

  function renderCanvasStage() {
    el.canvasDropzone.innerHTML = "";
    if (state.canvasItems.length === 0) {
      el.canvasDropzone.innerHTML = `
        <div class="canvas-empty">
          <h3>Drop 3D Flip Cards Here</h3>
          <p>Drag components from the left palette or click <strong>+ Canvas</strong> in the 1,000-card gallery to compose your live deck.</p>
          <button type="button" class="primary-btn sm" id="canvas-empty-preset-btn">Load Starter Deck</button>
        </div>
      `;
      const emptyBtn = document.getElementById("canvas-empty-preset-btn");
      if (emptyBtn) {
        emptyBtn.addEventListener("click", () => {
          loadFramePreset(state.canvasFrame);
        });
      }
      return;
    }

    const frag = document.createDocumentFragment();
    state.canvasItems.forEach((ci, idx) => {
      const card = catalogMap.get(ci.cardId);
      if (!card) return;

      const wrap = document.createElement("div");
      wrap.className = "canvas-item" + (state.selectedCanvasUid === ci.uid ? " is-selected" : "");
      wrap.setAttribute("draggable", "true");
      wrap.dataset.uid = ci.uid;

      const bar = document.createElement("div");
      bar.className = "canvas-item-bar";
      bar.innerHTML = `
        <span>⋮⋮ #${idx + 1} · ${card.id} (${ci.skinOverride})</span>
        <div class="canvas-item-controls">
          <button type="button" class="mini-icon-btn" data-ci-flip="${ci.uid}">Flip</button>
          <button type="button" class="mini-icon-btn" data-ci-dup="${ci.uid}">Dup</button>
          <button type="button" class="mini-icon-btn" data-ci-rm="${ci.uid}">&times;</button>
        </div>
      `;

      const scene = buildSceneElement(card, ci.flipped, ci);
      scene.dataset.ciUid = ci.uid;

      wrap.appendChild(bar);
      wrap.appendChild(scene);
      frag.appendChild(wrap);
    });

    el.canvasDropzone.appendChild(frag);
  }

  function renderInspector() {
    const ci = state.canvasItems.find((i) => i.uid === state.selectedCanvasUid);
    if (!ci) {
      el.inspCardRef.textContent = "Select a card on canvas";
      el.inspEmpty.hidden = false;
      el.inspForm.hidden = true;
      return;
    }
    const card = catalogMap.get(ci.cardId);
    el.inspCardRef.textContent = card ? `#${card.num} · ${card.archetype}` : ci.cardId;
    el.inspEmpty.hidden = true;
    el.inspForm.hidden = false;

    el.inspFrontTitle.value = ci.frontTitle || "";
    el.inspBackTitle.value = ci.backTitle || "";
    el.inspSkin.value = ci.skinOverride;
    el.inspAccent.value = ci.accent || (skinMap.get(ci.skinOverride)?.accent || "#6366f1");
    el.inspScale.value = String(ci.scale);
    el.inspScaleVal.textContent = `${Number(ci.scale).toFixed(2)}×`;
    el.inspSpeed.value = String(ci.speed);
    el.inspSpeedVal.textContent = `${Number(ci.speed).toFixed(2)}s`;
  }

  function loadFramePreset(frameKey) {
    const ids = getStarterIdsForFrame(frameKey);
    state.canvasItems = ids.map((id) => makeCanvasItem(id)).filter(Boolean);
    state.selectedCanvasUid = state.canvasItems[0] ? state.canvasItems[0].uid : null;
    syncCanvasCounts();
    renderCanvasStage();
    renderInspector();
    showToast(`Loaded ${FRAME_META[frameKey].title} starter deck`);
  }

  /* ------------------------------------------------------------------------
     Agentic API Explorer View
     ------------------------------------------------------------------------ */
  function renderAgenticExplorer() {
    el.agentGlobalPrompt.textContent = `You have access to Flip Studio's 1,000+ zero-dependency 3D flip card library.
1. Fetch discovery guide: ${BASE_PAGES_URL}llms.txt
2. Fetch machine-readable catalog: ${BASE_PAGES_URL}catalog.json
3. Filter items by useCase ("ai-agentic", "fintech-banking", "saas-cloud", etc.), skin ("glass", "material3", "cyber", "brutalist", etc.), or category ("directional", "kinetic", etc.).
4. Load ${BASE_PAGES_URL}flips.css + ${BASE_PAGES_URL}skins.css and render <div class="fl-scene <archetype> <skinClass>"> with accessible Enter/Space keyboard flip.`;

    const matches = CATALOG.filter((item) => {
      if (state.apiUseCase !== "all" && item.useCase !== state.apiUseCase) return false;
      if (state.apiSkin !== "all" && item.skin !== state.apiSkin) return false;
      return true;
    });

    el.apiMatchSummary.textContent = `Matched ${matches.length} components (previewing first ${Math.min(6, matches.length)} from catalog.json)`;
    const previewPayload = {
      source: `${BASE_PAGES_URL}catalog.json`,
      filter: { useCase: state.apiUseCase, skin: state.apiSkin },
      matchedCount: matches.length,
      preview: matches.slice(0, 6).map((c) => ({
        id: c.id,
        name: c.name,
        archetype: c.archetype,
        category: c.category,
        skin: c.skin,
        useCase: c.useCase,
        cssClasses: ["fl-scene", c.archetype, c.skinClass],
        kinetic: c.kinetic
      }))
    };
    el.apiJsonPreview.textContent = JSON.stringify(previewPayload, null, 2);
  }

  /* ------------------------------------------------------------------------
     Multi-Format Export Engine (HTML+CSS, React/JSX, Web Component, Agentic JSON)
     ------------------------------------------------------------------------ */
  const BASE_STANDALONE_CSS = `/* Flip Studio Base 3D Engine */
.fl-scene { position: relative; width: 288px; height: 224px; perspective: 1000px; cursor: pointer; }
.fl-card { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1); }
.fl-scene:hover .fl-card, .fl-scene.is-flipped .fl-card { transform: rotateY(180deg); }
.fl-face { position: absolute; inset: 0; border-radius: 16px; padding: 14px 16px; display: flex; flex-direction: column; justify-content: space-between; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; box-sizing: border-box; font-family: "Plus Jakarta Sans", system-ui, sans-serif; box-shadow: 0 14px 30px -12px rgba(0, 0, 0, 0.52); }
.fl-front { z-index: 2; }
.fl-back { transform: rotateY(180deg); }
.f-top, .f-row, .f-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.f-stack { display: flex; flex-direction: column; gap: 4px; }
.f-badge { font-family: ui-monospace, monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 3px 8px; border-radius: 999px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.18); }
.f-tag { font-family: ui-monospace, monospace; font-size: 10px; font-weight: 600; opacity: 0.82; }
.f-title { margin: 0; font-size: 16px; font-weight: 800; line-height: 1.22; }
.f-lg { margin: 0; font-size: 22px; font-weight: 800; line-height: 1.1; }
.f-sub { margin: 0; font-size: 11.5px; line-height: 1.38; opacity: 0.84; }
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
.f-icon-box { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: rgba(255,255,255,0.14); }`;

  function extractCssRulesByToken(token, fallbackText) {
    const collected = [];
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
          if (rule.selectorText && rule.selectorText.includes(`.${token}`)) {
            collected.push(
              rule.cssText
                .replace(/\.mode-hover\s+/g, "")
                .replace(/\[data-theme="light"\]\s+/g, "")
            );
          }
        }
      }
    } catch (_) {}

    if (collected.length > 0) return collected.join("\n");

    if (fallbackText) {
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`[^\\n]*\\.${escaped}[^\\n]*`, "g");
      const matches = fallbackText.match(re);
      if (matches && matches.length > 0) {
        return matches
          .filter((line) => !line.trim().startsWith("/*"))
          .map((line) => line.replace(/\.mode-hover\s+/g, ""))
          .join("\n");
      }
    }
    return "";
  }

  function buildCardInlineStyleAttr(custom) {
    if (!custom) return "";
    const vars = [];
    if (custom.accent) vars.push(`--studio-accent:${custom.accent}`);
    if (custom.scale && Number(custom.scale) !== 1) vars.push(`--studio-scale:${custom.scale}`);
    if (custom.speed && Math.abs(Number(custom.speed) - 0.72) > 0.01) vars.push(`--studio-speed:${custom.speed}s`);
    return vars.length ? ` style="${vars.join(";")}"` : "";
  }

  function buildSingleCardMarkup(card, custom) {
    const skinId = (custom && custom.skinOverride) || card.skin;
    const skinObj = skinMap.get(skinId) || SKINS[0];
    const effective = Object.assign({}, card, { skin: skinObj.id, skinClass: skinObj.className, skinName: skinObj.name });
    const faces = renderFaces(effective, custom);
    const cleanFront = faces.front.trim().replace(/\n\s+/g, "\n      ");
    const cleanBack = faces.back.trim().replace(/\n\s+/g, "\n      ");
    const styleAttr = buildCardInlineStyleAttr(custom);
    return `<div class="fl-scene ${card.archetype} ${skinObj.className}"${styleAttr} tabindex="0" role="button" aria-pressed="false"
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

  function buildCombinedCssForEntries(entries) {
    const archetypes = Array.from(new Set(entries.map((e) => e.card.archetype)));
    const skinClasses = Array.from(
      new Set(
        entries.map((e) => {
          const sk = (e.custom && e.custom.skinOverride) || e.card.skin;
          return (skinMap.get(sk) || SKINS[0]).className;
        })
      )
    );
    const archCss = archetypes
      .map((a) => `/* Archetype .${a} */\n` + (extractCssRulesByToken(a, cachedFlipsCssText) || `.${a}:hover .fl-card, .${a}.is-flipped .fl-card { transform: rotateY(180deg); }`))
      .join("\n\n");
    const skinCss = skinClasses
      .map((s) => `/* Skin .${s} */\n` + extractCssRulesByToken(s, cachedSkinsCssText))
      .join("\n\n");
    return `${BASE_STANDALONE_CSS}\n\n${archCss}\n\n${skinCss}`.trim();
  }

  function generateExportCode(target, tab) {
    if (!target) return "";

    if (target.type === "card") {
      const { card, custom } = target;
      const skinId = (custom && custom.skinOverride) || card.skin;
      const skinObj = skinMap.get(skinId) || SKINS[0];
      const markup = buildSingleCardMarkup(card, custom);
      const css = buildCombinedCssForEntries([{ card, custom }]);

      if (tab === "html") {
        return `<!-- #${card.num} ${card.name} — Flip Studio Standalone HTML + CSS -->\n${markup}\n\n<style>\n${css}\n</style>`;
      }

      if (tab === "react") {
        const compName = `FlipCard${card.num}`;
        const faces = renderFaces(Object.assign({}, card, { skin: skinObj.id, skinClass: skinObj.className }), custom);
        return `import React, { useState } from "react";

// #${card.num} ${card.name}
// Load stylesheets once globally:
// <link rel="stylesheet" href="${BASE_PAGES_URL}flips.css" />
// <link rel="stylesheet" href="${BASE_PAGES_URL}skins.css" />

export function ${compName}({ defaultFlipped = false, onFlipChange }) {
  const [flipped, setFlipped] = useState(defaultFlipped);
  const toggle = () => {
    const next = !flipped;
    setFlipped(next);
    if (onFlipChange) onFlipChange(next);
  };

  return (
    <div
      className={\`fl-scene ${card.archetype} ${skinObj.className} \${flipped ? "is-flipped" : ""}\`}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="fl-card">
        <div className="fl-face fl-front" dangerouslySetInnerHTML={{ __html: ${JSON.stringify(faces.front.trim())} }} />
        <div className="fl-face fl-back" dangerouslySetInnerHTML={{ __html: ${JSON.stringify(faces.back.trim())} }} />
      </div>
    </div>
  );
}`;
      }

      if (tab === "webcomponent") {
        const tagName = `eabhi-flip-${card.num}`;
        return `<!-- Self-Contained Shadow DOM Web Component: <${tagName}> -->
<${tagName}></${tagName}>

<script type="module">
class EabhiFlip${card.num} extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    this.shadowRoot.innerHTML = \`
      <style>
        :host { display: inline-block; }
        ${css.replace(/`/g, "\\`")}
      </style>
      ${markup.replace(/`/g, "\\`")}
    \`;
  }
}
if (!customElements.get("${tagName}")) {
  customElements.define("${tagName}", EabhiFlip${card.num});
}
</script>`;
      }

      // Agentic JSON + Prompt
      const spec = {
        schemaVersion: "2.0.0",
        id: card.id,
        num: card.num,
        name: card.name,
        archetype: card.archetype,
        category: card.category,
        skin: skinObj.id,
        useCase: card.useCase,
        kinetic: card.kinetic,
        cssClasses: ["fl-scene", card.archetype, skinObj.className],
        catalogUrl: `${BASE_PAGES_URL}catalog.json`,
        llmsTxt: `${BASE_PAGES_URL}llms.txt`,
        stylesheets: [`${BASE_PAGES_URL}flips.css`, `${BASE_PAGES_URL}skins.css`],
        tags: card.tags
      };
      return `/* === 1-Click AI Agent Prompt (Antigravity / Claude Code / Cursor) ===
Drop component #${card.num} (${card.id} — "${card.name}") from ${BASE_PAGES_URL}catalog.json into my app.
Use archetype "${card.archetype}" with design skin "${skinObj.className}" (${skinObj.name}) for the "${card.useCaseName}" domain, preserving keyboard accessibility (Enter/Space) and prefers-reduced-motion.
==================================================================== */

${JSON.stringify(spec, null, 2)}`;
    }

    // Composed Canvas Deck Export
    const entries = state.canvasItems
      .map((ci) => ({ card: catalogMap.get(ci.cardId), custom: ci }))
      .filter((e) => Boolean(e.card));
    const css = buildCombinedCssForEntries(entries);
    const cardsHtml = entries.map((e) => buildSingleCardMarkup(e.card, e.custom)).join("\n\n  ");
    const deckCss = `.flip-deck-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(292px, 1fr)); gap: 20px; padding: 20px; }\n${css}`;

    if (tab === "html") {
      return `<!-- Flip Studio Composed Canvas (${FRAME_META[state.canvasFrame].title}) -->
<section class="flip-deck-grid" aria-label="${FRAME_META[state.canvasFrame].title}">
  ${cardsHtml}
</section>

<style>
${deckCss}
</style>`;
    }

    if (tab === "react") {
      const itemsJson = JSON.stringify(
        entries.map((e) => ({
          id: e.card.id,
          archetype: e.card.archetype,
          skinClass: (skinMap.get(e.custom.skinOverride) || SKINS[0]).className,
          front: renderFaces(e.card, e.custom).front.trim(),
          back: renderFaces(e.card, e.custom).back.trim()
        })),
        null,
        2
      );
      return `import React, { useState } from "react";

// Load Flip Studio stylesheets:
// ${BASE_PAGES_URL}flips.css & ${BASE_PAGES_URL}skins.css
const DECK_ITEMS = ${itemsJson};

export function FlipStudioDeck() {
  const [flipped, setFlipped] = useState({});
  const toggle = (id) => setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(292px, 1fr))", gap: 20 }}>
      {DECK_ITEMS.map((item, idx) => {
        const key = \`\${item.id}-\${idx}\`;
        const isFlipped = Boolean(flipped[key]);
        return (
          <div
            key={key}
            className={\`fl-scene \${item.archetype} \${item.skinClass} \${isFlipped ? "is-flipped" : ""}\`}
            tabIndex={0}
            role="button"
            aria-pressed={isFlipped}
            onClick={() => toggle(key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle(key);
              }
            }}
          >
            <div className="fl-card">
              <div className="fl-face fl-front" dangerouslySetInnerHTML={{ __html: item.front }} />
              <div className="fl-face fl-back" dangerouslySetInnerHTML={{ __html: item.back }} />
            </div>
          </div>
        );
      })}
    </section>
  );
}`;
    }

    if (tab === "webcomponent") {
      return `<!-- Self-Contained Composed Deck Web Component -->
<eabhi-flip-deck></eabhi-flip-deck>

<script type="module">
class EabhiFlipDeck extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    this.shadowRoot.innerHTML = \`
      <style>
        :host { display: block; }
        ${deckCss.replace(/`/g, "\\`")}
      </style>
      <section class="flip-deck-grid">
        ${cardsHtml.replace(/`/g, "\\`")}
      </section>
    \`;
  }
}
if (!customElements.get("eabhi-flip-deck")) {
  customElements.define("eabhi-flip-deck", EabhiFlipDeck);
}
</script>`;
    }

    // Agentic Deck JSON + Prompt
    const deckSpec = {
      schemaVersion: "2.0.0",
      frame: state.canvasFrame,
      frameTitle: FRAME_META[state.canvasFrame].title,
      catalogUrl: `${BASE_PAGES_URL}catalog.json`,
      llmsTxt: `${BASE_PAGES_URL}llms.txt`,
      count: entries.length,
      cards: entries.map((e) => ({
        id: e.card.id,
        name: e.card.name,
        archetype: e.card.archetype,
        skin: e.custom.skinOverride,
        useCase: e.card.useCase,
        custom: {
          frontTitle: e.custom.frontTitle || null,
          backTitle: e.custom.backTitle || null,
          accent: e.custom.accent || null,
          scale: e.custom.scale,
          speed: e.custom.speed
        }
      }))
    };
    return `/* === Composed Deck Agent Prompt ===
Build a responsive 3D Flip Deck ("${deckSpec.frameTitle}") using these ${entries.length} Flip Studio components from ${BASE_PAGES_URL}catalog.json (stylesheets: flips.css + skins.css).
=================================== */

${JSON.stringify(deckSpec, null, 2)}`;
  }

  function updateModalCodeDisplay() {
    el.modalCodeOutput.textContent = generateExportCode(state.modalTarget, state.activeCodeTab);
    el.codeTabs.forEach((tab) => {
      const active = tab.dataset.tab === state.activeCodeTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function openCardExportModal(cardId, custom) {
    const card = catalogMap.get(cardId);
    if (!card) return;
    state.modalTarget = { type: "card", card, custom: custom || null };
    state.activeCodeTab = "html";
    state.lastFocused = document.activeElement;

    const skinObj = skinMap.get((custom && custom.skinOverride) || card.skin) || SKINS[0];
    el.modalBadge.textContent = `#${card.num}`;
    el.modalTitle.textContent = card.name;
    el.modalSubtitle.textContent = `${card.useCaseName} · ${skinObj.name} · ${card.kinetic}`;
    el.modalPreviewLabel.textContent = "Live Interactive Preview";
    el.modalPreviewFlip.hidden = false;
    el.modalPreviewFlip.textContent = "Flip Card";
    el.modalAddCanvasBtn.hidden = false;
    el.modalPreviewNote.textContent = "Standalone HTML+CSS, React JSX, Shadow DOM Web Component, or Agentic JSON.";

    el.modalPreviewStage.innerHTML = "";
    el.modalPreviewStage.appendChild(buildSceneElement(card, false, custom));

    updateModalCodeDisplay();
    el.copyCodeLabel.textContent = "Copy Snippet";
    el.modal.hidden = false;
    document.body.style.overflow = "hidden";
    el.modalClose.focus();
  }

  function openCanvasExportModal() {
    if (state.canvasItems.length === 0) {
      showToast("Add at least 1 card to the Canvas first");
      return;
    }
    state.modalTarget = { type: "canvas" };
    state.activeCodeTab = "html";
    state.lastFocused = document.activeElement;

    const meta = FRAME_META[state.canvasFrame];
    el.modalBadge.textContent = `${state.canvasItems.length} CARDS`;
    el.modalTitle.textContent = `Export Composed Canvas`;
    el.modalSubtitle.textContent = `${meta.title} · 4 Production Export Formats`;
    el.modalPreviewLabel.textContent = "Composed Deck Summary";
    el.modalPreviewFlip.hidden = true;
    el.modalAddCanvasBtn.hidden = true;
    el.modalPreviewNote.textContent = "Includes all customized titles, design skins, accents & flip speeds.";

    const summary = document.createElement("div");
    summary.className = "modal-deck-summary";
    state.canvasItems.forEach((ci, idx) => {
      const card = catalogMap.get(ci.cardId);
      if (!card) return;
      const row = document.createElement("div");
      row.className = "modal-deck-chip";
      row.innerHTML = `<strong>#${idx + 1} · ${card.id}</strong><span>${ci.skinOverride} · ${card.archetype}</span>`;
      summary.appendChild(row);
    });
    el.modalPreviewStage.innerHTML = "";
    el.modalPreviewStage.appendChild(summary);

    updateModalCodeDisplay();
    el.copyCodeLabel.textContent = "Copy Deck";
    el.modal.hidden = false;
    document.body.style.overflow = "hidden";
    el.modalClose.focus();
  }

  function closeCodeModal() {
    if (el.modal.hidden) return;
    el.modal.hidden = true;
    document.body.style.overflow = "";
    state.modalTarget = null;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function resetAllFilters() {
    state.useCase = "all";
    state.skin = "all";
    state.category = "all";
    state.query = "";
    state.currentPage = 1;
    state.extraLoaded = 0;
    el.searchInput.value = "";
    el.searchClear.hidden = true;
    syncFilterPillsActive();
    renderGrid();
  }

  function bindEvents() {
    // Brand home resets to gallery view
    el.brandHome.addEventListener("click", () => setActiveView("gallery"));

    // Theme & Trigger mode
    el.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    el.modeHoverBtn.addEventListener("click", () => {
      applyMode("hover");
      showToast("Trigger mode: Hover + Click");
    });
    el.modeClickBtn.addEventListener("click", () => {
      applyMode("click");
      showToast("Trigger mode: Click / Keyboard only");
    });

    // Topbar Canvas CTA
    el.topbarStudioBtn.addEventListener("click", () => {
      setActiveView(state.view === "studio" ? "gallery" : "studio");
    });

    // View tabs
    el.viewTabs.forEach((tab) => {
      tab.addEventListener("click", () => setActiveView(tab.dataset.view));
    });

    // Flip All / Reset All (on current page)
    el.flipAllBtn.addEventListener("click", () => {
      const filtered = getFilteredItems();
      const slice = getVisibleSlice(filtered).items;
      const targetFlip = !state.allPageFlipped;
      slice.forEach((card) => {
        if (targetFlip) state.flippedIds.add(card.id);
        else state.flippedIds.delete(card.id);
      });
      el.grid.querySelectorAll(".studio-tile").forEach((tile) => {
        setCardFlippedUI(tile, state.flippedIds.has(tile.dataset.cardId));
      });
      syncFlipAllButtonState();
      showToast(targetFlip ? `Flipped ${slice.length} visible cards` : `Reset ${slice.length} visible cards`);
    });

    // Search input (debounced for 1,000-item 60fps typing)
    el.searchInput.addEventListener("input", () => {
      state.query = el.searchInput.value;
      el.searchClear.hidden = state.query.length === 0;
      if (state.view !== "gallery") setActiveView("gallery");
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        state.currentPage = 1;
        state.extraLoaded = 0;
        syncFilterPillsActive();
        renderGrid();
      }, 80);
    });

    el.searchClear.addEventListener("click", () => {
      state.query = "";
      state.currentPage = 1;
      state.extraLoaded = 0;
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      syncFilterPillsActive();
      renderGrid();
      el.searchInput.focus();
    });

    el.clearAllFilters.addEventListener("click", resetAllFilters);
    el.resetFiltersBtn.addEventListener("click", resetAllFilters);

    // Filter Pill Delegations
    el.usecasePills.addEventListener("click", (e) => {
      const pill = e.target.closest(".cat-pill");
      if (!pill) return;
      state.useCase = pill.dataset.usecase || "all";
      state.currentPage = 1;
      state.extraLoaded = 0;
      syncFilterPillsActive();
      renderGrid();
    });

    el.skinPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".cat-pill");
      if (!pill) return;
      state.skin = pill.dataset.skin || "all";
      state.currentPage = 1;
      state.extraLoaded = 0;
      syncFilterPillsActive();
      renderGrid();
    });

    el.categoryPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".cat-pill");
      if (!pill) return;
      state.category = pill.dataset.category || "all";
      state.currentPage = 1;
      state.extraLoaded = 0;
      syncFilterPillsActive();
      renderGrid();
    });

    // Pagination & Load More
    el.pagePrevBtn.addEventListener("click", () => {
      if (state.currentPage > 1) {
        state.currentPage -= 1;
        state.extraLoaded = 0;
        renderGrid();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el.pageNextBtn.addEventListener("click", () => {
      const totalPages = Math.max(1, Math.ceil(getFilteredItems().length / PAGE_SIZE));
      if (state.currentPage < totalPages) {
        state.currentPage += 1;
        state.extraLoaded = 0;
        renderGrid();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el.pageNumbers.addEventListener("click", (e) => {
      const btn = e.target.closest(".page-btn");
      if (!btn) return;
      state.currentPage = Number(btn.dataset.page) || 1;
      state.extraLoaded = 0;
      renderGrid();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.loadMoreBtn.addEventListener("click", () => {
      state.extraLoaded += PAGE_SIZE;
      renderGrid();
    });

    // Gallery Grid Clicks, Keyboard Flip & HTML5 Drag Source
    el.grid.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".copy-btn");
      if (copyBtn) {
        openCardExportModal(copyBtn.dataset.copyId);
        return;
      }
      const addBtn = e.target.closest(".add-canvas-btn");
      if (addBtn) {
        addCardToCanvas(addBtn.dataset.addId);
        return;
      }
      const flipBtn = e.target.closest(".tile-flip-btn");
      if (flipBtn) {
        const tile = flipBtn.closest(".studio-tile");
        if (tile) toggleCardFlip(tile.dataset.cardId, tile);
        return;
      }
      const scene = e.target.closest(".fl-scene");
      if (scene) {
        const tile = scene.closest(".studio-tile");
        toggleCardFlip(scene.dataset.cardId, tile);
      }
    });

    el.grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const scene = e.target.closest(".fl-scene");
      if (!scene) return;
      e.preventDefault();
      toggleCardFlip(scene.dataset.cardId, scene.closest(".studio-tile"));
    });

    el.grid.addEventListener("dragstart", (e) => {
      const tile = e.target.closest(".studio-tile");
      if (!tile) return;
      tile.classList.add("is-dragging");
      e.dataTransfer.effectAllowed = "copy";
      e.dataTransfer.setData("text/plain", JSON.stringify({ kind: "catalog", cardId: tile.dataset.cardId }));
    });

    el.grid.addEventListener("dragend", (e) => {
      const tile = e.target.closest(".studio-tile");
      if (tile) tile.classList.remove("is-dragging");
      el.dropDock.classList.remove("is-drag-over");
    });

    // Drop Zone Dock Events
    el.dropDock.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.dropDock.classList.add("is-drag-over");
    });
    el.dropDock.addEventListener("dragleave", () => {
      el.dropDock.classList.remove("is-drag-over");
    });
    el.dropDock.addEventListener("drop", (e) => {
      e.preventDefault();
      el.dropDock.classList.remove("is-drag-over");
      try {
        const data = JSON.parse(e.dataTransfer.getData("text/plain") || "{}");
        if (data.kind === "catalog" && data.cardId) {
          addCardToCanvas(data.cardId);
        }
      } catch (_) {}
    });

    el.dockChips.addEventListener("click", (e) => {
      const rm = e.target.closest(".dock-chip-rm");
      if (rm) removeCanvasItem(rm.dataset.rmUid);
    });
    el.dockOpenStudio.addEventListener("click", () => setActiveView("studio"));
    el.dockExportDeck.addEventListener("click", openCanvasExportModal);

    // Studio Palette Filtering, Click-Add & Drag Source
    el.paletteSearch.addEventListener("input", () => {
      state.paletteQuery = el.paletteSearch.value;
      renderPaletteList();
    });
    el.paletteUsecase.addEventListener("change", () => {
      state.paletteUseCase = el.paletteUsecase.value;
      renderPaletteList();
    });
    el.paletteSkin.addEventListener("change", () => {
      state.paletteSkin = el.paletteSkin.value;
      renderPaletteList();
    });

    el.paletteList.addEventListener("click", (e) => {
      const btn = e.target.closest(".palette-add-btn");
      if (btn) addCardToCanvas(btn.dataset.paletteAdd);
    });
    el.paletteList.addEventListener("dragstart", (e) => {
      const item = e.target.closest(".palette-item");
      if (!item) return;
      e.dataTransfer.effectAllowed = "copy";
      e.dataTransfer.setData("text/plain", JSON.stringify({ kind: "catalog", cardId: item.dataset.cardId }));
    });

    // Studio Frame Switcher & Stage Actions
    el.frameBtns.forEach((btn) => {
      btn.addEventListener("click", () => setCanvasFrame(btn.dataset.frame));
    });

    el.canvasFlipAllBtn.addEventListener("click", () => {
      const target = !state.canvasItems.every((i) => i.flipped);
      state.canvasItems.forEach((i) => {
        i.flipped = target;
      });
      renderCanvasStage();
    });
    el.canvasPresetBtn.addEventListener("click", () => loadFramePreset(state.canvasFrame));
    el.canvasClearBtn.addEventListener("click", () => {
      state.canvasItems = [];
      state.selectedCanvasUid = null;
      syncCanvasCounts();
      renderCanvasStage();
      renderInspector();
      showToast("Cleared Canvas Studio");
    });
    el.canvasExportBtn.addEventListener("click", openCanvasExportModal);

    // Canvas Dropzone: Drop New Cards + Drag-to-Reorder + Click/Flip/Select
    el.canvasDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.canvasDropzone.classList.add("is-drag-over");
      const overCard = e.target.closest(".canvas-item");
      el.canvasDropzone.querySelectorAll(".canvas-item.is-reorder-over").forEach((n) => n.classList.remove("is-reorder-over"));
      if (overCard) overCard.classList.add("is-reorder-over");
    });

    el.canvasDropzone.addEventListener("dragleave", (e) => {
      if (!el.canvasDropzone.contains(e.relatedTarget)) {
        el.canvasDropzone.classList.remove("is-drag-over");
      }
    });

    el.canvasDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.canvasDropzone.classList.remove("is-drag-over");
      el.canvasDropzone.querySelectorAll(".canvas-item.is-reorder-over").forEach((n) => n.classList.remove("is-reorder-over"));
      try {
        const data = JSON.parse(e.dataTransfer.getData("text/plain") || "{}");
        if (data.kind === "catalog" && data.cardId) {
          addCardToCanvas(data.cardId);
        } else if (data.kind === "reorder" && data.uid) {
          const targetItem = e.target.closest(".canvas-item");
          if (targetItem) reorderCanvasItems(data.uid, targetItem.dataset.uid);
        }
      } catch (_) {}
    });

    el.canvasDropzone.addEventListener("dragstart", (e) => {
      const item = e.target.closest(".canvas-item");
      if (!item) return;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", JSON.stringify({ kind: "reorder", uid: item.dataset.uid }));
    });

    el.canvasDropzone.addEventListener("click", (e) => {
      const rmBtn = e.target.closest("[data-ci-rm]");
      if (rmBtn) {
        removeCanvasItem(rmBtn.dataset.ciRm);
        return;
      }
      const dupBtn = e.target.closest("[data-ci-dup]");
      if (dupBtn) {
        const orig = state.canvasItems.find((i) => i.uid === dupBtn.dataset.ciDup);
        if (orig) {
          const clone = makeCanvasItem(orig.cardId, orig);
          state.canvasItems.push(clone);
          state.selectedCanvasUid = clone.uid;
          syncCanvasCounts();
          renderCanvasStage();
          renderInspector();
        }
        return;
      }
      const flipBtn = e.target.closest("[data-ci-flip]");
      if (flipBtn) {
        const ci = state.canvasItems.find((i) => i.uid === flipBtn.dataset.ciFlip);
        if (ci) {
          ci.flipped = !ci.flipped;
          renderCanvasStage();
        }
        return;
      }
      const itemWrap = e.target.closest(".canvas-item");
      if (itemWrap) {
        const uid = itemWrap.dataset.uid;
        state.selectedCanvasUid = uid;
        const scene = e.target.closest(".fl-scene");
        if (scene) {
          const ci = state.canvasItems.find((i) => i.uid === uid);
          if (ci) ci.flipped = !ci.flipped;
        }
        renderCanvasStage();
        renderInspector();
      }
    });

    el.canvasDropzone.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const scene = e.target.closest(".fl-scene");
      if (!scene || !scene.dataset.ciUid) return;
      e.preventDefault();
      const ci = state.canvasItems.find((i) => i.uid === scene.dataset.ciUid);
      if (ci) {
        ci.flipped = !ci.flipped;
        renderCanvasStage();
      }
    });

    // Live Inspector Controls
    function updateSelectedInspector(mutator) {
      const ci = state.canvasItems.find((i) => i.uid === state.selectedCanvasUid);
      if (!ci) return;
      mutator(ci);
      renderCanvasStage();
    }

    el.inspFrontTitle.addEventListener("input", () => {
      updateSelectedInspector((ci) => {
        ci.frontTitle = el.inspFrontTitle.value;
      });
    });
    el.inspBackTitle.addEventListener("input", () => {
      updateSelectedInspector((ci) => {
        ci.backTitle = el.inspBackTitle.value;
      });
    });
    el.inspSkin.addEventListener("change", () => {
      updateSelectedInspector((ci) => {
        ci.skinOverride = el.inspSkin.value;
      });
    });
    el.inspAccent.addEventListener("input", () => {
      updateSelectedInspector((ci) => {
        ci.accent = el.inspAccent.value;
      });
    });
    el.inspAccentReset.addEventListener("click", () => {
      updateSelectedInspector((ci) => {
        ci.accent = "";
      });
      renderInspector();
    });
    el.swatchDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const color = dot.dataset.color;
        el.inspAccent.value = color;
        updateSelectedInspector((ci) => {
          ci.accent = color;
        });
      });
    });
    el.inspScale.addEventListener("input", () => {
      el.inspScaleVal.textContent = `${Number(el.inspScale.value).toFixed(2)}×`;
      updateSelectedInspector((ci) => {
        ci.scale = Number(el.inspScale.value);
      });
    });
    el.inspSpeed.addEventListener("input", () => {
      el.inspSpeedVal.textContent = `${Number(el.inspSpeed.value).toFixed(2)}s`;
      updateSelectedInspector((ci) => {
        ci.speed = Number(el.inspSpeed.value);
      });
    });
    el.inspFlipBtn.addEventListener("click", () => {
      updateSelectedInspector((ci) => {
        ci.flipped = !ci.flipped;
      });
    });
    el.inspExportBtn.addEventListener("click", () => {
      const ci = state.canvasItems.find((i) => i.uid === state.selectedCanvasUid);
      if (ci) openCardExportModal(ci.cardId, ci);
    });
    el.inspRemoveBtn.addEventListener("click", () => {
      if (state.selectedCanvasUid) removeCanvasItem(state.selectedCanvasUid);
    });

    // Agentic API Explorer Events
    el.apiUsecase.addEventListener("change", () => {
      state.apiUseCase = el.apiUsecase.value;
      renderAgenticExplorer();
    });
    el.apiSkin.addEventListener("change", () => {
      state.apiSkin = el.apiSkin.value;
      renderAgenticExplorer();
    });
    el.copyAgentPromptBtn.addEventListener("click", async () => {
      try {
        await copyTextToClipboard(el.agentGlobalPrompt.textContent);
        showToast("Copied AI Agent System Prompt");
      } catch (_) {}
    });
    el.copyApiJsonBtn.addEventListener("click", async () => {
      try {
        await copyTextToClipboard(el.apiJsonPreview.textContent);
        showToast("Copied matching catalog.json slice");
      } catch (_) {}
    });
    el.copyStaticBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          const text = (btn.dataset.copy || "").replace(/\\n/g, "\n");
          await copyTextToClipboard(text);
          showToast("Copied to clipboard");
        } catch (_) {}
      });
    });

    // Modal Events
    el.modalPreviewStage.addEventListener("click", (e) => {
      const scene = e.target.closest(".fl-scene");
      if (!scene) return;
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
    el.modalAddCanvasBtn.addEventListener("click", () => {
      if (state.modalTarget && state.modalTarget.type === "card") {
        addCardToCanvas(state.modalTarget.card.id);
      }
    });
    el.codeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeCodeTab = tab.dataset.tab;
        updateModalCodeDisplay();
      });
    });
    el.copyCodeBtn.addEventListener("click", async () => {
      const code = generateExportCode(state.modalTarget, state.activeCodeTab);
      try {
        await copyTextToClipboard(code);
        el.copyCodeLabel.textContent = "Copied!";
        showToast(`Copied ${state.activeCodeTab.toUpperCase()} export`);
        setTimeout(() => {
          el.copyCodeLabel.textContent = state.modalTarget && state.modalTarget.type === "canvas" ? "Copy Deck" : "Copy Snippet";
        }, 1800);
      } catch (_) {
        showToast("Clipboard unavailable — select code manually");
      }
    });
    el.modalClose.addEventListener("click", closeCodeModal);
    el.modal.addEventListener("click", (e) => {
      if (e.target === el.modal) closeCodeModal();
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.modal.hidden) closeCodeModal();
        else if (document.activeElement === el.searchInput && state.query) el.searchClear.click();
        return;
      }
      if (
        e.key === "/" &&
        el.modal.hidden &&
        document.activeElement !== el.searchInput &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        e.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialization
     ------------------------------------------------------------------------ */
  function init() {
    const countLabel = CATALOG.length.toLocaleString();
    if (el.statTotal) el.statTotal.textContent = countLabel;
    if (el.brandPillCount) el.brandPillCount.textContent = `${countLabel} 3D Flips`;

    applyTheme(safeStorageGet(THEME_KEY) || "dark");
    applyMode(safeStorageGet(MODE_KEY) || "hover");

    // Preload 3 authentic AI & Agentic flip cards onto the starter Canvas
    state.canvasItems = getStarterIdsForFrame("agent")
      .map((id) => makeCanvasItem(id))
      .filter(Boolean);
    state.selectedCanvasUid = state.canvasItems[0] ? state.canvasItems[0].uid : null;

    populateStudioSelects();
    renderFilterPills();
    syncFilterPillsActive();
    syncCanvasCounts();
    renderGrid();
    bindEvents();

    // Opportunistically cache flips.css + skins.css over HTTP(S) for fallback CSS extraction
    if (window.location.protocol.startsWith("http")) {
      fetch("flips.css")
        .then((r) => (r.ok ? r.text() : null))
        .then((t) => { if (t) cachedFlipsCssText = t; })
        .catch(() => {});
      fetch("skins.css")
        .then((r) => (r.ok ? r.text() : null))
        .then((t) => { if (t) cachedSkinsCssText = t; })
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
