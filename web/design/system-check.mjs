// 新设计系统（第 2 版）的检查。只管两样：src/styles/system/ 的样式，和 <body class="page"> 的页（现在只有首页）。旧样式、旧页面照旧守 RULES.md，见 check.mjs。
// 规则来自设计系统自己的检查 tools/check.py 和 Home 那一页的说明；数值来自 values.css。每一条都有一个坏例子，在 check/system-check.test.mjs。
// 不装任何包也能跑。每个函数还一个单子：[{ rule, where, what }]，空的就是没问题。

import fs from 'node:fs'; import path from 'node:path';

/** 换版面的宽度：values.json 的 break */
export const BREAK = [1279, 1023, 767, 374];
/** 首页的字数，英文和中文；main 里最多几个链接；第一屏窗口里三行最多几个英文词 */
export const LIMITS = { links: 20, window: 90, first: { en: 35, zh: 58 }, files: { en: 45, zh: 80 }, title: { en: 45, zh: 75 }, end: { en: 12, zh: 20 } };
/** 唯一的一张照片 */
export const PHOTO = '/pictures/rail.webp';
/** 这几个名字由页面写在用到它的那个元素上，样式里没有定义（空表的列、一页报告旁边那一栏）。用到它们的页还没搬过来 */
const FROM_PAGE = ['cols', 'from', 'to'];
/** 只有名字、没有样子的类：page 说的是哪一套设计，js 是脚本开着，work-list 是设计系统给那张单子起的名字 */
const NAMES_ONLY = ['page', 'js', 'work-list'];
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
      if (isFace || k.startsWith('--')) { if (isFace && k === 'src' && !/^url\("?\/fonts\/ibm-plex-(sans|mono)-[456]00\.woff2"?\)( ?format\("?woff2"?\))?$/.test(v)) fail('our two fonts only', say); continue; }
      if (k === 'font-size' && !/^(var\(--size-[\w-]+\)|min\(var\(--size-display\),\s*12vw\)|inherit|0)$/.test(v)) fail('type by name', say);
      if (k === 'font-weight' && !/^(var\(--weight-[\w-]+\)|inherit)$/.test(v)) fail('type by name', say);
      if (k === 'font' && !/^(inherit|400 var\(--size-[\w-]+\)\/var\(--leading-[\w-]+\) var\(--font-[\w-]+\))$/.test(v)) fail('type by name', say);
      if (k === 'font-family' && !/^(var\(--font-(sans|mono)\)|inherit)$/.test(v)) fail('our two fonts only', say);
      if (k === 'line-height' && !/^(0|1|inherit|normal|var\(.+\)|calc\(.*var\(.+\))$/.test(v)) fail('type by name', say);
      if (k === 'letter-spacing' && !/^(0|inherit|normal|var\(--tracking-[\w-]+\))$/.test(v)) fail('type by name', say);
      if (/radius$/.test(k) && !v.replace(/calc\((var\(--corner-[\w-]+\)) - 1px\)/g, '$1').split(/[\s/]+/).every((x) => /^(0|[12]px|50%|inherit|var\(--corner-[\w-]+\))$/.test(x))) fail('corner by name', say);
      if (/^(transition|animation)(-duration)?$/.test(k) && /(?<![\w.-])\d*\.?\d+m?s\b/.test(v)) fail('time by name', say);
      // 渐变只用来让内容淡出到底色里；影子只有浮起来的那一种，和贴着边的细线
      if (/gradient\(/.test(v) && !/^linear-gradient\(((to \w+|-?\d+deg),)?((transparent|var\(--[\w-]+\))( \d+%)?,?)+\)$/.test(v.replace(/#0000\b/g, 'transparent').replace(/,\s+/g, ','))) fail('a gradient only fades to the ground', say);
      if (k === 'box-shadow' && !/^(none|var\(--shadow-float\)|inset( -?[012](px)?){2,4} var\(--[\w-]+\))$/.test(v)) fail('shadow by name', say);
      if (k === 'text-overflow' || /line-clamp/.test(k)) fail('text cut off', say);
      if (k === 'text-transform' && v !== 'none') fail('no all-capitals', say);
      if (/url\(/.test(v)) {
        if (!new RegExp(`^url\\(["']?${PHOTO}["']?\\)$`).test(v) || selector !== '.home-first') fail('no other files or pictures', say);
        else if (!/screen and \(min-width:\s*768px\)/.test(media)) fail('a phone doesn’t load the photo', media || 'no @media around it');
      }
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
  // 写在元素上的只有位置，按比例。报读屏的那一行（behaviour.js 加的）多一个 top: 0
  for (const e of body) if (e.a.style !== undefined && !e.a.style.split(';').filter((x) => x.trim()).every((x) => /^\s*(left|right|width):\s*\d+(\.\d+)?%\s*$/.test(x) || (e.a.role === 'status' && /^\s*top:\s*0(px)?\s*$/.test(x)))) fail('no colours or sizes inside a page', `${e.tag}.${e.a.class} ${e.a.style}`);
  const ids = every.flatMap((e) => (e.a.id ? [e.a.id] : [])); for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) < i))) fail('an id stands once', id);
  for (const e of every) for (const k of ['aria-labelledby', 'aria-controls']) for (const id of (e.a[k] || '').split(/\s+/).filter(Boolean)) if (!ids.includes(id)) fail('a name points to something', `${k}="${id}"`);
  for (const e of every) if (e.tag === 'button' && !e.a.type) fail('a button has a type', short(e));
  // 图里的东西不能按：读屏听不到的，键盘也不能停在上面
  for (const e of every) if (canPress(e) && hiddenAbove(e) && !above(e, (x) => x.a.inert !== undefined)) fail('nothing to press in a hidden picture', `${e.tag} ${short(e)}`);
  for (const e of [...byClass(page, 'tool-card-view'), ...byClass(page, 'home-window').flatMap((x) => byClass(x, 'window'))]) if (e.a['aria-hidden'] !== 'true' || e.a.inert === undefined) fail('a window on a page is a picture', `${e.a.class}: needs aria-hidden="true" and inert`);
  for (const e of all(main, (x) => x.tag === 'figure')) if (all(e, (x) => x.a['aria-hidden'] === 'true' && x.tag !== 'svg').length && !all(e, (x) => x.tag === 'figcaption' && short(x)).length) fail('a hidden picture is told in words', e.a.class || 'figure');
  // 颜色不单独说话：红的、部门的颜色旁边一定有字；记号后面跟着它的词
  for (const e of body) { if (/(^|\s)(bad-word|dept|side-late)(\s|$)/.test(e.a.class || '') && !short(e)) fail('a colour has its word', '.' + e.a.class); if (has(e, 'state') && all(e, (x) => x.tag === 'svg').length && !words(e, true).trim()) fail('a colour has its word', 'a sign without a word'); }
  for (const e of all(main, (x) => x.tag === 'th')) if (!hiddenAbove(e) && !/^(col|row)(group)?$/.test(e.a.scope || '')) fail('a heading names its column', short(e));
  // 每一段最多一个实心按钮；页头、页脚、窗口里一个都没有；同一页的几个都是同一件事
  const solid = solidButtons(css), isSolid = (e) => ['a', 'button'].includes(e.tag) && !hiddenAbove(e) && solid.some(({ classes }) => has(e, ...classes)), parts = main.kids.filter((e) => e.tag === 'section'), filled = every.filter(isSolid);
  for (const e of parts) { const l = all(e, isSolid); if (l.length > 1) fail('one main button in each part', l.map(short).join(' | ')); }
  for (const e of filled) if (!above(e, (x) => x.tag === 'main')) fail('one main button in each part', `${short(e)}: outside the page's own content`);
  if (new Set(filled.map((e) => `${e.a.href} ${short(e)}`)).size > 1) fail('every main button is the same step', filled.map(short).join(' | '));
  if (byClass(page, 'home-first').length) home();
  return bad;

  /** 只管首页：Home 那一页的说明 */
  function home() {
    const [first, ...rest] = parts, end = parts.at(-1), limit = (what, e, most) => { const n = count(words(e, true), lang); if (n > most[lang]) fail('few words on the home page', `${what}: ${n}, at most ${most[lang]}`); };
    if (!has(first, 'home-first') || !all(first, (e) => e.tag === 'h1').length || !all(first, isSolid).length) fail('the first screen', 'needs the title and one main button');
    if (parts.length !== main.kids.filter((e) => typeof e !== 'string').length) fail('one named section for each part', 'something stands outside the sections');
    for (const e of rest) { const h = all(e, (x) => x.tag === 'h2'); if (h.length !== 1 || !h[0].a.id || e.a['aria-labelledby'] !== h[0].a.id) fail('one named section for each part', e.a.class); }
    const links = all(main, (e) => e.tag === 'a' && e.a.href !== undefined); if (links.length > LIMITS.links) fail('at most 20 links', links.length);
    limit('first screen', first, LIMITS.first); for (const e of rest) if (e !== end) { if (byClass(e, 'tool-cards').length) limit('templates', e, LIMITS.files); else for (const x of byClass(e, 'home-head')) limit(short(x), x, LIMITS.title); } limit('end', end, LIMITS.end);
    const rows = byClass(first, 'work-row'); if (rows.length !== 4 || !has(rows[0], 'work-lead') || !byClass(rows[0], 'bad-word').length || !has(rows[3], 'work-fades')) fail('the first window', 'three rows and a fourth that fades, the late one first');
    if (lang === 'en') { const n = rows.slice(0, 3).reduce((sum, e) => sum + count(words(e), 'en'), 0); if (n > LIMITS.window) fail('few words on the home page', `window: ${n}, at most ${LIMITS.window}`); }
    for (const e of byClass(main, 'tool-card')) if (!byClass(e, 'tool-card-go').some((x) => all(x, (y) => y.tag === 'a' && y.a.href).length === 1 && byClass(x, 'visually-hidden').some((y) => short(y)))) fail('one stop on each card', short(e));
    const head = byClass(page, 'site-head')[0]; if (head && byClass(head, 'places').some((e) => all(e, (x) => x.tag === 'a').length !== 3)) fail('three places', 'in the header');
    const said = words(main).match(/coming soon|\bworkspace\b|即将上线|敬请期待|工作台/i); if (said) fail('no promises on the home page', said[0]);
    if (all(main, (e) => ['img', 'picture', 'video', 'iframe'].includes(e.tag)).length) fail('no other files or pictures', 'the photo stands in the style sheet');
  }
}

/** 做好的网站里，哪几份样式是新的，哪几份是旧的：看是哪种页在用。两种页都用的，两边都算；没有页用的，算旧的 */
export const sheets = (dist) => {
  const used = new Map(), walk = (folder) => { for (const f of fs.readdirSync(folder, { withFileTypes: true })) { const at = path.join(folder, f.name); if (f.isDirectory()) { if (!/^(assets|stt|pagefind|fonts|_astro)$/.test(f.name)) walk(at); } else if (f.name.endsWith('.html')) { const h = fs.readFileSync(at, 'utf8'), kind = isSystemPage(h) ? 'system' : 'old'; for (const [, name] of h.matchAll(/<link[^>]*href="\/_astro\/([^"?]+\.css)/g)) { if (!used.has(name)) used.set(name, new Set()); used.get(name).add(kind); } } } };
  walk(dist); const files = fs.readdirSync(path.join(dist, '_astro')).filter((f) => f.endsWith('.css')).map((name) => ({ name, text: fs.readFileSync(path.join(dist, '_astro', name), 'utf8'), kinds: used.get(name) || new Set(['old']) }));
  const pick = (kind) => { const list = files.filter((f) => f.kinds.has(kind)); return { files: list, css: list.map((f) => f.text).join('\n') }; }; return { old: pick('old'), system: pick('system') };
};
