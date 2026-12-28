// Civilingo — Offline-First Interactive App Logic (All 25 Prompts Working Locally)

(function () {
  "use strict";

  const DATA = window.CIVILINGO_DATA;

  const STORAGE_KEYS = {
    theme: "civilingo_theme",
    lang: "civilingo_lang",
    saved: "civilingo_saved_docs",
    stepProgress: "civilingo_step_progress",
    checklists: "civilingo_checklists",
    activeGuideChecklist: "civilingo_active_checklist"
  };

  // SVG icons (zero external dependencies)
  const ICONS = {
    home: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
    translate: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`,
    guides: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    tools: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    saved: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
    file: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    dollar: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    wizard: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h0"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/></svg>`
  };

  const NAV_ITEMS = [
    { id: "home", label: "Home", icon: ICONS.home, subtitle: "Government Services · Offline-First" },
    { id: "translate", label: "Translate", icon: ICONS.translate, subtitle: "Simplify, Translate & Decode" },
    { id: "guides", label: "Guides", icon: ICONS.guides, subtitle: "Procedures, Docs & Fees" },
    { id: "tools", label: "Tools", icon: ICONS.tools, subtitle: "Checklists, Wizard & Glossary" },
    { id: "saved", label: "Saved", icon: ICONS.saved, subtitle: "Offline Document Vault" }
  ];

  // App State
  const state = {
    view: "home",
    lang: loadJSON(STORAGE_KEYS.lang, "en"),
    theme: loadJSON(STORAGE_KEYS.theme, null) || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    savedDocs: loadJSON(STORAGE_KEYS.saved, []),
    stepProgress: loadJSON(STORAGE_KEYS.stepProgress, {}),
    checklists: loadJSON(STORAGE_KEYS.checklists, {}),
    activeChecklistGuideId: loadJSON(STORAGE_KEYS.activeGuideChecklist, "passport"),
    translateTab: "simplify", // simplify | structured | instructions
    docType: "birth",
    sourceText: "",
    simplifyResult: null,
    instructionsResult: null,
    structuredValues: {},
    guidesTab: "all", // all | finder | requirements | fees
    guidesCategory: "All",
    guidesSearch: "",
    finderGoal: "passport",
    finderProfile: "First-time",
    toolsTab: "checklist", // checklist | wizard | glossary | prompts
    glossarySearch: "",
    promptFilter: "All",
    promptSearch: "",
    savedFilter: "All",
    savedSearch: "",
    wizard: {
      serviceId: "passport",
      profile: "First-time",
      owned: {},
      generated: null
    }
  };

  // Seed one friendly sample vault entry on first visit so Saved tab feels useful
  if (state.savedDocs.length === 0 && !localStorage.getItem("civilingo_seeded_v1")) {
    state.savedDocs = [
      {
        id: uid(),
        title: "Sample Passport Checklist",
        category: "Checklist",
        language: "English",
        tags: ["Passport", "Sample"],
        createdAt: new Date().toISOString(),
        summary: "Quick starter checklist stored offline on your device. Feel free to edit, export, or delete it.",
        content: "PASSPORT APPLICATION CHECKLIST\n[ ] Government photo ID (Required)\n[ ] Recent address proof (Required)\n[ ] Birth / DOB proof (Required)\n[ ] Application form + photos (Required)\n[ ] Existing passport (if renewal)\n\nReminder: Confirm exact requirements and fees with your official passport office."
      }
    ];
    saveJSON(STORAGE_KEYS.saved, state.savedDocs);
    localStorage.setItem("civilingo_seeded_v1", "1");
  }

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Storage full — export or delete old saved documents.");
    }
  }

  function uid() {
    return "doc_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
    } catch {
      return "";
    }
  }

  function downloadFile(filename, content, mime = "text/plain;charset=utf-8") {
    if (window.CivilingoNative && typeof window.CivilingoNative.shareText === "function") {
      window.CivilingoNative.shareText(filename, content);
      return;
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Copied to clipboard!")).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Copied to clipboard!"); }
    catch { showToast("Could not copy automatically."); }
    ta.remove();
  }

  function saveToVault({ title, category, language, tags, summary, content }) {
    const entry = {
      id: uid(),
      title: title.trim() || "Saved Document",
      category: category || "Translation",
      language: language || DATA.languages[state.lang].name,
      tags: Array.isArray(tags) ? tags : [],
      createdAt: new Date().toISOString(),
      summary: summary || "",
      content: content || ""
    };
    state.savedDocs.unshift(entry);
    saveJSON(STORAGE_KEYS.saved, state.savedDocs);
    showToast("Saved offline to your Vault!");
    if (state.view === "saved") renderSaved();
    if (state.view === "home") renderHome();
  }

  // Theme & Language
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = state.theme === "dark" ? ICONS.sun : ICONS.moon;
    document.getElementById("themeToggleTop").innerHTML = icon;
    document.getElementById("themeToggleRail").innerHTML = icon;
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveJSON(STORAGE_KEYS.theme, state.theme);
    applyTheme();
  }

  // Navigation
  function buildNav() {
    const rail = document.getElementById("railNav");
    const bottom = document.getElementById("bottomNav");
    rail.innerHTML = NAV_ITEMS.map(item => `
      <button type="button" class="rail-btn ${state.view === item.id ? "active" : ""}" data-nav="${item.id}">
        <span class="nav-pill">${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `).join("");

    bottom.innerHTML = NAV_ITEMS.map(item => `
      <button type="button" class="bottom-nav-btn ${state.view === item.id ? "active" : ""}" data-nav="${item.id}">
        <span class="nav-pill">${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `).join("");

    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.nav));
    });
  }

  function navigate(viewId) {
    state.view = viewId;
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById("view-" + viewId).classList.add("active");
    document.querySelectorAll("[data-nav]").forEach(b => {
      b.classList.toggle("active", b.dataset.nav === viewId);
    });
    const navMeta = NAV_ITEMS.find(n => n.id === viewId);
    document.getElementById("pageTitle").textContent = viewId === "home" ? "Civilingo" : navMeta.label;
    document.getElementById("pageSubtitle").textContent = navMeta.subtitle;

    if (viewId === "home") renderHome();
    if (viewId === "translate") renderTranslate();
    if (viewId === "guides") renderGuides();
    if (viewId === "tools") renderTools();
    if (viewId === "saved") renderSaved();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function launchPrompt(prompt) {
    if (prompt.action === "translate") {
      state.translateTab = prompt.mode || "simplify";
      if (prompt.docType) state.docType = prompt.docType;
      navigate("translate");
    } else if (prompt.action === "guides") {
      state.guidesTab = prompt.mode || "all";
      navigate("guides");
    } else if (prompt.action === "guide-detail") {
      openGuideModal(prompt.guideId);
    } else if (prompt.action === "tools") {
      state.toolsTab = prompt.mode || "checklist";
      navigate("tools");
    } else if (prompt.action === "saved") {
      navigate("saved");
    }
  }

  // Modal helpers
  function openModal({ title, subtitle = "", bodyHTML, footerHTML = "", onMount }) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalSubtitle").textContent = subtitle;
    document.getElementById("modalBody").innerHTML = bodyHTML;
    document.getElementById("modalFooter").innerHTML = footerHTML;
    document.getElementById("modalBackdrop").classList.remove("hidden");
    if (onMount) onMount();
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  }

  // Stats helpers
  function countCompletedSteps() {
    return Object.values(state.stepProgress).reduce((acc, obj) => {
      return acc + Object.values(obj || {}).filter(Boolean).length;
    }, 0);
  }

  function getTotalChecklistItemsChecked() {
    return Object.values(state.checklists).reduce((acc, list) => {
      return acc + (list || []).filter(item => item.status === "have").length;
    }, 0);
  }

  // ===================== VIEW: HOME =====================
  function renderHome() {
    const el = document.getElementById("view-home");
    const completedSteps = countCompletedSteps();
    const readyItems = getTotalChecklistItemsChecked();

    el.innerHTML = `
      <div class="hero-card">
        <span class="hero-eyebrow">${ICONS.shield} 100% Local &amp; Offline-First</span>
        <h2 class="hero-title">Public office documents, explained simply.</h2>
        <p class="hero-desc">
          Translate certificates, simplify official letters, check document requirements, track step-by-step civic procedures, and save everything privately on your device.
        </p>
        <div class="hero-actions">
          <button class="btn-hero-primary" type="button" id="heroTranslateBtn">${ICONS.translate} Simplify / Translate</button>
          <button class="btn-hero-secondary" type="button" id="heroGuidesBtn">${ICONS.guides} Browse Guides</button>
          <button class="btn-hero-secondary" type="button" id="heroWizardBtn">${ICONS.wizard} Create My Guide</button>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">25</div>
          <div class="stat-label">Built-in Civilingo Prompts</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${DATA.guides.length}</div>
          <div class="stat-label">Service Guides</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${completedSteps}</div>
          <div class="stat-label">Steps Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${state.savedDocs.length}</div>
          <div class="stat-label">Saved in Vault (${readyItems} docs ready)</div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h3 class="section-title">Quick Actions</h3>
          <p class="section-sub">Jump straight into the most common citizen workflows</p>
        </div>
      </div>

      <div class="quick-grid">
        <button class="quick-card" type="button" data-quick="simplify">
          <div class="quick-icon">${ICONS.spark}</div>
          <div class="quick-title">Simplify Document</div>
          <div class="quick-desc">Plain-language summary + deadlines (#1)</div>
        </button>
        <button class="quick-card" type="button" data-quick="birth">
          <div class="quick-icon teal">${ICONS.file}</div>
          <div class="quick-title">Translate Certificate</div>
          <div class="quick-desc">Birth, Income, Academic &amp; Forms (#4, #7, #19)</div>
        </button>
        <button class="quick-card" type="button" data-quick="finder">
          <div class="quick-icon amber">${ICONS.search}</div>
          <div class="quick-title">Find Needed Docs</div>
          <div class="quick-desc">Filter by application goal (#3)</div>
        </button>
        <button class="quick-card" type="button" data-quick="checklist">
          <div class="quick-icon green">${ICONS.tools}</div>
          <div class="quick-title">Build Checklist</div>
          <div class="quick-desc">Track Have / Copy / Missing (#21)</div>
        </button>
        <button class="quick-card" type="button" data-quick="glossary">
          <div class="quick-icon">${ICONS.guides}</div>
          <div class="quick-title">Legal Glossary</div>
          <div class="quick-desc">18+ civic terms explained (#12)</div>
        </button>
        <button class="quick-card" type="button" data-quick="fees">
          <div class="quick-icon amber">${ICONS.dollar}</div>
          <div class="quick-title">Fee Breakdowns</div>
          <div class="quick-desc">Official vs optional charges (#22)</div>
        </button>
      </div>

      <div class="section-header">
        <div>
          <h3 class="section-title">Popular Government Guides</h3>
          <p class="section-sub">Step-by-step requirements, verification tips &amp; fee notes</p>
        </div>
        <button class="btn btn-tonal btn-sm" type="button" id="viewAllGuidesBtn">View all (${DATA.guides.length})</button>
      </div>

      <div class="cards-grid">
        ${DATA.guides.slice(0, 6).map(g => renderGuideCard(g)).join("")}
      </div>

      <div class="section-header">
        <div>
          <h3 class="section-title">All 25 Civilingo Prompts</h3>
          <p class="section-sub">Tap any prompt below to open its interactive feature</p>
        </div>
        <button class="btn btn-outline btn-sm" type="button" id="openPromptsExplorerBtn">Filter &amp; search</button>
      </div>
      <div class="two-col">
        ${DATA.prompts.slice(0, 8).map(renderPromptRow).join("")}
      </div>
    `;

    document.getElementById("heroTranslateBtn").onclick = () => { state.translateTab = "simplify"; navigate("translate"); };
    document.getElementById("heroGuidesBtn").onclick = () => navigate("guides");
    document.getElementById("heroWizardBtn").onclick = () => { state.toolsTab = "wizard"; navigate("tools"); };
    document.getElementById("viewAllGuidesBtn").onclick = () => { state.guidesTab = "all"; navigate("guides"); };
    document.getElementById("openPromptsExplorerBtn").onclick = () => { state.toolsTab = "prompts"; navigate("tools"); };

    el.querySelectorAll("[data-quick]").forEach(btn => {
      btn.onclick = () => {
        const q = btn.dataset.quick;
        if (q === "simplify") { state.translateTab = "simplify"; navigate("translate"); }
        if (q === "birth") { state.translateTab = "structured"; state.docType = "birth"; navigate("translate"); }
        if (q === "finder") { state.guidesTab = "finder"; navigate("guides"); }
        if (q === "checklist") { state.toolsTab = "checklist"; navigate("tools"); }
        if (q === "glossary") { state.toolsTab = "glossary"; navigate("tools"); }
        if (q === "fees") { state.guidesTab = "fees"; navigate("guides"); }
      };
    });

    bindGuideCardClicks(el);
    bindPromptRowClicks(el);
  }

  function renderPromptRow(p) {
    return `
      <button type="button" class="prompt-item" data-prompt-id="${p.id}">
        <span class="prompt-num">${p.id}</span>
        <span class="prompt-text">
          <div class="prompt-title">${esc(p.title)}</div>
          <div class="prompt-sub">${esc(p.desc)}</div>
        </span>
        <span class="badge neutral">${esc(p.category)}</span>
      </button>
    `;
  }

  function bindPromptRowClicks(container) {
    container.querySelectorAll("[data-prompt-id]").forEach(btn => {
      btn.onclick = () => {
        const p = DATA.prompts.find(item => item.id === Number(btn.dataset.promptId));
        if (p) launchPrompt(p);
      };
    });
  }

  // ===================== VIEW: TRANSLATE =====================
  function renderTranslate() {
    const el = document.getElementById("view-translate");
    el.innerHTML = `
      <div class="tab-bar" role="tablist">
        <button class="tab-btn ${state.translateTab === "simplify" ? "active" : ""}" data-ttab="simplify">Plain Language (#1)</button>
        <button class="tab-btn ${state.translateTab === "structured" ? "active" : ""}" data-ttab="structured">Certificate / Form Translator</button>
        <button class="tab-btn ${state.translateTab === "instructions" ? "active" : ""}" data-ttab="instructions">Instructions Decoder (#23)</button>
      </div>
      <div id="translatePanel"></div>
    `;

    el.querySelectorAll("[data-ttab]").forEach(btn => {
      btn.onclick = () => {
        state.translateTab = btn.dataset.ttab;
        renderTranslate();
      };
    });

    if (state.translateTab === "simplify") renderSimplifyPanel();
    else if (state.translateTab === "structured") renderStructuredPanel();
    else renderInstructionsPanel();
  }

  function analyzeOfficialText(rawText) {
    const text = rawText.trim();
    let simplified = text;
    const replacedTerms = [];

    DATA.plainReplacements.forEach(([regex, replacement]) => {
      if (regex.test(text)) {
        const m = text.match(regex);
        if (m) replacedTerms.push({ from: m[0], to: replacement });
        simplified = simplified.replace(regex, replacement);
      }
    });

    // Extract dates, amounts, reference numbers, deadlines
    const dates = [...new Set(text.match(/\b\d{1,2}\s(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s\d{2,4}\b|\b\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}\b/gi) || [])];
    const amounts = [...new Set(text.match(/(?:₹|Rs\.?|USD|\$|EUR|€|£)\s?\d[\d,]*(?:\.\d{1,2})?/gi) || [])];
    const refs = [...new Set(text.match(/\b(?:REF|NO|ID|FILE)[:\s#-]*[A-Z0-9\/-]{5,}\b|\b[A-Z]{2,5}\/\d{4}\/\d{3,}\b/gi) || [])];
    const deadlines = [...new Set(text.match(/(?:within\s+\d+\s+(?:days?|weeks?|months?)|before\s+[^.,;\n]+|latest\s+by\s+[^.,;\n]+|due\s+[^.,;\n]+)/gi) || [])];

    // Match glossary terms present in text
    const matchedGlossary = DATA.glossary.filter(g => {
      const keyword = g.term.split(/[(\/]/)[0].trim().toLowerCase();
      return keyword.length > 3 && text.toLowerCase().includes(keyword);
    });

    const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
    const mustAct = sentences.filter(s => /\b(must|required|directed to|submit|furnish|provide|within|failing which|deadline|before)\b/i.test(s));

    return {
      original: text,
      simplified,
      replacedTerms,
      dates,
      amounts,
      refs,
      deadlines,
      matchedGlossary,
      mustAct
    };
  }

  function renderSimplifyPanel() {
    const panel = document.getElementById("translatePanel");
    panel.innerHTML = `
      <div class="card">
        <div class="notice info">
          <span><strong>On-Device Mode:</strong> Simplifies legal wording, highlights dates, amounts, reference numbers, deadlines, and civic terms right in your browser — nothing is uploaded anywhere.</span>
        </div>
        <div class="field">
          <label for="simplifyInput">Paste official document or letter text</label>
          <textarea id="simplifyInput" class="textarea" placeholder="Paste text from a government notice, letter, certificate, or form...">${esc(state.sourceText)}</textarea>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="runSimplifyBtn">${ICONS.spark} Simplify &amp; Extract Key Facts</button>
          <button type="button" class="btn btn-tonal" id="loadSimplifySampleBtn">Load Sample Notice</button>
          <button type="button" class="btn btn-outline" id="clearSimplifyBtn">Clear</button>
        </div>
      </div>
      <div id="simplifyOutput"></div>
    `;

    document.getElementById("loadSimplifySampleBtn").onclick = () => {
      state.sourceText = DATA.samples.simplify;
      document.getElementById("simplifyInput").value = state.sourceText;
      state.simplifyResult = analyzeOfficialText(state.sourceText);
      renderSimplifyOutput();
    };

    document.getElementById("clearSimplifyBtn").onclick = () => {
      state.sourceText = "";
      state.simplifyResult = null;
      document.getElementById("simplifyInput").value = "";
      document.getElementById("simplifyOutput").innerHTML = "";
    };

    document.getElementById("runSimplifyBtn").onclick = () => {
      const val = document.getElementById("simplifyInput").value;
      state.sourceText = val;
      if (!val.trim()) {
        showToast("Paste some official text or tap 'Load Sample Notice'.");
        return;
      }
      state.simplifyResult = analyzeOfficialText(val);
      renderSimplifyOutput();
    };

    if (state.simplifyResult) renderSimplifyOutput();
  }

  function renderSimplifyOutput() {
    const out = document.getElementById("simplifyOutput");
    const r = state.simplifyResult;
    if (!r) return;

    const exportText = [
      "CIVILINGO — PLAIN LANGUAGE SUMMARY",
      "==================================",
      "",
      "SIMPLIFIED TEXT:",
      r.simplified,
      "",
      "KEY FACTS:",
      "Reference IDs: " + (r.refs.join(", ") || "None detected"),
      "Dates: " + (r.dates.join(", ") || "None detected"),
      "Amounts: " + (r.amounts.join(", ") || "None detected"),
      "Deadlines: " + (r.deadlines.join(", ") || "None detected"),
      "",
      "REQUIRED ACTIONS:",
      ...(r.mustAct.length ? r.mustAct.map((s, i) => `${i + 1}. ${s}`) : ["No mandatory action phrase detected."]),
      "",
      "Note: On-device plain-language summary. Verify official rules directly with the issuing office."
    ].join("\n");

    out.innerHTML = `
      <div class="result-box">
        <div class="result-section">
          <div class="section-header" style="margin:0 0 10px">
            <h3 class="section-title">Plain-Language Version</h3>
            <div class="btn-row">
              <button type="button" class="btn btn-sm btn-primary" id="saveSimplifyBtn">Save to Vault</button>
              <button type="button" class="btn btn-sm btn-outline" id="copySimplifyBtn">Copy</button>
              <button type="button" class="btn btn-sm btn-outline" id="exportSimplifyBtn">Export .txt</button>
            </div>
          </div>
          <p style="margin:0; white-space:pre-wrap; font-size:14.5px; line-height:1.65;">${esc(r.simplified)}</p>
        </div>

        <div class="result-section">
          <h4 class="section-title" style="font-size:14px; margin-bottom:10px;">Extracted Key Facts</h4>
          <div class="kv-grid">
            <div class="kv-item"><div class="kv-label">Reference IDs</div><div class="kv-val">${r.refs.length ? esc(r.refs.join(", ")) : "None found"}</div></div>
            <div class="kv-item"><div class="kv-label">Dates Mentioned</div><div class="kv-val">${r.dates.length ? esc(r.dates.join(", ")) : "None found"}</div></div>
            <div class="kv-item"><div class="kv-label">Amounts / Fees</div><div class="kv-val">${r.amounts.length ? esc(r.amounts.join(", ")) : "None found"}</div></div>
            <div class="kv-item"><div class="kv-label">Deadlines</div><div class="kv-val" style="color:${r.deadlines.length ? "var(--danger)" : "inherit"}">${r.deadlines.length ? esc(r.deadlines.join("; ")) : "None found"}</div></div>
          </div>
        </div>

        ${r.mustAct.length ? `
          <div class="result-section">
            <h4 class="section-title" style="font-size:14px; margin-bottom:8px;">Mandatory Actions Highlighted</h4>
            <div class="step-list">
              ${r.mustAct.map((s, i) => `
                <div class="step-item">
                  <span class="step-num">${i + 1}</span>
                  <div class="step-body"><div class="step-desc" style="color:var(--text)">${esc(s)}</div></div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${r.replacedTerms.length ? `
          <div class="result-section">
            <h4 class="section-title" style="font-size:14px; margin-bottom:8px;">Official Phrases Simplified</h4>
            <div class="tag-list">
              ${r.replacedTerms.map(t => `<span class="badge teal">"${esc(t.from)}" → "${esc(t.to)}"</span>`).join("")}
            </div>
          </div>
        ` : ""}

        ${r.matchedGlossary.length ? `
          <div class="result-section">
            <h4 class="section-title" style="font-size:14px; margin-bottom:8px;">Legal Terms Found (Offline Glossary)</h4>
            ${r.matchedGlossary.map(g => `
              <div class="kv-item mb-1">
                <div class="kv-label">${esc(g.term)}</div>
                <div class="small">${esc(g.simple)}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;

    document.getElementById("saveSimplifyBtn").onclick = () => {
      saveToVault({
        title: "Simplified Notice" + (r.refs[0] ? " (" + r.refs[0] + ")" : ""),
        category: "Translation",
        tags: ["Simplified", ...(r.deadlines.length ? ["Deadline"] : [])],
        summary: r.simplified.slice(0, 140) + (r.simplified.length > 140 ? "..." : ""),
        content: exportText
      });
    };
    document.getElementById("copySimplifyBtn").onclick = () => copyText(exportText);
    document.getElementById("exportSimplifyBtn").onclick = () => downloadFile("civilingo-summary.txt", exportText);
  }

  function renderStructuredPanel() {
    const panel = document.getElementById("translatePanel");
    const tpl = DATA.docTemplates[state.docType];
    const targetLang = state.lang;
    const langName = DATA.languages[targetLang].name;
    const savedVals = state.structuredValues[state.docType] || {};

    panel.innerHTML = `
      <div class="card">
        <div class="chip-row">
          ${Object.entries(DATA.docTemplates).map(([key, t]) => `
            <button type="button" class="chip ${state.docType === key ? "active" : ""}" data-doctype="${key}">
              ${esc(t.title)} (#${t.promptId})
            </button>
          `).join("")}
        </div>
        <div class="notice">
          <span><strong>${esc(tpl.title)} — Bilingual Helper (${esc(langName)}):</strong> ${esc(tpl.note)}</span>
        </div>
        <p class="muted mb-2">Fill in any fields you want to organize and save locally as a structured bilingual summary. Switch the language selector in the top bar (EN / HI / TA / ES / FR) to update every field label immediately.</p>
        <div id="structuredFields">
          ${tpl.fields.map(f => `
            <div class="trans-field-row">
              <div>
                <div class="trans-label-main">${esc(f.en)}</div>
                ${targetLang !== "en" ? `<div class="trans-label-sub">${esc(f[targetLang] || f.en)}</div>` : ""}
                <div class="trans-help">${esc(f.help)}</div>
              </div>
              <input class="input" data-sfield="${f.key}" value="${esc(savedVals[f.key] || "")}" placeholder="${esc(f.placeholder)}" />
            </div>
          `).join("")}
        </div>
        <div class="btn-row mt-2">
          <button type="button" class="btn btn-primary" id="generateStructuredBtn">Generate Bilingual Summary</button>
          <button type="button" class="btn btn-tonal" id="saveStructuredBtn">Save to Vault</button>
          <button type="button" class="btn btn-outline" id="clearStructuredBtn">Clear Fields</button>
        </div>
      </div>
      <div id="structuredOutput"></div>
    `;

    panel.querySelectorAll("[data-doctype]").forEach(btn => {
      btn.onclick = () => {
        state.docType = btn.dataset.doctype;
        renderStructuredPanel();
      };
    });

    panel.querySelectorAll("[data-sfield]").forEach(inp => {
      inp.addEventListener("input", () => {
        if (!state.structuredValues[state.docType]) state.structuredValues[state.docType] = {};
        state.structuredValues[state.docType][inp.dataset.sfield] = inp.value;
      });
    });

    function buildStructuredText() {
      const vals = state.structuredValues[state.docType] || {};
      const lines = [
        `CIVILINGO — ${tpl.title.toUpperCase()} SUMMARY (${langName})`,
        "=".repeat(48),
        ""
      ];
      tpl.fields.forEach(f => {
        const label = targetLang === "en" ? f.en : `${f.en} / ${f[targetLang]}`;
        lines.push(`${label}: ${vals[f.key]?.trim() || "[Not filled]"}`);
      });
      lines.push("", "Note: " + tpl.note);
      return lines.join("\n");
    }

    document.getElementById("generateStructuredBtn").onclick = () => {
      const out = document.getElementById("structuredOutput");
      const vals = state.structuredValues[state.docType] || {};
      const text = buildStructuredText();
      out.innerHTML = `
        <div class="result-box">
          <div class="section-header" style="margin:0 0 10px">
            <h3 class="section-title">Structured ${esc(tpl.title)} (${esc(langName)})</h3>
            <div class="btn-row">
              <button type="button" class="btn btn-sm btn-outline" id="copyStructOut">Copy</button>
              <button type="button" class="btn btn-sm btn-outline" id="exportStructOut">Export .txt</button>
            </div>
          </div>
          <div class="kv-grid">
            ${tpl.fields.map(f => `
              <div class="kv-item">
                <div class="kv-label">${esc(f.en)}${targetLang !== "en" ? " · " + esc(f[targetLang]) : ""}</div>
                <div class="kv-val">${esc(vals[f.key]?.trim() || "—")}</div>
              </div>
            `).join("")}
          </div>
          <p class="muted mt-2">${esc(tpl.note)}</p>
        </div>
      `;
      document.getElementById("copyStructOut").onclick = () => copyText(text);
      document.getElementById("exportStructOut").onclick = () => downloadFile(`civilingo-${state.docType}.txt`, text);
    };

    document.getElementById("saveStructuredBtn").onclick = () => {
      const vals = state.structuredValues[state.docType] || {};
      const firstVal = Object.values(vals).find(v => v && v.trim());
      saveToVault({
        title: `${tpl.title} (${firstVal ? firstVal.trim().slice(0, 22) : langName})`,
        category: "Certificate",
        language: langName,
        tags: [tpl.title.split(" ")[0], langName],
        summary: `Structured bilingual ${tpl.title.toLowerCase()} record stored offline.`,
        content: buildStructuredText()
      });
    };

    document.getElementById("clearStructuredBtn").onclick = () => {
      state.structuredValues[state.docType] = {};
      renderStructuredPanel();
    };
  }

  function renderInstructionsPanel() {
    const panel = document.getElementById("translatePanel");
    panel.innerHTML = `
      <div class="card">
        <div class="notice info">
          <span><strong>Instructions Decoder (#23):</strong> Paste public office instructions to separate <em>Mandatory</em> steps from <em>Optional</em> ones, spot formatting rules, deadlines, and rejection warnings.</span>
        </div>
        <div class="field">
          <label for="instInput">Public office instructions</label>
          <textarea id="instInput" class="textarea" placeholder="Paste numbered instructions or guidelines from a portal or notice..."></textarea>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="decodeInstBtn">Decode into Action Plan</button>
          <button type="button" class="btn btn-tonal" id="loadInstSampleBtn">Load Sample Instructions</button>
        </div>
      </div>
      <div id="instOutput"></div>
    `;

    function decode(raw) {
      const lines = raw.split(/\n+/).map(l => l.replace(/^\s*\d+[\.\)]\s*/, "").trim()).filter(Boolean);
      const mandatory = [];
      const optional = [];
      const warnings = [];
      const formatRules = [];

      lines.forEach(line => {
        if (/\b(prohibited|reject|rejection|do not|never|avoid|penalty)\b/i.test(line)) warnings.push(line);
        if (/\b(pdf|mb|kb|mm|cm|size|white background|matte|color|colour|self-attested|scan|photo)\b/i.test(line)) formatRules.push(line);
        if (/\b(optional|may be|if needed|if applicable)\b/i.test(line)) optional.push(line);
        else mandatory.push(line);
      });

      state.instructionsResult = { mandatory, optional, warnings, formatRules, raw };
      renderInstOutput();
    }

    function renderInstOutput() {
      const r = state.instructionsResult;
      const out = document.getElementById("instOutput");
      if (!r) return;
      const txt = [
        "CIVILINGO — DECODED OFFICE INSTRUCTIONS",
        "=======================================",
        "MANDATORY STEPS:",
        ...r.mandatory.map((s, i) => `${i + 1}. ${s}`),
        "",
        "OPTIONAL STEPS:",
        ...(r.optional.length ? r.optional.map(s => `- ${s}`) : ["None detected"]),
        "",
        "REJECTION WARNINGS:",
        ...(r.warnings.length ? r.warnings.map(s => `! ${s}`) : ["None detected"])
      ].join("\n");

      out.innerHTML = `
        <div class="result-box">
          <div class="section-header" style="margin:0 0 10px">
            <h3 class="section-title">Action Plan Breakdown</h3>
            <div class="btn-row">
              <button type="button" class="btn btn-sm btn-primary" id="saveInstBtn">Save to Vault</button>
              <button type="button" class="btn btn-sm btn-outline" id="copyInstBtn">Copy</button>
            </div>
          </div>

          <div class="result-section">
            <h4 class="small mb-1"><strong>Mandatory Steps (${r.mandatory.length})</strong></h4>
            <div class="step-list">
              ${r.mandatory.map((s, i) => `
                <div class="step-item">
                  <span class="step-num">${i + 1}</span>
                  <div class="step-body"><div class="step-desc" style="color:var(--text)">${esc(s)}</div></div>
                </div>
              `).join("")}
            </div>
          </div>

          ${r.formatRules.length ? `
            <div class="result-section">
              <h4 class="small mb-1"><strong>Formatting &amp; File Rules</strong></h4>
              <div class="tag-list">${r.formatRules.map(f => `<span class="badge teal">${esc(f)}</span>`).join("")}</div>
            </div>
          ` : ""}

          ${r.warnings.length ? `
            <div class="result-section">
              <h4 class="small mb-1" style="color:var(--danger)"><strong>Common Rejection Warnings</strong></h4>
              ${r.warnings.map(w => `<div class="notice" style="background:var(--danger-container);color:var(--danger);margin-bottom:6px">${esc(w)}</div>`).join("")}
            </div>
          ` : ""}

          ${r.optional.length ? `
            <div class="result-section">
              <h4 class="small mb-1"><strong>Optional Items (${r.optional.length})</strong></h4>
              <ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-secondary)">
                ${r.optional.map(o => `<li>${esc(o)}</li>`).join("")}
              </ul>
            </div>
          ` : ""}
        </div>
      `;

      document.getElementById("saveInstBtn").onclick = () => saveToVault({
        title: "Office Action Plan",
        category: "Instructions",
        tags: ["Action Plan", "Instructions"],
        summary: `${r.mandatory.length} mandatory step(s), ${r.warnings.length} rejection warning(s).`,
        content: txt
      });
      document.getElementById("copyInstBtn").onclick = () => copyText(txt);
    }

    document.getElementById("loadInstSampleBtn").onclick = () => {
      document.getElementById("instInput").value = DATA.samples.instructions;
      decode(DATA.samples.instructions);
    };
    document.getElementById("decodeInstBtn").onclick = () => {
      const val = document.getElementById("instInput").value;
      if (!val.trim()) { showToast("Paste instructions or load the sample."); return; }
      decode(val);
    };
    if (state.instructionsResult) renderInstOutput();
  }

  // ===================== VIEW: GUIDES =====================
  function renderGuides() {
    const el = document.getElementById("view-guides");
    el.innerHTML = `
      <div class="tab-bar">
        <button class="tab-btn ${state.guidesTab === "all" ? "active" : ""}" data-gtab="all">All Guides (#9)</button>
        <button class="tab-btn ${state.guidesTab === "finder" ? "active" : ""}" data-gtab="finder">Document Finder (#3)</button>
        <button class="tab-btn ${state.guidesTab === "requirements" ? "active" : ""}" data-gtab="requirements">Requirements (#2)</button>
        <button class="tab-btn ${state.guidesTab === "fees" ? "active" : ""}" data-gtab="fees">Fees (#22)</button>
      </div>
      <div id="guidesPanel"></div>
    `;

    el.querySelectorAll("[data-gtab]").forEach(b => {
      b.onclick = () => { state.guidesTab = b.dataset.gtab; renderGuides(); };
    });

    if (state.guidesTab === "all") renderAllGuidesPanel();
    else if (state.guidesTab === "finder") renderFinderPanel();
    else if (state.guidesTab === "requirements") renderRequirementsPanel();
    else renderFeesPanel();
  }

  function renderGuideCard(g) {
    const doneObj = state.stepProgress[g.id] || {};
    const doneCount = Object.values(doneObj).filter(Boolean).length;
    const pct = Math.round((doneCount / g.steps.length) * 100);
    return `
      <article class="service-card">
        <div class="service-card-top">
          <div>
            <span class="badge neutral">${esc(g.category)}</span>
            <h3 class="service-title mt-1">${esc(g.title)}</h3>
          </div>
          <span class="badge">#${g.promptRef}</span>
        </div>
        <p class="service-summary">${esc(g.summary)}</p>
        <div>
          <div class="muted" style="display:flex;justify-content:space-between;margin-bottom:4px">
            <span>${doneCount} / ${g.steps.length} steps done</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" data-open-guide="${g.id}">Open Guide</button>
          <button type="button" class="btn btn-tonal btn-sm" data-make-checklist="${g.id}">Checklist</button>
        </div>
      </article>
    `;
  }

  function bindGuideCardClicks(container) {
    container.querySelectorAll("[data-open-guide]").forEach(b => {
      b.onclick = () => openGuideModal(b.dataset.openGuide);
    });
    container.querySelectorAll("[data-make-checklist]").forEach(b => {
      b.onclick = () => {
        state.activeChecklistGuideId = b.dataset.makeChecklist;
        saveJSON(STORAGE_KEYS.activeGuideChecklist, state.activeChecklistGuideId);
        state.toolsTab = "checklist";
        navigate("tools");
      };
    });
  }

  function renderAllGuidesPanel() {
    const panel = document.getElementById("guidesPanel");
    const categories = ["All", ...new Set(DATA.guides.map(g => g.category))];
    const filtered = DATA.guides.filter(g => {
      const catOk = state.guidesCategory === "All" || g.category === state.guidesCategory;
      const q = state.guidesSearch.toLowerCase();
      const qOk = !q || g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q) || g.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    panel.innerHTML = `
      <div class="search-box">
        <span class="search-icon">${ICONS.search}</span>
        <input type="search" class="input" id="guidesSearchInput" placeholder="Search passport, visa, voter ID, pension, driving licence..." value="${esc(state.guidesSearch)}" />
      </div>
      <div class="chip-row">
        ${categories.map(c => `<button type="button" class="chip ${state.guidesCategory === c ? "active" : ""}" data-gcat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      <div class="cards-grid">
        ${filtered.length ? filtered.map(renderGuideCard).join("") : `<div class="empty-state"><h3>No matching guides</h3><p>Try another keyword or category.</p></div>`}
      </div>
    `;

    document.getElementById("guidesSearchInput").oninput = e => {
      const pos = e.target.selectionStart;
      state.guidesSearch = e.target.value;
      renderAllGuidesPanel();
      const el = document.getElementById("guidesSearchInput");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    panel.querySelectorAll("[data-gcat]").forEach(c => {
      c.onclick = () => { state.guidesCategory = c.dataset.gcat; renderAllGuidesPanel(); };
    });
    bindGuideCardClicks(panel);
  }

  function renderFinderPanel() {
    const panel = document.getElementById("guidesPanel");
    const guide = DATA.guides.find(g => g.id === state.finderGoal) || DATA.guides[0];
    panel.innerHTML = `
      <div class="card">
        <h3 class="section-title mb-1">Smart Document Finder</h3>
        <p class="muted mb-2">Pick what you're applying for and your applicant profile to see Required, Conditional, and Optional documents.</p>
        <div class="form-grid">
          <div class="field">
            <label for="finderGoalSel">Government Application</label>
            <select id="finderGoalSel" class="select">
              ${DATA.guides.map(g => `<option value="${g.id}" ${g.id === state.finderGoal ? "selected" : ""}>${esc(g.title)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="finderProfileSel">Applicant Category</label>
            <select id="finderProfileSel" class="select">
              ${["First-time", "Renewal", "Student", "Senior", "Family", "Minor"].map(p => `<option value="${p}" ${p === state.finderProfile ? "selected" : ""}>${p}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="result-box">
          <div class="section-header" style="margin:0 0 10px">
            <div>
              <h4 class="section-title">${esc(guide.title)} — ${esc(state.finderProfile)} Applicant</h4>
              <p class="muted">${guide.requirements.length} key document groups identified</p>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-primary btn-sm" id="finderChecklistBtn">Open Checklist</button>
              <button type="button" class="btn btn-outline btn-sm" id="finderOpenGuideBtn">Full Guide</button>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Group</th><th>Document Needed</th><th>Status</th><th>Alternative / Tip</th></tr></thead>
              <tbody>
                ${guide.requirements.map(r => `
                  <tr>
                    <td><strong>${esc(r.group)}</strong></td>
                    <td>${esc(r.item)}</td>
                    <td><span class="badge ${r.level === "Required" ? "red" : "amber"}">${esc(r.level)}</span></td>
                    <td class="muted">${esc(r.alt)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <p class="muted mt-2">If applying as a <strong>${esc(state.finderProfile)}</strong> applicant, check conditional items carefully and verify exact local office rules before booking an appointment.</p>
        </div>
      </div>
    `;

    document.getElementById("finderGoalSel").onchange = e => { state.finderGoal = e.target.value; renderFinderPanel(); };
    document.getElementById("finderProfileSel").onchange = e => { state.finderProfile = e.target.value; renderFinderPanel(); };
    document.getElementById("finderChecklistBtn").onclick = () => {
      state.activeChecklistGuideId = guide.id;
      saveJSON(STORAGE_KEYS.activeGuideChecklist, state.activeChecklistGuideId);
      state.toolsTab = "checklist";
      navigate("tools");
    };
    document.getElementById("finderOpenGuideBtn").onclick = () => openGuideModal(guide.id);
  }

  function renderRequirementsPanel() {
    const panel = document.getElementById("guidesPanel");
    panel.innerHTML = `
      <div class="notice info"><span><strong>Quick Reference (#2):</strong> Most public offices organize document requirements into the five standard groups below. Always confirm originals vs photocopies.</span></div>
      ${DATA.guides.map(g => `
        <div class="card">
          <div class="section-header" style="margin:0 0 10px">
            <h3 class="section-title">${esc(g.title)}</h3>
            <button type="button" class="btn btn-tonal btn-sm" data-open-guide="${g.id}">Steps &amp; Fees</button>
          </div>
          <div class="kv-grid">
            ${g.requirements.map(r => `
              <div class="kv-item">
                <div class="kv-label">${esc(r.group)} · ${esc(r.level)}</div>
                <div class="small" style="font-weight:600;margin-top:2px">${esc(r.item)}</div>
                <div class="muted" style="font-size:11.5px;margin-top:3px">${esc(r.alt)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `).join("")}
    `;
    bindGuideCardClicks(panel);
  }

  function renderFeesPanel() {
    const panel = document.getElementById("guidesPanel");
    panel.innerHTML = `
      <div class="notice">
        <span><strong>Fee Accuracy Note (#22):</strong> Exact fee amounts vary by state, country, booklet/category, and annual government revisions. Always verify official fee schedules before paying.</span>
      </div>
      <div class="cards-grid">
        ${DATA.guides.map(g => `
          <div class="card" style="margin-top:0">
            <h3 class="section-title mb-1">${esc(g.title)}</h3>
            <div class="table-wrap mt-1">
              <table>
                <thead><tr><th>Fee Category</th><th>Type</th><th>Notes</th></tr></thead>
                <tbody>
                  ${g.fees.map(f => `
                    <tr>
                      <td><strong>${esc(f.category)}</strong></td>
                      <td><span class="badge ${f.type.includes("Official") ? "green" : "amber"}">${esc(f.type)}</span></td>
                      <td class="muted">${esc(f.note)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function openGuideModal(guideId) {
    const g = DATA.guides.find(item => item.id === guideId);
    if (!g) return;
    if (!state.stepProgress[g.id]) state.stepProgress[g.id] = {};

    const renderBody = () => {
      const doneObj = state.stepProgress[g.id] || {};
      const doneCount = Object.values(doneObj).filter(Boolean).length;
      const pct = Math.round((doneCount / g.steps.length) * 100);
      return `
        <div class="mb-2">
          <div class="muted" style="display:flex;justify-content:space-between;margin-bottom:4px">
            <span>Progress saved offline</span>
            <strong>${doneCount}/${g.steps.length} steps (${pct}%)</strong>
          </div>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
        </div>

        <h4 class="section-title" style="font-size:14.5px;margin-bottom:8px;">Step-by-Step Procedure</h4>
        <div class="step-list mb-2">
          ${g.steps.map((s, idx) => {
            const checked = !!doneObj[idx];
            return `
              <label class="step-item ${checked ? "done" : ""}" style="cursor:pointer">
                <input type="checkbox" class="step-check" data-step-idx="${idx}" ${checked ? "checked" : ""} />
                <div class="step-body">
                  <div class="step-title">${idx + 1}. ${esc(s.title)}</div>
                  <div class="step-desc">${esc(s.desc)}</div>
                  <div class="step-meta"><span class="badge neutral">${esc(s.where)}</span></div>
                </div>
              </label>
            `;
          }).join("")}
        </div>

        <h4 class="section-title" style="font-size:14.5px;margin:14px 0 8px;">Required Documents</h4>
        <div class="table-wrap mb-2">
          <table>
            <thead><tr><th>Group</th><th>Document</th><th>Level</th></tr></thead>
            <tbody>
              ${g.requirements.map(r => `
                <tr>
                  <td>${esc(r.group)}</td>
                  <td><strong>${esc(r.item)}</strong><div class="muted" style="font-size:11.5px">${esc(r.alt)}</div></td>
                  <td><span class="badge ${r.level === "Required" ? "red" : "amber"}">${esc(r.level)}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <h4 class="section-title" style="font-size:14.5px;margin:14px 0 8px;">Fee Categories</h4>
        <div class="kv-grid mb-2">
          ${g.fees.map(f => `
            <div class="kv-item">
              <div class="kv-label">${esc(f.type)}</div>
              <div style="font-weight:700;font-size:13px">${esc(f.category)}</div>
              <div class="muted" style="font-size:12px">${esc(f.note)}</div>
            </div>
          `).join("")}
        </div>

        <div class="notice">
          <div><strong>Helpful Tips:</strong><ul style="margin:4px 0 0;padding-left:18px">${g.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
        </div>
      `;
    };

    openModal({
      title: g.title,
      subtitle: `${g.category} · Prompt #${g.promptRef}`,
      bodyHTML: renderBody(),
      footerHTML: `
        <button type="button" class="btn btn-outline" id="modalPersonalizeBtn">Personalize Guide</button>
        <button type="button" class="btn btn-tonal" id="modalChecklistBtn">Open Checklist</button>
        <button type="button" class="btn btn-primary" id="modalSaveGuideBtn">Save Snapshot</button>
      `,
      onMount: () => {
        const bindChecks = () => {
          document.querySelectorAll("#modalBody [data-step-idx]").forEach(cb => {
            cb.onchange = () => {
              state.stepProgress[g.id][cb.dataset.stepIdx] = cb.checked;
              saveJSON(STORAGE_KEYS.stepProgress, state.stepProgress);
              document.getElementById("modalBody").innerHTML = renderBody();
              bindChecks();
              if (state.view === "guides") renderGuides();
              if (state.view === "home") renderHome();
            };
          });
        };
        bindChecks();

        document.getElementById("modalChecklistBtn").onclick = () => {
          closeModal();
          state.activeChecklistGuideId = g.id;
          saveJSON(STORAGE_KEYS.activeGuideChecklist, g.id);
          state.toolsTab = "checklist";
          navigate("tools");
        };
        document.getElementById("modalPersonalizeBtn").onclick = () => {
          closeModal();
          state.wizard.serviceId = g.id;
          state.wizard.owned = {};
          state.wizard.generated = null;
          state.toolsTab = "wizard";
          navigate("tools");
        };
        document.getElementById("modalSaveGuideBtn").onclick = () => {
          const text = [
            `CIVILINGO GUIDE — ${g.title.toUpperCase()}`,
            "=".repeat(42),
            "",
            "STEPS:",
            ...g.steps.map((s, i) => `${state.stepProgress[g.id]?.[i] ? "[x]" : "[ ]"} ${i + 1}. ${s.title} — ${s.desc}`),
            "",
            "DOCUMENTS:",
            ...g.requirements.map(r => `- [${r.level}] ${r.group}: ${r.item}`),
            "",
            "TIPS:",
            ...g.tips.map(t => `* ${t}`)
          ].join("\n");
          saveToVault({
            title: `${g.title} Guide`,
            category: "Guide",
            tags: [g.category, "Guide"],
            summary: g.summary,
            content: text
          });
        };
      }
    });
  }

  // ===================== VIEW: TOOLS =====================
  function renderTools() {
    const el = document.getElementById("view-tools");
    el.innerHTML = `
      <div class="tab-bar">
        <button class="tab-btn ${state.toolsTab === "checklist" ? "active" : ""}" data-tooltab="checklist">Checklists (#21)</button>
        <button class="tab-btn ${state.toolsTab === "wizard" ? "active" : ""}" data-tooltab="wizard">My Guide Wizard (#24)</button>
        <button class="tab-btn ${state.toolsTab === "glossary" ? "active" : ""}" data-tooltab="glossary">Legal Glossary (#12)</button>
        <button class="tab-btn ${state.toolsTab === "prompts" ? "active" : ""}" data-tooltab="prompts">All 25 Prompts</button>
      </div>
      <div id="toolsPanel"></div>
    `;

    el.querySelectorAll("[data-tooltab]").forEach(btn => {
      btn.onclick = () => { state.toolsTab = btn.dataset.tooltab; renderTools(); };
    });

    if (state.toolsTab === "checklist") renderChecklistTool();
    else if (state.toolsTab === "wizard") renderWizardTool();
    else if (state.toolsTab === "glossary") renderGlossaryTool();
    else renderPromptsTool();
  }

  function ensureChecklist(guideId) {
    if (!state.checklists[guideId]) {
      const g = DATA.guides.find(x => x.id === guideId) || DATA.guides[0];
      state.checklists[guideId] = g.requirements.map((r, i) => ({
        id: `${guideId}_${i}`,
        group: r.group,
        name: r.item,
        note: `${r.level} · ${r.alt}`,
        status: "miss" // have | copy | miss
      }));
      saveJSON(STORAGE_KEYS.checklists, state.checklists);
    }
    return state.checklists[guideId];
  }

  function renderChecklistTool() {
    const panel = document.getElementById("toolsPanel");
    const guideId = state.activeChecklistGuideId;
    const guide = DATA.guides.find(g => g.id === guideId) || DATA.guides[0];
    const items = ensureChecklist(guide.id);

    const haveCount = items.filter(i => i.status === "have").length;
    const copyCount = items.filter(i => i.status === "copy").length;
    const missCount = items.filter(i => i.status === "miss").length;
    const pct = items.length ? Math.round((haveCount / items.length) * 100) : 0;

    panel.innerHTML = `
      <div class="card">
        <div class="form-grid" style="align-items:end">
          <div class="field" style="margin-bottom:0">
            <label for="chkGuideSel">Select Service Checklist</label>
            <select id="chkGuideSel" class="select">
              ${DATA.guides.map(g => `<option value="${g.id}" ${g.id === guide.id ? "selected" : ""}>${esc(g.title)}</option>`).join("")}
            </select>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="saveChkBtn">Save to Vault</button>
            <button type="button" class="btn btn-outline btn-sm" id="printChkBtn">Print</button>
            <button type="button" class="btn btn-outline btn-sm" id="resetChkBtn">Reset</button>
          </div>
        </div>

        <div class="mt-2">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;font-size:13px">
            <span><strong>Readiness: ${pct}%</strong></span>
            <span>
              <span class="badge green">${haveCount} Have</span>
              <span class="badge amber">${copyCount} Needs Copy</span>
              <span class="badge red">${missCount} Missing</span>
            </span>
          </div>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
        </div>
      </div>

      <div class="card">
        ${items.map(item => `
          <div class="check-row">
            <div class="check-info">
              <div class="check-name">${esc(item.name)}</div>
              <div class="check-note">${esc(item.group)} — ${esc(item.note)}</div>
            </div>
            <div class="status-pills">
              <button type="button" class="status-btn have ${item.status === "have" ? "active" : ""}" data-cid="${item.id}" data-st="have">Have It</button>
              <button type="button" class="status-btn copy ${item.status === "copy" ? "active" : ""}" data-cid="${item.id}" data-st="copy">Copy</button>
              <button type="button" class="status-btn miss ${item.status === "miss" ? "active" : ""}" data-cid="${item.id}" data-st="miss">Missing</button>
            </div>
          </div>
        `).join("")}

        <div class="form-grid mt-2" style="align-items:end;padding-top:12px;border-top:1px solid var(--border)">
          <div class="field" style="margin-bottom:0">
            <label for="customChkInput">Add custom item</label>
            <input id="customChkInput" class="input" placeholder="e.g., Extra 2 passport photos, landlord NOC..." />
          </div>
          <div><button type="button" class="btn btn-tonal" id="addCustomChkBtn">+ Add Item</button></div>
        </div>
      </div>
    `;

    document.getElementById("chkGuideSel").onchange = e => {
      state.activeChecklistGuideId = e.target.value;
      saveJSON(STORAGE_KEYS.activeGuideChecklist, state.activeChecklistGuideId);
      renderChecklistTool();
    };

    panel.querySelectorAll("[data-cid]").forEach(btn => {
      btn.onclick = () => {
        const it = items.find(i => i.id === btn.dataset.cid);
        if (it) {
          it.status = btn.dataset.st;
          saveJSON(STORAGE_KEYS.checklists, state.checklists);
          renderChecklistTool();
        }
      };
    });

    document.getElementById("addCustomChkBtn").onclick = () => {
      const inp = document.getElementById("customChkInput");
      const val = inp.value.trim();
      if (!val) return;
      items.push({ id: uid(), group: "Custom", name: val, note: "Added by you", status: "miss" });
      saveJSON(STORAGE_KEYS.checklists, state.checklists);
      renderChecklistTool();
    };

    document.getElementById("printChkBtn").onclick = () => window.print();
    document.getElementById("resetChkBtn").onclick = () => {
      delete state.checklists[guide.id];
      saveJSON(STORAGE_KEYS.checklists, state.checklists);
      renderChecklistTool();
      showToast("Checklist reset.");
    };

    document.getElementById("saveChkBtn").onclick = () => {
      const map = { have: "[HAVE]", copy: "[NEEDS COPY]", miss: "[MISSING]" };
      const txt = [
        `CIVILINGO CHECKLIST — ${guide.title.toUpperCase()} (${pct}% ready)`,
        "=".repeat(48),
        ...items.map(i => `${map[i.status]} ${i.name} (${i.group})`)
      ].join("\n");
      saveToVault({
        title: `${guide.title} Checklist (${pct}%)`,
        category: "Checklist",
        tags: [guide.title.split(" ")[0], "Checklist"],
        summary: `${haveCount} ready, ${copyCount} need copy, ${missCount} missing.`,
        content: txt
      });
    };
  }

  function renderWizardTool() {
    const panel = document.getElementById("toolsPanel");
    const guide = DATA.guides.find(g => g.id === state.wizard.serviceId) || DATA.guides[0];

    panel.innerHTML = `
      <div class="card">
        <h3 class="section-title mb-1">Personalized Government Guide Builder (#24)</h3>
        <p class="muted mb-2">Tell Civilingo what you are applying for and check off documents you already have — we'll build a prioritized offline action plan that skips what's done.</p>
        <div class="form-grid">
          <div class="field">
            <label for="wizService">1. Service</label>
            <select id="wizService" class="select">
              ${DATA.guides.map(g => `<option value="${g.id}" ${g.id === guide.id ? "selected" : ""}>${esc(g.title)}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="wizProfile">2. Applicant Situation</label>
            <select id="wizProfile" class="select">
              ${["First-time", "Renewal", "Student", "Senior", "Family", "Caregiver"].map(p => `<option value="${p}" ${p === state.wizard.profile ? "selected" : ""}>${p}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label>3. Check documents you already have ready</label>
          <div class="step-list">
            ${guide.requirements.map((r, i) => `
              <label class="step-item" style="cursor:pointer;padding:10px 12px">
                <input type="checkbox" class="step-check" data-wiz-own="${i}" ${state.wizard.owned[i] ? "checked" : ""} />
                <div class="step-body">
                  <div class="step-title" style="font-size:13.5px">${esc(r.item)}</div>
                  <div class="muted" style="font-size:12px">${esc(r.group)} · ${esc(r.level)}</div>
                </div>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="buildWizBtn">${ICONS.wizard} Build My Personal Guide</button>
          <button type="button" class="btn btn-outline" id="clearWizBtn">Reset Selection</button>
        </div>
      </div>
      <div id="wizOutput"></div>
    `;

    document.getElementById("wizService").onchange = e => {
      state.wizard.serviceId = e.target.value;
      state.wizard.owned = {};
      state.wizard.generated = null;
      renderWizardTool();
    };
    document.getElementById("wizProfile").onchange = e => { state.wizard.profile = e.target.value; };
    panel.querySelectorAll("[data-wiz-own]").forEach(cb => {
      cb.onchange = () => { state.wizard.owned[cb.dataset.wizOwn] = cb.checked; };
    });
    document.getElementById("clearWizBtn").onclick = () => {
      state.wizard.owned = {};
      state.wizard.generated = null;
      renderWizardTool();
    };
    document.getElementById("buildWizBtn").onclick = () => {
      const missing = guide.requirements.filter((_, i) => !state.wizard.owned[i]);
      const ownedList = guide.requirements.filter((_, i) => !!state.wizard.owned[i]);
      state.wizard.generated = {
        guide,
        profile: state.wizard.profile,
        lang: DATA.languages[state.lang].name,
        missing,
        ownedList
      };
      renderWizOutput();
    };

    if (state.wizard.generated && state.wizard.generated.guide.id === guide.id) renderWizOutput();
  }

  function renderWizOutput() {
    const out = document.getElementById("wizOutput");
    const w = state.wizard.generated;
    if (!w) return;
    const exportText = [
      `PERSONALIZED CIVILINGO GUIDE — ${w.guide.title.toUpperCase()}`,
      `Profile: ${w.profile} | Language: ${w.lang}`,
      "=".repeat(50),
      "",
      `ALREADY HAVE (${w.ownedList.length}) — SKIPPED:`,
      ...(w.ownedList.length ? w.ownedList.map(r => `[DONE] ${r.item}`) : ["None checked yet"]),
      "",
      `MISSING / PREPARE FIRST (${w.missing.length}):`,
      ...(w.missing.length ? w.missing.map((r, i) => `${i + 1}. [${r.level}] ${r.item} — ${r.alt}`) : ["All required documents ready!"]),
      "",
      "NEXT ACTION STEPS:",
      ...w.guide.steps.map((s, i) => `${i + 1}. ${s.title} (${s.where}): ${s.desc}`)
    ].join("\n");

    out.innerHTML = `
      <div class="result-box">
        <div class="section-header" style="margin:0 0 10px">
          <div>
            <h3 class="section-title">Your ${esc(w.guide.title)} Action Plan</h3>
            <p class="muted">Tailored for <strong>${esc(w.profile)}</strong> · ${esc(w.lang)} · ${w.ownedList.length} already ready, ${w.missing.length} left to gather</p>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="saveWizBtn">Save to Vault</button>
            <button type="button" class="btn btn-outline btn-sm" id="exportWizBtn">Export .txt</button>
          </div>
        </div>
        ${w.missing.length ? `
          <div class="result-section">
            <h4 class="small mb-1" style="color:var(--danger)"><strong>Priority 1 — Gather Missing Items (${w.missing.length})</strong></h4>
            <ul style="margin:0;padding-left:18px;font-size:13.5px">
              ${w.missing.map(r => `<li><strong>${esc(r.item)}</strong> <span class="badge ${r.level === "Required" ? "red" : "amber"}">${esc(r.level)}</span><div class="muted">${esc(r.alt)}</div></li>`).join("")}
            </ul>
          </div>
        ` : `<div class="notice" style="background:var(--success-container);color:var(--success)"><strong>All listed documents are ready!</strong> You can move straight to submission &amp; appointment steps below.</div>`}
        <div class="result-section">
          <h4 class="small mb-1"><strong>Priority 2 — Follow These Steps in Order</strong></h4>
          <div class="step-list">
            ${w.guide.steps.map((s, i) => `
              <div class="step-item">
                <span class="step-num">${i + 1}</span>
                <div class="step-body">
                  <div class="step-title">${esc(s.title)}</div>
                  <div class="step-desc">${esc(s.desc)}</div>
                </div>
                <span class="badge neutral">${esc(s.where)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("saveWizBtn").onclick = () => saveToVault({
      title: `My ${w.guide.title} Guide (${w.profile})`,
      category: "Personalized Guide",
      language: w.lang,
      tags: ["Personalized", w.profile],
      summary: `${w.ownedList.length} ready, ${w.missing.length} remaining prerequisites.`,
      content: exportText
    });
    document.getElementById("exportWizBtn").onclick = () => downloadFile(`my-${w.guide.id}-guide.txt`, exportText);
  }

  function renderGlossaryTool() {
    const panel = document.getElementById("toolsPanel");
    const q = state.glossarySearch.toLowerCase();
    const list = DATA.glossary.filter(g =>
      !q || g.term.toLowerCase().includes(q) || g.simple.toLowerCase().includes(q) || g.context.toLowerCase().includes(q)
    );

    panel.innerHTML = `
      <div class="search-box">
        <span class="search-icon">${ICONS.search}</span>
        <input type="search" id="glossaryInput" class="input" placeholder="Search legal terms (Affidavit, EC, Apostille, KYC, Stamp Duty)..." value="${esc(state.glossarySearch)}" />
      </div>
      <div class="notice info"><span><strong>Informational Note (#12):</strong> Plain-language meanings for everyday understanding — not formal legal advice.</span></div>
      <div class="cards-grid">
        ${list.map(g => `
          <div class="card" style="margin-top:0">
            <h3 class="service-title" style="color:var(--primary)">${esc(g.term)}</h3>
            <p class="small mt-1" style="margin-bottom:6px">${esc(g.simple)}</p>
            <div class="muted"><strong>In documents:</strong> ${esc(g.context)}</div>
            <div class="muted mt-1"><strong>Example:</strong> ${esc(g.example)}</div>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("glossaryInput").oninput = e => {
      const pos = e.target.selectionStart;
      state.glossarySearch = e.target.value;
      renderGlossaryTool();
      const el = document.getElementById("glossaryInput");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }

  function renderPromptsTool() {
    const panel = document.getElementById("toolsPanel");
    const cats = ["All", "Translation", "Certificates", "Procedures", "Tools"];
    const q = state.promptSearch.toLowerCase();
    const list = DATA.prompts.filter(p => {
      const catOk = state.promptFilter === "All" || p.category === state.promptFilter;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || String(p.id) === q;
      return catOk && qOk;
    });

    panel.innerHTML = `
      <div class="search-box">
        <span class="search-icon">${ICONS.search}</span>
        <input type="search" id="promptSearchInput" class="input" placeholder="Search all 25 prompts..." value="${esc(state.promptSearch)}" />
      </div>
      <div class="chip-row">
        ${cats.map(c => `<button type="button" class="chip ${state.promptFilter === c ? "active" : ""}" data-pcat="${c}">${c}</button>`).join("")}
      </div>
      <div class="step-list">
        ${list.map(renderPromptRow).join("")}
      </div>
    `;

    document.getElementById("promptSearchInput").oninput = e => {
      const pos = e.target.selectionStart;
      state.promptSearch = e.target.value;
      renderPromptsTool();
      const el = document.getElementById("promptSearchInput");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    panel.querySelectorAll("[data-pcat]").forEach(btn => {
      btn.onclick = () => { state.promptFilter = btn.dataset.pcat; renderPromptsTool(); };
    });
    bindPromptRowClicks(panel);
  }

  // ===================== VIEW: SAVED VAULT =====================
  function renderSaved() {
    const el = document.getElementById("view-saved");
    const cats = ["All", ...new Set(state.savedDocs.map(d => d.category))];
    const q = state.savedSearch.toLowerCase();
    const filtered = state.savedDocs.filter(d => {
      const catOk = state.savedFilter === "All" || d.category === state.savedFilter;
      const qOk = !q || d.title.toLowerCase().includes(q) || (d.summary || "").toLowerCase().includes(q) || (d.tags || []).some(t => t.toLowerCase().includes(q));
      return catOk && qOk;
    });

    el.innerHTML = `
      <div class="notice info" style="justify-content:space-between;flex-wrap:wrap">
        <span><strong>On-Device Vault (#25):</strong> ${state.savedDocs.length} saved record(s) stored privately in this browser's local storage.</span>
        ${state.savedDocs.length ? `<button type="button" class="btn btn-sm btn-outline" id="exportAllVaultBtn">Export All (.json)</button>` : ""}
      </div>

      <div class="search-box">
        <span class="search-icon">${ICONS.search}</span>
        <input type="search" id="savedSearchInput" class="input" placeholder="Search saved documents by title, summary, or tag..." value="${esc(state.savedSearch)}" />
      </div>

      <div class="chip-row">
        ${cats.map(c => `<button type="button" class="chip ${state.savedFilter === c ? "active" : ""}" data-scat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>

      ${filtered.length ? `
        <div class="cards-grid">
          ${filtered.map(d => `
            <article class="service-card">
              <div class="service-card-top">
                <div>
                  <span class="badge teal">${esc(d.category)}</span>
                  <h3 class="service-title mt-1">${esc(d.title)}</h3>
                </div>
                <span class="muted">${formatDate(d.createdAt)}</span>
              </div>
              <p class="service-summary">${esc(d.summary || d.content.slice(0, 120))}</p>
              <div class="tag-list">
                ${(d.tags || []).map(t => `<span class="badge neutral">${esc(t)}</span>`).join("")}
              </div>
              <div class="btn-row">
                <button type="button" class="btn btn-primary btn-sm" data-view-doc="${d.id}">Open</button>
                <button type="button" class="btn btn-outline btn-sm" data-export-doc="${d.id}">Export</button>
                <button type="button" class="btn btn-danger btn-sm" data-del-doc="${d.id}">Delete</button>
              </div>
            </article>
          `).join("")}
        </div>
      ` : `
        <div class="empty-state">
          <h3>No saved documents yet</h3>
          <p>Use Translate, Checklists, or the Guide Wizard to save summaries directly to your offline vault.</p>
          <button type="button" class="btn btn-primary mt-1" id="emptyGoTranslateBtn">Open Translator</button>
        </div>
      `}
    `;

    const exportAll = document.getElementById("exportAllVaultBtn");
    if (exportAll) {
      exportAll.onclick = () => downloadFile("civilingo-vault-backup.json", JSON.stringify(state.savedDocs, null, 2), "application/json");
    }
    const emptyBtn = document.getElementById("emptyGoTranslateBtn");
    if (emptyBtn) emptyBtn.onclick = () => navigate("translate");

    document.getElementById("savedSearchInput").oninput = e => {
      const pos = e.target.selectionStart;
      state.savedSearch = e.target.value;
      renderSaved();
      const el = document.getElementById("savedSearchInput");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    el.querySelectorAll("[data-scat]").forEach(btn => {
      btn.onclick = () => { state.savedFilter = btn.dataset.scat; renderSaved(); };
    });
    el.querySelectorAll("[data-view-doc]").forEach(btn => {
      btn.onclick = () => openSavedDocModal(btn.dataset.viewDoc);
    });
    el.querySelectorAll("[data-export-doc]").forEach(btn => {
      btn.onclick = () => {
        const d = state.savedDocs.find(x => x.id === btn.dataset.exportDoc);
        if (d) downloadFile(`${d.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`, d.content);
      };
    });
    el.querySelectorAll("[data-del-doc]").forEach(btn => {
      btn.onclick = () => {
        state.savedDocs = state.savedDocs.filter(x => x.id !== btn.dataset.delDoc);
        saveJSON(STORAGE_KEYS.saved, state.savedDocs);
        renderSaved();
        showToast("Removed from vault.");
      };
    });
  }

  function openSavedDocModal(id) {
    const doc = state.savedDocs.find(d => d.id === id);
    if (!doc) return;
    openModal({
      title: doc.title,
      subtitle: `${doc.category} · ${doc.language || "English"} · Saved ${formatDate(doc.createdAt)}`,
      bodyHTML: `
        <div class="form-grid">
          <div class="field">
            <label for="editDocTitle">Rename Title</label>
            <input id="editDocTitle" class="input" value="${esc(doc.title)}" />
          </div>
          <div class="field">
            <label for="editDocTags">Tags (comma separated)</label>
            <input id="editDocTags" class="input" value="${esc((doc.tags || []).join(", "))}" />
          </div>
        </div>
        <div class="field">
          <label for="editDocContent">Saved Content</label>
          <textarea id="editDocContent" class="textarea" style="min-height:220px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px">${esc(doc.content)}</textarea>
        </div>
      `,
      footerHTML: `
        <button type="button" class="btn btn-outline" id="modalDocCopyBtn">Copy</button>
        <button type="button" class="btn btn-tonal" id="modalDocExportBtn">Export .txt</button>
        <button type="button" class="btn btn-primary" id="modalDocSaveBtn">Save Changes</button>
      `,
      onMount: () => {
        document.getElementById("modalDocCopyBtn").onclick = () => copyText(document.getElementById("editDocContent").value);
        document.getElementById("modalDocExportBtn").onclick = () => {
          const title = document.getElementById("editDocTitle").value.trim() || "document";
          downloadFile(`${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`, document.getElementById("editDocContent").value);
        };
        document.getElementById("modalDocSaveBtn").onclick = () => {
          doc.title = document.getElementById("editDocTitle").value.trim() || doc.title;
          doc.tags = document.getElementById("editDocTags").value.split(",").map(t => t.trim()).filter(Boolean);
          doc.content = document.getElementById("editDocContent").value;
          saveJSON(STORAGE_KEYS.saved, state.savedDocs);
          closeModal();
          renderSaved();
          showToast("Document updated!");
        };
      }
    });
  }

  // ===================== BOOTSTRAP =====================
  function init() {
    applyTheme();
    buildNav();

    const langSel = document.getElementById("globalLang");
    langSel.value = state.lang;
    langSel.onchange = () => {
      state.lang = langSel.value;
      saveJSON(STORAGE_KEYS.lang, state.lang);
      showToast(`Display language set to ${DATA.languages[state.lang].name}`);
      if (state.view === "translate" && state.translateTab === "structured") renderStructuredPanel();
    };

    document.getElementById("themeToggleTop").onclick = toggleTheme;
    document.getElementById("themeToggleRail").onclick = toggleTheme;
    document.getElementById("modalCloseBtn").onclick = closeModal;
    document.getElementById("modalBackdrop").addEventListener("click", e => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeModal();
    });

    navigate("home");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
