// 像读者一样点：搜索、问手册、深浅色、换语言、先选再看、复制整页、流程图、做题、开口练
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { rules } from '../design/tokens.mjs'; import { DIST, ORIGIN, PLACES, READY, STATES, data, file, isOff, open, pages, read, realMermaid, stateAt, tax, until, wait, written } from './site.mjs';
// 首页是新样子，别的页是旧样子：页头、菜单、搜索框各有两份，两份都要点。NEW、OLD 是每种样子拿来试的页
const NEW = { zh: '/zh/', en: '/' }, OLD = { zh: '/chapters/', en: '/en/chapters/' }, LOOKS = [NEW, OLD];
const type = (a, el, v) => { el.value = v; el.dispatchEvent(new a.w.Event('input', { bubbles: true })); };

for (const [url, extra] of [['/', ['/behaviour.js']], ['/zh/', ['/behaviour.js']], ['/chapters/', []], ['/en/chapters/', []], ['/core/how-to/run-mil/', []], ['/en/toolbox/', []], ['/quiz/', ['/assets/quiz.js', '/quiz/questions.json']], ['/scenes/no-capacity/', ['/say.js']], ['/nope/', []]])
  test(`打开 ${url}：不请求外站，只下载这一页用得到的`, async () => {
    const a = await open(url, { store: { 'yokoten:lang': 'en' } }); await wait(40);
    assert.deepEqual(a.errors, []); assert.deepEqual(a.requests.filter((r) => !/^\/(_astro\/.*\.css|app\.js|icon\.svg)$/.test(r)).sort(), extra.sort()); a.close();
  });
test('第一个链接能跳过菜单，落在正文上', async () => { for (const u of ['/', '/zh/', '/chapters/', '/quiz/', '/en/terms/', '/nope/']) { const a = await open(u), s = a.$('a[href]'); assert.ok(s.classList.contains('skip')); assert.equal(a.$(s.getAttribute('href')).tagName, 'MAIN'); a.close(); } });
test('深浅色：点一下就换，下次还记得；首页页头和菜单里的两个按钮说的是同一件事', async () => {
  for (const [u, button] of [[OLD.zh, '.top [data-theme-toggle]'], [NEW.zh, '.site-head .theme'], [NEW.zh, '.drawer .theme']]) {
    const a = await open(u); assert.equal(a.d.documentElement.dataset.theme, 'light'); a.$(button).click();
    assert.equal(a.d.documentElement.dataset.theme, 'dark', button); assert.equal(a.w.localStorage.getItem('yokoten:theme'), 'dark'); if (u === NEW.zh) assert.deepEqual(a.$$('.theme').map((b) => b.getAttribute('aria-pressed')), ['true', 'true']); assert.deepEqual(a.errors, []); a.close();
    const b = await open(u, { store: { 'yokoten:theme': 'dark' } }); assert.equal(b.d.documentElement.dataset.theme, 'dark'); b.close();
  }
});
test('换语言：指到同一页的译文；浏览器是另一种语言时提一句，关掉就不再提', async () => {
  const a = await open('/core/how-to/run-mil/', { language: 'en-US' }); assert.equal(a.$('.top [data-lang-to="en"]').getAttribute('href'), '/en/core/how-to/run-mil/'); assert.equal(a.$('[data-lb]').hidden, false); a.$('[data-lb-x]').click(); assert.equal(a.$('[data-lb]').hidden, true); a.close();
  const b = await open('/core/how-to/run-mil/', { language: 'en-US', store: { 'yokoten:lang': 'zh' } }); assert.equal(b.$('[data-lb]').hidden, true); b.close();
});
test('语言菜单：两种语言都列着，现在这种亮着；选了就记住，下次不会被带去另一种', async () => {
  for (const [u, head, to] of [[NEW.zh, '.site-head', NEW], [OLD.zh, '.top', OLD]]) {
    const a = await open(u), l = a.$$(`${head} .lang-menu [data-lang-to]`); assert.deepEqual(l.map((x) => x.dataset.langTo).sort(), ['en', 'zh'], u); assert.equal(l.find((x) => x.dataset.langTo === 'en').getAttribute('href'), to.en); assert.deepEqual(l.filter((x) => x.getAttribute('aria-current')).map((x) => x.dataset.langTo), ['zh'], u);
    l.find((x) => x.dataset.langTo === 'en').click(); assert.equal(a.w.localStorage.getItem('yokoten:lang'), 'en'); assert.deepEqual(a.errors, []); a.close();
  }
});
test('旧名字下存过的设置：打开页面就搬到新名字下；新名字下已经有的不盖掉，别的不动', async () => {
  const a = await open('/core/how-to/run-mil/', { language: 'en-US', store: { 'loopbook:theme': 'dark', 'loopbook:lang': 'zh', 'loopbook:say:no-reply': '写了一半的回答', 'loopbook:whisper': '1', 'yokoten:whisper': '0', 'npi-pm-handbook:quiz:v1': '{}' } });
  assert.deepEqual({ ...a.w.localStorage }, { 'yokoten:theme': 'dark', 'yokoten:lang': 'zh', 'yokoten:say:no-reply': '写了一半的回答', 'yokoten:whisper': '0', 'npi-pm-handbook:quiz:v1': '{}' });
  assert.equal(a.d.documentElement.dataset.theme, 'dark'); assert.equal(a.$('[data-lb]').hidden, true); assert.deepEqual(a.errors, []); a.close(); // 搬完当场就用上：深色，也不再问语言
  const b = await open('/scenes/no-reply/', { store: { 'loopbook:say:no-reply': '写了一半的回答' } }); assert.equal(b.$('#say-text').value, '写了一半的回答'); b.close();
});
test('旧名字的设置在每一页都会搬；浏览器不让存东西时也不出错', async () => {
  assert.deepEqual(pages().filter(([, h]) => !h.includes("o='loopbook:'")).map(([u]) => u), []);
  for (const { zh } of LOOKS) { const a = await open(zh, { before: (w) => { Object.defineProperty(w, 'localStorage', { get() { throw new Error('禁用了'); } }); } }); assert.deepEqual(a.errors, []); a.close(); }
});
test('做题页：旧网址的 #锚点不在会重画的那一块里', async () => { for (const [u, id] of [['/quiz/', '_1'], ['/en/quiz/', 'online-quiz-and-review']]) { const a = await open(u), e = a.d.getElementById(id); assert.ok(e && !a.$('#quiz-app').contains(e), u); a.close(); } });
test('手机菜单能打开和关上', async () => { const a = await open('/en/chapters/7-scope-schedule-cost/'); a.$('[data-menu]').click(); assert.ok(a.$('#menu').open); a.$('#menu [data-close]').click(); assert.ok(!a.$('#menu').open); a.close(); });
test('首页的手机菜单能打开和关上；从菜单里开搜索，菜单自己收起来；九章都在菜单里', async () => {
  for (const u of Object.values(NEW)) { const a = await open(u), menu = a.$('dialog.drawer'); a.$('.open-menu').click(); assert.ok(menu.open); a.$('.drawer-head button').click(); assert.ok(!menu.open); a.$('.open-menu').click(); a.$('.drawer-places button').click(); assert.ok(a.$('#sr').open && !menu.open); a.$('.search-box button').click(); assert.ok(!a.$('#sr').open); assert.equal(menu.querySelectorAll('a[href*="/chapters/"] .n').length, 9); assert.deepEqual(a.errors, []); a.close(); }
});

const answers = (a) => a.$$('.case').filter((x) => x.classList.contains('is-open')).map((x) => x.id), narrow = (w) => { w.matchMedia = (q) => ({ matches: /max-width:\s*767px/.test(q), addEventListener() {} }); w.scrollBy = () => {}; }, lineOf = (a, id) => a.$(`#${id} .case-line`);
test('首页：点一句刚听到的话，只开它的答案，网址跟着变；用网址进来就开那一句', async () => {
  for (const u of Object.values(NEW)) {
    const a = await open(u, { before: (w) => { w.scrollBy = () => {}; }, store: { 'yokoten:lang': 'en' } }), all = a.$$('.case'); assert.ok(all.length > 5); assert.deepEqual(answers(a), [all[0].id], '电脑上第一句先开着');
    for (const id of ['price-cut', 'not-paid', 'not-paid']) { lineOf(a, id).click(); assert.deepEqual(answers(a), [id], '电脑上再点一下也不收起'); assert.equal(a.w.location.hash, '#' + id); assert.deepEqual(a.$$('.case-line[aria-expanded=true]').map((x) => x.getAttribute('aria-controls')), [`${id}-answer`]); }
    assert.deepEqual(a.errors, []); a.close(); const b = await open(u + '#line-down', { store: { 'yokoten:lang': 'en' } }); assert.deepEqual(answers(b), ['line-down']); b.close();
  }
});
test('搜索：供应商的发票、供应商降价、退货率，不是首页上客户说的那几句', async () => {
  for (const [u, list] of [[NEW.en, ['supplier invoice', 'supplier discount', 'invoice template', 'defect rate', 'acceptance criteria', 'risk too high']], [NEW.zh, ['供应商发票', '供应商降价', '退货率', '停产通知']]]) { const a = await open(u, { store: { 'yokoten:lang': 'en' } }), lines = a.$$('.case-said').map((x) => x.textContent.slice(1, -1)); a.$('[data-search]').click(); for (const q of list) { type(a, a.$('#sq'), q); await until('结果', () => a.$('#sres').textContent); await wait(60); assert.ok(!a.$$('#sres b').some((x) => lines.includes(x.textContent)), q); } a.close(); }
});
test('首页在手机上：先都收着，点一下打开，再点一下收起', async () => {
  const a = await open(NEW.zh, { before: narrow }); assert.deepEqual(answers(a), []); lineOf(a, 'rfq').click(); assert.deepEqual(answers(a), ['rfq']); lineOf(a, 'not-paid').click(); assert.deepEqual(answers(a), ['not-paid']); lineOf(a, 'not-paid').click(); assert.deepEqual(answers(a), []); assert.equal(a.w.location.hash, ''); assert.deepEqual(a.errors, []); a.close();
});
for (const [url, q, want] of [['/zh/', '不回我', /follow-up/], ['/zh/', '周报', /templates\/weekly-report/], ['/zh/', '周报怎么写', /templates\/weekly-report/], ['/zh/', '催款', /receipt-to-payment/], ['/zh/', '已读不回', /follow-up/], ['/zh/', '良率下降', /yield|abnormality/], ['/zh/', '客户要便宜点', /price-down/], ['/', 'weekly report', /templates\/weekly-report/], ['/', 'late payment', /receipt-to-payment/], ['/', 'they want 5% off', /price-down/], ['/', "won't release", /quality/], ['/', 'invoice', /receipt-to-payment/], ['/', 'template', /template/], ['/zh/', '良率', /yield|abnormality/], ['/zh/', 'MIL', /run-mil|mil\//], ['/', 'yield', /yield|abnormality/], ['/', 'schedule', /schedule/], [OLD.zh, '良率', /yield|abnormality/], [OLD.en, 'schedule', /schedule/]])
  test(`搜索「${q}」，第一条合理 ${url}`, { skip: !written([NEW.en, OLD.en].includes(url) ? 'en' : 'zh', want) && '那一页还没写好' }, async () => {
    const a = await open(url, { store: { 'yokoten:lang': 'en' } }); a.$('[data-search]').click(); type(a, a.$('#sq'), q);
    const first = await until('搜索结果', () => a.$('#sres a')); assert.match(first.href, want); assert.ok(file(new URL(first.href).pathname), first.href); a.close();
  });
test('全文搜索：正文里才有的词也搜得到，软件页不出来', async () => {
  const keep = {}; for (const k of ['window', 'document', 'location', 'fetch']) keep[k] = Object.getOwnPropertyDescriptor(globalThis, k);
  try {
    for (const [l, cases] of [['zh', { FPY: /yield|metrics|glossary|heron|line-transfer/, 首件: /./, 风险报告: /risk/, 停线通知: /line-stop|abnormality/ }], ['en', { 'GR&R': /msa|quality-tools|metrics/, 'stage gate': /stage-gates/, Ishikawa: /root-cause|quality-tools/ }]]) {
      Object.assign(globalThis, { window: globalThis, document: { querySelector: () => ({ getAttribute: () => l }), documentElement: { lang: l } }, location: { href: ORIGIN + '/', origin: ORIGIN }, fetch: async (u) => new Response(fs.readFileSync(DIST + new URL(u, ORIGIN).pathname)) });
      const p = await import(pathToFileURL(DIST + '/pagefind/pagefind.js').href + '?' + l); await p.options({ basePath: ORIGIN + '/pagefind/', baseUrl: '/' }); await p.init();
      for (const [q, want] of Object.entries(cases)) { if (!written(l, want)) continue; const r = await p.search(q), top = await Promise.all(r.results.slice(0, 5).map((x) => x.data())); assert.ok(top.some((x) => want.test(x.url)), `${q}：${top.map((x) => x.url)}`); assert.ok(top.every((x) => !/\/software\//.test(x.url)), q); }
      const all = await Promise.all((await p.search(null)).results.map((x) => x.data())); assert.deepEqual(all.map((x) => x.url).filter((u) => stateAt(u) !== 'ready'), [], '全文搜索只收写好的页');
      await p.destroy?.();
    }
  } finally { for (const [k, v] of Object.entries(keep)) v ? Object.defineProperty(globalThis, k, v) : delete globalThis[k]; }
});

for (const [url, q, want] of [['/ask/', '怎么开 MIL 会', /run-mil/], ['/en/ask/', 'how do I run a MIL meeting', /run-mil/]])
  test(`问「${q}」：给出手册原文和那一页`, { skip: !written(url === '/ask/' ? 'zh' : 'en', want) && '那一页还没写好' }, async () => {
    const a = await open(`${url}#q=${encodeURIComponent(q)}`), l = await until('答案', () => { const x = a.$$('[data-ans] a.src'); return x.length && x; });
    assert.ok(l.some((x) => want.test(x.href)), l.map((x) => x.href).join()); for (const x of l) assert.ok(file(new URL(x.href).pathname), x.href); assert.ok(a.$('[data-ans] blockquote').textContent.length > 20); assert.ok(!a.requests.some((r) => /^http/.test(r))); a.close();
  });
for (const [url, q, say] of [['/ask/', '红烧肉怎么做', /没在手册里找到/], ['/en/ask/', 'who won the world cup', /couldn't find this/]]) test(`问「${q}」：手册没写到，直说`, async () => { const a = await open(`${url}#q=${encodeURIComponent(q)}`); await until('答复', () => say.test(a.$('[data-ans]').textContent)); assert.equal(a.$$('[data-ans] blockquote').length, 0); a.close(); });
test('问手册：答案旁边的核对标记和日期，跟那一页自己写的一样', async () => {
  for (const u of ['/ask/', '/en/ask/']) {
    const a = await open(u), d = await a.w.__ask.load(), zh = u === '/ask/'; let dated = 0;
    for (const p of d.P.filter((x) => x.length > 8)) { const mark = (read(p[0]).match(/<p class="rv"[^>]*>([^<]*)/) || [])[1]; if (mark === undefined) continue; assert.equal(d.R[p[3]] + (p[8] ? (zh ? '，' : ', ') + p[8] : ''), mark, p[0]); if (p[8]) { dated++; assert.match(p[8], /^\d{4}-\d\d-\d\d$/); } }
    assert.ok(dated > 5); a.close();
    const b = await open(`${u}#q=${encodeURIComponent(zh ? '收到客诉，8D 怎么走到结案' : 'How do I take a complaint through 8D')}`); await until('答复', () => b.$('.hits .rv')); const li = b.$$('.hits li').find((x) => /run-8d/.test(x.querySelector('.src').href)); assert.match(li.querySelector('.rv').textContent, /\d{4}-\d\d-\d\d$/); b.close();
  }
});
test('问答框只在问手册那一页；首页按一下就到那一页', async () => {
  for (const [l, ask] of [['zh', '/ask/'], ['en', '/en/ask/']]) { const a = await open(ask); assert.equal(a.$$('main [data-ask]').length, 1); assert.equal(a.$('[data-ask]').dataset.to, ask); a.close(); const b = await open(NEW[l]); assert.ok(b.$(`footer a[href="${ask}"]`), l); assert.equal(b.$$('[data-ask]').length, 0); b.close(); }
});

test('案例：选之前看不到答案，选了才亮出来', async () => { const a = await open('/hardware/cases/yield-stuck-at-92/'), o = a.$('.opts'); assert.ok(!o.classList.contains('done')); o.children[0].click(); assert.ok(o.classList.contains('done')); assert.equal(a.$$('.opts .right').length, 1); assert.match(a.$('.opts .right').textContent, /✓ 这样更好/); assert.match(o.children[0].textContent, /✗ 你选的/); a.close(); });
test('复制整页：标题、小标题、表格、网址都在，没有按钮上的字', async () => {
  let copied = ''; const a = await open('/core/how-to/run-mil/', { before: (w) => Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: async (x) => { copied = x; } }, configurable: true }) });
  a.$('[data-copy-page]').click(); await wait(30); assert.match(copied, /^# 开 MIL/); assert.match(copied, /\n## MIL 必备字段/); assert.match(copied, /\n\| --- \|/); assert.match(copied, /CC BY-SA/); assert.ok(!/复制整页|#\n/.test(copied)); assert.equal(a.$('[data-copy-page]').textContent, '已复制'); a.close();
});
test('九章：九章页的图、左边菜单和章页是同样的九个名字、同样的先后；首页列前五章，每个都打得开', async () => {
  for (const [l, b] of [['zh', '/'], ['en', '/en/']]) { const a = await open(OLD[l]), home = await open(NEW[l]), mine = home.$$('main a[href*="/chapters/"]').filter((x) => /\/chapters\/\d-/.test(x.href)), five = tax.chapters.filter((x) => x.on === 'path'); assert.equal(five.length, 5); assert.deepEqual(mine.map((x) => x.textContent.split(/[：:]/)[0]), five.map((x) => `${x.n}. ${x[l]}`)); assert.deepEqual(mine.map((x) => x.getAttribute('href')), a.$$('.route a').slice(0, 5).map((x) => x.getAttribute('href'))); home.close(); const c = await open(b + 'chapters/8-quality-issues/'), name = (x) => x.textContent.replace(/^\s*\d\s*/, '').trim(), links = a.$$('.route a'); assert.equal(links.length, 9); assert.deepEqual(links.map(name), c.$$('aside.side a.num').map(name)); for (const x of links) { const p = new URL(x.href).pathname; assert.ok(file(p), p); assert.ok(fs.readFileSync(file(p), 'utf8').includes(`<h1>${x.querySelector('b').innerHTML}</h1>`), p); } a.close(); c.close(); }
});
test('九章的图：键盘一个名字停一次；读屏软件听得到先后、同时、客户信任和两条往回的路，llms.txt 最前面是同样的话', async () => {
  for (const [l, u] of Object.entries(OLD)) {
    const a = await open(u), r = a.$('.route'), say = r.querySelector('p.unseen').textContent, name = (c) => `${c.n} ${c[l]}`, at = tax.chapters.slice(0, 5).map((c) => say.indexOf(name(c)));
    assert.equal(r.querySelectorAll('a, button, [tabindex]').length, 9); assert.equal(r.querySelectorAll('svg a').length, 0); for (const x of r.querySelectorAll('svg, .trust, .same, .back')) assert.equal(x.getAttribute('aria-hidden'), 'true');
    assert.ok(at.every((n, i) => n >= 0 && (!i || n > at[i - 1])), say); assert.match(say, l === 'zh' ? /4 [^，]+和 5 [^，]+同时进行/ : /4 [^,.]+ and 5 [^,.]+ run at the same time/); assert.match(say, l === 'zh' ? /客户信任/ : /customer trust/); for (const x of tax.back[l]) assert.ok(say.includes(x), x);
    for (const f of ['/llms.txt', `/llms-${l}.txt`]) { const n = read(f).indexOf(say); assert.ok(n > 0 && n < 2000, f); } a.close();
  }
});
// 大纲：章页上三种状态都在；页数从 pages.json 和场景算，不写死
const WORD = { zh: { revising: '修订中', unwritten: '还没写' }, en: { revising: 'Being revised', unwritten: 'Not written yet' } }, REVISING = { zh: '这一页正在修订，内容还可以看，结构会变。', en: 'This page is being revised. The text still holds; its structure will change.' };
const root = (l) => (l === 'zh' ? '/' : '/en/'), exists = (l, id) => STATES.some((x) => x.l === l && x.id === id), side = (a) => a.$$('aside.side li li > a').map((x) => x.getAttribute('href')), turn = (u) => { const h = read(u), at = (k) => (h.match(new RegExp(`<a (?:class="next" )?href="([^"]+)" rel="${k}"`)) || [])[1]; return [at('prev'), at('next')]; };
for (const l of ['zh', 'en']) test(`九章是大纲：每个讲内容的页都在它那一章里，只出现一次，写好的能点，别的是灰字、写明是哪一种：${l}`, async () => {
  const seen = [];
  for (const c of tax.chapters) {
    const a = await open(`${root(l)}chapters/${c.id}/`), rows = a.$$('.rows > li'), links = rows.flatMap((x) => (x.querySelector('a') ? [x.querySelector('a').getAttribute('href')] : [])), waits = rows.filter((x) => !x.querySelector('a')).map((x) => [x.querySelector('span').textContent, x.querySelector('i').textContent]);
    const mine = STATES.filter((x) => x.l === l && x.tag.chapter === c.id), missing = tax.planned.filter((x) => x.chapter === c.id && !exists(l, x.id));
    assert.deepEqual([...links].sort(), mine.filter((x) => x.state === 'ready').map((x) => x.url).sort(), c.id); assert.equal(waits.filter(([, w]) => w === WORD[l].revising).length, mine.filter((x) => x.state === 'revising').length, c.id); assert.deepEqual(waits.filter(([, w]) => w === WORD[l].unwritten).map(([t]) => t), missing.map((x) => x[l]).filter((t) => waits.some(([y]) => y === t)), c.id); assert.equal(rows.length, mine.length + missing.length, c.id);
    assert.equal(side(a).length, 0, '章页自己就是单子，菜单不重复'); seen.push(...links);
    // 写好的页：左边菜单、上一页下一页走的是和章页同样的先后，只走写好的
    for (const [i, u] of links.entries()) assert.deepEqual(turn(u), [links[i - 1], links[i + 1]], u);
    if (links.length) { const b = await open(links[0]); assert.deepEqual(side(b), links, links[0]); const n = b.$$('aside.side .later .wait'); assert.ok(n.every((x) => Object.values(WORD[l]).includes(x.querySelector('i').textContent) && !x.querySelector('a'))); assert.equal(n.filter((x) => x.querySelector('i').textContent === WORD[l].revising).length, mine.length - links.length); assert.equal(+(b.$('aside.side .later summary i')?.textContent || 0), n.length); b.close(); }
    a.close();
  }
  assert.equal(new Set(seen).size, seen.length); assert.equal(seen.length, STATES.filter((x) => x.l === l && x.state === 'ready' && /^\d-/.test(x.tag.chapter)).length);
});
test('九章：步骤表里，写好的页给链接，修订中的写名字和「修订中」，没有的写「还没写」，不放空链接', async () => {
  for (const l of ['zh', 'en']) for (const c of tax.chapters.filter((x) => x.steps)) { const a = await open(`${root(l)}chapters/${c.id}/`), cells = a.$$('.steps-table td:last-child'); assert.equal(cells.length, c.steps.length); c.steps.forEach((s, i) => { const p = STATES.find((x) => x.l === l && x.id === s.page), x = cells[i], href = x.querySelector('a')?.getAttribute('href'); if (!p) assert.equal(x.textContent, WORD[l].unwritten); else if (p.state === 'ready') assert.equal(href, p.url); else { assert.equal(href, undefined); assert.ok(x.textContent.endsWith(WORD[l].revising)); } }); a.close(); }
});
test('修订中的页：标题下面一句话说明，正文都在，不进搜索；写好的页没有这句话', () => {
  for (const x of STATES.filter((p) => p.state !== 'off')) { const h = read(x.url), note = h.includes(`<p class="revising">${REVISING[x.l]}</p>`); assert.equal(note, x.state === 'revising', x.url); if (note) { assert.ok(!/data-pagefind-body/.test(h), x.url); assert.ok(!/noindex/.test(h), x.url); assert.ok(h.indexOf('class="revising"') > h.indexOf('</h1>') && h.indexOf('class="revising"') < h.search(/<article|<div class="scene"/), x.url); } }
});
test('网站自己推荐的链接只去写好的页：首页、九章和那里的情况、工具箱、跟项目、术语、菜单、接着用、上一页下一页、搜索的目录', async () => {
  // 解释里写着的链接（.df）是正文，不算
  const bad = [], look = (u, h) => { for (const [, to] of h.matchAll(/<a [^>]*?href="([^"#?]+)/g)) if (stateAt(to) === 'revising') bad.push(`${u} → ${to}`); };
  const part = (h, re) => [...h.matchAll(re)].map((m) => m[0]).join('');
  for (const l of ['zh', 'en']) { const b = root(l); for (const u of [l === 'zh' ? '/zh/' : '/', b + 'chapters/', b + 'toolbox/', b + 'projects/', b + 'terms/', ...tax.chapters.map((c) => `${b}chapters/${c.id}/`)]) look(u, read(u).replace(/<aside class="lb"[^]*?<\/aside>|<p class="df">[^]*?<\/p>/g, '')); for (const t of JSON.parse(read(b + 'titles.json'))) if (stateAt(t.g || t.u) !== 'ready') bad.push(`titles.json → ${t.g || t.u}`); }
  for (const x of STATES) look(x.url, part(read(x.url), /<nav (?:aria-label|class="(?:use-with|turn-page)")[^]*?<\/nav>|<section id="more">[^]*?<\/section>/g));
  assert.deepEqual([...new Set(bad)], []);
});
test('目录页的单子：没写好的页是灰字「修订中」，不能点；写好的是链接；一个都不少', async () => {
  // 单子是表格里的链接，和一条开头的链接；一句话中间的链接是正文，不算。旧网站也读这些文字，所以拿 .data 里的原文来对
  const entries = (root) => [...root.querySelectorAll('td a[href], li a[href]')].filter((x) => { const c = x.closest('td, li'); return c.tagName === 'TD' || c.textContent.trim().startsWith(x.textContent.trim()); });
  const lists = STATES.filter((x) => x.state !== 'off' && ['并入入口', '项目入口'].includes(x.tag.kind)); assert.ok(lists.length >= 20); // 不画流程图：真的 mermaid 要留给下面那条，它第一次被引用时就要有浏览器的全局变量
  for (const x of lists) {
    const a = await open(x.url, { before: (w) => { w.fakeImport = () => new Promise(() => {}); } }), art = a.$('main article'), text = a.d.createElement('div'); text.innerHTML = data(x.l).pages[x.id].html; const all = entries(text).map((y) => [stateAt(y.getAttribute('href')), y.textContent.trim()]);
    assert.deepEqual(entries(art).map((y) => y.getAttribute('href')).filter((u) => stateAt(u) === 'revising'), [], `${x.url} 链到没写好的页`);
    const grey = [...art.querySelectorAll('.wait')]; assert.deepEqual(grey.map((y) => y.textContent.trim()), all.filter(([s]) => s === 'revising').map(([, t]) => `${t} ${WORD[x.l].revising}`), x.url); assert.ok(grey.every((y) => !y.querySelector('a') && !y.closest('a')), x.url);
    assert.equal(entries(art).filter((y) => stateAt(y.getAttribute('href')) === 'ready').length, all.filter(([s]) => s === 'ready').length, x.url); a.close();
  }
});
test('案例有几个：九章页的附录写的数，就是案例目录里能点的那几个', async () => {
  for (const [l, place] of Object.entries(OLD)) { const a = await open(place), b = await open(`${root(l)}hardware/cases/`), n = b.$$('article td a').filter((x) => /\/cases\/./.test(x.getAttribute('href'))).length, mine = STATES.filter((x) => x.l === l && x.tag.kind === '案例' && x.state !== 'off'); assert.equal(n, mine.filter((x) => x.state === 'ready').length); assert.equal(b.$$('article td .wait').length, mine.length - n); assert.equal(parseInt(a.$('.appendix a[href$="#cases"] small').textContent, 10), n); a.close(); b.close(); }
});
test('修订中的页，上一页下一页去最近的写好的页', () => { for (const x of STATES.filter((p) => p.state === 'revising')) for (const u of turn(x.url)) if (u) assert.equal(stateAt(u), 'ready', x.url); });
test('ready.json：每个编号都是真的页，每种语言只写 true 或 false，没有译文的不能写 true', () => {
  for (const [id, v] of Object.entries(READY)) { assert.ok(PLACES.some((p) => p.id === id), `没有这一页：${id}`); assert.ok(!isOff(id), `${id} 是不再更新的页`); assert.deepEqual(Object.keys(v).sort(), ['en', 'zh'], id); for (const l of ['zh', 'en']) { assert.equal(typeof v[l], 'boolean', id); if (v[l]) assert.ok(exists(l, id), `${id} 没有${l === 'zh' ? '中文' : '英文'}页，不能写成写好了`); } }
});
// planned：先登记、页还没进来的。平时只提醒；最后要全部到齐时设 ALL_WRITTEN=1，少一页就不放行
test('计划要写的页到齐没有', (t) => { const less = ['zh', 'en'].flatMap((l) => tax.planned.filter((x) => !exists(l, x.id)).map((x) => `${l} ${x.id}`)); if (process.env.ALL_WRITTEN) assert.deepEqual(less, []); else if (less.length) t.diagnostic(`提醒：计划要写的 ${tax.planned.length} 页还缺 ${new Set(less.map((x) => x.slice(3))).size} 页，网站上写「还没写」：${[...new Set(less.map((x) => x.split('/').at(-1).slice(0, -3)))].join('、')}`); });
test('成套的文件按号排：教程首页在第 1 步前面，Heron 从立项书排到复盘', () => {
  for (const k of ['falcon', 'heron']) { const set = STATES.filter((x) => x.l === 'zh' && x.tag.chapter === 'beside:' + k && x.state === 'ready').sort((x, y) => x.tag.order - y.tag.order).map((x) => x.url); assert.equal(PLACES.find((p) => p.chapter === 'beside:' + k && p.order === 0).kind, '项目入口'); for (const [i, u] of set.entries()) assert.deepEqual(turn(u), [set[i - 1], set[i + 1]], u); }
});
test('九章页上的情况：点开先看做什么；「先做」里有写好的页时，第一条不是英文句子页；一页都没写好的情况不出现', async () => {
  for (const [l, u] of Object.entries(OLD)) { const ok = (id) => STATES.some((x) => x.l === l && x.id === id && x.state === 'ready'), want = tax.situations.filter((s) => !s.off && (ok(`scenes/${s.scene}.md`) || [...s.do, ...s.say, ...s.case].some(ok))), a = await open(u), rows = a.$$('.now details'); assert.deepEqual(rows.map((x) => x.querySelector('summary').textContent), want.map((s) => s[l]));
    for (const [i, x] of rows.entries()) { assert.ok(x.querySelector('a')); if (want[i].do.some(ok)) { const first = x.querySelector('dl a'); assert.equal(new URL(first.href).pathname, STATES.find((p) => p.l === l && p.id === want[i].do.find(ok)).url); assert.ok(!/\/english\//.test(first.href), first.href); } } a.close(); }
});
test('工具箱：按章筛', async () => { const a = await open('/toolbox/'); a.$('[data-set="chapter=3-approval"]').click(); const l = a.$$('[data-row]').filter((x) => !x.hidden); assert.equal(l.length, STATES.filter((x) => x.l === 'zh' && x.state === 'ready' && ['模板', '检查表', '速查', '案例'].includes(x.tag.kind) && [x.tag.chapter, ...(x.tag.also || [])].includes('3-approval')).length); assert.ok(l.every((x) => x.dataset.chapter.includes('3-approval'))); a.close(); });
test('工具箱：按类型筛，个数对得上', async () => { const a = await open('/toolbox/'), b = a.$('[data-set="kind=模板"]'); b.click(); const n = a.$$('[data-row]').filter((x) => !x.hidden).length; assert.equal(+a.$('[data-count]').textContent, n); assert.ok(b.textContent.endsWith(' ' + n), b.textContent + n); a.close(); });
test('术语索引：每个词都有解释', async () => { const a = await open('/en/terms/'), n = data('terms').filter((t) => t.cat !== '软件').length; assert.equal(a.$$('.terms .df').filter((x) => x.textContent.trim()).length, n); a.close(); });
test('场景练习：说的话能存、能带着复制给自己的 AI，软件用不了麦克风时能打字', async () => {
  let copied = ''; const a = await open('/en/scenes/no-capacity/', { before: (w) => Object.defineProperty(w.navigator, 'clipboard', { value: { writeText: async (x) => { copied = x; } }, configurable: true }) });
  type(a, a.$('#say-text'), 'I need two engineer days.'); a.$('[data-copy]').click(); await wait(20); assert.match(copied, /I need two engineer days\./); assert.equal(a.w.localStorage.getItem('yokoten:say:no-capacity'), 'I need two engineer days.'); a.close();
});

// 浏览器测试查出来的几处，改好后留在这里守着
for (const [url, q, want] of [['/zh/', '供应商 延期', /./], ['/zh/', '良率 下降', /./], ['/zh/', '试产 良率', /./], ['/zh/', 'ＦＡＴ', /fat/], ['/', 'supplier late', /./], [OLD.zh, 'ＦＡＴ', /fat/], [OLD.en, 'supplier late', /./]])
  test(`搜索「${q}」：几个词用空格隔开、全角字母，都找得到 ${url}`, async () => { const a = await open(url, { store: { 'yokoten:lang': 'en' } }); a.$('[data-search]').click(); type(a, a.$('#sq'), q); const l = await until('搜索结果', () => a.$$('#sres a').length && a.$$('#sres a')); assert.ok(l.some((x) => want.test(x.href)), l.map((x) => x.href).join()); a.close(); });
for (const { zh } of LOOKS) test(`搜索：用拼音选字时按 Enter 不会跳走 ${zh}`, async () => {
  const a = await open(zh); a.$('[data-search]').click(); type(a, a.$('#sq'), '良率'); const l = await until('搜索结果', () => a.$('#sres a')); let went = 0; l.addEventListener('click', (e) => { e.preventDefault(); went++; });
  const press = (o) => a.$('#sq').dispatchEvent(new a.w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...o })); press({ isComposing: true }); press({ keyCode: 229 }); assert.equal(went, 0); press({}); assert.equal(went, 1); a.close();
});
for (const { zh } of LOOKS) test(`搜索：目录还没下载完说正在加载，下载失败说没加载出来，不说「没找到」；关掉再开会重试 ${zh}`, async () => {
  const a = await open(zh), real = a.w.fetch; let fail; a.w.fetch = () => new Promise((_, no) => { fail = no; });
  a.$('[data-search]').click(); type(a, a.$('#sq'), 'CPK'); assert.match(a.$('#sres').textContent, /正在加载/); fail(new Error('断网')); await until('报错', () => /没加载出来/.test(a.$('#sres').textContent));
  a.w.fetch = real; a.$('#sr').close(); a.$('[data-search]').click(); type(a, a.$('#sq'), 'CPK'); await until('重试后的结果', () => a.$('#sres a')); a.close();
});
for (const [u, q, want] of [[NEW.zh, '红烧肉怎么做才香', /\.test\/ask\/#q=红烧肉/], [NEW.en, 'pasta', /\/en\/ask\/#q=pasta/], [OLD.zh, '红烧肉怎么做才香', /\.test\/ask\/#q=红烧肉/]]) test(`搜索：哪都没有的话，请读者拿这句话去问手册 ${u}`, async () => { const a = await open(u, { store: { 'yokoten:lang': 'en' } }); a.$('[data-search]').click(); type(a, a.$('#sq'), q); const l = await until('去问手册', () => a.$('#sres a')); assert.match(decodeURIComponent(l.href), want); a.close(); });
test('首页的搜索框：方向键选一条，读屏听得到选中的是哪条，Enter 打开选中的', async () => {
  const a = await open(NEW.zh), box = a.$('#sq'), press = (key) => box.dispatchEvent(new a.w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })), at = () => a.$$('#sres [role=option]').findIndex((x) => x.getAttribute('aria-selected') === 'true');
  a.$('[data-search]').click(); assert.equal(a.d.activeElement, box); type(a, box, '良率'); await until('选中第一条', () => a.$$('#sres [role=option]').length > 1 && at() === 0); await wait(120); assert.ok(a.$$('#sres [role=group]').every((g) => a.d.getElementById(g.getAttribute('aria-labelledby'))?.textContent.trim()));
  press('ArrowDown'); assert.equal(at(), 1); assert.equal(a.d.getElementById(box.getAttribute('aria-activedescendant')).getAttribute('aria-selected'), 'true'); press('ArrowUp'); press('ArrowUp'); assert.equal(at(), a.$$('#sres [role=option]').length - 1); press('ArrowDown'); press('ArrowDown'); assert.equal(at(), 1);
  let went = ''; a.d.addEventListener('click', (e) => { const l = e.target.closest('#sres a'); if (l) { e.preventDefault(); went = l.getAttribute('href'); } }); const want = a.$$('#sres [role=option]')[1].getAttribute('href'); press('Enter'); assert.equal(went, want); assert.deepEqual(a.errors, []); a.close();
});
test('开口练：快点两下录音，只开一次麦克风', async () => {
  let n = 0, ok; const stream = { getTracks: () => [{ stop() {} }] };
  const a = await open('/scenes/no-capacity/', { before: (w) => { Object.defineProperty(w.navigator, 'mediaDevices', { value: { getUserMedia: () => { n++; return new Promise((r) => { ok = () => r(stream); }); } }, configurable: true }); w.MediaRecorder = class { constructor() { this.state = 'inactive'; } start() { this.state = 'recording'; } stop() { this.state = 'inactive'; } }; } });
  const b = a.$('[data-rec]'); b.click(); b.dispatchEvent(new a.w.Event('click')); await wait(20); assert.equal(n, 1); ok(); await until('正在录', () => /2:00/.test(a.$('[data-clock]').textContent)); assert.equal(b.disabled, false); b.click(); a.close();
});
test('没有译文的页，语言菜单里另一种语言去首页，而且直说去的是首页', async () => { const a = await open('/hardware/how-to/compile-ppap/'), l = a.$$('.top [data-lang-to="en"], #menu [data-lang-to="en"]'); assert.ok(l.length >= 2); for (const x of l) { assert.equal(x.getAttribute('href'), NEW.en); assert.match(`${x.textContent} ${x.getAttribute('aria-label') || ''} ${x.title}`, /English home/); } a.close(); });

for (const { zh } of LOOKS) test(`搜索：标题里有全角标点，原样输入也找得到 ${zh}`, async () => { const a = await open(zh); a.$('[data-search]').click(); const t = JSON.parse(fs.readFileSync(DIST + '/titles.json')).find((x) => !x.a && !x.g && /[：，？]/.test(x.t)); type(a, a.$('#sq'), t.t); const l = await until('搜索结果', () => a.$('#sres a')); assert.equal(new URL(l.href).pathname, t.u); a.close(); });
for (const { zh } of LOOKS) test(`搜索：正文搜索没加载出来，直说，不说「没找到」 ${zh}`, async () => { const a = await open(zh); a.$('[data-search]').click(); type(a, a.$('#sq'), '红烧肉怎么做才香'); await until('说明', () => /正文搜索没加载出来/.test(a.$('#sres').textContent)); a.close(); });
test('开口练：转到一半删掉录音，旧的字不会再冒出来；按后退回来还能再转', async () => {
  const workers = [], stream = { getTracks: () => [{ stop() {} }] };
  const a = await open('/scenes/no-capacity/', { before: (w) => {
    Object.defineProperty(w.navigator, 'mediaDevices', { value: { getUserMedia: async () => stream }, configurable: true }); w.URL.createObjectURL = () => 'blob:x'; w.URL.revokeObjectURL = () => {};
    w.Blob.prototype.arrayBuffer = async () => new ArrayBuffer(8);
    w.MediaRecorder = class { constructor() { this.state = 'inactive'; } start() { this.state = 'recording'; } stop() { this.state = 'inactive'; this.ondataavailable({ data: new w.Blob(['x']) }); this.onstop(); } };
    w.AudioContext = class { async decodeAudioData() { return { duration: 1 }; } close() {} }; w.OfflineAudioContext = class { createBufferSource() { return { connect() {}, start() {} }; } async startRendering() { return { getChannelData: () => new Float32Array(4) }; } };
    w.Worker = class { constructor() { workers.push(this); } postMessage() { this.sent = true; } terminate() { this.dead = true; } };
  } });
  const say = async () => { a.$('[data-rec]').click(); await until('在录', () => a.$('[data-say]').classList.contains('on')); a.$('[data-rec]').click(); a.$('[data-stt]').click(); return until('交给转写', () => workers.at(-1)?.sent && !workers.at(-1).dead && workers.at(-1)); };
  const one = await say(); a.$('[data-del]').click(); one.onmessage({ data: { text: '删掉的话' } }); assert.equal(a.$('#say-text').value, ''); assert.equal(a.$('[data-stt]').disabled, false);
  await say(); a.w.dispatchEvent(new a.w.Event('pagehide')); assert.equal(a.$('[data-stt]').disabled, false);
  const three = await say(); three.onmessage({ data: { text: '最后说的话' } }); assert.equal(a.$('#say-text').value, '最后说的话'); a.close();
});
// 真的 mermaid，两种深浅色，全站每一张图
test('流程图全都画得出来，用的是表里的颜色', async () => {
  const jobs = Object.values(data('zh').pages).concat(Object.values(data('en').pages)).filter((p) => p.html.includes('class="mermaid"')); assert.ok(jobs.length >= 10);
  const C = rules().colors, color = (n, k) => C.find((c) => c.name === n)[k];
  for (const k of ['light', 'dark']) for (const p of jobs) {
    const a = await open(p.url, { store: { 'yokoten:theme': k }, before: realMermaid });
    const want = p.html.split('class="mermaid"').length - 1;
    await until(`${p.url} 的 ${want} 张图（${k}）`, () => a.$$('.mm svg').length === want);
    if (!/gantt|sequence|timeline/.test(p.html)) for (const n of ['tint', 'accent', 'ink']) assert.ok(a.$('.mm').innerHTML.toLowerCase().includes(color(n, k)), `${p.url} ${k} 没用表里的 ${n}`);
    a.close();
  }
});

// 十个真实的 PM 问题，中英文各一遍，由没参与做网站的人问出来的。答案要在给出的页里；手册没写的要直说
const ASK = { '/en/ask/': [['A customer got bad parts from us and wants to know today what we are doing about it. What do I do first?', /run-8d|write-faca|handle-line-abnormality/], ['My supplier just told me the parts will be a week late. What do I do first?', /supplier-delay/], ['An engineer in another team has ignored my two messages. What do I say?', /no-reply/], ['What is the difference between EVT, DVT and PVT?', /npi-phases/], ['The customer wants a small extra feature after the design is agreed. Who has to approve it?', /change-control/], ['How do I work out how many good units an hour the line really makes?', /run-buyoff-test/], ['Quality refuses to release a lot and the truck leaves at five. Who can decide?', /quality-decisions|quality-holds/], ['How do I tell the customer in English that we will be two weeks late?', /report-a-delay/], ['How do I run the weekly open-issues meeting so that things really get closed?', /run-mil/], ['I am taking over a project from someone who is leaving. What do I do in week one?', /take-over-project/]],
  '/ask/': [['客户说收到不良品，今天就要我们回复，先做什么，报告怎么写？', /run-8d|write-faca/], ['供应商说零件要晚一周到，我先做什么？', /supplier-delay/], ['别的部门说没人手，不肯帮忙，怎么办？', /no-capacity/], ['FAT 和 SAT 有什么区别？', /buyoff/], ['客户口头说加个小功能，要不要收钱、谁来批？', /change-control/], ['良率一直卡在 92%，从哪里查起？', /yield-stuck/], ['PPAP 要交哪些东西？', /ppap/], ['试产第一天要盯什么？', /trial-run/], ['怎么算这个项目花多少钱、赚不赚？', /cost/], ['问题清单开会怎么开才能关掉？', /run-mil/]] };
const NOT = { '/en/ask/': ['What salary should I ask for in Germany?', 'How do I set up a Kubernetes cluster?', 'best pizza recipe'], '/ask/': ['明天天气怎么样', '北京房价多少', '怎么学吉他'] };
for (const u of Object.keys(ASK)) test(`十个真实问题：${u} 每一题都给出对的页，没写的直说`, async () => {
  const a = await open(u), d = await a.w.__ask.load(), pages = (q) => a.w.__ask.answer(d, q).all.map((x) => d.P[d.S[x.i][0]][0]);
  assert.deepEqual(ASK[u].filter(([q, want]) => d.P.some((p) => want.test(p[0])) && !pages(q).some((p) => want.test(p))).map(([q]) => q), []);
  assert.deepEqual(NOT[u].filter((q) => pages(q).length), []); a.close();
});

for (const { en: u } of [{ en: '/en/' }, OLD]) test(`英文搜索：正文里没有打进去的词，就说没找到，不拿不相干的页凑数 ${u}`, async () => {
  const hit = (title, content) => ({ data: async () => ({ url: '/en/x/', meta: { title }, content, excerpt: content }) });
  for (const [q, texts, n] of [['pasta', ['a part of the plan', 'pack and pass'], 0], ['blockchain', ['this blocks the line'], 0], ['containments', ['the containment action holds', 'a contract'], 1]]) {
    const a = await open(u, { before: (w) => { w.pagefindStub = { init: async () => {}, search: async () => ({ results: texts.map((t) => hit('Page', t)) }) }; } });
    a.$('[data-search]').click(); type(a, a.$('#sq'), q); await wait(400); assert.equal(a.$$('#sres a').filter((x) => /\/en\/x\//.test(x.href)).length, n, q); if (!n) assert.match(a.$('#sres').textContent, /Nothing found/); a.close();
  }
});
// 后面几批，也是没参与做网站的人随手打的，口语、不照抄标题。词总有对不上的时候，所以要求二十题里至少十七题排在前三条
const ASK2 = {"/en/ask/": [["customer is angry about scratched units, what do I send them today", "run-8d|write-faca|line-abnormality|customer-raises|line-stop-notice|customer-escalates"], ["supplier just told me parts will be 2 weeks late what now", "supplier-delay"], ["vendor wants 8% more money how do I push back", "supplier-price"], ["we are 3 weeks behind how do I catch up", "build-schedule|report-a-delay|templates/schedule"], ["what has to be ready before the pilot run", "stage-gates|readiness|trial-run"], ["yield stuck at 85% how to get it up", "yield-stuck"], ["what to check when we accept the new test machine at the vendor", "buyoff|build-fat"], ["customer wants to change the design after we already cut the tool", "change-control|ecn-mid-build"], ["how do I rank my risks without wasting a day", "risk-report"], ["same supplier keeps sending bad parts", "materials-and-changes"], ["BOM cost is over target where do I cut", "cost-down|cost-structure"], ["my boss won't decide, when should I go over his head", "escalate"], ["first article failed, can we still start the build", "trial-run|quality-tools|terms|run-buyoff|quality-decisions|build-daily"], ["how many spare parts do I need to order for the build", "plan-spare"], ["we're moving the line to another factory, what do I need to check", "line-transfer"], ["who writes the work instructions and when do they have to be ready", "write-sop|sop"], ["how do I know the operators are trained enough", "team-and-training|skill-matrix"], ["what do I put in my weekly report to the boss", "weekly-report"], ["customer call in english tomorrow, what do I say", "english-customer-meeting|customer-call|daily-plan"], ["gauge numbers are different every time someone measures", "quality-tools|numbers|worked"], ["cpk is only 1.1, what now", "quality-tools|metrics|quality"], ["supplier says they can't make enough parts per week", "supplier-delay|materials-and-changes"], ["what does EVT mean", "npi-phases|terms"], ["too many open issues, which ones first", "run-mil|mil"], ["customer wants a price by friday but the drawings are half done", "qa-list|kickoff"], ["we just won the job, who do I need in the first meeting", "kickoff"], ["mold shop says they're two weeks late, how do I catch up", "build-schedule|supplier-delay"], ["boss wants one page on where we are", "weekly-report"], ["how many units do we build at evt and dvt", "npi-phases"], ["customer keeps asking for little changes and nobody pays", "change-control|customer-change"], ["only 82% good units first week on the line", "yield|ramp"], ["same screw keeps coming loose, how do I find out why for real", "run-8d|root-cause|line-abnormality|faca"], ["chip is being discontinued what do I do", "materials-and-changes"], ["are we actually ready to start shipping volume", "readiness|risk-report|stage-gates"], ["project's done, what do I hand to the factory before I leave", "handover"]], "/ask/": [["客户投诉产品有划痕，今天先回什么", "run-8d|write-faca|line-abnormality|customer-raises"], ["供应商说料要晚两周到，怎么办", "supplier-delay|materials"], ["供应商要涨价8%怎么谈", "supplier-price"], ["项目已经晚了三周怎么追", "build-schedule|report-a-delay"], ["试产前要准备好什么", "stage-gates|readiness|trial-run"], ["良率一直卡在85%上不去", "yield-stuck"], ["设备验收要看哪些东西", "buyoff"], ["客户临时要改设计，要不要接", "change-control|customer-change|ecn-mid"], ["来料老是不良，怎么管供应商", "materials-and-changes"], ["项目怎么交接给工厂量产", "handover|take-over"], ["部门不配合，什么时候该找老板", "escalate|no-capacity"], ["跟老外开会听不懂怎么说", "customer-meeting|english"], ["首件没过能不能先生产", "trial-run|quality|terms|build-daily"], ["开会纪要怎么写大家才会去做", "meeting-minutes|follow"], ["模具厂说这个结构做不了怎么办", "dfm"], ["项目启动会要讲什么", "kickoff"], ["进度落后了怎么跟老板说", "build-schedule|report-a-delay|escalate|weekly"], ["钱不够了预算超了怎么办", "cost"], ["项目做完了怎么总结经验教训", "retro|closeout"], ["作业指导书谁来写", "write-sop"], ["新员工上线前要怎么培训", "team-and-training|skill-matrix"], ["爬坡是什么意思", "ramp|terms"], ["客户催报价，BOM还没齐怎么报", "qa-list|cost"], ["刚接手别人的项目，先看啥", "take-over"], ["供应商老是拖交期怎么办", "supplier-delay"], ["试产前要准备哪些东西", "stage-gates|trial-run|readiness"], ["客户临时要改设计，费用谁出", "change|ecn"], ["良率上不去，老板天天问", "yield"], ["产线停了，我第一时间该干嘛", "line-stop|abnormality"], ["两个部门互相甩锅，没人认这个事", "run-mil|escalate|closed-loop"], ["物料要缺了，怎么跟客户说", "report-a-delay|materials|supplier"], ["客户投诉说收到坏的，多久要回复", "run-8d|faca|abnormality"], ["项目结束了怎么复盘才不走过场", "retro|closeout"]]};
for (const u of Object.keys(ASK2)) test(`口语的问题：${u} 二十题里至少十七题，对的页在前三条里`, async () => { const a = await open(u), d = await a.w.__ask.load(), miss = ASK2[u].filter(([q, want]) => !a.w.__ask.answer(d, q).all.slice(0, 3).some((x) => new RegExp(want).test(d.P[d.S[x.i][0]][0]))).map(([q]) => q); assert.ok(miss.length <= ASK2[u].length * .15, `${miss.length} / ${ASK2[u].length} 没排进前三：${miss.join('；')}`); a.close(); });
// 上面几批看的是找得准不准，拿全部的页来比（all）。给读者看的（hits）只有写好的页；最对的那一页没写好、别的又差得远，就说没找到，再指一条路
for (const [u, l] of [['/en/ask/', 'en'], ['/ask/', 'zh']]) test(`问手册：不给修订中的页，那一页没写好就直说没找到，下面有九章可以接着找：${u}`, async () => {
  const a = await open(u), d = await a.w.__ask.load(), qs = [...ASK[u], ...ASK2[u]].map(([q]) => q), url = (x) => d.P[d.S[x.i][0]][0]; let none = '';
  for (const q of qs) { const f = a.w.__ask.answer(d, q); assert.equal(f.hits.map(url).filter((x) => stateAt(x) === 'revising').join(), '', q); if (f.all.length && stateAt(url(f.all[0])) !== 'revising') assert.equal(url(f.hits[0]), url(f.all[0]), q); if (f.soon) none ||= q; } a.close();
  if (none) { const b = await open(`${u}#q=${encodeURIComponent(none)}`); await until('答复', () => b.$('[data-ans] h2')); const box = b.$('[data-ans]'); assert.match(box.textContent, l === 'zh' ? /没在手册里找到.*还在修订/ : /couldn't find this.*still being revised/); assert.equal(box.querySelectorAll('blockquote').length, 0); assert.equal(box.querySelectorAll('.near a').length, 9); b.close(); }
});
for (const { zh } of LOOKS) test(`搜索：按 /、按 Ctrl+K、点按钮，光标都落在框里 ${zh}`, async () => {
  for (const how of ['/', 'k', 'click']) { const a = await open(zh); if (how === 'click') a.$('[data-search]').click(); else a.d.body.dispatchEvent(new a.w.KeyboardEvent('keydown', { key: how, ctrlKey: how === 'k', bubbles: true, cancelable: true })); assert.ok(a.$('#sr').open, how); assert.equal(a.d.activeElement, a.$('#sq'), how); assert.deepEqual(a.errors, []); a.close(); }
});
for (const { en } of LOOKS) test(`搜索：框里有字时，按一次 Esc 就关上 ${en}`, async () => { const a = await open(en); a.$('[data-search]').click(); type(a, a.$('#sq'), 'yield'); const e = new a.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }); a.$('#sq').dispatchEvent(e); assert.ok(!a.$('#sr').open && e.defaultPrevented); a.close(); });
test('旧版面的语言菜单：按 Esc 收起来，光标回到按钮上', async () => { const a = await open(OLD.en), m = a.$('.top .lang-menu'), l = m.querySelector('a'); m.open = true; l.focus(); l.dispatchEvent(new a.w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); assert.ok(!m.open); assert.equal(a.d.activeElement, m.querySelector('summary')); a.close(); });
test('手机菜单里，「就是这一页」只有一行', () => { const bad = pages().filter(([, h]) => ((h.match(/<dialog[^>]*id="menu"[\s\S]*?<\/dialog>/) || [''])[0].match(/aria-current="page"/g) || []).length > 1).map(([u]) => u); assert.deepEqual(bad, []); });
for (const { en } of LOOKS) test(`搜索：关上后光标还留在搜索框里（Safari），再按 / 照样打开；在别的框里打 / 不打开 ${en}`, async () => { const a = await open(en), press = (el) => el.dispatchEvent(new a.w.KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true })); press(a.d.body); assert.ok(a.$('#sr').open); a.$('#sr').close(); a.$('#sq').focus(); assert.equal(a.d.activeElement, a.$('#sq')); press(a.$('#sq')); assert.ok(a.$('#sr').open); a.$('#sr').close(); const box = a.d.createElement('input'); a.d.body.append(box); box.focus(); press(box); assert.ok(!a.$('#sr').open); a.close(); });
