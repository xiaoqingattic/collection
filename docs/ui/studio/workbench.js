'use strict';
let activeCategory = '全部';
let componentQuery = '';
let updateSamples;
const panel = document.getElementById('view-components');
const menu = document.querySelector('.studio-menu');
const groupList = () => [...panel.querySelectorAll('.cx-section')];

function applyComponentFilter() {
  const query = componentQuery.trim().toLowerCase();
  let total = 0;
  for (const section of groupList()) {
    section.hidden = (activeCategory !== '全部' && section.dataset.category !== activeCategory)
      || !section.dataset.search.includes(query);
    if (!section.hidden) total++;
  }
  document.getElementById('empty').hidden = total > 0;
  document.getElementById('current').textContent = total+' 组';
  for (const btn of menu.children) btn.setAttribute('aria-pressed',String(btn.textContent===activeCategory));
}

function refreshStudio() {
  if (panel.hidden) return;
  if (!updateSamples) {
    updateSamples = XqStudio.mount(panel.querySelector('.cx-page'),id=>icon(resolveIcon(id),34));
    const categories = new Set(['全部']);
    for (const section of groupList()) {
      const code = section.querySelector('pre');
      section.dataset.search = [section.dataset.category, section.dataset.keys, section.querySelector('h2').textContent, section.querySelector('.cx-stage').textContent].join(' ').toLowerCase();
      const notes = section.dataset.keys.split(' ').filter(key=>Object.hasOwn(window.catalog.contracts,key)).map(key=>{
        const rule = window.catalog.contracts[key];
        return key+' · '+rule.colors+'\n'+rule.interaction+'\n'+rule.states.join(' · ');
      });
      if (notes.length) code.textContent += '\n\n'+notes.join('\n\n');
      categories.add(section.dataset.category);
    }
    for (const name of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = name;
      btn.onclick = () => {activeCategory=name;applyComponentFilter();};
      menu.append(btn);
    }
    document.querySelector('#empty button').onclick = () => {
      activeCategory='全部';
      heroClear.click();
    };
  }
  updateSamples();
  applyComponentFilter();
}
