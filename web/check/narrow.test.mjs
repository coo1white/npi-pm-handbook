// 窄手机上九章页的图（以前在首页）：按样式表把每个名字、每句话的位置算出来，一样都不能伸到屏幕外，字也不能小。jsdom 不排版，真的浏览器在 tests/browsers 里再看一遍
import test from 'node:test'; import assert from 'node:assert/strict'; import { JSDOM } from 'jsdom';
import { read } from './site.mjs'; import { rules } from '../design/tokens.mjs';
const R = rules(), GUTTER = parseFloat(R.spaces.find((s) => s.name === 'gutter').phone), LEAST = Math.min(...R.type.map((t) => parseFloat(t.phone)));
/** 这条宽度规则在这个宽度的屏幕上用不用得上。逗号隔开的，有一段用得上就算；做好的样式表里两种写法都有：max-width: 357px、width <= 357px */
const fits = (all, width) => all.split(',').some((media) => !/print/.test(media)
  && [...media.matchAll(/(max|min)-width:\s*(\d+)px/g)].every(([, k, n]) => (k === 'max' ? width <= +n : width >= +n))
  && [...media.matchAll(/width\s*(<=|>=)\s*(\d+)px/g)].every(([, k, n]) => (k === '<=' ? width <= +n : width >= +n)));
/** 只留这个宽度用得上的、和这张图有关的样式，交给 jsdom 分先后 */
const at = (url, width) => {
  const html = read(url), links = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => read(m[1])), sheet = new JSDOM(`<style>${links.join('\n')}</style>`).window.document.styleSheets[0];
  const mine = /^:root$|\.(route|road|through|trust|same|back|en|zh)\b/, flat = (list) => [...list].flatMap((r) => { if (r.media) return fits(r.media.mediaText, width) ? flat(r.cssRules) : []; return mine.test(r.selectorText || '') ? [r.cssText] : []; });
  const w = new JSDOM(html).window, style = w.document.createElement('style'); style.textContent = flat(sheet.cssRules).join('\n'); w.document.head.append(style);
  return { w, $: (s) => w.document.querySelector(s), $$: (s) => [...w.document.querySelectorAll(s)], look: (e) => w.getComputedStyle(e) };
};
/** 12px、50%、calc(50% - 179px) 算成像素 */
const px = (v, whole) => {
  const m = String(v).replace('calc', '').replace(/[()\s]/g, ''); assert.match(m, /^[-+]?[\d.]+(px|%)?([-+][\d.]+(px|%)?)*$/, `算不出 ${v}`);
  return [...m.matchAll(/([-+]?[\d.]+)(px|%)?/g)].reduce((a, [, n, u]) => a + (u === '%' ? (+n * whole) / 100 : +n), 0);
};
/** 一行字有多宽，宁宽勿窄：汉字一个字宽，拉丁字母按胖瘦分（和 src/figures/draw.ts 的 wide 一样） */
const wide = (s) => [...s].reduce((a, c) => a + (c > '\u2e80' ? 1 : /[ijl.,:;' ]/.test(c) ? 0.29 : /[frtI/-]/.test(c) ? 0.39 : /[mwMW]/.test(c) ? 0.87 : /[A-Z]/.test(c) ? 0.66 : 0.58), 0);
/** [名字, 左边, 右边]：整张图，九个名字，四句话 */
const boxes = (url, width) => {
  const a = at(url, width), s = a.look(a.$('.route')), column = width - 2 * GUTTER, w = px(s.width, column), middle = /translateX?\(-50%\)/.test(s.transform), left = GUTTER + (middle ? px(s.left, column) - w / 2 : s.marginLeft === 'auto' ? Math.max(0, (column - w) / 2) : px(s.marginLeft, column)), out = [['整张图', left, left + w]];
  const seen = a.$$('.route .lines').filter((e) => a.look(e).display !== 'none'); assert.equal(seen.length, 1, '一次只看得到一张'); assert.equal(+seen[0].querySelector('svg').getAttribute('width'), w, '画多宽，框就多宽，不缩小');
  for (const li of a.$$('.route li')) {
    const c = a.look(li), link = li.querySelector('a'), b = li.querySelector('b'), i = a.look(li.querySelector('i')), font = parseFloat(a.look(link).fontSize), fixed = a.look(b).width; assert.ok(font >= LEAST);
    const full = 24 + px(i.width, 0) + px(i.marginLeft || 0, 0) + px(i.marginRight || 0, 0) + (/px$/.test(fixed) ? px(fixed, 0) : wide(b.textContent) * font);
    const x = c.left && c.left !== 'auto' ? left + px(c.left, w) - (/translate\(-50%/.test(c.transform) ? full / 2 : 0) : left + w - px(c.right, w) - full; out.push([b.textContent, x, x + full]);
  }
  for (const p of a.$$('.route p:not(.unseen)')) { const c = a.look(p), x = left + px(c.left, w); out.push([p.textContent.trim(), x, x + px(c.width, w)]); }
  a.w.close(); return out;
};
for (const width of [320, 357, 358, 360, 375, 390]) test(`首页九章的图，屏幕 ${width} 宽：整张图和每个名字都在屏幕里，在正中，字不缩小`, () => {
  for (const url of ['/chapters/', '/en/chapters/']) {
    const l = boxes(url, width), [, a, b] = l[0]; assert.equal(l.length, 14, '整张图、九个名字、四句话');
    assert.deepEqual(l.filter(([, x, y]) => x < 0 || y > width), [], url); assert.ok(Math.abs(a - (width - b)) < 0.01, `${url} 左边空 ${a}，右边空 ${width - b}`);
  }
});
