// 打开网页时下载什么、搜索第一条对不对、长图在手机上怎么滚。从 tests/quiz/loading.test.js 和 search.test.js 搬来（那两份开的是 MkDocs 构建的旧网站），改成看新网站
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { DIST, ORIGIN, STATES, data, open, realMermaid, until, wait, written } from './site.mjs';
const NEWCOMER = { store: { 'yokoten:lang': 'en' } }, type = (a, v) => { const e = a.$('#sq'); e.value = v; e.dispatchEvent(new a.w.Event('input', { bubbles: true })); };
const count = (a, re) => a.requests.filter((r) => re.test(r)).length;

for (const u of ['/', '/chapters/', '/en/quiz/', '/quiz/all/', '/en/quiz/all/', '/404.html', '/core/how-to/build-schedule/']) test(`打开 ${u}：不请求外站，不下载搜索的目录和索引，做题的脚本只在做题页，画图的只在有图的页`, async () => { // 真的 mermaid 留给最后那条：它第一次被引用时就要有浏览器的全局变量
  const a = await open(u, { ...NEWCOMER, before: (w) => { w.fakeImport = () => new Promise(() => {}); } }); await wait(40); assert.deepEqual(a.requests.filter((r) => !r.startsWith('/')), []); assert.equal(count(a, /titles\.json|pagefind/), 0);
  assert.equal(count(a, /\/quiz\.js$/), /\/quiz\/$/.test(u) ? 1 : 0); assert.equal(count(a, /mermaid/) > 0, /build-schedule/.test(u)); a.close();
});
const A = STATES.find((x) => x.l === 'zh' && x.state === 'ready' && /^\d-/.test(x.tag.chapter)); // 随便一页写好的，拿它的标题来搜
const key = (o) => (a) => a.d.body.dispatchEvent(new a.w.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...o }));
for (const u of ['/chapters/', '/core/how-to/run-mil/']) for (const [name, act] of [['点放大镜', (a) => a.$('[data-search]').click()], ['按 /', key({ key: '/' })], ['按 Ctrl+K', key({ key: 'k', ctrlKey: true })]]) test(`${name}：打开搜索，这时才下载目录，只下载一次；下载完之前打的字不丢 ${u}`, async () => {
  const a = await open(u); assert.equal(count(a, /titles\.json/), 0); act(a); type(a, A.title); await until('搜索结果', () => a.$$('#sres a').some((x) => new URL(x.href).pathname === A.url));
  a.$('#sr').close(); act(a); await wait(40); assert.equal(count(a, /titles\.json/), 1); a.close();
});

// 真的全文索引，交给页面用。它要用全局的 window、document，用完还回去，不然后面画图的会拿错
const KEEP = ['window', 'document', 'location', 'fetch'].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]);
test.afterEach(() => { for (const [k, v] of KEEP) v ? Object.defineProperty(globalThis, k, v) : delete globalThis[k]; });
const engine = async (lang) => {
  for (const [k, value] of Object.entries({ window: globalThis, document: { querySelector: () => ({ getAttribute: () => lang }), documentElement: { lang } }, location: { href: ORIGIN + '/', origin: ORIGIN }, fetch: async (u) => new Response(fs.readFileSync(DIST + new URL(u, ORIGIN).pathname)) })) Object.defineProperty(globalThis, k, { value, configurable: true, writable: true });
  const p = await import(pathToFileURL(DIST + '/pagefind/pagefind.js').href + '?first-' + lang); await p.options({ basePath: ORIGIN + '/pagefind/', baseUrl: '/' }); await p.init(); return p;
};
// [词, 第一条该是哪页]。没写哪页的，第一条的标题里要有这个词。那几页都还没写好的词先跳过，写好了自动又查
const FIRST = { zh: ['/chapters/', [['FPY', /line-transfer|glossary|metrics|yield/], ['WBS', /glossary|build-schedule/], ['良率'], ['首件', /glossary|line-transfer|sop/], ['FAT'], ['SAT'], ['启动会'], ['怎么读'], ['每日练习'], ['风险报告']]],
  en: ['/en/chapters/', [['FPY', /line-transfer|glossary|metrics|yield/], ['SAT'], ['stage gate', /stage-gates/], ['Ishikawa', /quality-tools|root-cause|glossary/], ['GR&R', /msa|quality-tools|metrics|glossary/], ['kick off', /kickoff|qa-list/]]] };
for (const [lang, [u, list]] of Object.entries(FIRST)) test(`搜索（标题加正文），第一条合理：${lang}`, async () => {
  const p = await engine(lang), a = await open(u, { ...NEWCOMER, before: (w) => { w.pagefindStub = { init: async () => {}, search: (q) => p.search(q) }; } }); a.$('[data-search]').click(); const bad = [], can = ([q, want]) => (want ? written(lang, want) : STATES.some((x) => x.l === lang && x.state === 'ready' && x.title.toLowerCase().includes(q.toLowerCase()))); assert.ok(list.filter(can).length, '一个词都没得查');
  for (const [q, want] of list.filter(can)) { type(a, q); await until(`搜「${q}」`, () => a.$('#sres a')); await wait(120); const t = a.$('#sres a'); if (!(want ? want.test(t.href) : t.querySelector('b').textContent.toLowerCase().includes(q.toLowerCase()))) bad.push(`${q}：${t.textContent.slice(0, 40)} ${t.href}`); }
  assert.deepEqual(bad, []);
  if (lang === 'zh') { const from = process.cpuUsage(); type(a, '客户说这周的良率又掉了而且产线停了两次我们要在周五之前给出临时对策'.repeat(3)); await until('很长的一句话', () => a.$('#sres a')); const ms = Math.round(process.cpuUsage(from).user / 1000); assert.ok(ms < 3000, `算了 ${ms} 毫秒`); /* 算的是这次搜索自己用掉的时间，不是钟上的：几项检查一起跑、机器忙的时候也准 */ }
  a.close(); await p.destroy?.();
});
// 打一个术语，第一条是讲它的页（术语表、速查、怎么做、为什么、检查表）或者拿来用的，不是虚构项目、案例、练习。看的是全部术语，隔几个抽一个，「项目经理」每次都查（九章页有一个情况带着这个词，通到虚构项目）；不为哪个词开例外
for (const lang of ['zh', 'en']) test(`搜一个术语，第一条不是编出来的例子：${lang}`, async () => {
  const p = await engine(lang), a = await open(lang === 'zh' ? '/chapters/' : '/en/chapters/', { ...NEWCOMER, before: (w) => { w.pagefindStub = { init: async () => {}, search: (q) => p.search(q) }; } }); a.$('[data-search]').click(); type(a, 'x'); await until('目录', () => !/loading|加载/.test(a.$('#sres').textContent));
  const made = new Set(STATES.filter((x) => /^beside:(heron|falcon)$/.test(x.tag.chapter) || ['案例', '练习'].includes(x.tag.kind)).map((x) => x.url)), all = data('terms').filter((t) => t.cat !== '软件'), some = all.filter((t, i) => i % 9 === 0 || t.id === 'project_manager').flatMap((t) => [t.ab, t[lang]].filter(Boolean)), bad = []; assert.ok(made.size > 30 && some.length > 40);
  for (const q of some) { type(a, q); const t = await until(`搜「${q}」`, () => a.$('#sres a')); if (made.has(new URL(t.href).pathname)) bad.push(`${q}：${t.href}`); } await wait(200); assert.deepEqual(bad, []); a.close(); await p.destroy?.();
});
// 和页面上的规矩一样：前 16 条里要有这个词，或者去掉词尾以后的那一截（forecasting、forecast 算一个词）。留 1% 的余地：索引先按词根找，separators 会先给一堆 separate
for (const lang of ['zh', 'en']) test(`页面里写着的每个英文词都搜得到，前 16 条里真有这个词：${lang}`, async () => {
  const p = await engine(lang), text = new Map(); for (const x of (await p.search(null)).results) { const d = await x.data(); text.set(x.id, `${d.meta.title} ${d.content}`.toLowerCase()); }
  const words = new Set([...text.values()].flatMap((t) => t.match(/(?<![\w'’.-])[a-z]{2,}(?![\w'’.-])/g) || [])), none = []; assert.ok(words.size > 500, `只切出 ${words.size} 个词，下面的结论不可信`);
  for (const w of words) { const root = w.replace(/(ies|ing|ed|es|s|y)$/, (e, _, i) => (i > 2 ? '' : e)); if (!(await p.search(w)).results.slice(0, 16).some((x) => text.get(x.id).includes(root))) none.push(w); }
  assert.ok(none.length <= words.size / 100, `${words.size} 个词里有 ${none.length} 个搜不到：${none.join('、')}`); await p.destroy?.();
});

// 流程图：mermaid 是假的，只交回一张给定大小的空图；放进页面的那段是真的
const picture = async (u, size) => {
  const watched = [], svg = `<svg width="100%" viewBox="0 0 ${size}"></svg>`, given = {};
  const a = await open(u, { before: (w) => { w.ResizeObserver = class { constructor(f) { this.f = f; } observe(e) { watched.push([e, this.f]); } }; const real = w.fakeImport; w.fakeImport = (x) => (/mermaid\.esm/.test(x) ? Promise.resolve({ default: { initialize: (c) => Object.assign(given, c), render: async () => ({ svg }) } }) : real(x)); } });
  await until('图', () => a.$('.mm svg')); return { a, box: a.$('.mm'), watched: watched.filter(([e]) => e.matches('.mm')), given };
};
const css = () => fs.readFileSync(new URL('../src/styles/site.css', import.meta.url), 'utf8');
for (const [size, why] of [['460 1260', '竖的图'], ['430 94', '放得下的横图'], ['468 700', '360 宽的小手机上正好放得下的图']]) test(`${why}（${size}）不左右滚`, async () => { const { a, box, watched } = await picture('/core/explanation/closed-loop/', size); assert.ok(!box.classList.contains('wide')); assert.equal(watched.length, 0); a.close(); });
for (const [size, least, why] of [['568 1260', 398, '竖的图，再缩字就不到 10px'], ['656 94', 492, '横的图，再缩字就不到 11px'], ['700 1200', 490, '很宽但更高的图']]) test(`${why}（${size}）在自己的框里左右滚`, async () => { const { a, box } = await picture('/core/explanation/closed-loop/', size); assert.ok(box.classList.contains('wide')); assert.equal(box.style.getPropertyValue('--least'), least + 'px'); a.close(); });
for (const [u, name] of [['/core/explanation/closed-loop/', /左右滚动/], ['/en/core/explanation/closed-loop/', /scroll/]]) test(`${u}：横的长图在手机上左右滚；放不下时键盘能停在图上，放得下时不能`, async () => {
  const { a, box, watched } = await picture(u, '916.5 94'); assert.ok(box.classList.contains('wide')); assert.equal(box.style.getPropertyValue('--least'), '687px');
  assert.match(css(), /\.mm\.wide \{[^}]*overflow-x: auto/); assert.match(css(), /\.mm\.wide svg \{[^}]*min-width: var\(--least\)/);
  const [[, resized]] = watched, seen = () => ['tabindex', 'role', 'aria-label'].map((k) => box.getAttribute(k)), width = (scroll, client) => { for (const [k, value] of [['scrollWidth', scroll], ['clientWidth', client]]) Object.defineProperty(box, k, { value, configurable: true }); resized(); };
  width(687, 328); assert.deepEqual(seen().slice(0, 2), ['0', 'region']); assert.match(seen()[2], name); width(688, 688); assert.deepEqual(seen(), [null, null, null]); a.close();
});
test('甘特图宽度固定，不跟窗口变；电脑和手机上字都不小于 11px', async () => {
  const W = 688, { a, box, given } = await picture('/core/how-to/build-schedule/', `${W} 340`), g = given.gantt, phone = parseInt(box.style.getPropertyValue('--least'), 10); assert.equal(g.useWidth, W); // 没有它，mermaid 按窗口宽画，再缩进正文
  const dates = +/\.grid \.tick text\{font-size:(\d+)px\}/.exec(given.themeCSS)[1]; for (const width of [656, phone]) for (const size of [g.fontSize, g.sectionFontSize, dates]) assert.ok(size * width / W >= 11, `${size}px 的字缩到 ${size * width / W}`); a.close();
});
// 用真的 mermaid 画：竖条、任务条的类名是它内部起的，升级后改了名，样式就悄悄失效
for (const theme of ['light', 'dark']) test(`真的甘特图（${theme}）：周末竖条、任务条的颜色取自那张表，条上的字够 4.5:1，图有名字和说明`, async () => {
  const a = await open('/core/how-to/build-schedule/', { store: { 'yokoten:theme': theme }, before: (w) => { realMermaid(w); w.document.querySelector('pre.mermaid code').textContent = 'gantt\n  accTitle: 图名\n  accDescr: 图的说明\n  dateFormat YYYY-MM-DD\n  excludes weekends\n  section A\n  one :a, 2026-01-05, 15d\n  two :crit, after a, 5d'; } });
  const svg = await until('图', () => a.$('.mm svg')), rule = svg.querySelector('style').textContent, fill = (sel) => [...rule.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter(([, s]) => s.split(',').some((x) => x.trim().endsWith(sel))).map(([, , b]) => (b.match(/fill:\s*(?:var\(--([\w-]+)\))/) || [])[1]).filter(Boolean).at(-1);
  const bars = svg.querySelectorAll('rect.exclude-range'); assert.ok(bars.length >= 3, `四个工作周至少隔着三个周末，只画了 ${bars.length} 条`); assert.equal(fill('.exclude-range'), 'tint');
  const colour = (name) => a.w.getComputedStyle(a.d.documentElement).getPropertyValue('--' + name).trim(), light = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)).reduce((n, c, i) => n + c * [.2126, .7152, .0722][i], 0);
  assert.equal(fill('.taskText0'), 'on-accent');
  for (const [kind, name] of [['task0', 'accent'], ['crit0', 'bad']]) { assert.ok(svg.querySelector('rect.' + kind), `没有画出 .${kind}，mermaid 改了类名？`); assert.equal(fill('.' + kind), name); const [x, y] = [light(colour(name)), light(colour('on-accent'))].sort((m, n) => n - m); assert.ok((x + .05) / (y + .05) >= 4.5, `${kind} 上的字只有 ${((x + .05) / (y + .05)).toFixed(2)}:1`); }
  for (const [attr, text] of [['aria-labelledby', '图名'], ['aria-describedby', '图的说明']]) assert.equal(svg.querySelector(`[id="${svg.getAttribute(attr)}"]`).textContent, text); a.close();
});
