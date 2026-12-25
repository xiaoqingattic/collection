const INSP_STYLE_KEY = "uiUedCoach.inspirationStyle";
const INSP_STYLE_MODELS = ["catalog", "moodboard", "magazine", "atlas"];
const INSP_DEFAULT_STYLE = "catalog";
const INSP_STYLE_NAV = [
  { id: "catalog", label: "图录", href: "./inspo.html" },
  { id: "moodboard", label: "灵感墙", href: "./inspo-moodboard.html" },
  { id: "magazine", label: "专题", href: "./inspo-magazine.html" },
  { id: "atlas", label: "图谱", href: "./inspo-atlas.html" },
];

let currentGroup = "all";
let currentSeed = 1;
let currentSites = SITES.slice();
let currentStyle = normalizeInspStyle(
  new URLSearchParams(window.location.search).get("style") ||
  document.body.dataset.initialInspStyle ||
  window.localStorage.getItem(INSP_STYLE_KEY)
);
let currentSearch = "";
let currentView = "list";

function shuffleSeeded(items, seed) {
  const shuffled = items.slice();
  let nextSeed = seed || 1;

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    nextSeed = (nextSeed * 9301 + 49297) % 233280;
    const j = Math.floor((nextSeed / 233280) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function normalizeInspStyle(style) {
  return INSP_STYLE_MODELS.includes(style) ? style : INSP_DEFAULT_STYLE;
}

function setInspStyle(style) {
  currentStyle = normalizeInspStyle(style);
  window.localStorage.setItem(INSP_STYLE_KEY, currentStyle);
  syncStyleUrl(currentStyle);
  renderInspiration();
}

function syncStyleUrl(style) {
  const selected = INSP_STYLE_NAV.find((item) => item.id === style);
  if (selected) {
    window.history.replaceState({}, "", selected.href);
  }
}

function categoryEntries() {
  const counts = currentSites.reduce((acc, site) => {
    acc[site.group] = (acc[site.group] || 0) + 1;
    return acc;
  }, {});

  return [
    ["all", { name: "全部", roman: "ALL", count: currentSites.length }],
    ...Object.entries(CATEGORIES)
      .filter(([key]) => counts[key])
      .map(([key, value]) => [key, { ...value, count: counts[key] }]),
  ];
}

function filteredSites() {
  const q = currentSearch.trim().toLowerCase();
  return currentSites.filter((site) => {
    const inGroup = currentGroup === "all" || site.group === currentGroup;
    const inSearch = !q || [site.name, site.url, site.desc, site.focus, ...(site.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(q);
    return inGroup && inSearch;
  });
}

function groupSites(sites) {
  return sites.reduce((acc, site) => {
    (acc[site.group] = acc[site.group] || []).push(site);
    return acc;
  }, {});
}

function starMarkup(rating) {
  const filled = "★".repeat(rating);
  const empty = "☆".repeat(5 - rating);
  return `<span>${filled}</span>${empty}`;
}

function siteCardMarkup(site) {
  const category = CATEGORIES[site.group];
  const tags = site.tags.slice(0, 3).map((tag) => `<span class="insp-lot-tag">${tag}</span>`).join("");
  const secondaryTags = site.tags.slice(1, 3).map((tag) => `<span class="insp-lot-tag">${tag}</span>`).join("");

  return `
    <a class="insp-lot" href="${site.href}" target="_blank" rel="noopener noreferrer" data-lot="${site.id}" style="--pv: linear-gradient(135deg, ${site.colorA}, ${site.colorB});">
      <span class="insp-lot-num">编号 ${site.id}</span>
      <span class="insp-lot-preview" data-glyph="${site.glyph || "·"}"></span>
      <span class="insp-lot-body">
        <strong>${site.name}.</strong>
        <small>${site.url} ↗</small>
        <span>${site.desc}</span>
      </span>
      <span class="insp-lot-meta">
        <b>${site.tags[0] || category.name}</b>${secondaryTags}
        <em>${site.focus}</em>
        <i>估值 ${starMarkup(site.rating)}</i>
      </span>
    </a>
  `;
}

function renderGroupNav() {
  const nav = document.getElementById("insp-groups");
  nav.innerHTML = categoryEntries().map(([key, group]) => `
    <button class="insp-group-tab ${key === currentGroup ? "is-active" : ""}" type="button" data-group="${key}">
      ${group.name}<span>${String(group.count).padStart(2, "0")}</span>
    </button>
  `).join("");

  nav.querySelectorAll("[data-group]").forEach((button) => {
    button.addEventListener("click", () => {
      currentGroup = button.dataset.group;
      renderInspiration();
    });
  });
}

function renderGroups() {
  const root = document.getElementById("insp-sections");
  const sites = filteredSites();
  const groups = groupSites(sites);
  const order = currentGroup === "all"
    ? Object.keys(CATEGORIES).filter((key) => groups[key])
    : [currentGroup].filter((key) => groups[key]);

  document.getElementById("insp-total").textContent = String(currentSites.length).padStart(2, "0");
  document.getElementById("insp-category-total").textContent = String(Object.keys(groups).length).padStart(2, "0");

  if (!sites.length) {
    root.innerHTML = `<div class="insp-empty">没有找到匹配条目<small>换一个关键词或分类试试</small></div>`;
    return;
  }

  let page = 1;
  root.innerHTML = order.map((groupKey) => {
    const category = CATEGORIES[groupKey];
    const items = groups[groupKey];
    const first = items[0].id;
    const last = items[items.length - 1].id;
    const section = `
      <section class="insp-group-section" id="insp-sec-${groupKey}">
        <div class="insp-section-head">
          <span>§ ${category.roman}</span>
          <h2>${category.roman}. ${category.name}.</h2>
        <small>条目 ${first}${items.length > 1 ? ` - ${last}` : ""}</small>
        </div>
        <div class="insp-running-line"><span>章节 ${category.roman} · ${category.name}</span><span>第 ${String(page).padStart(3, "0")} 页</span></div>
        <div class="insp-lots ${currentView === "grid" ? "is-grid" : ""}">
          ${items.map(siteCardMarkup).join("")}
        </div>
      </section>
    `;
    page += Math.max(1, Math.ceil(items.length / 3));
    return section;
  }).join("");
}

function renderStyleJudgment() {
  window.StyleRegistry?.renderStyleJudgmentStrip("#insp-style-judgment", {
    page: "home",
    contentId: "gallery",
    allowedStyleIds: INSP_STYLE_MODELS,
    activeStyle: currentStyle,
    onSelect: setInspStyle,
  });
}

function renderStylePages() {
  const root = document.getElementById("insp-style-pages");
  if (!root) return;

  root.innerHTML = INSP_STYLE_NAV.map((style) => {
    return `
      <a class="insp-style-page ${style.id === currentStyle ? "is-active" : ""}" href="${style.href}#insp-sections" data-style-page="${style.id}">
        ${style.label}
      </a>
    `;
  }).join("");

  root.querySelectorAll("[data-style-page]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      setInspStyle(link.dataset.stylePage);
    });
  });
}

function renderViewButtons() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === currentView);
  });
}

function renderInspiration() {
  document.body.dataset.inspStyle = currentStyle;
  renderStylePages();
  renderStyleJudgment();
  renderGroupNav();
  renderViewButtons();
  renderGroups();
}

document.getElementById("insp-shuffle").addEventListener("click", () => {
  currentSeed = Math.floor(Math.random() * 999999);
  currentSites = shuffleSeeded(SITES, currentSeed);
  renderInspiration();
});

document.getElementById("insp-search").addEventListener("input", (event) => {
  currentSearch = event.target.value;
  renderGroups();
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    renderViewButtons();
    renderGroups();
  });
});

renderInspiration();
