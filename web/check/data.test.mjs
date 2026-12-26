// 数据守不守 design/DATA.md：该有的字段都有，链接指得到，编号不重复，图有两种语言的文字说明，编的数不会当成真的，没证据的原因不会写成已确认
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { createServer } from 'vite'; import { data } from './site.mjs';
const WEB = path.join(import.meta.dirname, '..'), json = (f) => JSON.parse(fs.readFileSync(path.join(WEB, f), 'utf8')), folder = (d) => fs.readdirSync(path.join(WEB, d)).filter((f) => f.endsWith('.json')).map((f) => ({ file: f.slice(0, -5), ...json(`${d}/${f}`) }));
// 画图的程序是 TypeScript，用网站自己的 vite 装进来；检查和网站画的是同一张
const vite = await createServer({ configFile: false, root: WEB, cacheDir: path.join(os.tmpdir(), 'handbook-vite'), logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const { KINDS, FIGURES } = await vite.ssrLoadModule('/src/figures/index.ts'); test.after(() => vite.close());
const quiz = json('.public/quiz/questions.json'), tax = json('src/config/taxonomy.json');
const world = {
  pages: json('src/config/pages.json'), text: { zh: data('zh').pages, en: data('en').pages }, chapters: tax.chapters, beside: tax.beside, moved: tax.moved, stages: tax.stages, projects: tax.projects, kinds: [...Object.keys(tax.kinds), '写作模板'], situations: tax.situations,
  terms: data('terms'), questions: quiz.questions, cards: quiz.cards, scenes: folder('src/content/scenes'), figures: folder('src/content/figures'), drawn: ['erd'], review: json('src/config/review.json').pages,
  planned: tax.planned.map((x) => x.id), // 计划要写的页：步骤和首页的情况可以先指过去，页进来以前网站写「还没写」
  sources: [...fs.readFileSync(path.join(WEB, '../terms/_sources.yml'), 'utf8').matchAll(/^(\w+):/gm)].map((m) => m[1]),
};

/** 每种东西必须有的字段。能空着的（阶段、缩写、翻译）不在这里 */
const NEED = {
  pages: ['id', 'title', 'chapter', 'kind'], chapters: ['id', 'n', 'on', 'zh', 'en', 'd', 'den'], beside: ['id', 'zh', 'en', 'to'], stages: ['id', 'zh', 'en'], projects: ['id', 'zh', 'en', 'd', 'den'], terms: ['id', 'en', 'zh', 'cat', 'st', 'dz', 'de'],
  questions: ['id', 'dim', 'type', 'difficulty', 'stem', 'pages', 'status'], cards: ['id', 'deck', 'front', 'back'], scenes: ['id', 'chapter', 'question', 'zh', 'en', 'more'], figures: ['id', 'kind', 'mark'],
};
const FIGURE = { path: () => ['title', 'phases'], flowchart: () => ['columns', 'alt'], fishbone: () => ['head', 'bones', 'alt'], 'five-whys': (d) => (d.mark === 'general' ? ['levels', 'evidence', 'alt'] : ['problem', 'chains']), stratification: (d) => (d.mark === 'general' ? ['together', 'split', 'axis', 'groups', 'alt'] : ['top', 'panels', 'alt']),
  loop: () => ['steps', 'alt'], timeline: (d) => (d.zones ? ['zones', 'rows', 'reach', 'today', 'later', 'alt'] : ['points', 'alt']), 'price-bars': () => ['price', 'today', 'next', 'words', 'bars', 'alt'], 'load-chart': () => ['weeks', 'rate', 'shared', 'normal', 'limit', 'fixed', 'words', 'alt'], stack: () => ['total', 'owner', 'blocks', 'decision', 'apart', 'outside', 'alt'], boxes: () => ['boxes', 'below', 'alt'], papers: () => ['papers', 'rows', 'ends', 'alt'], circles: () => ['left', 'right', 'both', 'alt'], swimlane: () => ['lanes', 'nodes', 'links', 'gap', 'alt'] };
/** 这几种画：第一屏放得下，电脑上最高 460，手机上最高 560 */
const LOW = ['loop', 'timeline', 'price-bars', 'load-chart', 'stack', 'boxes', 'papers', 'circles', 'swimlane'], TALLEST = [460, 560];
const MARKS = ['made-up', 'adapted', 'public', 'general'], PLACES = ['beside:home', 'beside:about', 'beside:software']; // PLACES：不在九章里、菜单上也没有的几个地方；software 是不再更新的软件页
const none = (v) => v === undefined || v === null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length), both = (v) => !!v && ['zh', 'en'].every((l) => ![v[l]].flat().every(none));
/** 把一份数据里的每个对象、每个字走一遍 */
const walk = (x, see, at = '') => { see(x, at); if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) walk(v, see, at ? `${at}.${k}` : k); };
const figures = (p) => [...(p?.md || '').matchAll(/data-figure="([\w-]+)"/g)].map((m) => m[1]), digits = (v) => [...new Set([v].flat().join(' ').replace(/100%/g, '').match(/\{\w+\}|\d[\d,]*\d/g))].sort().join(' ');

export function problems(w) {
  const bad = [], say = (x) => bad.push(x), has = {}, link = (from, id, list, what) => { if (!list.has(id)) say(`${from}：指向不存在的${what} ${id}`); };
  for (const [kind, fields] of Object.entries(NEED)) { const seen = (has[kind] = new Set()); for (const x of w[kind]) { for (const f of fields) if (none(x[f])) say(`${kind} ${x.id || x.file || '?'}：缺 ${f}`); if (seen.has(x.id)) say(`${kind} ${x.id}：编号用了两次`); seen.add(x.id); } }
  const pages = has.pages, sources = new Set(w.sources);
  for (const p of w.pages) { if (p.stage && p.stage !== '全程') link(p.id, p.stage, has.stages, '阶段'); link(p.id, p.kind, new Set(w.kinds), '类型'); }
  places(w, say, link, pages);
  for (const q of w.questions) q.pages?.forEach((p) => link(q.id, p, pages, '页')); for (const t of w.terms) t.pages?.forEach((p) => link(t.id, p, pages, '页'));
  for (const s of w.scenes) { if (s.file !== s.id) say(`scenes ${s.id}：和文件名 ${s.file} 不一样`); s.more?.forEach((p) => link(s.id, p, pages, '页')); }
  for (const s of w.situations) { if (s.scene) link(s.zh, s.scene, has.scenes, '场景'); [s.p, ...(s.do || []), ...(s.case || []), ...(s.say || [])].filter(Boolean).forEach((p) => link(s.zh, p, new Set([...pages, ...w.planned]), '页')); }
  const names = new Set([...has.figures, ...w.drawn]); for (const id of w.drawn) if (has.figures.has(id)) say(`figures ${id}：编号用了两次`);
  for (const l of ['zh', 'en']) for (const p of Object.values(w.text[l])) figures(p).forEach((id) => link(`${l} ${p.src}`, id, names, '图'));
  for (const [id, p] of Object.entries(w.text.zh)) if (w.text.en[id] && figures(p).join() !== figures(w.text.en[id]).join()) say(`${id}：中文页和英文页用的图不一样`);
  for (const [id, r] of Object.entries(w.review)) { if (r.status !== 'checked' || none(r.against) || !(r.zh || r.en)) say(`review ${id}：要写 status、against 和核对过的语言`); for (const l of ['zh', 'en']) if (r[l]) { link(`review ${l}`, id, new Set(Object.keys(w.text[l])), '页'); if (!/^\d{4}-\d\d-\d\d$/.test(r[l].date) || none(r[l].mark)) say(`review ${id}：${l} 缺日期或指纹`); } }
  for (const d of w.figures) figure(d, sources, say);
  return bad;
}
/** 九章：每页正好一个章；一页只答一个问题，没有两页答同一个；一章里的小标题、成套文件的号、接着看的页都对得上 */
const NOQUESTION = ['首页', '关于', '写作模板'];
function places(w, say, link, pages) {
  const all = [...w.pages, ...w.scenes.map((s) => ({ ...s, kind: '场景练习' }))], ids = new Set(w.chapters.map((c) => c.id)), where = new Set([...ids, ...w.beside.map((x) => 'beside:' + x.id), ...PLACES]), asked = { zh: {}, en: {} }, orders = new Set(), plain = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  if (w.chapters.length > 9) say('最多九章'); w.chapters.forEach((c, i) => { if (c.n !== i + 1) say(`chapters ${c.id}：第几章和先后对不上`); if (!['path', 'all'].includes(c.on)) say(`chapters ${c.id}：on 只能是 path 或 all`); });
  for (const p of all) {
    if (typeof p.chapter !== 'string') say(`${p.id}：一页只能有一个章`); else link(p.id, p.chapter, where, '章');
    const c = w.chapters.find((x) => x.id === p.chapter), needs = !!c || (!['beside:home', 'beside:about', 'beside:software'].includes(p.chapter) && p.kind !== '并入入口' && !NOQUESTION.includes(p.kind));
    if (needs && !both(p.question)) say(`${p.id}：没写它回答哪个问题，中文、英文都要有`);
    if (p.question) for (const l of ['zh', 'en']) { const q = plain(p.question[l] || ''); if (q && asked[l][q]) say(`${p.id}：和 ${asked[l][q]} 答同一个问题`); asked[l][q] = p.id; }
    if (c?.groups) link(p.id, p.group, new Set(c.groups.map((g) => g.id)), '小标题'); else if (p.group) say(`${p.id}：这一章没有小标题，却写了 ${p.group}`);
    if (p.order !== undefined) { const k = `${p.chapter} ${p.order}`; if (orders.has(k)) say(`${p.id}：${p.chapter} 里第 ${p.order} 份有两份`); orders.add(k); } else if (/^beside:(heron|falcon)$/.test(p.chapter)) say(`${p.id}：成套的文件要写是第几份`);
    (p.also || []).forEach((k) => { link(p.id, k, ids, '相关的章'); if (k === p.chapter) say(`${p.id}：also 里写了自己这一章`); }); if ((p.next || []).length > 2) say(`${p.id}：接着看的最多两页`); (p.next || []).forEach((k) => { link(p.id, k, pages, '页'); if (k === p.id) say(`${p.id}：接着看的是它自己`); });
  }
  for (const c of w.chapters) { const n = all.filter((p) => p.chapter === c.id).length; if (n > 12 && !c.groups) say(`chapters ${c.id}：${n} 页，要分几个小标题`); (c.steps || []).forEach((s) => { if (!both(s) || !both(s.who)) say(`chapters ${c.id}：步骤「${s.zh}」缺一种语言或谁负责`); if (s.page) link(c.id, s.page, new Set([...pages, ...w.planned]), '页'); }); if (c.on === 'path' && (!c.steps || !c.risk || !c.rights)) say(`chapters ${c.id}：路上的一段要有步骤、早期风险和拍板权`); }
  for (const [from, to] of Object.entries(w.moved)) if (to !== 'chapters/') link(from, to.replace(/^chapters\/|\/$/g, ''), ids, '章');
}
function figure(d, sources, bad) {
  const say = (x) => bad(`figures ${d.id}：${x}`); if (d.file !== undefined && d.file !== d.id) say(`和文件名 ${d.file} 不一样`);
  if (!FIGURE[d.kind]) return say(`没有 ${d.kind} 这一种画法`); const lacks = FIGURE[d.kind](d).filter((f) => none(d[f])); lacks.forEach((f) => say(`缺 ${f}`));
  let counts = !!Object.keys(d.numbers || {}).length;
  walk(d, (x, at) => {
    if (/(^|\.)count$/.test(at) || (d.kind === 'price-bars' && d.mark !== 'general' && at === 'price') || at === 'weeks') counts = true;
    if (x && typeof x === 'object' && !Array.isArray(x) && ('zh' in x || 'en' in x)) { if (!both(x)) say(`${at} 只有一种语言`); else if (digits(x.zh) !== digits(x.en)) say(`${at} 两种语言的数不一样：${digits(x.zh)} / ${digits(x.en)}`); }
    else if (typeof x === 'string' && /[\u4e00-\u9fff]/.test(x) && !/^_|\.(zh|en)(\.|$)|^(zh|en)(\.|$)/.test(at)) say(`${at} 是中文，却没有英文`);
  });
  if (counts && !['made-up', 'adapted', 'public'].includes(d.mark)) say('有数字，却没写是编的（made-up）、改写过的（adapted）还是公开的（public）'); if (!MARKS.includes(d.mark)) say(`数据标记只能是 ${MARKS.join('、')}`);
  if (d.mark === 'public' && none(d.sources)) say('数据是公开的，要写出处的编号'); (d.sources || []).forEach((s) => { if (!sources.has(s)) say(`指向不存在的出处 ${s}`); });
  (d.bones || []).forEach((b) => { const c = b.cause; if (!c) return; if (!['yes', 'open', 'out'].includes(c.state)) say(`原因 ${c.number} 的 state 只能是 yes、open、out`); if (c.state === 'yes' && !both(c.evidence)) say(`原因 ${c.number} 写成已确认，却没有证据`); }); if (d.bones && d.bones.length !== 6) say('鱼骨图要正好六根骨头');
  (d.chains || []).forEach((c) => c.levels.forEach((v) => { if (!both(v.evidence)) say(`「${[v.text.zh].flat().join('')}」没有证据`); }));
  const nodes = (d.columns || []).flatMap((c) => c.nodes), ids = nodes.map((n) => n.id); if (new Set(ids).size !== ids.length) say('有一步的编号用了两次'); if (d.columns && ![1, 3].includes(d.columns.length)) say('流程图只有一列和三列两种');
  for (const n of nodes) { const b = n.no || n.yes; if (n.shape === 'decision' && (!b || (n.no && n.yes) || !b.out === !b.back)) say(`判断 ${n.id} 要写 no 或 yes 中的一个，里面写 out 或 back 中的一个`); [b?.back, b?.then].filter(Boolean).forEach((t) => { if (!ids.includes(t)) say(`${n.id} 指向不存在的一步 ${t}`); }); }
  if (d.lane) [d.lane.from, d.lane.to].forEach((t) => { if (!ids.includes(t)) say(`同时走的路指向不存在的一步 ${t}`); });
  if (lacks.length) return;
  relations(d, say);
  try { const f = KINDS[d.kind](d); for (const l of ['zh', 'en']) { const words = f.alt(l) || ''; if (words.length < 20) say(`${l} 没有给读屏软件的文字说明`); for (const s of [f.wide(l), f.small?.(l) || '', words]) if (/NaN|undefined|\{\w+\}/.test(s)) say(`${l} 画不完整：${s.match(/.{0,30}(NaN|undefined|\{\w+\})/)[0]}`);
    if (LOW.includes(d.kind)) [f.wide(l), f.small(l)].forEach((s, i) => { const h = +s.match(/viewBox="0 0 [\d.]+ ([\d.]+)"/)[1], where = i ? '手机' : '电脑'; if (h > TALLEST[i]) say(`${l} ${where}上有 ${h} 高，最高 ${TALLEST[i]}`); if (!['loop', 'swimlane'].includes(d.kind) && /\barrow\b/.test(s)) say(`${d.kind} 这一种不能有箭头`); if (d.mark === 'general' && /\d[\d.,]*\d/.test(s.replace(/<[^>]*>/g, ' '))) say('通用的样子里写了数'); }); } } catch (e) { say('画不出来：' + e.message); }
}

/** 图里说的先后、从哪到哪、哪几张要一样，都要对得上 */
function relations(d, say) {
  const count = (list, least, most, what) => { if (list.length < least || list.length > most) say(`${what}要 ${least} 到 ${most} 个，现在 ${list.length} 个`); }, inOrder = (list, what) => list.forEach((x, i) => { if (x.number !== i + 1) say(`${what}的号要从 1 排下去，第 ${i + 1} 个写的是 ${x.number}`); });
  if (d.kind === 'loop') { count(d.steps, 3, 7, '步'); inOrder(d.steps, '步'); if (d.back && !(d.back.to >= 1 && d.back.to < d.steps.length)) say(`退回不存在的一步 ${d.back.to}`); if (d.back && !both(d.back.text)) say('回去的那条线没写为什么'); }
  if (d.points) { count(d.points, 3, 6, '点'); inOrder(d.points.filter((p) => p.number !== undefined), '点'); (d.spans || []).forEach((x) => { if (!(x.from >= 0 && x.to > x.from && x.to < d.points.length)) say(`时间段从 ${x.from} 到 ${x.to}，没有这两个点`); }); if (d.back && !(both(d.back.start) && both(d.back.end))) say('往回数的时间线，两头都要写字'); }
  if (d.zones) { count(d.zones, 3, 3, '段'); inOrder(d.zones, '段'); d.rows.forEach((r) => { if (r.cells.length !== d.zones.length) say(`「${r.label.zh}」要给每一段写一格`); }); if (!d.zones[d.reach.to - 1]) say(`伸到不存在的一段 ${d.reach.to}`); }
  if (d.kind === 'price-bars') { count(d.bars, 4, 4, '柱子'); if (d.bars[0].price === undefined) say('第一根是今天，要写今天的价格'); d.bars.forEach((b) => { if (!(b.cost > 0)) say(`「${[b.name.zh].flat().join('')}」没写成本`); }); }
  if (d.kind === 'load-chart') { count(d.weeks, 6, 12, '周'); if (!(d.normal > 0 && d.limit > d.normal)) say(`上限 ${d.limit} 要比正常线 ${d.normal} 高`); if (!(d.rate > 0 && d.shared >= 0)) say('每小时良品数要大于 0，别的产品的小时不能是负的'); if (!(d.fixed.to >= 1 && d.fixed.to < d.weeks.length)) say(`已经排定到第 ${d.fixed.to} 周，没有这一周`); const need = d.weeks.map((q) => q / d.rate + d.shared); if (need.some((v) => !Number.isInteger(v) || v <= 0)) say(`要的小时不是整数：${need}`); for (const l of ['zh', 'en']) [...new Set([...need, d.normal, d.limit])].forEach((v) => { if (!new RegExp(`(?<!\\d)${v}(?!\\d)`).test(d.alt[l])) say(`${l} 的文字说明里没有 ${v}，和图对不上`); }); }
  if (d.kind === 'swimlane') { count(d.lanes, 2, 2, '道'); count(d.nodes, 3, 5, '步'); inOrder(d.nodes, '步'); const step = (n) => d.nodes[n - 1]; d.nodes.forEach((n) => { if (![0, 1].includes(n.lane)) say(`第 ${n.number} 步放在不存在的道 ${n.lane}`); }); if (d.nodes.filter((n) => n.decides).length !== 1) say('拍板的一步要正好一个'); if (d.nodes.some((n, i) => i && n.lane < d.nodes[i - 1].lane)) say('现在只会画先走完第一条道、再走第二条道的');
    for (const x of [...d.links, d.gap]) if (!step(x.from) || !step(x.to) || x.to <= x.from) say(`从 ${x.from} 到 ${x.to}，没有这两步，或者先后反了`); if (step(d.gap.from)?.lane === step(d.gap.to)?.lane) say('中间那一段要从一条道的一步，到另一条道的一步'); }
  if (d.kind === 'boxes') count(d.boxes, 2, 4, '框');
  if (d.kind === 'papers') { count(d.papers, 3, 3, '单子'); d.rows.forEach((r) => { if (r.cells.length !== d.papers.length) say('每一行要给每张单子写一格'); if (r.same.length < 2 || r.same.some((i) => !r.cells[i])) say(`要一样的两格，有一格是空的：${r.same}`); }); }
}

test('现在的数据没有问题', () => assert.deepEqual(problems(world), []));
// 每一条都塞一个坏例子（只在内存里改），看它抓不抓得到
const planted = (change) => { const w = structuredClone(world); change(w); return problems(w); }, fig = (w, id) => w.figures.find((f) => f.id === id);
const catches = (name, want, change) => test('抓得到：' + name, () => { const l = planted(change); assert.ok(l.some((x) => want.test(x)), l.slice(0, 5).join('\n') || '什么都没抓到'); });
catches('缺一个必须有的字段', /pages core\/how-to\/run-8d\.md：缺 kind/, (w) => { delete w.pages.find((p) => p.id === 'core/how-to/run-8d.md').kind; });
catches('术语没有英文解释', /terms control_plan：缺 de/, (w) => { w.terms.find((t) => t.id === 'control_plan').de = ' '; });
catches('图缺一个必须有的字段', /8d-fishbone：缺 head/, (w) => { delete fig(w, '8d-fishbone').head; });
catches('题目指向不存在的页', /q001：指向不存在的页 nope\.md/, (w) => { w.questions[0].pages.push('nope.md'); });
catches('页放在不存在的章下', /指向不存在的章 nope/, (w) => { w.pages[9].chapter = 'nope'; });
const at = (w, id) => w.pages.find((p) => p.id === id);
catches('一页写了两个章', /run-8d\.md：一页只能有一个章/, (w) => { at(w, 'core/how-to/run-8d.md').chapter = ['8-quality-issues', '6-people']; });
catches('两页答同一个问题，标点不一样也算', /答同一个问题/, (w) => { at(w, 'core/how-to/write-faca.md').question.zh = at(w, 'core/how-to/run-8d.md').question.zh.replace('，', ''); });
catches('没写回答哪个问题', /run-mil\.md：没写它回答哪个问题/, (w) => { delete at(w, 'core/how-to/run-mil.md').question.en; });
catches('成套的文件有两份同一个号', /beside:heron 里第 1 份有两份/, (w) => { at(w, 'hardware/heron/bom.md').order = 1; });
catches('小标题不存在', /run-mil\.md：指向不存在的小标题 nope/, (w) => { at(w, 'core/how-to/run-mil.md').group = 'nope'; });
catches('接着看的页不存在', /run-mil\.md：指向不存在的页 nope\.md/, (w) => { at(w, 'core/how-to/run-mil.md').next = ['nope.md']; });
catches('场景「想细看」指向不存在的页', /no-reply：指向不存在的页/, (w) => { w.scenes.find((s) => s.id === 'no-reply').more[0] = 'nope.md'; });
catches('页上用了不存在的图', /zh core\/how-to\/run-mil\.md：指向不存在的图 nope/, (w) => { w.text.zh['core/how-to/run-mil.md'].md += '\n<div class="figure" data-figure="nope">'; });
catches('中文页有图，英文页没有', /run-8d\.md：中文页和英文页用的图不一样/, (w) => { w.text.en['core/how-to/run-8d.md'].md = ''; });
catches('流程图退回一步不存在的', /trial 指向不存在的一步 d55/, (w) => { fig(w, '8d-flow').columns[1].nodes[3].no.back = 'd55'; });
for (const k of ['pages', 'chapters', 'terms', 'questions', 'cards', 'scenes', 'figures']) catches(`${k} 里一个编号用了两次`, new RegExp(`^${k} .+：编号用了两次`), (w) => { w[k].push(structuredClone(w[k][0])); });
for (const l of ['zh', 'en']) catches(`图没有${l === 'zh' ? '中' : '英'}文的文字说明`, /8d-layer：alt 只有一种语言/, (w) => { delete fig(w, '8d-layer').alt[l]; });
catches('有数字，没写数据标记', /8d-layer：有数字，却没写/, (w) => { delete fig(w, '8d-layer').mark; });
catches('通用的样子里有数字', /8d-layer：有数字，却没写/, (w) => { fig(w, '8d-layer').mark = 'general'; });
catches('写成公开数据，没有出处', /要写出处的编号/, (w) => { fig(w, '8d-layer').mark = 'public'; });
catches('出处不存在', /指向不存在的出处 nope/, (w) => { Object.assign(fig(w, '8d-layer'), { mark: 'public', sources: ['nope'] }); });
catches('鱼骨图：已确认的原因没有证据', /原因 2 写成已确认，却没有证据/, (w) => { delete fig(w, '8d-fishbone').bones[1].cause.evidence; });
catches('5 Whys：有一层没有英文证据', /没有证据/, (w) => { fig(w, '8d-five-whys').chains[0].levels[2].evidence.en = []; });
catches('两种语言写了不同的数', /两种语言的数不一样/, (w) => { fig(w, '8d-fishbone').head.en[2] = 'lot L0904'; });
catches('句子里的数字没有给', /画不完整/, (w) => { delete fig(w, '8d-layer').numbers.rest; });
catches('字太长，压到线上', /放不下/, (w) => { fig(w, '8d-flow').columns[1].nodes[1].text.en = 'Is every root cause proved?'; });
catches('一圈：回到一步不存在的', /退回不存在的一步 9/, (w) => { fig(w, 'payment-loop').back.to = 9; });
catches('一圈：回去的线没写为什么', /没写为什么/, (w) => { fig(w, 'risk-loop').back.text.en = ''; });
catches('一圈：号跳了一个', /号要从 1 排下去/, (w) => { fig(w, 'grey-steps').steps[2].number = 5; });
catches('时间线：时间段指向不存在的点', /没有这两个点/, (w) => { fig(w, 'line-down-clock').spans[1].to = 7; });
catches('时间线：有一段少写一格', /要给每一段写一格/, (w) => { fig(w, 'material-zones').rows[1].cells.pop(); });
catches('泳道图：交给不存在的一步', /没有这两步，或者先后反了/, (w) => { fig(w, 'price-lanes').links[1].to = 9; });
catches('泳道图：中间那一段两头在同一条道', /到另一条道的一步/, (w) => { fig(w, 'price-lanes').gap.from = 3; });
catches('泳道图：拍板的写了两步', /拍板的一步要正好一个/, (w) => { fig(w, 'price-lanes').nodes[0].decides = true; });
catches('泳道图：缺中间那一段', /price-lanes：缺 gap/, (w) => { delete fig(w, 'price-lanes').gap; });
catches('价格的例子没写是编的', /有数字，却没写/, (w) => { delete fig(w, 'price-ways-example').mark; });
catches('通用的样子里写了真的数', /通用的样子里写了数/, (w) => { fig(w, 'price-ways').today = { zh: '今天的价格 18.00', en: 'Today’s price 18.00' }; });
catches('负荷图：改了数量，文字说明没跟着改', /文字说明里没有 47/, (w) => { fig(w, 'load-capacity').weeks[4] = 3900; });
catches('负荷图：上限比正常线低', /上限 30 要比正常线 40 高/, (w) => { fig(w, 'load-capacity').limit = 30; });
catches('负荷图：已经排定的周比图上的还多', /已经排定到第 9 周/, (w) => { fig(w, 'load-capacity').fixed.to = 9; });
catches('三张单子：连到空的一格', /有一格是空的/, (w) => { fig(w, 'three-papers').rows[2].same = [0, 1, 2]; });
catches('图太高，第一屏放不下', /手机上有 .+ 高，最高 560/, (w) => { const d = fig(w, 'scope-boxes'); d.boxes[0].example.zh = d.boxes[0].example.zh.repeat(16); d.boxes[0].example.en = d.boxes[0].example.en.repeat(16); });
catches('一个字放不下框', /放不下/, (w) => { fig(w, 'payment-loop').steps[1].name.en = 'Materialsandcomponents'; fig(w, 'quote-stack').blocks[1].owner.en = 'Manufacturingengineeringdepartmentandothers'; });
catches('核对记录没写对照了什么', /review core\/how-to\/run-mil\.md：要写/, (w) => { w.review['core/how-to/run-mil.md'].against = ''; });

test('只加一个 JSON 就多一张图：照「管好一次变更」那页画的一列流程图，电脑和手机都画得出来', () => {
  const d = json('check/figures/change-control.json'); delete d._; const w = { ...world, figures: [...world.figures, d] }; assert.deepEqual(problems(w), []);
  for (const l of ['zh', 'en']) { const f = KINDS[d.kind](d); assert.match(f.wide(l), /viewBox="0 0 704 /); assert.match(f.small(l), /viewBox="0 0 342 /); assert.equal(f.wide(l).match(/<rect/g).length, 6 + 3); }
});
test('给 AI 读的那份：页上每张图都换成了文字说明，号也还在', () => {
  let n = 0; for (const l of ['zh', 'en']) for (const p of Object.values(world.text[l])) { const list = figures(p); if (!list.length) continue; const t = fs.readFileSync(path.join(WEB, 'dist', p.url.replace(/\/$/, '.md')), 'utf8'); const folded = new Set([...p.md.matchAll(/^>.*data-figure="([\w-]+)"/gm)].map((m) => m[1])); let k = 0; list.forEach((id) => { n++; const plain = 'page' in FIGURES[id] || folded.has(id); assert.ok((plain || t.includes(`**${l === 'zh' ? '图' : 'Figure'} ${++k}** `)) && t.includes(FIGURES[id].alt(l)), `${p.url} ${id}`); }); } // 一页报告和折起来的图不编号
  assert.ok(n >= 14); assert.match(fs.readFileSync(path.join(WEB, 'dist/core/how-to/run-8d.md'), 'utf8'), /\| \(1\) \|/);
});
test('排产那一页的例子和图是同一组数：每周的台数、要的小时', () => {
  const d = world.figures.find((x) => x.id === 'load-capacity'), page = 'hardware/how-to/plan-production.md';
  for (const l of ['zh', 'en']) { const md = world.text[l][page].md, rows = new Map([...md.matchAll(/^> ?\| (\d)[^|]*\| ([\d,]+)[^|]*\| (\d+) \+ (\d+) = (\d+) \|/gm)].map((m) => [+m[1], m.slice(2).map((x) => +x.replace(',', ''))])); assert.equal(rows.size, 5, l);
    d.weeks.forEach((q, i) => { const [units, own, other, sum] = rows.get(i < 4 ? 1 : i + 1); assert.deepEqual([units, own, other, sum], [q, q / d.rate, d.shared, q / d.rate + d.shared], `${l} 第 ${i + 1} 周`); }); for (const v of [d.rate, d.normal, d.limit]) assert.match(md, new RegExp(`(?<!\\d)${v}(?!\\d)`)); }
});
test('实体关系图：两种语言都画得出来，都有文字说明', () => { for (const l of ['zh', 'en']) { assert.ok(!/NaN|undefined/.test(FIGURES.erd.wide(l))); assert.ok(FIGURES.erd.alt(l).length > 100); } });
test('核对标记：写在 review.json 里的才算核对过；哪里都不说有人审过', () => {
  const both = ['zh', 'en'].flatMap((l) => Object.values(world.text[l]).map((p) => [l, p])).filter(([, p]) => fs.existsSync(path.join(WEB, 'dist', p.url.replace(/\/$/, '.md')))); assert.ok(both.length > 200);
  for (const [l, p] of both) { const t = fs.readFileSync(path.join(WEB, 'dist', p.url.replace(/\/$/, '.md')), 'utf8').slice(0, 900), r = world.review[p.src]?.[l]; assert.ok(t.includes(r ? (l === 'zh' ? `AI 对照公开资料核对过，${r.date}` : `Checked by AI against public sources, ${r.date}`) : l === 'zh' ? '还没核对' : 'Not checked yet'), p.url); }
  for (const f of ['llms.txt', 'llms-zh.txt', 'llms-en.txt']) assert.ok(!/maintainer has checked|维护者审过/.test(fs.readFileSync(path.join(WEB, 'dist', f), 'utf8')), f);
});
// 不算错：核对过的页后来改了字。日期留着，在这里提醒（all.mjs 会把「提醒：」开头的行打出来）
for (const [id, r] of Object.entries(world.review)) for (const l of ['zh', 'en']) if (r[l] && world.text[l][id]?.mark !== r[l].mark) console.log(`提醒：${l} ${id} 在 ${r[l].date} 核对以后改过，再核对一次，然后跑 read/approve.py`);
test('谈价那一页的例子算得对：周数 × 每周台数 × 每台差价，中英文同一组数', () => {
  const day = (m, d) => Date.UTC(2027, m - 1, d) / 6048e5, end = day(9, 27), num = (x) => +x.replace(/[^\d.]/g, '');
  for (const l of ['zh', 'en']) { const md = world.text[l]['hardware/how-to/price-review.md'].md, rows = [...md.matchAll(/^> ?\| ([ABC]) [^|]*\| ([^|]*)\| ([^|]*)\|/gm)].map((m) => [m[1], num(m[2]), num(m[3])]);
    assert.deepEqual(rows, [['A', end - day(7, 26)], ['B', end - day(7, 26) - 6000 / 2000], ['C', day(8, 23) - day(7, 26)]].map(([k, w]) => [k, w, Math.round(w * 2000 * (4.6 - 4))]), l); }
});
