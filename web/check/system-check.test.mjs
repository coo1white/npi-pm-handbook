// 新设计系统的检查（design/system-check.mjs）自己也要有人查：每一条规则塞一个坏例子，看它抓不抓得到；好的例子不能误报。
// 不开网站也能跑：样式读 src/styles/system/，页面用 home/*.ts 现画
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { checkSystemCss, checkSystemPage, checkValues, classesIn, count, PHOTO, rulesOf, sheets } from '../design/system-check.mjs';
import { drawer, footer, header, search } from '../src/home/parts.ts'; import { homePage } from '../src/home/page.ts';
const WEB = path.join(import.meta.dirname, '..'), src = (f) => fs.readFileSync(path.join(WEB, 'src', f), 'utf8'), FILES = fs.readdirSync(path.join(WEB, 'src/styles/system')).filter((f) => f.endsWith('.css')), VALUES = src('styles/system/values.css'), CSS = FILES.map((f) => src('styles/system/' + f)).join('\n');
const tax = JSON.parse(src('config/taxonomy.json'));
/** 首页，和 layouts/SystemBase.astro 拼出来的一样，少了 <head> */
const home = (lang) => { const chapters = tax.chapters.map((x) => ({ n: x.n, id: x.id, on: x.on, name: x[lang], url: `${lang === 'zh' ? '/' : '/en/'}chapters/${x.id}/` })), a = { lang, isHome: true, other: lang === 'zh' ? '/' : '/zh/', chapters }; return `<!doctype html><html lang="${lang}"><head></head><body class="page"><a class="skip" href="#main">x</a>${header(a)}<main id="main">${homePage(lang, chapters)}</main>${footer(a)}${drawer(a)}${search(lang)}</body></html>`; };
const PAGE = { en: home('en'), zh: home('zh') }, seen = new Set(), rules = (list) => { const l = [...new Set(list.map((b) => b.rule))]; l.forEach((r) => seen.add(r)); return l; };
const css = (text) => rules(checkSystemCss(text, '试', CSS + text)), page = (from, to, lang = 'en', sheet = CSS) => { const h = typeof from === 'function' ? from(PAGE[lang]) : PAGE[lang].replace(from, to); assert.notEqual(h, PAGE[lang], `坏例子没有改到页面：${from}`); return rules(checkSystemPage(h, '试', sheet)); };

test('现在的样式和两种语言的首页都守规则', () => {
  assert.ok(FILES.length >= 3); for (const f of FILES) assert.deepEqual(checkSystemCss(src('styles/system/' + f), f, CSS), []); assert.deepEqual(checkValues(VALUES), []);
  for (const l of ['en', 'zh']) assert.deepEqual(checkSystemPage(PAGE[l], l, CSS), []);
});
test('样式：颜色、尺寸、字号、圆角、时间都按名字写', () => {
  for (const [x, rule] of [['color:#123456', 'colour by name'], ['background:rgba(0,0,0,.5)', 'colour by name'], ['border:1px solid red', 'colour by name'], ['background:white', 'colour by name'], ['--mine:#123456', 'colour by name'],
    ['padding:7px', 'size by name'], ['width:calc(100% - 13px)', 'size by name'], ['--mine:44px', 'size by name'], ['font-size:14px', 'size by name'], ['font-size:1.2em', 'type by name'], ['font-size:var(--space-16)', 'type by name'], ['font-weight:700', 'type by name'], ['font:700 var(--size-body)/var(--leading-text) var(--font-sans)', 'type by name'], ['line-height:1.7', 'type by name'], ['letter-spacing:.1em', 'type by name'],
    ['border-radius:12%', 'corner by name'], ['border-radius:var(--space-12)', 'corner by name'], ['transition:color 300ms', 'time by name'], ['color:var(--nope)', 'every name is defined'], ['font-family:Georgia,serif', 'our two fonts only']]) assert.ok(css(`.a{${x}}`).includes(rule), `${x} → ${rule}`);
  for (const x of ['color:var(--ink)', 'color:var(--black)', 'white-space:nowrap', 'padding:2px var(--space-12) 0', 'margin:calc(-1*var(--space-8)) auto', 'font-size:var(--size-small)', 'font:inherit', 'line-height:calc(var(--size-small)*var(--leading-row))', 'border-radius:var(--corner-card) 0 0 0', 'border-radius:calc(var(--corner-card) - 1px)', 'transition:color var(--time-fast)', 'height:calc(var(--screen,100dvh) - var(--header))', 'outline:2px solid Highlight']) assert.deepEqual(css(`.a{${x}}`), [], x);
});
test('样式：渐变只用来淡出，影子只有一种，不切字，不用全大写', () => {
  for (const [x, rule] of [['background:linear-gradient(to right,var(--accent),#92b0ff)', 'a gradient only fades to the ground'], ['background:radial-gradient(transparent,var(--card))', 'a gradient only fades to the ground'], ['box-shadow:0 1px 2px var(--line)', 'shadow by name'], ['text-overflow:ellipsis', 'text cut off'], ['-webkit-line-clamp:2', 'text cut off'], ['text-transform:uppercase', 'no all-capitals']]) assert.ok(css(`.a{${x}}`).includes(rule), x);
  for (const x of ['background:linear-gradient(to bottom,transparent,var(--card) 88%)', 'background:linear-gradient(#0000, var(--card))', 'box-shadow:var(--shadow-float)', 'box-shadow:inset 0 0 0 1px var(--accent)', 'box-shadow:none', 'text-transform:none']) assert.deepEqual(css(`.a{${x}}`), [], x);
});
test('样式：只有一张照片，手机上不下载；字体只有自己的两种；换版面只在四个宽度；纸上用电脑的版面', () => {
  const wide = '@media screen and (min-width:768px)', photo = `background-image:url("${PHOTO}")`; assert.deepEqual(css(`${wide}{.home-first{${photo}}}`), []); assert.deepEqual(css(`${wide}{.home-first{background-image:url(${PHOTO})}}`), []);
  assert.deepEqual(css(`.home-first{${photo}}`), ['a phone doesn’t load the photo']); assert.deepEqual(css(`@media screen and (max-width:767px){.home-first{${photo}}}`), ['a phone doesn’t load the photo']);
  for (const x of [`${wide}{.home-end{${photo}}}`, `${wide}{.home-first{background-image:url(/pictures/two.webp)}}`, '.a{background:url(https://example.com/a.png)}', '@import "/a.css";']) assert.deepEqual(css(x), ['no other files or pictures'], x);
  assert.deepEqual(css('@font-face{font-family:"X";src:url("https://fonts.example.com/x.woff2") format("woff2")}'), ['our two fonts only']);
  assert.deepEqual(css('@media screen and (max-width:900px){.a{margin:0}}'), ['the layout changes at four widths']); assert.deepEqual(css('@media screen and (min-width:1279px){.a{margin:0}}'), ['the layout changes at four widths']); assert.deepEqual(css('@media screen and (min-width:1280px){.a{margin:0}}'), []);
  assert.deepEqual(css('@media (max-width:767px){.a{margin:0}}'), ['paper keeps the computer layout']);
});
test('样式：实心按钮，鼠标停住要变', () => { assert.deepEqual(css('.new{background:var(--fill)}'), ['the main button changes under the mouse']); assert.deepEqual(css('.new{background:var(--fill)}.new:hover{background:var(--fill-hover)}'), []); assert.deepEqual(css('.stripe::after{background:var(--fill)}'), []); });
test('数值表：对比度不够、几份深色浅色对不上，都抓得到', () => {
  const values = (from, to) => { const t = VALUES.replace(from, to); assert.notEqual(t, VALUES); return rules(checkValues(t)); };
  assert.ok(values(/--muted:#55555e/, '--muted:#99999e').includes('contrast')); assert.ok(values(/--dept-quality:#ffd43b/, '--dept-quality:#4a4a52').includes('contrast')); assert.ok(values(/--on-black-muted:#c8c8cc/, '--gone:#c8c8cc').includes('contrast'));
  assert.deepEqual(values(/(prefers-color-scheme:dark[^]*?--bg:)#17171a/, '$1#17171b'), ['two themes']); assert.deepEqual(values(/(@media print[^]*?--line:)#e4e4e8/, '$1#e4e4e9'), ['two themes']); assert.deepEqual(values(/@media screen and \(prefers-color-scheme:dark\)\{[^]*$/, ''), ['two themes']);
});
test('页面：没有样子的类名、写死的样子、重复的编号、指空的名字、没写类型的按钮', () => {
  assert.deepEqual(page('class="home-end', 'class="nope home-end'), ['class without a style']); for (const x of ['color:red', 'left:12px', 'left:3%;margin:0', '--cut:3%']) assert.deepEqual(page('class="t-display"', `class="t-display" style="${x}"`), ['no colours or sizes inside a page'], x);
  assert.deepEqual(page('</main>', '</main><p class="visually-hidden" role="status" style="top: 0px;"></p>'), []); assert.deepEqual(page('</main>', '</main><p class="muted" style="top: 0px;"></p>'), ['no colours or sizes inside a page']);
  assert.deepEqual(page('class="tool-cards', 'id="book" class="tool-cards'), ['an id stands once']); assert.deepEqual(page('aria-controls="sres"', 'aria-controls="gone"'), ['a name points to something']); assert.deepEqual(page('type="button" data-search', 'data-search'), ['a button has a type']);
});
test('页面：图里的东西按不到，图说的话有字，颜色旁边有它的词', () => {
  assert.deepEqual(page('<div class="tool-card-view" aria-hidden="true" inert>', '<div class="tool-card-view" aria-hidden="true">'), ['a window on a page is a picture']); assert.ok(page(/(<div class="tool-card-view"[^>]*?) aria-hidden="true"/, '$1').includes('a window on a page is a picture'));
  assert.ok(page('<div class="window" aria-hidden="true" inert>', '<div class="window">').includes('a window on a page is a picture'));
  assert.ok(page((h) => h.replace('<div class="window" aria-hidden="true" inert>', '<div class="window" aria-hidden="true">').replace('<a class="work-item">', '<a class="work-item" href="/">')).includes('nothing to press in a hidden picture'));
  assert.ok(page(/<figcaption class="visually-hidden">The sample[^<]*<\/figcaption>/, '').includes('a hidden picture is told in words'));
  assert.deepEqual(page(/(<span class="dept dept-purchasing">)Planning/, '$1'), ['a colour has its word']); assert.deepEqual(page(/(<b class="bad-word">)Fail/, '$1'), ['a colour has its word']); assert.deepEqual(page(/(<\/svg>)Pass/, '$1'), ['a colour has its word']);
  assert.deepEqual(page('<p class="decision-why">', '<table class="table"><thead><tr><th>A</th></tr></thead></table><p class="decision-why">'), ['a heading names its column']);
});
test('页面：每一段最多一个实心按钮，都通到同一步；换个类名也算', () => {
  assert.deepEqual(page('<a class="btn" href', '<a class="btn main" href'), ['one main button in each part', 'every main button is the same step']);
  assert.deepEqual(page('<a class="btn small"', '<a class="btn main small"'), ['one main button in each part']); // 页头的那个
  assert.deepEqual(page('<a class="btn" href', '<a class="new" href', 'en', CSS + '.new{background:var(--accent)}'), ['one main button in each part', 'every main button is the same step']);
  assert.deepEqual(page((h) => h.replace(/(class="home-end[^]*?class="btn main" href=")[^"]*/, '$1/en/toolbox/')), ['every main button is the same step']);
});
test('首页：每一段有名字，链接不超过 20 个，字数、第一屏的四行、每张卡片一个去处', () => {
  assert.deepEqual(page('<h1 class="t-display">', '<p class="t-display">'), ['the first screen']); assert.deepEqual(page(' aria-labelledby="ai"', ''), ['one named section for each part']); assert.deepEqual(page('</section></main>', '</section><p>x</p></main>'), ['one named section for each part']);
  assert.deepEqual(page('<p class="decision-why">', '<p class="decision-why"><a href="/en/ask/">x</a>'), ['at most 20 links']);
  for (const [l, first, files, title, end] of [['en', 'two more words', 'one', 'word '.repeat(40), 'four more words here now'], ['zh', '又多了几个字', '多', '字'.repeat(60), '又多了几个字']]) for (const [at, more] of [['<p class="t-small">', first], ['<h3 class="tool-card-title">', files], [/<h2 class="t-title home-title" id="book">/, title], [/<h2 class="t-title" id="end">/, end]]) assert.deepEqual(page((h) => h.replace(at, (x) => x + more + ' '), 0, l), ['few words on the home page'], `${l} ${at}`);
  assert.deepEqual(page('<p class="work-next">', '<p class="work-next">five more words in here '), ['few words on the home page']); assert.deepEqual(page('work-row work-lead', 'work-row'), ['the first window']); assert.deepEqual(page(/<li class="work-row work-fades">[^]*?<\/li>/, ''), ['the first window']);
  assert.deepEqual(page(/<span class="visually-hidden">: Project schedule<\/span>/, ''), ['one stop on each card']); assert.deepEqual(page(/<a href="[^"]*projects\/">Examples<\/a>/, '$&<a href="/en/quiz/">Practice</a>'), ['three places']);
  assert.deepEqual(page('Decide by 5:00', 'Coming soon. Decide by 5:00'), ['no promises on the home page']); assert.deepEqual(page('<p class="decision-why">', '<img src="/pictures/rail.webp" alt="x"><p class="decision-why">'), ['no other files or pictures']);
});
test('字怎么数：英文数词，中文数汉字，夹着的英文词和数字一个算一个', () => { assert.equal(count('Free, no sign-up. — 3 of 4', 'en'), 6); assert.equal(count('公式写好的 Excel 模板，1,600 台', 'zh'), 11); });
test('打包好的样式也读得懂：套在 @media 里的、压成一行的', () => { const l = rulesOf('@charset "utf-8";.a{b:c;d:url(x;y)}@media screen and (max-width:767px){.e,.f .g{h:i}}@font-face{j:k}'); assert.deepEqual(l.map((r) => [r.media, r.selector, r.body]), [['', '.a', [['b', 'c'], ['d', 'url(x;y)']]], ['@media screen and (max-width:767px)', '.e,.f .g', [['h', 'i']]], ['', '@font-face', [['j', 'k']]]]); assert.deepEqual([...classesIn('.a:hover .b-c,.d{e:f}')], ['a', 'b-c', 'd']); });
test('哪份样式是新的，看是哪种页在用；两种页都用的，两边都查', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sheets-')), put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); }, link = (...l) => l.map((x) => `<link rel="stylesheet" href="/_astro/${x}.css">`).join('');
  try { for (const x of ['a', 'b', 'c', 'd']) put(`_astro/${x}.css`, x); put('index.html', link('a', 'c') + '<body class="page">'); put('x/index.html', link('b', 'c') + '<body class="read">'); const s = sheets(dir); assert.deepEqual([s.system.files.map((f) => f.name), s.old.files.map((f) => f.name)], [['a.css', 'c.css'], ['b.css', 'c.css', 'd.css']]); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test('每一条规则都有一个坏例子', () => { const own = new Set([...fs.readFileSync(path.join(WEB, 'design/system-check.mjs'), 'utf8').matchAll(/(?:fail\(|rule: )'([^']+)'/g)].map((m) => m[1])); assert.ok(own.size > 30); assert.deepEqual([...own].filter((r) => !seen.has(r)), []); });
