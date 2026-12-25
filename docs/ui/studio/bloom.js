'use strict';

// SVG 单独引用时有默认色。嵌入页面后继承所在主题的主色。
function mountBloom(image, source) {
  const svg = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
  if (svg.localName !== 'svg') throw new Error('三叶图标格式错误');
  svg.setAttribute('class', 'bloom');
  svg.style.overflow = 'visible';
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', image.width);
  svg.setAttribute('height', image.height);
  const branch = svg.querySelector('g');
  branch.removeAttribute('color');
  branch.style.transformOrigin = '14px 53px';
  image.replaceWith(svg);

  let previous = getComputedStyle(svg).color;
  const leaves = branch.querySelectorAll('[data-delay]');
  const star = branch.querySelector('.glint');
  star.style.transformOrigin = '49px 12px';

  function recolor() {
    const next = getComputedStyle(svg).color;
    if (previous === next) return;
    const from = previous;
    previous = next;
    for (const animation of svg.getAnimations({subtree:true})) animation.cancel();
    if (!svg.getClientRects().length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    branch.animate([
      {transform:'rotate(0deg)'}, {transform:'rotate(-10deg)'},
      {transform:'rotate(6deg)'}, {transform:'rotate(-2deg)'}, {transform:'rotate(0deg)'}
    ], {duration:720, easing:'ease-in-out'});
    // 叶柄先染色，再依次传给三片叶和星芒。
    for (const leaf of leaves) {
      leaf.animate([{color:from}, {color:next}], {
        delay:Number(leaf.dataset.delay), duration:320, easing:'ease-out', fill:'backwards'
      });
    }
    star.animate([{transform:'scale(1)'}, {transform:'scale(1.28)'}, {transform:'scale(1)'}],
      {delay:Number(star.dataset.delay), duration:390, easing:'ease-in-out'});
  }
  return recolor;
}
