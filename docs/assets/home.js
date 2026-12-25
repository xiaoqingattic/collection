const iconVersion = new URL(document.currentScript.src).search;
const sections = Array.from(document.querySelectorAll('.sections a'));
const empty = {
  prompts: '还没有收录提示词',
  works: '还没有放入作品',
};
const directory = document.getElementById('directory');
const legacyFilter = document.getElementById('legacy-filter');
const search = document.querySelector('.search input');
const categories = { ...CATEGORIES, color: { name: '配色' } };
const bookmarks = [ATTIC, UI_LIBRARY, ...SITES, ...BOOKMARKS];
const page = document.querySelector('.page');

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
  page.querySelector('.empty').hidden = id === 'explore';
  page.querySelector('.empty p').textContent = empty[id] || '';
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

const theme = XiaoqingTheme.mount({ key: 'collection.palette', fallback: 'blue' });
const switcher = document.querySelector('.switcher');
const toggle = document.getElementById('theme');
const menu = document.getElementById('palettes');

function showMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

switcher.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') showMenu(true);
});
switcher.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'mouse') return;
  if (!switcher.matches(':has(:focus-visible)')) showMenu(false);
});
switcher.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible')) showMenu(true);
});
switcher.addEventListener('focusout', event => {
  if (!switcher.contains(event.relatedTarget)) showMenu(false);
});
switcher.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    toggle.focus();
    showMenu(false);
  }
});
document.addEventListener('pointerdown', event => {
  if (!switcher.contains(event.target)) showMenu(false);
});

toggle.addEventListener('click', event => {
  if (event.pointerType === 'touch' || (event.detail && matchMedia('(hover: none)').matches)) {
    showMenu(menu.hidden);
    return;
  }
  theme.change(event, theme.active === 'blue' ? 'attic' : 'blue');
});
for (const button of menu.querySelectorAll('button[data-palette]')) {
  button.addEventListener('click', () => {
    toggle.focus({ preventScroll: true });
    showMenu(false);
  });
}
