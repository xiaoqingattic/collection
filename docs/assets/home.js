const iconVersion = new URL(document.currentScript.src).search;
const sections = document.querySelectorAll('.sections a');
const views = document.querySelectorAll('.views a');
for (const link of [...sections, ...views]) {
  for (const [key, value] of new URL(link.href).searchParams) link.dataset[key] = value;
}

const empty = {
  prompts: '还没有收录提示词',
  works: '还没有放入作品',
};
const directory = document.getElementById('directory');
const legacyFilter = document.getElementById('legacy-filter');
const search = document.querySelector('.search input');
const categories = { ...CATEGORIES, color: { name: '配色' } };
const bookmarks = [ATTIC, ...SITES, ...BOOKMARKS];
const page = document.querySelector('.page');

function selectLink(links, key, params) {
  const active = Array.from(links).find(link => link.dataset[key] === params.get(key)) || links[0];
  for (const link of links) {
    link.setAttribute('aria-current', link === active ? 'page' : 'false');
  }
  return active;
}

function siteLink(site) {
  const link = document.createElement('a');
  link.href = site.href;
  link.className = 'site';
  const mark = document.createElement('span');
  mark.className = 'mark';
  mark.setAttribute('aria-hidden', 'true');
  if (site === ATTIC) {
    const icon = document.createElement('img');
    icon.alt = '';
    mark.append(icon);
    icon.src = './assets/sun.svg' + iconVersion;
  } else {
    link.target = '_blank';
    link.rel = 'noreferrer';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', './assets/site-icons.svg' + iconVersion + '#' + site.symbol);
    svg.append(use);
    mark.append(svg);
  }
  const name = document.createElement('strong');
  name.textContent = site.name;
  const detail = document.createElement('small');
  detail.textContent = site.hint;
  link.title = site.url || new URL(link.href).hostname;
  link.append(mark, name, detail);
  if (page.dataset.view === 'magazine' && site.desc) {
    const note = document.createElement('span');
    note.className = 'note';
    note.textContent = site.desc;
    link.append(note);
  }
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
  const params = new URLSearchParams(location.search);
  if (params.get('section') === 'sites') params.set('section', 'explore');
  const section = selectLink(sections, 'section', params);
  const view = selectLink(views, 'view', params);
  const id = section.dataset.section;
  const layout = view.dataset.view;
  for (const link of sections) link.href = '?section=' + link.dataset.section + '&view=' + layout;
  for (const link of views) {
    const target = new URLSearchParams(params);
    target.set('section', id);
    target.set('view', link.dataset.view);
    link.href = '?' + target;
  }
  document.getElementById('section').textContent = section.textContent;
  document.title = section.textContent + ' · ' + view.textContent + ' · Collection';
  page.dataset.section = id;
  page.dataset.view = layout;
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

for (const link of [...sections, ...views]) {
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
