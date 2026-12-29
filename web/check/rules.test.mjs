// 外观检查自己也要有人查：每一条规则塞一个坏例子，看它抓不抓得到；好的例子不能误报
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { createServer } from 'vite';
import { JSDOM } from 'jsdom'; import { bad, CARRY, checkCss, checkName, checkPage, checkScreen, classesOf, isKnown, LEAD, smallMarks } from '../design/check.mjs'; import { sheets } from '../design/system-check.mjs'; import { draw, STATES } from '../design/drawn.mjs'; import { DIST, read, STATES as SITE } from './site.mjs';
// css 只是旧样式。首页的新样式另有一套规则和坏例子：system-check.test.mjs
const { old: { css }, system: { css: SYSTEM } } = sheets(DIST);
const found = (f) => { bad.length = 0; f(); return [...new Set(bad.map((b) => b.rule))]; };
const screen = (html, built = '') => found(() => checkScreen(new JSDOM(`<main>${html}</main>`).window.document, '试', css, built));
// 已经知道、要在别处改的几处不算
const page = (url, change = (h) => h) => { bad.length = 0; checkPage(change(read('/' + url)), url + 'index.html', undefined, undefined, SYSTEM); return [...new Set(bad.filter((b) => !isKnown(b)).map((b) => b.rule))]; };

// 一页报告：不放在页上也查得到它对不对。两份：8D 的 9 步，和只给检查用的 5 步（照「管好一次变更」写的）
const WEB = path.join(import.meta.dirname, '..'), vite = await createServer({ configFile: false, root: WEB, cacheDir: path.join(os.tmpdir(), 'handbook-vite-rules'), logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { KINDS, inWords } = await vite.ssrLoadModule('/src/figures/index.ts'), { COLUMNS } = await vite.ssrLoadModule('/src/figures/path.ts'), { enhance } = await vite.ssrLoadModule('/src/lib/enhance.ts'); test.after(() => vite.close());
const json = (f) => JSON.parse(fs.readFileSync(path.join(WEB, f), 'utf8')), D8 = json('src/content/figures/8d-path.json'), CHANGE = json('check/figures/change-control-path.json');
test('旧名字：大小写、中文名、Markdown 和 JSON 里都抓得到；只放过搬设置的那段脚本和更新记录', () => {
  for (const x of ['Welcome to Loopbook', 'LOOPBOOK', '循环手册', '{"t":"loopbook"}', "<script>localStorage.getItem('loopbook:theme')</script>", `<script>${CARRY}</script> Loopbook`, `<script>${CARRY} </script>`]) assert.deepEqual(found(() => checkName(x, 'a/index.html')), ['old name'], x);
  assert.ok(read('/zh/').includes(`<script>${CARRY}</script>`)); assert.deepEqual(found(() => checkName(read('/zh/'), 'zh/index.html')), []); assert.deepEqual(found(() => checkName('Loopbook', 'changelog/index.html')), []);
});
test('首页用新设计系统，别的页都用旧的；首页只问一句话，没有搜索框，别的页都要有；问手册每一页都有', () => {
  assert.ok(css && SYSTEM); for (const u of ['', 'zh/', 'en/']) assert.deepEqual(page(u), [], u);
  assert.ok(page('zh/', (h) => h.replace('<body class="page"', '<body class="land"')).includes('two kinds of page')); assert.ok(page('chapters/', (h) => h.replace('<body class="land"', '<body class="page"')).includes('two kinds of page')); assert.deepEqual(page('chapters/', (h) => h.replace('<body class="land"', '<body class="read"')).includes('two kinds of page'), true);
  assert.ok(page('zh/', (h) => h.replaceAll('home-first', 'home-say')).includes('two kinds of page')); assert.ok(!/data-search/.test(read('/zh/'))); assert.ok(page('chapters/', (h) => h.replace(/ data-search/g, '')).includes('search on every page')); assert.deepEqual(page('zh/', (h) => h.replaceAll('href="/ask/"', 'href="/zh/"')), ['question box from every page']);
});
test('落地页的页头亮着自己属于的那个去处：没亮、亮错、亮两个都不行；语言菜单里亮着的不算', () => {
  for (const u of ['toolbox/', 'chapters/', 'ask/', 'quiz/', 'projects/', 'en/ask/', 'en/quiz/']) assert.ok(!page(u).includes('where you are'), u); const nav = (f) => page('toolbox/', (h) => h.replace(/(<header class="top">[^]*?<nav)([^]*?)(<\/nav>)/, (_, a, b, c) => a + f(b) + c));
  assert.deepEqual(nav((x) => x.replace(' aria-current="true"', '')), ['where you are']); assert.deepEqual(nav((x) => x.replace(' aria-current="true"', '').replace(/(<a href="\/projects\/")/, '$1 aria-current="true"')), ['where you are']); assert.deepEqual(nav((x) => x.replace(/(<a href="\/projects\/")/, '$1 aria-current="true"')), ['where you are']);
});
test('一个画面一个主按钮：换个类名也算，收起来的、被窗口盖住的不算', () => {
  const two = '<button class="btn main">一</button><div class="ask"><button>二</button></div>', hid = '<button class="btn main">一</button><details><summary>开</summary><button class="btn main">二</button></details><p hidden><button class="btn main">三</button></p>';
  assert.deepEqual(screen(two), ['one main button']); assert.deepEqual(screen(hid), []); assert.deepEqual(screen(`${two}<dialog open><button class="btn main">三</button></dialog>`), []);
});
test('主按钮和次按钮，全站一个样：练习页的也是 44 高、15 号字；次按钮是 ink 边；鼠标停住要变', () => {
  const look = (sel) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, s]) => s.split(',').some((x) => x.trim() === sel)).map(([, , b]) => b).join(';').replace(/\s+/g, '');
  for (const s of ['.btn', '#quiz-app .qz-main', '#quiz-app .qz-btn']) for (const x of ['min-height:44px', 'padding:8px20px', 'font-size:var(--size-small)', 'font-weight:500', 'border-radius:var(--corner-control)']) assert.ok(look(s).includes(x), `${s} ${x}`);
  for (const s of ['.btn', '#quiz-app .qz-btn']) assert.ok(look(s).includes('border:1pxsolidvar(--ink)'), s); assert.match(look('#quiz-app .qz-btn:not(:disabled):hover'), /border-color:var\(--accent\)/);
  const still = '.new-blue { background: var(--accent); }', one = '<button class="new-blue">一</button>', hit = (x) => found(() => checkScreen(new JSDOM(`<main>${one}</main>`).window.document, '试', still + x));
  assert.deepEqual(hit(''), ['the main button changes under the mouse']); assert.deepEqual(hit('.new-blue:not(:disabled):hover { background: var(--accent-hover); }'), []);
});
test('手机上单独站着的链接都有 40 高：名字、页脚、术语索引的「纯文字版」', () => {
  const block = [...css.matchAll(/@media screen and \(max-width:\s*767px\)\s*\{((?:[^{}]*\{[^{}]*\})*)/g)].map((m) => m[1]).join(''), high = [...block.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , b]) => /min-height:\s*40px/.test(b) && /inline-flex/.test(b)).flatMap(([, s]) => s.split(',').map((x) => x.trim()));
  for (const [url, sel] of [['/terms/', 'main .meta a'], ['/en/terms/', 'main .meta a'], ['/en/terms/', '.logo'], ['/en/terms/', 'footer .links a']]) { const l = [...new JSDOM(read(url)).window.document.querySelectorAll(sel)]; assert.ok(l.length, `${url} ${sel}`); for (const e of l) assert.ok(high.some((s) => e.matches(s)), `${url} ${sel}`); }
});
test('间距只用表里那几档；让开前面的号可以，只准在左右', () => {
  const off = (x) => found(() => checkCss(`.a { ${x} }`, '试')).length > 0; for (const x of ['margin-top: 28px', 'padding: 36px 16px', 'gap: 40px', 'padding: 72px', 'margin: 0 0 56px', 'padding: 0 0 0 60px', 'padding-top: calc(100vh - 6px)', 'margin-top: -28px', 'padding: 3px 6px']) assert.ok(off(x), x);
  for (const x of ['margin-top: 24px', 'padding: 12px 20px 12px 56px', 'padding-left: 100px', 'margin: 0 calc(50% - 480px)', 'padding: 64px max(48px, calc((100vw - var(--content)) / 2)) 48px', 'margin: 0 -1px -1px 0', 'padding: 2px 0', 'gap: 8px 32px !important']) assert.ok(!off(x), x);
});
test('标题的蓝字：只有一个词的，整个是蓝的', () => {
  for (const [u, em] of [['/toolbox/', '工具'], ['/en/toolbox/', 'Tools']]) assert.match(read(u), new RegExp(`<h1><em>${em}</em></h1>`), u);
});
test('时间线都不按比例，图下面都写明', () => {
  for (const u of ['hardware/how-to/plan-materials/', 'hardware/how-to/delivery-plan/', 'hardware/how-to/line-down-response/']) for (const l of ['', 'en/']) { assert.equal((read('/' + l + u).match(/data-kind="timeline"[^]*?<figcaption>[^]*?<\/figcaption>/)[0].match(/比例|to scale/gi) || []).length, 1, l + u); assert.deepEqual(page(l + u, (h) => h.replace(/(按|照)?比例|to scale/gi, '')), ['a timeline says that it is not to scale'], l + u); }
});
test('正文、做题都是同一栏宽，字号的行高手机上也不另写', () => {
  assert.match(css, /\.qz-run\{[^}]*max-width:calc\(var\(--measure\) \+ 96px\)/); for (const [, s, b] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) if (/\.hero h1|\.qz-big/.test(s) && /line-height/.test(b)) assert.match(b, /line-height:\s*1\.15/, s);
});
test('浏览器自带样子的勾选框、单选、下拉', () => {
  for (const x of ['<label><input type="checkbox"> 甲</label>', '<label><input type="radio"> 甲</label>', '<select><option>甲</option></select>']) assert.deepEqual(screen(x), ['no bare browser controls'], x);
  assert.deepEqual(screen('<label class="qz-pick"><input type="checkbox"><span>甲</span></label><div class="marks"><label><input type="checkbox">乙</label></div>'), []);
});
test('脚本画的元素：样式表里没有的类名、写死的样子', () => {
  assert.deepEqual(screen('<p class="qz-nope">甲</p>'), ['class without a style']); assert.deepEqual(screen('<p class="qz-nope">甲</p>', '<p class="qz-nope">'), []);
  for (const x of ['color:red', 'width:12px', 'width:50%;margin:0', 'width:300%']) assert.deepEqual(screen(`<i style="${x}"></i>`), ['no colours or sizes inside a page'], x); assert.deepEqual(screen('<i style="width:33.3%"></i>'), []);
});
test('脚本里写到的类名都找得出来，拿来找元素的不算', () => {
  const js = `el("p", { class: "a1" + (x ? " a2" : ""), id: "no1", text: t }); el("b", { class: y ? "a3" : "a4" }); h = \`<p class="a5 a6">\`; e.className = 'a7'; e.classList.add('a8'); e.classList.toggle("a9", on); el('p', 'b1', T('no2', 'no3')); $('.no4'); e.classList.contains('no5');`;
  assert.deepEqual([...classesOf(js)].sort(), ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'b1']);
});
test('表格的类名撞上小记号、正文里有彩色小图、用了没定义的名字，都抓得到', () => {
  const marks = smallMarks(css), url = 'core/reference/templates/risk-report/', form = (change) => found(() => checkPage(change(read('/' + url)), '试', url + 'index.html', marks));
  assert.ok(marks.has('no')); assert.deepEqual(form((h) => h), []); assert.deepEqual(form((h) => h.replace('class="numbered"', 'class="no"')), ['a table is never squeezed']);
  for (const x of ['⭐', '✅', '❌', '🟢', '🟡', '🔴', '⚠️']) assert.deepEqual(form((h) => h.replace('</article>', `<p>${x}</p></article>`)), ['no colour emoji'], x);
  assert.deepEqual(found(() => checkCss(':root { --ink: #111113; } .a { color: var(--nope); }', '试')), ['every name is defined']);
});
test('记号：多出来的箭头、第二种样子的号、没说清的虚线、排在后面的主图、没标明的表头，都抓得到', () => {
  const url = 'core/how-to/run-8d/', bone = /(<figure class="fig" id="fig-2" data-kind="fishbone">[\s\S]*?<svg[^>]*>)/; assert.match(read('/' + url), bone); assert.deepEqual(page(url), []);
  assert.deepEqual(page(url, (h) => h.replace(bone, '$1<path class="f-pen arrow"/>')), ['an arrow means "comes next"']);
  assert.deepEqual(page(url, (h) => h.replace('data-kind="stratification"', 'data-kind="nope"').replace(/(data-kind="nope">[\s\S]*?<svg[^>]*>)/, '$1<path class="f-pen arrow"/>')), ['an arrow means "comes next"']);
  assert.deepEqual(page(url, (h) => h.replace(bone, '$1<path stroke-dasharray="4 3"/>')), ['a dashed line says what it means']); assert.deepEqual(page(url, (h) => h.replace(bone, '$1<path stroke-dasharray="4 3"/>').replace(/(id="fig-2"[\s\S]*?<figcaption>)/, '$1虚线是没有记录的。')), []);
  assert.deepEqual(page(url, (h) => h.replace('<b class="no">', '<b class="no yes">')), ['numbers have one look']);
  const sheet = '<div class="path"></div>', none = (h) => h.replace(/<figure class="fig[\s\S]*?<\/figure>/g, '').replace(/class="path(?=[ "])/g, 'class="gone'); assert.deepEqual(page(url, (h) => none(h).replace(/(<p class="goal">[\s\S]*?<\/p>)/, `$1${sheet}`)), []); assert.deepEqual(page(url, (h) => none(h).replace('</article>', sheet + '</article>')), ['one main structure']);
  assert.deepEqual(page(url, (h) => h.replace('<th scope="col"', '<th')), ['a heading names its column']);
});
test('「结果」上面不放图、不放流程图', () => {
  const url = 'core/how-to/run-8d/'; for (const x of ['<figure class="fig" data-kind="flowchart"></figure>', '<pre class="mermaid">a</pre>', '<div class="path"></div>']) assert.ok(page(url, (h) => h.replace('<p class="goal">', x + '<p class="goal">')).includes('result first'), x);
  const put = (body) => enhance(`<h1 id="t">一</h1><p>开头</p>${body}<p><strong>结果</strong>：好了</p><h2 id="a">甲</h2>`, 'zh', false).html;
  assert.match(put('<div data-figure="8d-flow">说明</div>'), /class="goal">[^]*?<\/p><figure class="fig"[^]*<p>开头<\/p>/); assert.match(put('<pre class="mermaid">a</pre>'), /class="goal">[^]*?<\/p><pre class="mermaid"[^]*<p>开头<\/p>/);
});
test('一页报告就是这一页的主结构：标题换了先后、少了一步、中间放了长东西，都抓得到', () => {
  const url = 'core/how-to/run-8d/', rule = ['the report is the structure of the page'], put = (x) => page(url, (h) => h.replace(/(<h2 id="d0[^"]*")/, `${x}$1`)); assert.deepEqual(page('en/' + url), []);
  assert.deepEqual(page(url, (h) => h.replace(/<h2 id="d1[^>]*>D1：组队/, '<h2 id="nope">先说点别的</h2>$&')), rule); assert.deepEqual(page(url, (h) => h.replace(/(<h2 id="d3[^>]*>)D3：临时围堵/, '$1怎么围')), rule);
  assert.deepEqual(put('<table class="x"></table>').filter((x) => x !== 'one table style'), rule); assert.deepEqual(put(`<p>${'字'.repeat(LEAD.zh)}</p>`), rule); assert.deepEqual(put('<p>一</p><p>二</p>'), rule); assert.deepEqual(put(`<details><summary>例子</summary><p>${'字'.repeat(900)}</p></details>`), []);
});
test('记号：表里没有的、两个数中间的箭头、折里又折、太高的图、和菜单不一样的标题，都抓得到', () => {
  const url = 'hardware/how-to/cost-down/', add = (x) => page(url, (h) => h.replace('</article>', x + '</article>')); assert.deepEqual(page(url), []);
  for (const x of '▲●○◎■□◆★←↔') assert.deepEqual(add(`<p>${x} 一</p>`), ['only signs from the table'], x); assert.deepEqual(add('<p>先查 → 再改。100% → 出货</p><pre>▲ 1 → 2</pre>'), []);
  for (const x of ['0.50 → 0.45 N·m', '5% → 3%', '7 天→3 天']) assert.deepEqual(add(`<p>${x}</p>`), ['a change is written in words'], x);
  assert.deepEqual(add('<details><summary>一</summary><details><summary>二</summary></details></details>'), ['one fold only']); assert.deepEqual(add('<details><summary>一</summary></details><details><summary>二</summary></details>'), []);
  assert.deepEqual(add('<figure class="fig" id="fig-9" data-kind="flowchart"><svg viewBox="0 0 704 461"></svg><svg viewBox="0 0 342 560"></svg></figure>').filter((x) => x !== 'one main structure'), ['a figure fits on the screen']);
  assert.deepEqual(page(url, (h) => h.replace(/<h1>[^<]*/, '<h1>别的字')), ['the title is the menu row']);
  // 修订中的页，菜单里那一行不能点，后面写着状态：状态不算标题，标题换了照样抓得到
  const wait = SITE.find((x) => x.state === 'revising' && /^\d-/.test(x.tag.chapter)), at = wait?.url.slice(1); if (at) { assert.match(read('/' + at), /<li class="wait" aria-current="page"><span>/); assert.deepEqual(page(at), []); assert.deepEqual(page(at, (h) => h.replace(/<h1>[^<]*/, '<h1>别的字')), ['the title is the menu row']); }
});
test('红色只给真的危险；核对标记的点和字说同一件事', () => {
  const red = (x) => found(() => checkCss(`${x} { border: 1px solid var(--bad); }`, '试')); assert.deepEqual(red('.admonition.warning'), ['only a real danger is red']); assert.deepEqual(red('.admonition.danger'), []);
  for (const x of ['<p class="rv">还没核对</p>', '<p class="rv" data-rv="0">AI 对照公开资料核对过</p>', '<p class="rv" data-rv="2">Not checked yet</p>']) assert.deepEqual(screen(x), ['review mark'], x); assert.deepEqual(screen('<p class="rv" data-rv="2">AI 对照公开资料核对过，2026-12-26</p><p class="rv" data-rv="0">还没核对</p>'), []);
});
test('红黄绿的灯：旁边一定看得到颜色的名字；原文写了就不重复，没写就补上', () => {
  const say = (x, l, tag = 'p') => new JSDOM(enhance(`<h1>一</h1><${tag}>${x}</${tag}>`, l, false).html.replace(/<span class="unseen"[^]*?<\/span>/g, '')).window.document.querySelector(tag).textContent;
  for (const [x, l, want] of [['🟡 有风险。5 站', 'zh', '黄，有风险。5 站'], ['状态：🟢 On Track / 🔴 Delayed', 'zh', '状态：绿 On Track / 红 Delayed'], ['🟡 At risk', 'en', 'Yellow, At risk'], ['状态：🟢 绿', 'zh', '状态：绿'], ['Status: 🔴 red', 'en', 'Status: red'], ['🔴。先说', 'zh', '红。先说'], ['🟢', 'en', 'Green'], ['🟡 / 🔴', 'en', 'Yellow / Red'], ['🟡 <strong>有风险</strong>', 'zh', '黄，有风险']]) assert.equal(say(x, l), want, x);
  const url = 'core/reference/templates/weekly-report/'; assert.deepEqual(page(url), []); assert.deepEqual(page(url, (h) => h.replace(/(data-ring[^]*?<\/svg>)绿/, '$1<span class="unseen">绿 </span>')), ['a ring has its colour word']);
});
const grid = (heads, rows) => `<table><thead><tr>${heads.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`, table = (t, agreed) => enhance('<h1>一</h1>' + t, 'zh', false, agreed);
test('表格：短词多的缩紧，中英文听更窄的那一种，只有一行的写出第一格的表头，太多列的收起来', () => {
  const skill = grid(['Person', 'Role', 'Shift', 'Change material', 'Reset alarm', 'Changeover', 'Robot alarm', 'Routine check and maintenance'], [['A', 'Operator', 'Day', '3', '3', '0', '0', '3'], ['B', 'Technician', 'Night', '3', '4', '3', '3', '4']]);
  assert.equal(table(skill).modes[0].own, 'dense'); assert.match(table(skill).html, /class="tb c8 lv dense out/); const two = grid(['一', '二'], [['甲', '乙'], ['丙', '丁']]); assert.match(table(two).html, /class="tb c2 fit slim"/); assert.match(table(two, ['cards']).html, /class="tb c2 cards"/);
  assert.match(table(grid(['你定', '你建议'], [['先看哪一单', '早点买']])).html, /class="tb c2 one [^>]*>[^]*<td[^>]*data-l="你定"/);
  const wide = table(grid(Array.from({ length: 12 }, (_, i) => '第' + i + '列'), [Array.from({ length: 12 }, (_, i) => (i === 2 ? '—' : '一句长一点的话' + i))])).html; assert.equal((wide.match(/class="[^"]*\bmore\b/g) || []).length, 7); assert.match(wide, /话4<\/td><td class="rest"[^]*其余 7 格/);
});
test('手机上还排成表的：屏幕越窄，格子两边留得越少，字不缩小；320 宽也放不下的，一行变一块', () => {
  const rule = (w) => (css.match(new RegExp(`@media screen and \\(max-width:\\s*${w}px\\)\\s*\\{[^@]*?\\.tb\\.slim :is\\(td,\\s*th\\):is\\(td,\\s*th\\)\\s*\\{([^}]*)\\}`)) || [])[1]; assert.match(rule(767), /padding:\s*8px 12px/); assert.match(rule(374), /^\s*padding:\s*8px;?\s*$/); assert.match(rule(357), /^\s*padding:\s*8px 4px;?\s*$/);
  assert.ok(css.indexOf('(max-width:374px)') > css.lastIndexOf('(max-width:767px)', css.indexOf('(max-width:374px)')) && css.indexOf('(max-width:374px)') < css.lastIndexOf('(max-width:357px)'), '窄的写在后面，才盖得住宽的');
  const long = 'abcdeghknopqsuvx', two = (x) => table(grid(['一', '二'], [[x, x], ['甲', '乙']])).html; assert.match(two(long.slice(1)), /class="tb c2 fit slim"/); assert.match(two(long), /class="tb c2 fit"/);
  // 套在红框里的，里面窄 42：同一张表，外面排得下，框里排不下
  const row = grid(['指标', '目标', '本周', '判定'], [['良品 UPH', '≥ 97.0%', '98.6%', '没达到']]), room = grid(['一', '二'], [['好', '好'], ['甲', '乙']]);
  assert.match(table(row).html, /class="tb c4 one fit slim out"/); assert.match(table(`<div class="admonition danger">${row}${room}</div>`).html, /class="tb c4 one fit out"[^]*class="tb c2 fit slim"/);
});
test('中英文同一张表是同一种排法', () => {
  const kinds = (u) => [...new JSDOM(read(u)).window.document.querySelectorAll('.doc .tb:not(.form-t)')].map((e) => ['cards', 'dense', 'fit'].find((x) => e.classList.contains(x)));
  for (const u of ['hardware/heron/schedule/', 'hardware/heron/bom/', 'hardware/how-to/cost-down/', 'core/reference/templates/skill-matrix/', 'core/reference/templates/schedule/']) assert.deepEqual(kinds('/' + u), kinds('/en/' + u), u);
});
test('一页报告：9 步和 5 步都做得出来，是真的列表，每一步链到页上有的那一节', () => {
  for (const [d, url, n] of [[D8, 'core/how-to/run-8d/', 9], [CHANGE, 'core/how-to/change-control/', 5]]) for (const l of ['zh', 'en']) {
    const p = new JSDOM(KINDS.path(d).wide(l)).window.document, at = new JSDOM(read((l === 'en' ? '/en/' : '/') + url)).window.document, a = [...p.querySelectorAll('ol[role=list] > li a.name')]; assert.equal(a.length, n);
    for (const x of a) assert.ok(at.getElementById(x.getAttribute('href').slice(1)), `${l} ${x.getAttribute('href')}`); assert.equal(p.querySelectorAll('.beside').length, d.beside ? 1 : 0); assert.equal(p.querySelectorAll('.in').length, d.beside ? 6 : 0); assert.equal(p.querySelectorAll('.phase').length, d === D8 ? 3 : 0);
    assert.doesNotMatch(p.body.innerHTML, /undefined|NaN|\bstyle=|<svg/); assert.deepEqual(screen(p.body.innerHTML), []); if (l === 'en') assert.doesNotMatch(p.body.textContent, /[\u4e00-\u9fff]/);
    for (const s of d.phases.flatMap((g) => g.steps)) assert.ok(KINDS.path(d).alt(l).includes(`${s.code} ${s.name[l]}`));
  }
  assert.match(inWords('zh', '<div class="figure" data-figure="8d-path"></div>\n\n<div class="figure" data-figure="8d-flow">说明</div>'), /一页看完一次 8D[\s\S]*\*\*图 1\*\* 说明/);
});
test('一页报告：太长、步数不对、号重复、同时做的事倒着写、链到没有的一节，都停下来', () => {
  const make = (f, d = structuredClone(D8)) => { f(d); return () => KINDS.path(d).wide('zh'); }, steps = (d) => d.phases[0].steps;
  assert.throws(make((d) => { steps(d)[0].does.zh = '字'.repeat(60); }), /第一屏放不下/); assert.throws(make((d) => { d.phases = d.phases.slice(2); delete d.beside; }), /要 4 到 9 步/); assert.throws(make((d) => { steps(d)[1].code = 'D0'; }), /用了两次/);
  assert.throws(make((d) => { d.beside.to = 'D2'; }), /后面一步/); assert.throws(make((d) => { delete steps(d)[2].gives; }), /D2 缺字/);
  for (const n of [4, 6, 8]) assert.doesNotThrow(make((d) => { delete d.beside; d.phases = [{ steps: d.phases.flatMap((g) => g.steps).slice(0, n) }]; }), String(n));
  assert.throws(() => enhance('<h1>一</h1><div data-figure="8d-path"></div><h2 id="a">甲</h2>', 'zh', false), /链到 #d0，这一页没有这一节/);
});
test('一页报告：放在结果下面；几列的宽，程序和样式表写的一样', () => {
  const ids = D8.phases.flatMap((g) => g.steps).map((s) => `<h3 id="${s.link.zh}">x</h3>`).join(''), h = enhance(`<h1 id="t">一</h1><p>开头</p><div data-figure="8d-path"></div><p><strong>结果</strong>：好了</p><h2 id="a">甲</h2>${ids}`, 'zh', false).html; assert.match(h, /class="goal">[^]*?<\/p><div class="path phased with-beside"[^]*<p>开头<\/p>/); assert.doesNotMatch(h, /figcaption/);
  const src = fs.readFileSync(path.join(WEB, 'src/styles/site.css'), 'utf8'); for (const [l, c] of Object.entries(COLUMNS)) for (const [k, w] of Object.entries(c)) assert.ok(src.includes(`${k === 'phased' ? '.path.phased' : l === 'en' ? '.path' : ''}${l === 'en' ? '.en' : ''}${k === 'plain' && l === 'zh' ? '.path-head, .path .row { display: grid;' : ' :is(.path-head, .row) {'} grid-template-columns: ${w.map((x) => x + 'px').join(' ')} minmax(0, 5fr)`), `${l} ${k}`);
});
test('表格：整格英文的标成英文，编号、单位和代码不标', () => {
  const h = enhance('<h1>一</h1><table><thead><tr><th>词</th><th>Word</th></tr></thead><tbody><tr><td>FAT</td><td>Please confirm in writing.</td></tr><tr><td>0.45 MPa</td><td>W18</td></tr><tr><td><code>run it now</code></td><td>Cpk 过了 pass</td></tr></tbody></table>', 'zh', false).html;
  assert.deepEqual([...h.matchAll(/<t[dh][^>]*lang="en"[^>]*>([^<]*)/g)].map((m) => m[1]), ['Word', 'Please confirm in writing.']); assert.equal((h.match(/<th [^>]*scope="col"/g) || []).length, 2);
});
test('打印：深色只给屏幕，手机版面也只给屏幕，折起来的会展开', () => {
  assert.match(css.replace(/\s+/g, ''), /@mediascreen\{:root\[data-theme="?dark"?\]\{/); for (const m of css.matchAll(/@media[^{]*max-width[^{]*/g)) if (!/quiz/.test(m[0]) && /767|1023|1279|479/.test(m[0]) && !/screen/.test(m[0])) assert.fail(m[0]); for (const m of css.matchAll(/@media([^{]*)\{/g)) { if (/max-width/.test(m[1])) for (const part of m[1].split(',')) assert.match(part, /\bscreen\b|^\s*print\s*$/, m[0]); if (/min-width/.test(m[1])) assert.match(m[1], /^\s*print\s*,/, m[0]); } assert.match(css, /details-content/);
});
test('开口练：每一步只有一个蓝色按钮，就是下一步；正在录的时候一个都没有', async () => {
  const names = async (name) => { const d = new JSDOM((await draw(STATES.find((x) => x.name === name))).html).window.document; return [...d.querySelectorAll('.say .main')].filter((e) => !e.closest('[hidden]')).map((e) => (e.matches('[data-rec]') ? '录' : e.matches('[data-copy]') ? '复制' : '转')); };
  for (const l of ['zh', 'en']) { assert.deepEqual(await names('scene-ready-' + l), ['录']); assert.deepEqual(await names('scene-recording-' + l), []); assert.equal((await names('scene-recorded-' + l)).length, 1); assert.deepEqual(await names('scene-typed-' + l), ['复制']); }
});
test('做题页也照查：不再因为有 id="quiz-app" 就放过', () => {
  assert.deepEqual(page('quiz/'), []); assert.deepEqual(page('core/how-to/run-mil/'), []);
  assert.deepEqual(page('quiz/', (h) => h.replace(/ aria-current="true"/, '')), ['where you are']);
  assert.deepEqual(page('core/how-to/run-mil/', (h) => h.replace(/data-rv="\d"/, '')), ['review mark']); assert.deepEqual(page('core/how-to/run-mil/', (h) => h.replace(/data-rv="\d"/, '').replace('<main', '<i id="quiz-app"></i><main')), ['review mark']);
  assert.deepEqual(page('core/how-to/run-mil/', (h) => h.replace('<body class="read"', '<body class="land"')), ['two kinds of page']);
});
