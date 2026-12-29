// 新设计系统（第 2 版）的检查。只管两样：src/styles/system/ 的样式，和 <body class="page"> 的页（现在只有首页）。旧样式、旧页面照旧守 RULES.md，见 check.mjs。
// 规则来自设计系统自己的检查 tools/check.py 和 Home 那一页的说明；数值来自 values.css。每一条都有一个坏例子，在 check/system-check.test.mjs。
// 不装任何包也能跑。每个函数还一个单子：[{ rule, where, what }]，空的就是没问题。

import fs from 'node:fs'; import path from 'node:path';

/** 换版面的宽度：values.json 的 break */
export const BREAK = [1279, 1023, 767, 374];
/** 首页第一屏：看得到的字最多几个，英文和中文；最多几个通到别页的链接（语言菜单里的不算） */
export const LIMITS = { words: { en: 45, zh: 75 }, links: 3 };
/** 这几个名字由页面写在用到它的那个元素上，样式里没有定义（空表的列、一页报告旁边那一栏）。用到它们的页还没搬过来 */
const FROM_PAGE = ['cols', 'from', 'to'];
/** 只有名字、没有样子的类：page 说的是哪一套设计，js 是脚本开着，work-list 是设计系统给那张单子起的名字 */
const NAMES_ONLY = ['page', 'js', 'work-list'];
/** 首页自己的颜色（styles/system/cut.css）：字压在那块暖黑上最少差多少；实心的时候，字压在火花色上。照片最亮的地方另外用出好的图量，这里查不了 */
const CUT = [...['ink', 'soft', 'who', 'link', 'ghost', 'ask', 'spark', 'arrow', 'go'].map((x) => [x, 'ground']), ['on-spark', 'spark']];
/** 字压在什么底上，最少差多少。照 tools/check.py */
const WHITES = ['bg', 'card', 'panel', 'select', 'bad-soft'], PAIRS = [
  ['ink', [...WHITES, 'hover', 'key'], 4.5], ['muted', [...WHITES, 'hover'], 4.5], ['accent', ['bg', 'card', 'panel', 'select'], 4.5], ['bad', [...WHITES, 'hover'], 4.5],
  ['on-fill', ['fill', 'fill-hover'], 4.5], ['on-accent', ['accent'], 4.5], ['on-black', ['black'], 4.5], ['on-black-muted', ['black'], 4.5],
  ['control', ['bg', 'card', 'panel'], 3], ['quiet', ['bg', 'card'], 3], ['pen', ['bg', 'card', 'panel'], 3], ['on-black-line', ['black'], 3],
  ...['production', 'quality', 'customer', 'supplier'].map((d) => ['dept-dark', ['dept-' + d], 4.5]), ...['engineering', 'pm', 'purchasing'].map((d) => ['dept-white', ['dept-' + d], 4.5]),
];

const light = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [.2126, .7152, .0722][i], 0);
export const ratio = (a, b) => { const [low, high] = [light(a), light(b)].sort((x, y) => x - y); return (high + .05) / (low + .05); };

/* ---- 读样式 ---- */

const plain = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const splitAt = (text, mark) => { const out = ['']; let deep = 0; for (const c of text) { deep += c === '(' || c === '[' ? 1 : c === ')' || c === ']' ? -1 : 0; if (c === mark && !deep) out.push(''); else out[out.length - 1] += c; } return out.map((x) => x.trim()).filter(Boolean); };
/** 每一条：{ media, selector, body: [[名字, 值]] }。media 是套在外面的 @media，没有就是空的 */
export const rulesOf = (css, media = '') => {
  const text = plain(css), out = []; let at = 0;
  for (;;) {
    const open = text.indexOf('{', at); if (open < 0) return out;
    let deep = 1, end = open + 1; while (deep && end < text.length) { deep += text[end] === '{' ? 1 : text[end] === '}' ? -1 : 0; end++; }
    const selector = text.slice(at, open).split(';').pop().trim(), inside = text.slice(open + 1, end - 1);
    if (/^@(media|container|supports|keyframes)/.test(selector)) out.push(...rulesOf(inside, [media, selector].filter(Boolean).join(' ')));
    else out.push({ media, selector, body: splitAt(inside, ';').map((x) => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }) });
    at = end;
  }
};
const classNames = (selector) => [...selector.matchAll(/\.([a-z_][\w-]*)/gi)].map((m) => m[1]);
export const classesIn = (css) => new Set(rulesOf(css).flatMap((r) => classNames(r.selector)));
const isValues = (selector) => /^(:root|\[data-theme|\[lang)/.test(selector);
const definedIn = (css) => new Set([...plain(css).matchAll(/(?<![\w(-])--([\w-]+)\s*:/g)].map((m) => m[1]));

/** values.css：深浅两套的对比度；跟着设备变深、打印时变浅的那两份，要和手动选的一样 */
export function checkValues(css, where = 'values.css') {
  const bad = [], fail = (rule, what) => bad.push({ rule, where, what }), all = rulesOf(css), colours = (r) => JSON.stringify(r.body.filter(([k, v]) => k.startsWith('--') && /#/.test(v)));
  const of = (test) => all.find((r) => test(r) && r.body.some(([k]) => k === '--bg')), themes = { light: of((r) => !r.media && /data-theme="?light/.test(r.selector)), dark: of((r) => !r.media && /data-theme="?dark/.test(r.selector)), device: of((r) => /prefers-color-scheme:\s*dark/.test(r.media)), paper: of((r) => /print/.test(r.media)) };
  for (const [k, r] of Object.entries(themes)) if (!r) { fail('two themes', `no ${k} colours`); return bad; }
  if (colours(themes.device) !== colours(themes.dark)) fail('two themes', 'dark by the device is not the same as dark by the button');
  if (colours(themes.paper) !== colours(themes.light)) fail('two themes', 'paper is not the same as light');
  for (const theme of ['light', 'dark']) { const value = Object.fromEntries(themes[theme].body.map(([k, v]) => [k.slice(2), v])); for (const [word, grounds, least] of PAIRS) for (const ground of grounds) { const n = value[word] && value[ground] ? ratio(value[word], value[ground]) : 0; if (!(n >= least)) fail('contrast', `${theme}: ${word} on ${ground} is ${n.toFixed(2)}, needs ${least}`); } }
  return bad;
}

/** cut.css：首页字的颜色够不够清楚 */
export function checkCut(css, where = 'cut.css') { const value = Object.fromEntries(rulesOf(css).filter((r) => r.selector === ':root').flatMap((r) => r.body)); return CUT.flatMap(([word, ground]) => { const [a, b] = [value['--cut-' + word], value['--cut-' + ground]], n = a && b ? ratio(a, b) : 0; return n >= 4.5 ? [] : [{ rule: 'contrast', where, what: `${word} on ${ground} is ${n.toFixed(2)}, needs 4.5` }]; }); }

/** 底是实心的：黑底（深色时是白底）、黑屏上的白底、蓝底。从样式里找，不靠名字；返回最后那一段的类名 */
const isGround = (names) => ([k, v]) => /^background(-color)?$/.test(k) && names.some((n) => v === `var(--${n})`);
const last = (selector) => splitAt(selector.replace(/\s*[>+~]\s*/g, ' '), ' ').pop();
export const solidButtons = (css, names = ['fill', 'on-black', 'accent']) => rulesOf(css).filter((r) => r.body.some(isGround(names))).flatMap((r) => splitAt(r.selector, ',')).filter((s) => !/:/.test(last(s)) && /^(a|button)?\./.test(last(s)) && last(s) !== '.skip').map((s) => ({ selector: s, classes: classNames(last(s)) }));

/** 一份样式。all 是同一页要的全部样式，名字在哪一份里定义都算 */
export function checkSystemCss(css, where, all = css) {
  const bad = [], names = definedIn(all), list = rulesOf(css);
  for (const { media, selector, body } of list) {
    const at = `${where} ${selector.slice(0, 60)}`, fail = (rule, what) => bad.push({ rule, where: at, what }), isFace = selector.startsWith('@font-face');
    for (const [k, v] of body) {
      const isValue = k.startsWith('--') && isValues(selector), bare = v.replace(/#0000\b/g, 'transparent').replace(/var\([^()]*(\([^()]*\))?[^()]*\)/g, 'var()'), say = `${k}:${v}`.slice(0, 90);
      if (!isValue && !isFace && (/#[0-9a-f]{3,8}\b|\b(rgb|hsl|hwb|lab|lch|oklch|oklab|color)a?\(/i.test(bare) || (/^(background|color|border|outline|fill|stroke|box-shadow|text-decoration|caret|accent)/.test(k) && /\b(white|black|red|blue|green|gr[ae]y|yellow|orange|purple|pink|brown)\b/i.test(bare)))) fail('colour by name', say);
      if (!isValue) for (const [, n] of v.matchAll(/(?<![\w.-])(\d*\.?\d+)px/g)) if (![0, 1, 2].includes(+n)) fail('size by name', say);
      for (const [, n, rest] of v.matchAll(/var\(--([\w-]+)\s*([,)])/g)) if (!names.has(n) && rest !== ',' && !FROM_PAGE.includes(n)) fail('every name is defined', `--${n}`);
      if (isFace || k.startsWith('--')) { if (isFace && k === 'src' && !/^url\("?\/fonts\/(ibm-plex-(sans|mono)-[456]00|(song-600|newsreader-500)-(home|answers))\.woff2"?\)( ?format\("?woff2"?\))?$/.test(v)) fail('our two fonts only', say); continue; }
      if (k === 'font-size' && !/^(var\(--size-[\w-]+\)|min\(var\(--size-display\),\s*(12|8\.4)vw\)|inherit|0)$/.test(v)) fail('type by name', say);
      if (k === 'font-weight' && !/^(var\(--weight-[\w-]+\)|inherit)$/.test(v)) fail('type by name', say);
      if (k === 'font' && !/^(inherit|400 var\(--size-[\w-]+\)\/var\(--leading-[\w-]+\) var\(--font-[\w-]+\))$/.test(v)) fail('type by name', say);
      if (k === 'font-family' && !(/^(var\(--font-(sans|mono)\)|inherit)$/.test(v) || (/^var\(--font-cut(-answer)?\)$/.test(v) && /^\.home-(say|below) h\d$/.test(selector))) /* 首页的大字另有两种，别处不用 */) fail('our two fonts only', say);
      if (k === 'line-height' && !/^(0|1|inherit|normal|var\(.+\)|calc\(.*var\(.+\))$/.test(v)) fail('type by name', say);
      if (k === 'letter-spacing' && !/^(0|inherit|normal|var\(--tracking-[\w-]+\))$/.test(v)) fail('type by name', say);
      if (/radius$/.test(k) && !v.replace(/calc\((var\(--corner-[\w-]+\)) - 1px\)/g, '$1').split(/[\s/]+/).every((x) => /^(0|[12]px|50%|inherit|var\(--corner-[\w-]+\))$/.test(x))) fail('corner by name', say);
      if (/^(transition|animation)(-duration)?$/.test(k) && /(?<![\w.-])\d*\.?\d+m?s\b/.test(v)) fail('time by name', say);
      // 渐变只用来让内容淡出到底色里；影子只有浮起来的那一种，和贴着边的细线
      if (/gradient\(/.test(v) && !/^linear-gradient\(((to \w+|-?\d+deg),)?((transparent|var\(--[\w-]+\))( \d+%)?,?)+\)$/.test(v.replace(/#0000\b/g, 'transparent').replace(/,\s+/g, ','))) fail('a gradient only fades to the ground', say);
      if (k === 'box-shadow' && !/^(none|var\(--shadow-float\)|inset( -?[012](px)?){2,4} var\(--[\w-]+\))$/.test(v)) fail('shadow by name', say);
      if (k === 'text-overflow' || /line-clamp/.test(k)) fail('text cut off', say);
      if (k === 'text-transform' && v !== 'none') fail('no all-capitals', say);
      if (/url\(/.test(v)) fail('no other files or pictures', say);
    }
    for (const [, kind, n] of media.matchAll(/(min|max)-width:\s*(\d+)px/g)) if (!/print/.test(media) && !BREAK.includes(+n - (kind === 'min'))) fail('the layout changes at four widths', media);
    if (/max-width/.test(media) && !/screen/.test(media)) fail('paper keeps the computer layout', media);
  }
  if (/@import/.test(css)) bad.push({ rule: 'no other files or pictures', where, what: '@import' });
  // 实心按钮：鼠标停住要变。蓝底的是图里的条，不是按钮
  for (const { selector } of solidButtons(css, ['fill', 'on-black'])) if (!list.some((r) => splitAt(r.selector, ',').includes(selector + ':hover') && r.body.some(([k]) => /^background/.test(k)))) bad.push({ rule: 'the main button changes under the mouse', where, what: selector });
  return bad;
}

/* ---- 读页面 ---- */

const VOID = new Set('area base br col embed hr img input link meta source track wbr path line rect circle polyline polygon ellipse use'.split(' ')), RAW = new Set(['script', 'style', 'textarea', 'title']);
const decode = (s) => s.replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', nbsp: '\u00a0', '#39': "'" })[k]);
/** 够用的解析：标签都写了收尾的页（我们自己生成的都是）。返回 { tag, a: 属性, kids, up }，字是字符串 */
export function parse(html) {
  const root = { tag: '', a: {}, kids: [], up: null }; let now = root, m; const token = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(\/?)([a-z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|[^<]+/gi;
  while ((m = token.exec(html))) {
    if (!m[2]) { if (!m[0].startsWith('<!')) now.kids.push(decode(m[0])); continue; }
    const tag = m[2].toLowerCase(); if (m[1]) { let e = now; while (e.up && e.tag !== tag) e = e.up; if (e.up) now = e.up; continue; }
    const e = { tag, a: {}, kids: [], up: now }; for (const [, k, , x, y, z] of m[3].matchAll(/([^\s=/"'>]+)(\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) e.a[k] ??= decode(x ?? y ?? z ?? ''); now.kids.push(e);
    if (RAW.has(tag)) { const end = html.toLowerCase().indexOf('</' + tag, token.lastIndex); e.kids.push(html.slice(token.lastIndex, end)); token.lastIndex = html.indexOf('>', end) + 1; } else if (!VOID.has(tag) && !/\/$/.test(m[3])) now = e;
  }
  return root;
}
export const all = (e, test = () => true) => e.kids.flatMap((k) => (typeof k === 'string' ? [] : [...(test(k) ? [k] : []), ...all(k, test)]));
const has = (e, ...names) => { const own = (e.a.class || '').split(/\s+/); return names.every((n) => own.includes(n)); };
export const byClass = (e, ...names) => all(e, (x) => has(x, ...names));
const above = (e, test) => { for (let x = e; x; x = x.up) if (test(x)) return x; return null; };
/** 一段的字。seen：只算眼睛看得到的，不算图里的、只给读屏听的 */
export const words = (e, seen = false) => e.kids.map((k) => (typeof k === 'string' ? k : k.tag === 'br' ? ' ' : ['script', 'style', 'svg'].includes(k.tag) || (seen && (has(k, 'visually-hidden') || k.a['aria-hidden'] === 'true')) ? '' : words(k, seen) + (/^(p|h\d|li|div|dt|dd|td|th|small|time|b|a|span)$/.test(k.tag) ? ' ' : ''))).join('');
/** 英文数词，中文数汉字；中文里夹的英文词、数字一个算一个 */
export const count = (text, lang) => (lang === 'zh' ? (text.match(/\p{Script=Han}|[a-z0-9][\w’'./-]*/giu) || []) : text.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x))).length;

export const isSystemPage = (html) => /<body class="page[ "]/.test(html);
const PRESS = new Set(['button', 'input', 'select', 'textarea', 'summary']), canPress = (e) => (PRESS.has(e.tag) && e.a.disabled === undefined) || (e.tag === 'a' && e.a.href !== undefined) || e.a.tabindex === '0';

/** 一页做好的 HTML，或者脚本画完以后的画面。css 是这一页要的样式 */
export function checkSystemPage(html, where, css) {
  const bad = [], fail = (rule, what) => bad.push({ rule, where, what: String(what).slice(0, 120) }), page = parse(html), every = all(page), root = every.find((e) => e.tag === 'html'), lang = root?.a.lang === 'zh' ? 'zh' : 'en', main = every.find((e) => e.tag === 'main') || page, styled = classesIn(css), short = (e) => words(e).replace(/\s+/g, ' ').trim().slice(0, 40);
  const hiddenAbove = (e) => above(e, (x) => x.a['aria-hidden'] === 'true'), body = every.filter((e) => above(e, (x) => x.tag === 'body'));
  // 每个类名都有样式
  for (const c of new Set(body.flatMap((e) => (e.a.class || '').split(/\s+/)))) if (c && !NAMES_ONLY.includes(c) && !styled.has(c)) fail('class without a style', '.' + c);
  // 写在元素上的只有位置，按比例。报读屏的那一行（behaviour.js 加的）多一个 top: 0；首页第一屏多一个 --below，是 cut.js 量出来的答案的高
  for (const e of body) if (e.a.style !== undefined && !e.a.style.split(';').filter((x) => x.trim()).every((x) => /^\s*(left|right|width):\s*\d+(\.\d+)?%\s*$/.test(x) || (e.a.role === 'status' && /^\s*top:\s*0(px)?\s*$/.test(x)) || (has(e, 'home-first') && /^\s*--below:\s*\d+px\s*$/.test(x)))) fail('no colours or sizes inside a page', `${e.tag}.${e.a.class} ${e.a.style}`);
  const ids = every.flatMap((e) => (e.a.id ? [e.a.id] : [])); for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) < i))) fail('an id stands once', id);
  for (const e of every) for (const k of ['aria-labelledby', 'aria-controls', 'aria-describedby']) for (const id of (e.a[k] || '').split(/\s+/).filter(Boolean)) if (!ids.includes(id)) fail('a name points to something', `${k}="${id}"`);
  for (const e of every) if (e.tag === 'button' && !e.a.type) fail('a button has a type', short(e));
  // 图里的东西不能按：读屏听不到的，键盘也不能停在上面
  for (const e of every) if (canPress(e) && hiddenAbove(e) && !above(e, (x) => x.a.inert !== undefined)) fail('nothing to press in a hidden picture', `${e.tag} ${short(e)}`);
  for (const e of byClass(page, 'tool-card-view')) if (e.a['aria-hidden'] !== 'true' || e.a.inert === undefined) fail('a window on a page is a picture', `${e.a.class}: needs aria-hidden="true" and inert`);
  for (const e of all(main, (x) => x.tag === 'figure')) if (all(e, (x) => x.a['aria-hidden'] === 'true' && x.tag !== 'svg').length && !all(e, (x) => x.tag === 'figcaption' && short(x)).length) fail('a hidden picture is told in words', e.a.class || 'figure');
  // 颜色不单独说话：红的、部门的颜色旁边一定有字；记号后面跟着它的词
  for (const e of body) { if (/(^|\s)(bad-word|dept|side-late)(\s|$)/.test(e.a.class || '') && !short(e)) fail('a colour has its word', '.' + e.a.class); if (has(e, 'state') && all(e, (x) => x.tag === 'svg').length && !words(e, true).trim()) fail('a colour has its word', 'a sign without a word'); }
  for (const e of all(main, (x) => x.tag === 'th')) if (!hiddenAbove(e) && !/^(col|row)(group)?$/.test(e.a.scope || '')) fail('a heading names its column', short(e));
  // 每一段最多一个实心按钮；页头、页脚、窗口里一个都没有
  const solid = solidButtons(css), isSolid = (e) => ['a', 'button'].includes(e.tag) && !hiddenAbove(e) && solid.some(({ classes }) => has(e, ...classes)), parts = main.kids.filter((e) => e.tag === 'section');
  for (const e of parts) { const l = all(e, isSolid); if (l.length > 1) fail('one main button in each part', l.map(short).join(' | ')); }
  for (const e of every.filter(isSolid)) if (!above(e, (x) => x.tag === 'main')) fail('one main button in each part', `${short(e)}: outside the page's own content`);
  if (byClass(page, 'home-first').length) home();
  return bad;

  /** 只管首页：一屏，一句大字，一个问题，一张照片，一条不打字也能走的路 */
  function home() {
    const first = parts[0], one = (test) => all(first, test).length === 1, answered = has(first, 'is-answered'), box = all(first, (e) => e.tag === 'input')[0], form = above(box, (e) => e.tag === 'form'), label = all(first, (e) => e.tag === 'label' && box && e.a.for === box.a.id)[0], send = form && all(form, (e) => e.tag === 'button' && e.a.type === 'submit')[0];
    if (parts.length !== 1 || main.kids.filter((e) => typeof e !== 'string').length !== 1) fail('one screen', 'the home page is one section');
    if (!has(first, 'home-first') || !one((e) => e.tag === 'h1') || !one((e) => e.tag === 'input') || !label || !short(label) || !send?.a['aria-label']) fail('the first screen', 'one title, one text field with its question, and a button with a name');
    // 打的字不出这台设备：框没有名字，浏览器想发也没东西发。表单只许去整本手册：脚本没来的时候，按箭头还有地方去
    if (form && (form.a.action !== (lang === 'zh' ? '/chapters/' : '/en/chapters/') || form.a.method !== undefined || all(form, (e) => e.a.name !== undefined).length)) fail('what you type stays here', 'the form goes only to the whole handbook, and the field has no name');
    const goes = all(first, (e) => e.tag === 'a' && e.a['data-lang-to'] === undefined && e.a['data-home'] === undefined && !above(e, (x) => x.tag === 'noscript')); if (!answered) { if (!goes.some((e) => /(^|\/)chapters\/$/.test(e.a.href || ''))) fail('the first screen', 'a way to the whole handbook without typing'); if (goes.length > LIMITS.links) fail('at most three links', goes.length); const n = count(words(first, true), lang); if (n > LIMITS.words[lang]) fail('few words on the home page', `${n}, at most ${LIMITS.words[lang]}`); }
    // 只有一张照片，是衬底，不说话：读屏听不到，手机有手机的一份，新旧浏览器各有各的
    const photos = every.filter((e) => ['img', 'video', 'iframe'].includes(e.tag)), photo = photos[0], sources = photo ? all(photo.up, (e) => e.tag === 'source') : [];
    if (photos.length !== 1 || !hiddenAbove(photo) || photo.a.alt !== '' || !above(photo, (e) => has(e, 'home-scene')) || !['image/avif', 'image/webp'].every((t) => [true, false].every((phone) => sources.some((e) => e.a.type === t && !!e.a.media === phone && e.a.srcset && e.a.sizes)))) fail('one photo', `${photos.length} in the page; it stands in the scene, has an empty alt, and comes as AVIF and WebP for phone and computer`);
    const said = words(main).match(/coming soon|\bworkspace\b|即将上线|敬请期待|工作台/i); if (said) fail('no promises on the home page', said[0]);
  }
}

/** 做好的网站里，哪几份样式是新的，哪几份是旧的：看是哪种页在用。两种页都用的，两边都算；没有页用的，算旧的 */
export const sheets = (dist) => {
  const used = new Map(), walk = (folder) => { for (const f of fs.readdirSync(folder, { withFileTypes: true })) { const at = path.join(folder, f.name); if (f.isDirectory()) { if (!/^(assets|stt|pagefind|fonts|_astro)$/.test(f.name)) walk(at); } else if (f.name.endsWith('.html')) { const h = fs.readFileSync(at, 'utf8'), kind = isSystemPage(h) ? 'system' : 'old'; for (const [, name] of h.matchAll(/<link[^>]*href="\/_astro\/([^"?]+\.css)/g)) { if (!used.has(name)) used.set(name, new Set()); used.get(name).add(kind); } } } };
  walk(dist); const files = fs.readdirSync(path.join(dist, '_astro')).filter((f) => f.endsWith('.css')).map((name) => ({ name, text: fs.readFileSync(path.join(dist, '_astro', name), 'utf8'), kinds: used.get(name) || new Set(['old']) }));
  const pick = (kind) => { const list = files.filter((f) => f.kinds.has(kind)); return { files: list, css: list.map((f) => f.text).join('\n') }; }; return { old: pick('old'), system: pick('system') };
};
