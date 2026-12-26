const iconVersion = new URL(document.currentScript.src).search;
const sections = Array.from(document.querySelectorAll('.sections a'));
const directory = document.getElementById('directory');
const legacyFilter = document.getElementById('legacy-filter');
const search = document.querySelector('#explore .search input');
const categories = { ...CATEGORIES, color: { name: '配色' } };
const bookmarks = [ATTIC, UI_LIBRARY, ...SITES, ...BOOKMARKS];

// 搜索会重建目录，复用同一枚标识和换色监听。
let bloomMark;
async function enableBloom(image) {
  try {
    const response = await fetch(image.src);
    if (!response.ok) return;
    const recolor = mountBloom(image, await response.text());
    new MutationObserver(recolor).observe(document.documentElement, {attributeFilter:['data-palette']});
  } catch (error) {
    console.warn('小晴 UI 使用静态标识', error);
  }
}

function siteMark(site) {
  if (site === UI_LIBRARY && bloomMark) return bloomMark;
  const mark = document.createElement('span');
  mark.className = 'mark';
  mark.setAttribute('aria-hidden', 'true');
  if (site === ATTIC || site === UI_LIBRARY) {
    const icon = document.createElement('img');
    icon.alt = '';
    mark.append(icon);
    if (site === UI_LIBRARY) {
      bloomMark = mark;
      icon.src = './ui/icons/bloom.svg';
      enableBloom(icon);
    } else {
      icon.src = './assets/sun.svg' + iconVersion;
    }
    return mark;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', './assets/site-icons.svg' + iconVersion + '#' + site.symbol);
  svg.append(use);
  mark.append(svg);
  return mark;
}

function siteLink(site) {
  const link = document.createElement('a');
  link.href = site.href;
  link.className = 'site';
  if (site !== ATTIC && site !== UI_LIBRARY) {
    link.target = '_blank';
    link.rel = 'noreferrer';
  }
  const name = document.createElement('strong');
  name.textContent = site.name;
  const detail = document.createElement('small');
  detail.textContent = site.hint;
  link.title = site.url || new URL(link.href).hostname;
  link.append(siteMark(site), name, detail);
  return link;
}

function showSites() {
  const query = search.value.trim().toLowerCase();
  const group = legacyFilter.value;
  const matches = bookmarks.filter(site => {
    if (group && group !== site.group) return false;
    const terms = [site.name, site.url, site.href, site.topic, site.hint, site.desc, site.focus, categories[site.group].name, ...(site.tags || [])];
    return terms.join(' ').toLowerCase().includes(query);
  });

  document.getElementById('current').textContent = matches.length + ' 个网站';
  directory.replaceChildren();
  document.getElementById('no-results').hidden = matches.length > 0;
  const topics = new Map();
  for (const site of matches) {
    if (!topics.has(site.topic)) {
      const section = document.createElement('section');
      const heading = document.createElement('h2');
      heading.textContent = site.topic;
      section.append(heading);
      directory.append(section);
      topics.set(site.topic, section);
    }
    topics.get(site.topic).append(siteLink(site));
  }
}

function render() {
  const url = new URL(location.href);
  const params = url.searchParams;
  if (params.has('view')) {
    params.delete('view');
    history.replaceState(history.state, '', url);
  }
  const requested = params.get('section');
  const target = requested === 'sites' ? 'explore' : requested;
  const section = sections.find(link => link.dataset.section === target) || sections[0];
  const id = section.dataset.section;
  for (const link of sections) {
    link.setAttribute('aria-current', link === section ? 'page' : 'false');
  }
  document.getElementById('section').textContent = section.textContent;
  document.title = section.textContent + ' · Collection';
  showPicks(id, params);
  document.getElementById('explore').hidden = id !== 'explore';
  if (id === 'explore') {
    const group = params.get('group');
    legacyFilter.value = Object.hasOwn(categories, group) ? group : '';
    legacyFilter.hidden = !legacyFilter.value;
    if (legacyFilter.value) legacyFilter.textContent = categories[group].name + ' ×';
    showSites();
  }
}

legacyFilter.addEventListener('click', () => {
  const url = new URL(location.href);
  url.searchParams.delete('group');
  history.replaceState(null, '', url);
  render();
  search.focus();
});
search.addEventListener('input', showSites);

for (const link of sections) {
  link.dataset.section = new URL(link.href).searchParams.get('section');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (link.getAttribute('aria-current') === 'page') return;
    history.pushState(null, '', link.href);
    render();
    window.scrollTo(0, 0);
  });
}
window.addEventListener('popstate', render);
render();

// 与工作台使用同一份主题、色点和密度，同时沿用本站的水彩换色和记忆。
const pageRoot = document.documentElement;
const palettes = window.catalog.library.themes.filter(item => !item.hidden);
const switcher = document.getElementById('palette-switcher');
for (const item of palettes) {
  const button = document.createElement('button');
  button.className = 'palette-btn';
  button.dataset.palette = item.key;
  const drops = document.createElement('span');
  drops.className = 'drops';
  drops.setAttribute('aria-hidden', 'true');
  for (const color of item.accents.slice(0, 3)) {
    const dot = document.createElement('i');
    dot.style.background = color;
    drops.append(dot);
  }
  button.append(drops, item.name);
  switcher.append(button);
}

const modeButton = document.getElementById('mode');
function applyMode(dark) {
  pageRoot.dataset.theme = dark ? 'dark' : 'light';
  modeButton.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
  if (dark) {
    const sun = new Image(20, 20);
    sun.src = './assets/sun.svg' + iconVersion;
    sun.alt = '';
    modeButton.replaceChildren(sun);
  } else modeButton.textContent = '◐';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;
}
function applyStudioTheme() {
  const item = palettes.find(item => item.key === pageRoot.dataset.palette) || palettes[0];
  const css = window.catalog.samples[item.id];
  document.getElementById('tokens').textContent = css.tokens + '\n' + css.density;
  pageRoot.dataset.scene = item.key;
  pageRoot.dataset.density = item.density;
  applyMode(pageRoot.dataset.theme === 'dark');
}
try { pageRoot.dataset.theme = localStorage.getItem('collection.mode') === 'dark' ? 'dark' : 'light'; } catch {}
XiaoqingTheme.mount({
  key: 'collection.palette', fallback: 'blue',
  sheets: palettes.map(item => ({ id: item.key, colors: [] }))
});
applyStudioTheme();
new MutationObserver(applyStudioTheme).observe(pageRoot, { attributeFilter: ['data-palette'] });
modeButton.onclick = () => {
  applyMode(pageRoot.dataset.theme !== 'dark');
  try { localStorage.setItem('collection.mode', pageRoot.dataset.theme); } catch {}
};
