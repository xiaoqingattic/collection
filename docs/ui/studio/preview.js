'use strict';
const {library,manifest,samples,sprites} = window.catalog;
const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const entries = library.themes.filter(t => !t.hidden);
const icons = manifest.icons;
const grouped = (list,prop) => [...new Set(list.map(item=>item[prop]))];
const resolveIcon = key => icons.find(i=>i.id===key);
const initial = new URLSearchParams(location.search).get('templateId');
let active = entries.find(t=>t.id===initial) || entries.find(t=>t.id===library.defaultTheme) || entries[0];

if (location.pathname.includes('/ui/') && location.protocol!=='file:') $('#back').hidden = false;
let selectedIcon;
const kebab = key => key.replace(/[A-Z]/g,m=>'-'+m.toLowerCase()).replaceAll('.','-');
const dark = () => root.dataset.theme==='dark';
const iconStyle = () => $('#style').value || document.body.dataset.compIconStyle;
const safe = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');

// 内联符号，离线打开也能预览。复制代码时还原独立的资源路径。
for (const [path,source] of Object.entries(sprites)) {
  if (source.includes('<symbol')) {
    const node = new DOMParser().parseFromString(source,'image/svg+xml').documentElement;
    for (const symbol of node.querySelectorAll('symbol')) symbol.id = path+'#'+symbol.id;
    node.setAttribute('width','0');
    node.setAttribute('height','0');
    node.style.position='absolute';
    node.setAttribute('aria-hidden','true');
    document.body.prepend(node);
  }
}

function icon(item,size=20,copy=false,style=iconStyle()) {
  if (!item) return '';
  const href = item.href || item.variants[style] || item.variants.outline;
  const dim = `width="${size}" height="${size}"`;
  if (!href.includes('#')) return `<img src="${href}" ${dim} alt="">`;
  const line = item.group==='界面' ? ' stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"' : '';
  return `<svg viewBox="${item.box}" ${dim} aria-hidden="true"${line}><use href="${copy?href:'#'+href}"/></svg>`;
}
const ui = id => icon(resolveIcon(id),20,false,document.body.dataset.compIconStyle);

function themeAccents(entry) {
  if (Array.isArray(entry.accents) && entry.accents.length >= 4) return entry.accents.slice(0, 4);
  const c = entry.colors[root.dataset.theme] || entry.colors.light;
  return [c[0], c[1], c[2], c[4]];
}

// ── 右上角一键主题切换器（两套直接切换，无需多余下拉） ──
const switcher = $('#palette-switcher');
function renderPaletteSwitcher() {
  switcher.innerHTML = entries.map(entry => {
    const drops = themeAccents(entry).slice(0, 3);
    const activeNow = entry === active;
    return `<button type="button" class="palette-btn" data-theme-pick="${entry.id}" aria-pressed="${activeNow}">
      <span class="drops" aria-hidden="true">${drops.map(h=>`<i style="background:${h}"></i>`).join('')}</span>
      <span>${safe(entry.name)}</span>
    </button>`;
  }).join('');
}
switcher.onclick = e => {
  const btn = e.target.closest('[data-theme-pick]');
  if (!btn || btn.dataset.themePick === active.id) return;
  chooseTheme(btn.dataset.themePick);
};

const heroSearch = $('#hero-search');
const heroClear = $('#hero-clear');
const heroChips = $('#hero-chips');
const showingIcons = () => location.hash==='#icons';
let iconQuery = '', iconCategory = '全部';
let toastTimer;
function renderHeroSwatches() {
  const computed = getComputedStyle(root);
  const roles = {品牌:'brand-primary',成功:'success-default',警示:'warning-default',危险:'danger-default',信息:'info-default'};
  $('#hero-swatches').innerHTML = Object.entries(roles).map(([name,key])=>{
    const hex = computed.getPropertyValue('--sys-color-'+key).trim().toUpperCase();
    return `<button data-copy-hex="${hex}" title="复制${name}色 ${hex}"><i style="background:var(--sys-color-${key})"></i><span>${name}<code>${hex}</code></span></button>`;
  }).join('');
}
$('#hero-swatches').onclick = async e => {
  const pill = e.target.closest('[data-copy-hex]');
  if (!pill) return;
  const hex = pill.dataset.copyHex;
  const toast = $('#swatch-toast');
  try {
    await navigator.clipboard.writeText(hex);
    toast.textContent = '已复制 '+hex;
  } catch { toast.textContent = '请手动复制 '+hex; }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 2000);
};
for (const category of ['全部',...grouped(icons,'group')]) {
  const b = document.createElement('button');
  b.textContent = category;
  b.onclick = () => { iconCategory = category; renderIcons(); };
  heroChips.append(b);
}
heroSearch.oninput = () => {
  heroClear.hidden = !heroSearch.value;
  if (showingIcons()) { iconQuery = heroSearch.value; renderIcons(); }
  else { componentQuery = heroSearch.value; applyComponentFilter(); }
};
heroClear.onclick = () => {
  heroSearch.value = '';
  heroSearch.oninput();
  heroSearch.focus();
};
$('#nav-components').innerHTML=ui('moodboard');
$('#nav-icons').innerHTML=ui('works');

const blooms = [];
function apply() {
  const css = samples[active.id];
  $('#tokens').textContent = css.tokens+'\n'+css.density;
  root.dataset.scene = active.key || 'blue';
  root.dataset.density = active.density || 'cozy';
  const computed = getComputedStyle(root);
  for (const slot of library.slots) {
    const key = 'comp-'+kebab(slot);
    document.body.setAttribute('data-'+key,computed.getPropertyValue('--'+key).trim());
  }
  $('#mode').innerHTML = dark() ? icon(resolveIcon('sun'),20) : '<span aria-hidden="true">◐</span>';
  $('#mode').setAttribute('aria-label',dark()?'切换到浅色':'切换到深色');
  for (const recolor of blooms) recolor();
  const focused = document.activeElement?.dataset.themePick;
  renderPaletteSwitcher();
  if (focused) switcher.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  renderHeroSwatches();
  document.title = active.name+' · '+$('h1').textContent+' · 小晴 UI';
  $('#hero-lens').innerHTML = ui('ui-search');
  refreshStudio();
  if (!$('#view-icons').hidden) renderIcons();
}

$('#mode').onclick = () => {
  root.dataset.theme = dark()?'light':'dark';
  apply();
};

function chooseTheme(id) {
  const next = entries.find(t=>t.id===id);
  if (!next) return;
  active = next;
  const address = new URL(location.href);
  address.searchParams.set('templateId',active.id);
  history.replaceState(null,'',address);
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(() => apply());
  } else {
    apply();
  }
}

function renderIcons() {
  const query = iconQuery.toLowerCase().trim();
  for (const btn of heroChips.children) btn.setAttribute('aria-pressed',String(btn.textContent===iconCategory));
  const size = Number($('#size').value);
  const matches = icons.filter(item=>(iconCategory==='全部' || item.group===iconCategory) && (item.id+' '+item.label+' '+item.group).toLowerCase().includes(query));
  $('#current').textContent = matches.length+' 枚';
  $('#result').innerHTML = grouped(matches,'group').map(group=>{
    const items = matches.filter(item=>item.group===group).map(item=>
      `<button type="button" data-icon="${item.id}" aria-pressed="${item===selectedIcon}">${icon(item,size)}<span>${safe(item.label)}</span></button>`);
    return `<h2>${group}</h2><div class="glyphs">${items.join('')}</div>`;
  }).join('') || '<p>没有匹配的图标</p>';
  $('#snippet').value = selectedIcon ? icon(selectedIcon,size,true) : '';
  $('#copy').disabled = !selectedIcon;
  $('#notice').textContent = selectedIcon?.id || '点选任意图标，获取引用代码';
}
for (const n of Object.values(manifest.sizes)) $('#size').add(new Option(n+' px',n,false,n===20));
$('#style').onchange = $('#size').onchange = renderIcons;
$('#result').onclick = e=>{
  const button = e.target.closest('[data-icon]');
  if (!button) return;
  selectedIcon = resolveIcon(button.dataset.icon);
  renderIcons();
  $('[data-icon="'+selectedIcon.id+'"]')?.focus({preventScroll:true});
};
$('#copy').onclick = async()=>{
  try {
    await navigator.clipboard.writeText($('#snippet').value);
    $('#notice').textContent = '已复制 '+selectedIcon.id;
  } catch {
    $('#snippet').select();
    $('#notice').textContent = '已选中代码，请手动复制';
  }
};

function navigate() {
  const links = [...document.querySelectorAll('.topbar nav a')];
  const link = links.find(a=>a.hash===location.hash) || links[0];
  for (const a of links) {
    a.setAttribute('aria-current',a===link?'page':'false');
    $('#view-'+a.hash.slice(1)).hidden = a!==link;
  }
  $('h1').textContent = link.textContent;
  menu.hidden = showingIcons();
  heroChips.hidden = !showingIcons();
  heroSearch.value = showingIcons() ? iconQuery : componentQuery;
  heroSearch.placeholder = showingIcons() ? '搜索图标名称或 ID' : '搜索组件，如按钮、日期';
  heroSearch.setAttribute('aria-label',showingIcons()?'搜索图标':'搜索组件');
  heroClear.hidden = !heroSearch.value;
  apply();
  window.scrollTo(0,0);
}
window.onhashchange = () => {
  if(location.hash==='#content') return;
  navigate();
  $('h1').focus({preventScroll:true});
};
$('.skip').onclick = event => {
  event.preventDefault();
  $('#content').focus();
};
navigate();
for (const image of document.querySelectorAll('img.bloom')) {
  blooms.push(mountBloom(image, sprites['icons/bloom.svg']));
}
