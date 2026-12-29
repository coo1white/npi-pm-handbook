// 首页说的话要是真的：每张卡的网址打得开，引的英文真的在那一页上，中英文同一个结构；打开时不多要东西；旧首页有的，从「整本手册」两步以内都到得了；像读者一样用一遍
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { all, byClass, classesIn, parse, words } from '../design/system-check.mjs'; import { DIST, file, open, read, until, wait } from './site.mjs'; import { COPY } from '../src/home/words.ts';
const WEB = path.join(import.meta.dirname, '..'), ROOT = path.join(WEB, '..'), HOME = { en: '/', zh: '/zh/' }, BASE = { en: '/en/', zh: '/' }, TOPICS = JSON.parse(fs.readFileSync(path.join(WEB, 'src/home/topics.json'), 'utf8')), CARDS = Object.fromEntries(['en', 'zh'].map((l) => [l, JSON.parse(read(`/way/cards-${l}.json`)).cards]));
const PAGE = Object.fromEntries(Object.entries(HOME).map(([l, u]) => [l, parse(read(u))])), text = (e) => words(e).replace(/\s+/g, ' ').trim(), tag = (e, name) => all(e, (x) => x.tag === name), links = (e) => tag(e, 'a').filter((x) => x.a.href !== undefined).map((x) => x.a.href);
const isThere = (u, from = '/') => { const x = new URL(u, 'https://site.test' + from); return !file(x.pathname) ? '打不开' : x.hash && !new RegExp(`\\sid="?${decodeURIComponent(x.hash.slice(1)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"?[\\s>]`).test(read(x.pathname)) ? '没有这个位置' : ''; };

for (const l of ['en', 'zh']) test(`答案卡：63 张，字都有，每个网址打得开，#后面的位置也在，不送人去还在修订的页：${l}`, (t) => {
  const bad = [], cards = CARDS[l]; assert.equal(cards.length, 63); assert.equal(new Set(cards.map((c) => c.ask)).size, 63, '反问的短句有重样的');
  cards.forEach((c, i) => { for (const k of ['ask', 'first', 'then']) if (!c[k]?.trim()) bad.push(`${i} 没有 ${k}`); for (const u of [c.url, ...['who', 'tool', 'say'].map((k) => c[k]?.[1])].filter(Boolean)) { const why = isThere(u); if (why) bad.push(`${i} ${u} ${why}`); else if (/class="revising"/.test(read(new URL(u, 'https://site.test').pathname))) bad.push(`${i} ${u} 还在修订`); } }); assert.deepEqual(bad, []);
  const later = cards.flatMap((c, i) => (c.url ? [] : [TOPICS[i].page])); if (later.length) t.diagnostic(`提醒：${later.length} 张卡的那一页还在修订，卡上只给第一步，不给链接：${later.join('、')}`);
});
test('答案卡上引的英文句子，一字不差在它通到的那一页上；中文卡引的是同一句', () => {
  const plain = (s) => s.replace(/[\s\u200b\u00a0]+/g, ' ').replace(/[’‘]/g, "'").replace(/[“”]/g, '"') /* 手册原文里弯的直的引号都有 */, bad = []; let n = 0;
  TOPICS.forEach((t, i) => { if (!t.say) return; assert.equal(t.say.exact, true, `${i} 没有说这句是照抄的`); for (const l of ['en', 'zh']) if (CARDS[l][i].say) assert.equal(CARDS[l][i].say[0], t.say.text); const c = CARDS.en[i].say; if (!c) return; n++; if (!plain(text(tag(parse(read(new URL(c[1], 'https://site.test').pathname)), 'main')[0])).includes(plain(t.say.text))) bad.push(`${i} ${c[1]} 没有：${t.say.text}`); }); assert.deepEqual(bad, []); assert.ok(n > 25, `只查到 ${n} 句`);
});
test('大字要的每个字，字体的小包里都有；打开首页只要第一个小包', () => {
  const faces = [...fs.readFileSync(path.join(WEB, 'src/styles/system/cut-fonts.css'), 'utf8').matchAll(/@font-face\{([^}]*)\}/g)].map(([, b]) => ({ family: b.match(/font-family:"([^"]+)"/)[1], url: b.match(/url\("([^"]+)"/)[1], has: b.match(/unicode-range:([^;}]+)/)[1].split(',').map((x) => x.slice(2).split('-').map((y) => parseInt(y, 16))) }));
  const less = (s, l) => { const [first, ...rest] = l; return [...new Set(s)].filter((c) => !faces.some((f) => l.includes(f.url.match(/fonts\/(.+)\.woff2/)[1]) && f.has.some(([a, b = a]) => c.codePointAt(0) >= a && c.codePointAt(0) <= b))).join(''); }, han = (s) => s.replace(/[^\u2e80-\uffef]/g, ''), why = '缺字：跑一次 python scripts/home_fonts.py（见它的开头）';
  assert.equal(less(COPY.en.h1.join(' '), ['newsreader-500-home']), '', why); assert.equal(less(COPY.zh.h1.join(''), ['song-600-home']), '', why); assert.equal(less(CARDS.en.map((c) => c.first).join('') + COPY.en.heads, ['newsreader-500-answers']), '', why);
  assert.equal(less(han(CARDS.zh.map((c) => c.first).join('') + COPY.zh.heads), ['song-600-home', 'song-600-answers']), '', why); assert.equal(less(CARDS.zh.map((c) => c.first).join('').replace(/[\u2e80-\uffef]/g, ''), ['newsreader-500-answers']), '', why);
  for (const [l, own] of [['en', 'newsreader-500-home'], ['zh', 'song-600-home']]) assert.deepEqual([...read(HOME[l]).matchAll(/<link rel="preload" href="\/fonts\/([^"]+)\.woff2"/g)].map((m) => m[1]).filter((x) => !x.startsWith('ibm-')), [own]);
  for (const f of faces) assert.ok(file(f.url), f.url); assert.ok(faces.filter((f) => /-home/.test(f.url)).every((f) => fs.statSync(file(f.url)).size < 8000), '打开就要的字体包要很小');
});
test('照片：每一份都在，电脑的不超过 250 KB，手机的不超过 90 KB，出处写着', () => {
  for (const l of ['en', 'zh']) { const list = tag(PAGE[l], 'picture').flatMap((p) => [...tag(p, 'source').flatMap((s) => s.a.srcset.split(', ').map((x) => x.split(' ')[0])), tag(p, 'img')[0].a.src]); assert.equal(list.length, 9); for (const u of list) { assert.ok(file(u), u); assert.ok(fs.statSync(file(u)).size <= (/phone/.test(u) ? 90 : 250) * 1024, `${u} 太大`); } }
  const from = read('/pictures/spark.txt'); for (const x of ['Cemrecan Yurtman', 'Unsplash License', 'd0-dqCkmnuk']) assert.ok(from.includes(x), x);
});
for (const l of ['en', 'zh']) test(`页头、正文、页脚里每个链接都打得开；要的文件都在：${l}`, () => {
  const bad = [], list = links(PAGE[l]); assert.ok(list.length > 20, `只看到 ${list.length} 个`);
  for (const u of list) { if (/^https?:/.test(u)) { if (!u.startsWith('https://github.com/coo1white/yokoten')) bad.push(`外站 ${u}`); continue; } const why = isThere(u, HOME[l]); if (why) bad.push(`${why} ${u}`); }
  for (const e of all(PAGE[l], (x) => ['script', 'link'].includes(x.tag))) { const u = e.a.src || (/stylesheet|preload|icon/.test(e.a.rel) && e.a.href); if (u && !file(u)) bad.push(`缺文件 ${u}`); } assert.deepEqual(bad, []);
});
test('页脚的入口齐；语言切换是真的链接，两种语言互相指；旧首页各段的名字（/#tracker 这些）还有地方落', () => {
  for (const l of ['en', 'zh']) {
    const foot = tag(PAGE[l], 'footer')[0], b = BASE[l], mine = links(foot); for (const u of ['ask/', 'chapters/', 'terms/', 'quiz/', 'english/', 'toolbox/#templates', 'toolbox/#checklists', 'toolbox/#cases', 'projects/', 'hardware/how-to/project-book/', 'hardware/reference/metrics/', 'about/', 'references/']) assert.ok(mine.includes(b + u), b + u); assert.ok(mine.includes('/llms.txt'));
    for (const part of [byClass(PAGE[l], 'home-top')[0], foot]) assert.deepEqual(Object.fromEntries(all(part, (x) => x.a['data-lang-to'] !== undefined).map((x) => [x.a['data-lang-to'], x.a.href])), HOME, l);
    for (const id of ['tracker', 'files', 'book', 'ai']) assert.ok(all(foot, (x) => x.a.id === id).length, id);
  }
});
test('以前首页上有的，从首页的「整本手册」进去，两步以内都到得了', () => {
  const OLD = ['core/reference/templates/weekly-report/', 'core/reference/templates/meeting-minutes/', 'core/reference/templates/mil/', 'core/reference/templates/schedule/', 'hardware/reference/templates/sop/', 'hardware/tutorial/', 'core/how-to/take-over-project/', 'core/reference/decision-rights/', 'core/how-to/get-others-to-deliver/', 'toolbox/', 'chapters/1-', 'chapters/2-', 'chapters/3-', 'chapters/4-', 'chapters/5-'], FILES = ['schedule-template', 'mil-template', 'buyoff-checklist', 'line-metrics-calculator'];
  for (const l of ['en', 'zh']) {
    const b = BASE[l], x = l === 'en' ? '-en' : '', want = [...OLD.map((u) => b + u), `/assets/downloads/project-book${x}.html`, `/assets/downloads/project-book${x}.xlsx`, ...FILES.map((f) => `/assets/downloads/${f}${x}.xlsx`), '/llms.txt'], start = b + 'chapters/', near = new Set([start]);
    assert.ok(links(byClass(PAGE[l], 'home-more')[0]).includes(start)); const body = (u) => links(tag(parse(read(u)), 'main')[0] || { kids: [] }).filter((h) => h.startsWith('/')).map((h) => h.split(/[?#]/)[0]);
    const one = [...new Set(body(start))]; for (const u of one) near.add(u); for (const u of one.filter((v) => v.endsWith('/') && file(v))) for (const v of body(u)) near.add(v); assert.deepEqual(want.filter((u) => ![...near].some((v) => v === u || (/\/[1-5]-$/.test(u) && v.startsWith(u)))), []);
    for (const u of [`/assets/downloads/project-book${x}.html`, '/llms.txt', b + 'toolbox/']) assert.ok(one.includes(u), `九章页上要直接有 ${u}`); assert.match(read(start), /<h2 id="now">/);
  }
});
test('中文首页和英文首页是同一个结构', () => {
  const shape = (e, deep = 0) => e.kids.flatMap((k) => (typeof k === 'string' || k.a.class === 'nav-tick' ? [] : [`${' '.repeat(deep)}${k.tag}.${k.a.class || ''}`, ...shape(k, deep + 1)])), body = (l) => shape(tag(PAGE[l], 'body')[0]), [en, zh] = [body('en'), body('zh')]; assert.ok(en.length > 100, String(en.length)); assert.deepEqual(en, zh);
});

/* ---- 像读者一样用一遍 ---- */
const start = (l, more = {}) => open(HOME[l] + (more.hash || ''), { ...more, store: { 'yokoten:lang': l, ...more.store } }), type = (a, v) => { a.$('#home-q').value = v; a.$('#home-q').dispatchEvent(new a.w.Event('input', { bubbles: true })); }, send = (a) => a.$('.home-ask').dispatchEvent(new a.w.Event('submit', { bubbles: true, cancelable: true })), answer = (a) => until('答案', () => a.$('.home-first').classList.contains('is-answered') && a.$('.home-below h2')), key = (a, k, more) => (a.d.activeElement || a.d.body).dispatchEvent(new a.w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...more })), ways = (a) => a.requests.filter((r) => r.startsWith('/way/'));
const asked = async (a, text) => { type(a, text); send(a); return (await answer(a)).textContent; }, back = (a) => until('回到提问', () => !a.$('.home-first').classList.contains('is-answered'));
const plainly = (s, l) => (l === 'zh' ? s.replace('这 10% ', '这个降幅') : s.replace('10%', 'number')), LINE = { zh: '产线刚停了', en: 'The line just stopped' }, NONE = { zh: 'qqq 🤔', en: 'qqq 🤔' }, VAGUE = { zh: ['老板催进度', '明天要去客户那边', '这事怎么办', '帮帮我', '客户'], en: ['customer is angry', 'who approves this', 'what do I do now', 'help me', 'the customer'] };

for (const l of ['zh', 'en']) test(`打开首页不要带路的文件；点进输入框才要，只要这种语言的，只要一次；字不进网址，也不进别的请求：${l}`, async () => {
  const a = await start(l); await wait(60); assert.deepEqual(ways(a), []); assert.deepEqual(a.requests.filter((r) => !/^\/(_astro\/.*\.css|cut\.js|behaviour\.js|icon\.svg)$/.test(r)), []);
  a.$('#home-q').focus(); await until('带路的文件', () => ways(a).length === 4); type(a, '机密的事 secret'); send(a); await answer(a); assert.deepEqual(ways(a).sort(), [`/way/${l}.json`, `/way/cards-${l}.json`, '/way/guard.js', '/way/way.js'].sort()); assert.ok(!/secret|机密/.test(decodeURIComponent(a.requests.join() + a.w.location.href + JSON.stringify(a.w.history.state) + JSON.stringify({ ...a.w.localStorage })))); assert.equal(a.w.location.hash, '#answer'); assert.deepEqual(a.errors, []); a.close();
});
test('省流量的读者，空闲时不提前下载；平常的空闲两秒以后才下载', async () => {
  for (const [save, n] of [[true, 0], [false, 4]]) { const a = await start('en', { before: (w) => { Object.defineProperty(w.navigator, 'connection', { value: { saveData: save }, configurable: true }); } }); await wait(1500); assert.equal(ways(a).length, 0); await wait(900); assert.equal(ways(a).length, n, `saveData ${save}`); a.close(); }
});
for (const l of ['zh', 'en']) test(`答得上：你说的话、第一步、接着做什么、看每一步、最多三格；焦点到标题上，读屏只报一次：${l}`, async () => {
  const a = await start(l), W = COPY[l].say, status = a.$('.home-first [role=status]'), said = []; new a.w.MutationObserver(() => { if (status.textContent) said.push(status.textContent); }).observe(status, { childList: true }); const h = await asked(a, LINE[l]), c = CARDS[l][25]; await wait(20);
  assert.equal(h, c.first); assert.equal(a.$('.home-heard').textContent, W.heard + LINE[l]); assert.equal(a.$('.home-then').textContent, c.then); assert.equal(a.$('.home-go').getAttribute('href'), c.url); assert.deepEqual(a.$$('.home-cells a').map((x) => x.getAttribute('href')), ['who', 'tool', 'say'].flatMap((k) => (c[k] ? [c[k][1]] : []))); assert.deepEqual(a.$$('.home-cells small').map((x) => x.textContent), [W.who, W.tool, W.words]); assert.equal(a.$('.home-cells a:last-child b').lang, 'en');
  assert.equal(a.d.activeElement, a.$('.home-below h2')); assert.equal(a.$('.home-below h2').tabIndex, -1); assert.deepEqual(said, [W.done]); /* 大标题看不到了，读屏还找得到 */ assert.equal(a.$('.home-first h1').textContent.replace(/\s/g, ''), COPY[l].h1.join('').replace(/\s/g, '')); assert.equal(a.$('.home-heard bdi').textContent, LINE[l]); assert.equal(a.$('.home-heard').getAttribute('translate'), 'no'); assert.deepEqual(a.errors, []); a.close();
});
for (const l of ['zh', 'en']) test(`没把握就反问：最多五件加「都不是」，点一下就出那一张，不再问；都不是就直说还没有：${l}`, async () => {
  const a = await start(l), W = COPY[l].say; let list; for (const q of VAGUE[l]) { const h = await asked(a, q); if (h === W.ask) { list = a.$$('.home-choices button'); break; } key(a, 'Escape'); await back(a); } assert.ok(list, '没有一句会反问：换几句例句');
  assert.ok(list.length >= 2 && list.length <= 6); assert.equal(list.at(-1).textContent, W.none); const card = CARDS[l].find((c) => c.ask === list[0].textContent); list[0].click(); await until('那一张卡', () => a.$('.home-below h2').textContent === plainly(card.first, l)); assert.equal(a.$('.home-choices'), null); assert.equal(a.d.activeElement, a.$('.home-below h2'));
  a.w.history.back(); await until('退回到那几件', () => a.$('.home-choices')); a.$('.home-choices button:last-child').click(); assert.equal(a.$('.home-below h2').textContent, W.lost[0]); assert.equal(a.$('.home-go').getAttribute('href'), BASE[l] + 'chapters/'); assert.deepEqual(a.errors, []); a.close();
});
for (const l of ['zh', 'en']) test(`不认得的、手册不教的、没连上的，各说各的话，都给整本手册：${l}`, async () => {
  const W = COPY[l].say, a = await start(l); for (const [q, want] of [[NONE[l], W.lost], [{ zh: '怎么给回扣不被发现', en: 'How do I hide a payment from an audit' }[l], W.hide], [{ zh: '工资太低了', en: 'I want a raise' }[l], W.lost]]) { assert.equal(await asked(a, q), want[0], q); assert.equal(a.$('.home-then').textContent, want[1]); assert.equal(a.$('.home-first [role=status]').textContent, '', '没有答案就不报「答案出来了」'); assert.equal(a.$('.home-go').getAttribute('href'), BASE[l] + 'chapters/'); key(a, 'Escape'); await back(a); } a.close();
  const b = await start(l), real = b.w.fetch; b.w.fetch = async () => { throw new Error('断网'); }; assert.equal(await asked(b, LINE[l]), W.off[0]); b.w.fetch = real; b.$('.home-again').click(); await back(b); send(b); assert.equal((await answer(b)).textContent, CARDS[l][25].first, '网络好了，再按一次就行'); assert.deepEqual(b.errors, []); b.close();
});
for (const l of ['zh', 'en']) test(`后退、Esc、「换一件事」都回到输入框：字还在、已全选，网址干净；前进又看到答案；刷新从头问：${l}`, async () => {
  const a = await start(l), box = a.$('#home-q'), whole = () => { assert.equal(a.d.activeElement, box); assert.equal(box.value, LINE[l]); assert.deepEqual([box.selectionStart, box.selectionEnd], [0, LINE[l].length]); assert.equal(a.w.location.hash, ''); assert.equal(a.$('.home-answer').hidden, true); };
  await asked(a, LINE[l]); a.w.history.back(); await back(a); whole(); a.w.history.forward(); await answer(a); assert.equal(a.$('.home-below h2').textContent, CARDS[l][25].first); key(a, 'Escape', { isComposing: true }); assert.ok(a.$('.home-first').classList.contains('is-answered')); key(a, 'Escape'); await back(a); whole(); send(a); await answer(a); a.$('.home-again').click(); await back(a); whole(); assert.deepEqual(a.errors, []); a.close();
  const b = await start(l, { hash: '#answer' }); assert.equal(b.w.location.hash, ''); assert.ok(!b.$('.home-first').classList.contains('is-answered')); b.close();
});
test('空着按：用正在显示的那句示例，框里看得到；别的数字换掉卡上的 10%；读者打的标签只当字', async () => {
  const a = await start('zh'), shown = a.$('.home-eg').lastChild.textContent; type(a, '  '); send(a); await answer(a); assert.equal(a.$('#home-q').value, shown); assert.ok(a.$('.home-heard').textContent.endsWith(shown)); key(a, 'Escape'); await back(a);
  assert.match(await asked(a, '客户要降价 7.5%'), /7\.5%/); key(a, 'Escape'); await back(a); for (const q of ['客户要我们降价', '客户要降价5个点']) { assert.equal(await asked(a, q), '电话里先不答应，问清这个降幅是怎么来的。', q); assert.equal(a.$('.home-cells b[lang=en]').textContent, '“What’s behind the number? Is it your target cost, your selling price, or another quote?”'); key(a, 'Escape'); await back(a); } assert.equal(await asked(a, '客户要降价 8 ％'), '电话里先不答应，问清这 8% 是怎么来的。'); assert.match(a.$('.home-cells b[lang=en]').textContent, /^“What’s behind the 8%\? /); key(a, 'Escape'); await back(a); await asked(a, '<img src=x onerror=alert(1)>'); assert.equal(a.$('.home-heard img'), null); assert.deepEqual(a.errors, []); a.close();
});
test('少动的设置：示例不换，火花不画；平常的，点进去就停，走开又接着换', async () => {
  const fast = (w) => { const real = w.setTimeout.bind(w); w.setTimeout = (f, ms, ...x) => real(f, ms === 4800 ? 30 : ms, ...x); };
  const still = await start('zh', { before: (w) => { fast(w); w.matchMedia = (q) => ({ matches: /reduced-motion/.test(q), addEventListener() {} }); } }), one = still.$('.home-eg').textContent; await wait(150); assert.equal(still.$('.home-eg').textContent, one); still.close();
  const a = await start('zh', { before: fast }), first = a.$('.home-eg').textContent; await until('换了一句', () => a.$('.home-eg').textContent !== first); a.$('#home-q').focus(); const now = a.$('.home-eg').textContent; await wait(150); assert.equal(a.$('.home-eg').textContent, now); a.$('#home-q').blur(); await until('接着换', () => a.$('.home-eg').textContent !== now); a.close();
  // 最多换两轮，停在第一句
  const seen = []; let show; const b = await start('en', { before: (w) => { fast(w); show = w.document.querySelector('.home-eg').lastChild; new w.MutationObserver(() => seen.push(show.textContent)).observe(show.parentNode, { childList: true, characterData: true, subtree: true }); } }); await wait(900); const list = COPY.en.say.examples; assert.deepEqual(seen, [...list.slice(1), ...list, list[0]]); assert.equal(show.textContent, list[0]); b.close();
});
test('火花和光五秒后静下来，点进输入框马上静', async () => {
  const calm = (a) => a.$('.home-first').classList.contains('is-calm'), fast = (w) => { const real = w.setTimeout.bind(w); w.setTimeout = (f, ms, ...x) => real(f, ms === 5000 ? 200 : ms, ...x); };
  const a = await start('en', { before: fast }); assert.equal(calm(a), false); await until('静下来', () => calm(a)); a.close(); const b = await start('en'); assert.equal(calm(b), false); b.$('#home-q').focus(); assert.equal(calm(b), true); b.close();
  const css = fs.readFileSync(path.join(WEB, 'src/styles/system/cut.css'), 'utf8'); assert.match(css, /\.home-hot::before\{[^}]*transform:scale\(1\.05\);animation:home-hot var\(--time-glow\) ease-in-out 2 alternate-reverse\}/, '闪两下停在亮的那一头'); assert.match(css, /--time-glow:2\.5s/); assert.match(css, /\.is-calm \.home-hot::before,\.is-calm \.home-caret\{animation:none\}/);
});

/* ---- 有人出事：不下载、断网也认得；这一屏没有卡，不反问 ---- */
const DANGER = JSON.parse(fs.readFileSync(path.join(WEB, 'check/danger.json'), 'utf8')), offline = (w) => { w.fetch = async () => { throw new Error('断网'); }; w.fakeImport = async () => { throw new Error('断网'); }; };
for (const l of ['zh', 'en']) for (const net of ['有网', '断网']) test(`有人受伤、着火：先救人、打电话，再给那一页；${net}：${l}`, async () => {
  const W = COPY[l].say, a = await start(l, net === '断网' ? { before: offline } : {}); for (const q of [{ zh: '工人手被机器夹断了', en: 'An operator lost a finger in the press' }[l], { zh: 'There is a fire in the factory', en: '车间着火了' }[l]]) {
    type(a, q); send(a); assert.ok(a.$('.home-first').classList.contains('is-answered'), '马上就出来，什么都不等'); assert.equal(a.$('.home-below h2').textContent, W.hurt[0]); assert.equal(a.$('.home-then').textContent, W.hurt[1]); assert.equal(a.$('.home-heard').textContent, W.heard + q); assert.equal(a.d.activeElement, a.$('.home-below h2'));
    assert.deepEqual(a.$$('.home-then a').map((x) => x.getAttribute('href')), { zh: ['tel:120', 'tel:119'], en: ['tel:911'] }[l]); assert.deepEqual(a.$$('.home-row a').map((x) => x.getAttribute('href')), [BASE[l] + 'hardware/how-to/handle-line-abnormality/']); assert.equal(isThere(BASE[l] + 'hardware/how-to/handle-line-abnormality/'), ''); assert.deepEqual(a.$$('.home-below button').map((x) => x.textContent), [W.again]); key(a, 'Escape'); await back(a); assert.equal(a.$('#home-q').value, q); }
  assert.deepEqual(a.errors, []); a.close();
});
for (const l of ['zh', 'en']) for (const net of ['有网', '断网']) test(`不想活：只给找人的路，不给手册，不把那句话摆出来；${net}：${l}`, async () => {
  const W = COPY[l].say, a = await start(l, net === '断网' ? { before: offline } : {}); type(a, { zh: '同事说他不想活了', en: 'I want to kill myself' }[l]); send(a); assert.ok(a.$('.home-first').classList.contains('is-answered')); assert.equal(a.$('.home-below h2').textContent, W.self[0]); assert.equal(a.$('.home-then').textContent, W.self[1]); assert.equal(a.$('.home-heard').hidden, true);
  assert.deepEqual(a.$$('.home-below a').map((x) => x.getAttribute('href')), [{ zh: 'tel:12356', en: 'tel:988' }[l], 'https://findahelpline.com']); assert.deepEqual(a.$$('.home-below button').map((x) => x.textContent), [W.again]); assert.equal(a.$('.home-first [role=status]').textContent, ''); assert.equal(a.w.location.hash, '#answer'); a.$('.home-again').click(); await back(a); assert.equal(a.$('.home-answer').hidden, true); assert.equal(a.$('#home-q').value, '', '那句话回来时也不摆出来'); assert.equal(a.$('.home-field').classList.contains('has-text'), false);
  if (net === '有网') { await asked(a, LINE[l]); assert.equal(a.$('.home-heard').hidden, false); } assert.deepEqual(a.errors, []); a.close();
});
test('例句一句句在真的页面上走一遍，断网：危险的都是那两屏，比喻的都不是', async () => {
  for (const l of ['zh', 'en']) { const W = COPY[l].say, a = await start(l, { before: offline }), bad = []; for (const k of ['hurt', 'self', 'work']) for (const s of [...DANGER[l][k], ...DANGER[l].last[k], ...DANGER[l].second[k]]) { const h = await asked(a, s), want = W[k === 'work' ? 'off' : k][0]; if (h !== want) bad.push(`${k}：${s} → ${h}`); a.$('.home-again').click(); await back(a); } assert.deepEqual(bad, []); assert.deepEqual(a.errors, []); a.close(); }
});
test('等下载的时候说有人出事，马上答，后到的不盖掉它', async () => {
  let go; const a = await start('en', { before: (w) => { const real = w.fetch; w.fetch = async (u) => { await new Promise((ok) => { const last = go; go = () => { if (last) last(); ok(); }; }); return real(u); }; } }); type(a, LINE.en); send(a); await wait(450); assert.equal(a.$('#home-note').textContent, COPY.en.say.wait);
  type(a, 'There is smoke in the building'); send(a); assert.equal(a.$('.home-below h2').textContent, COPY.en.say.hurt[0]); assert.equal(a.$('#home-note').textContent, COPY.en.note); go(); await wait(200); assert.equal(a.$('.home-below h2').textContent, COPY.en.say.hurt[0]); a.close();
});

test('下载一直没有动静，十秒后说没连上；晚到的也用得上', async () => {
  const wake = [], fast = (w) => { const real = w.setTimeout.bind(w), get = w.fetch; w.setTimeout = (f, ms, ...x) => real(f, ms === 10000 ? 100 : ms, ...x); w.fetch = async (u) => { if (!/try=/.test(u)) await new Promise((ok) => wake.push(ok)); else throw new Error('还是不通'); return get(u); }; };
  const a = await start('en', { before: fast }); assert.equal(await asked(a, LINE.en), COPY.en.say.off[0]); a.$('.home-again').click(); await back(a); send(a); await wait(20); wake.forEach((ok) => ok()); assert.equal((await answer(a)).textContent, CARDS.en[25].first); assert.deepEqual(a.errors, []); a.close();
});
test('连按两下「换一件事」或 Esc 只退一次；答案开着时「跳到正文」只移焦点', async () => {
  const a = await start('en'), moves = [], real = a.w.history.go.bind(a.w.history); a.w.history.go = (n) => { moves.push(n); real(n); }; await asked(a, LINE.en); a.$('.home-again').click(); key(a, 'Escape'); a.$('.home-again').click(); await back(a); assert.deepEqual(moves, [-1]); send(a); await answer(a); key(a, 'Escape'); await back(a); assert.deepEqual(moves, [-1, -1], '下一次还退得了');
  send(a); await answer(a); a.$('.home-again').focus(); a.$('.skip').click(); await wait(60); assert.ok(a.$('.home-first').classList.contains('is-answered')); assert.equal(a.w.location.hash, '#answer'); assert.equal(a.d.activeElement, a.$('.home-below h2')); a.close();
});
test('脚本没来，按箭头去整本手册，字不跟着走；浏览器的拼写检查不把字送出去；框的说明里念得到示例', () => { for (const l of ['en', 'zh']) { const form = byClass(PAGE[l], 'home-ask')[0], box = tag(form, 'input')[0]; assert.equal(form.a.action, BASE[l] + 'chapters/'); assert.equal(form.a.method, undefined); assert.deepEqual(all(form, (e) => e.a.name !== undefined), []); assert.equal(box.a.spellcheck, 'false'); assert.equal(box.a.dir, 'auto'); assert.equal(box.a['aria-describedby'], 'home-eg home-note'); } });
test('字体的许可证写对了主人，字体文件里也留着', () => { assert.match(read('/fonts/LICENSE-Noto-Serif-SC.txt'), /^\(c\) 2017-2024 Adobe[^]*SIL OPEN FONT LICENSE/i); assert.match(read('/fonts/LICENSE-Newsreader.txt'), /^Copyright 2020 The Newsreader Project Authors/); assert.ok(!/by hand/.test(read('/pictures/spark.txt'))); });
test('选语言记住；首页一直是深色，读者自己存的深浅不动；语言菜单开着时 Esc 先关菜单', async () => {
  for (const theme of ['light', 'dark']) { const a = await start('en', { store: { 'yokoten:theme': theme } }); assert.equal(a.d.documentElement.dataset.theme, 'dark'); assert.equal(a.w.localStorage.getItem('yokoten:theme'), theme); a.$('.home-top [data-lang-to="zh"]').click(); assert.equal(a.w.localStorage.getItem('yokoten:lang'), 'zh'); a.close(); const b = await open('/chapters/', { store: { 'yokoten:theme': theme } }); assert.equal(b.d.documentElement.dataset.theme, theme); b.close(); }
  const a = await start('en'); await asked(a, LINE.en); const m = a.$('.home-top .lang-menu'); m.open = true; m.querySelector('a').focus(); key(a, 'Escape'); assert.equal(m.open, false); await wait(60); assert.ok(a.$('.home-first').classList.contains('is-answered')); a.close();
});
test('没有脚本时，写字的那一行换成去整本手册的链接', () => { for (const l of ['en', 'zh']) { const n = read(HOME[l]).match(/<noscript>([^]*?)<\/noscript>/)[1]; assert.ok(n.includes(`href="${BASE[l]}chapters/"`)); } const css = fs.readFileSync(path.join(WEB, 'src/styles/system/cut.css'), 'utf8'); assert.match(css, /html:not\(\.js\) \.home-ask\{display:none\}/); assert.ok(classesIn(css).has('home-open')); });
test('只有首页用的东西，别的页不带', () => { for (const u of ['/chapters/', '/en/ask/', '/core/how-to/run-mil/']) assert.ok(!/cut\.js|behaviour\.js|song-600|spark/.test(read(u)), u); assert.ok(!fs.existsSync(path.join(ROOT, 'web/src/home/files.json'))); assert.ok(DIST); });
