// 每一页的页头、网址、译文互指、旧网址、sitemap、404。scripts/check_seo.py 查旧网站，这里查新网站，要求一样
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { gunzipSync } from 'node:zlib';
import { JSDOM } from 'jsdom'; import { NOTICE } from '../src/lib/site.ts'; import { DIST, LIVE, ORIGIN, data, file, pages, read } from './site.mjs';
const ALL = pages(), URLS = new Set(ALL.map(([u]) => u)), CJK = /[\u3000-\u9fff\uff00-\uffef]/, lang = (u) => (u === '/' || u.startsWith('/en/') ? 'en' : 'zh');
const head = new Map(ALL.map(([u, h]) => { const d = new JSDOM(h.slice(0, h.indexOf('</head>'))).window.document, meta = (n) => [...d.querySelectorAll(`meta[name="${n}"], meta[property="${n}"]`)].map((m) => m.content); return [u, { d, meta, title: d.title, canonical: d.querySelector('link[rel=canonical]')?.href, alt: Object.fromEntries([...d.querySelectorAll('link[hreflang]')].map((l) => [l.hreflang, l.href])) }]; }));
const none = (list) => assert.deepEqual(list, []);
const D = { zh: data('zh').pages, en: data('en').pages };

test('原来的每一页都在，网址没有变', () => {
  none(['zh', 'en'].flatMap((l) => Object.values(D[l]).filter((p) => p.src !== 'en.md' && p.src !== 'index.md').map((p) => p.url)).filter((u) => !URLS.has(u)));
  for (const u of ['/', '/en/', '/zh/']) assert.ok(URLS.has(u), u);
});
test('原来的每个小标题锚点都在：外面的链接带着 #，也落得到地方', () => {
  const lost = [];
  for (const l of ['zh', 'en']) for (const p of Object.values(D[l])) {
    if (p.src === 'en.md' || p.src === 'index.md') continue;
    const h = read(p.url); for (const [, id] of p.html.matchAll(/\sid="([^"]+)"/g)) if (!h.includes(`id="${id}"`)) lost.push(p.url + '#' + id);
  }
  none(lost);
});
// 开一页就关一页，再歇一下：jsdom 的窗口要等这一轮跑完才放得掉。以前几百页全留着，要 4 GB 多，GitHub 上跑到一半就没内存了
const rest = () => new Promise((ok) => setImmediate(ok));
test('正文一个字没丢：原来每一段、每一格的字，新页里都有', async () => {
  // 目录页给没写好的页添了「修订中」，那是网站自己加的字，比的时候拿掉
  const words = (h) => { const w = new JSDOM(h).window, d = w.document; d.querySelectorAll('.doc .wait .word').forEach((e) => e.remove()); const t = d.body.textContent.replace(/\s+/g, ''); w.close(); return t; }, lost = [];
  for (const l of ['zh', 'en']) for (const p of Object.values(D[l]).filter((x) => !/^(en|index)\.md$/.test(x.src))) {
    const all = words(read(p.url)), w = new JSDOM(p.html).window, doc = w.document;
    for (const e of doc.querySelectorAll('p, li, td, th, h2, h3, h4, dd, dt')) { if (e.children.length && e.querySelector('p, li, ul, table')) continue; const t = e.textContent.replace(/\s+/g, ''); if (t && t !== 'Note' && !t.replace(/^[A-Z]\w{0,24}:/, '').split(/[⭐✅❌🟢🟡🔴⚠]\ufe0f?/u).every((x) => all.includes(x))) lost.push(p.url + ' ' + t.slice(0, 40)); }
    w.close(); await rest();
  }
  none(lost.slice(0, 10));
});
test('给写内容的人用的模板（名字用 _ 开头）能打开，全文搜索里没有', () => {
  const folder = path.join(DIST, 'pagefind/fragment'), found = new Set(fs.readdirSync(folder).map((f) => (gunzipSync(fs.readFileSync(path.join(folder, f))).toString().match(/"url":"([^"]+)"/) || [])[1])); assert.ok(found.has('/core/how-to/run-mil/') && found.has('/en/core/how-to/run-mil/'));
  const own = ALL.map(([u]) => u).filter((u) => /\/_[^/]*\/$/.test(u)); assert.equal(own.length, 4); none(own.filter((u) => found.has(u) || /data-pagefind-body/.test(read(u)) || !/noindex/.test(read(u)))); none([...found].filter((u) => /\/_/.test(u)));
});
test('案例都是五步，最后的「下一步」不编号，中英文一样', () => {
  let n = 0; for (const [u, h] of ALL) { if (!/<article[^>]*class="doc case"/.test(h)) continue; n++; const d = new JSDOM(h).window.document, own = [...d.querySelectorAll('.case .step > h2')].map((e) => e.textContent.trim()); assert.equal(own.length, 5, u); none(own.filter((t) => /^(下一步|Next step)/i.test(t))); assert.equal(own.length + [...d.querySelectorAll('.case > h2')].filter((e) => /^(下一步|Next step)/i.test(e.textContent.trim())).length, d.querySelectorAll('.case h2').length, u); }
  assert.ok(n >= 20, String(n));
});
test('旧网址都跳到真的页，保留 #锚点', () => {
  const map = Object.entries(data('redirects')); assert.ok(map.length >= 54, '旧网址只增不删，现在只有 ' + map.length);
  for (const [from, to] of map) { const h = read(from); assert.ok(URLS.has(to), `${from} 跳到不存在的 ${to}`); for (const x of [`href="${LIVE}${to}"`, `url=${to}"`, `location.href="${to}"+(anchor?`, `<a href="${to}">`]) assert.ok(h.includes(x), from + ' 少了 ' + x); assert.ok(!/noindex/.test(h), from); }
});
test('八项能力的旧网址跳到九章，两种语言都有', () => { const map = data('redirects'); for (const b of ['/', '/en/']) { assert.equal(map[b + 'skills/'], b + 'chapters/'); for (const k of ['drive', 'plan', 'control', 'improve', 'quality', 'build', 'supply', 'communicate']) assert.match(map[`${b}skills/${k}/`] || '', new RegExp(`^${b}chapters/\\d-`), k); } });
test('每页一个标题、描述、网址和一套分享信息', () => {
  const bad = [];
  for (const [u, h] of head) {
    const url = LIVE + (u === '/en/' ? '/' : u);
    if (!h.title.trim() || h.canonical !== url || h.meta('og:url')[0] !== url) bad.push(u + ' 标题或网址');
    for (const n of ['description', 'og:site_name', 'og:type', 'og:title', 'og:description', 'og:locale', 'twitter:card']) if (h.meta(n).length !== 1 || !h.meta(n)[0].trim()) bad.push(`${u} ${n}`);
    if (h.meta('robots').join() !== (/\/_/.test(u) ? 'noindex' : '')) bad.push(u + ' robots');
    if (lang(u) === 'en' && [h.title, h.meta('description')[0], h.meta('og:title')[0]].some((x) => CJK.test(x))) bad.push(u + ' 英文页的标题或描述里有中文');
  }
  none(bad);
});
for (const what of ['title', 'description']) test(`同一种语言里 ${what} 不重复`, () => {
  const seen = {}; for (const [u, h] of head) if (u !== '/en/') (seen[lang(u) + ' ' + (what === 'title' ? h.title : h.meta('description')[0])] ||= []).push(u);
  none(Object.entries(seen).filter(([, l]) => l.length > 1).map(([t, l]) => t.slice(0, 50) + '：' + l.join('、')));
});
test('译文互指：两边都有的页互相指，只有一种语言的不写；英文是默认', () => {
  const bad = [];
  for (const [u, h] of head) {
    if (u === '/en/') continue;
    const zh = u === '/' ? '/zh/' : u.startsWith('/en/') ? u.slice(3) : u, en = zh === '/zh/' ? '/' : '/en' + zh, both = URLS.has(zh) && URLS.has(en);
    if (JSON.stringify(h.alt) !== JSON.stringify(both ? { zh: LIVE + zh, en: LIVE + en, 'x-default': LIVE + en } : {})) bad.push(u + ' ' + JSON.stringify(h.alt));
  }
  none(bad);
});
test('sitemap 正好是该收录的页，robots.txt 不挡任何人', () => {
  const today = new Date().toISOString().slice(0, 10), listed = [];
  for (const [l, f] of [['zh', '/sitemap.xml'], ['en', '/en/sitemap.xml']]) { const x = read(f); for (const [, loc] of x.matchAll(/<loc>([^<]+)<\/loc>/g)) { const u = loc.slice(LIVE.length); assert.equal(lang(u), l, u); listed.push(u); } for (const [, d] of x.matchAll(/<lastmod>([^<]+)</g)) assert.ok(/^\d{4}-\d\d-\d\d$/.test(d) && d <= today, d); }
  assert.deepEqual(listed.sort(), [...URLS].filter((u) => u !== '/en/' && !/\/_/.test(u)).sort());
  const r = read('/robots.txt'); assert.ok(!/Disallow: *\S/.test(r)); for (const f of ['/sitemap.xml', '/en/sitemap.xml']) assert.ok(r.includes(`Sitemap: ${LIVE}${f}`));
});
test('404 页：两种语言都有，资源用绝对路径，不收录', () => {
  const h = read('/404.html'), d = new JSDOM(h).window.document; assert.ok(/name="robots" content="noindex"/.test(h));
  for (const e of d.querySelectorAll('[src], a[href], link[href]')) { const u = e.getAttribute('src') || e.getAttribute('href'); assert.ok(/^(\/|#|https:\/\/)/.test(u), u); if (u.startsWith('/')) assert.ok(file(u), '404 页指向不存在的 ' + u); }
  for (const [l, home] of [['zh', '/zh/'], ['en', '/']]) assert.ok(d.querySelector(`section[lang=${l}] a[href="${home}"]`), l);
});
test('每一页都写着「这是参考」', () => {
  none(ALL.filter(([u, h]) => !h.includes(NOTICE[lang(u)].replace(/'/g, h.includes('&#39;') ? '&#39;' : "'")) && !h.includes(NOTICE[lang(u)])).map(([u]) => u));
});
test('没有把读者送去别的网站拿东西，也没有太大的文件', () => {
  const big = [], walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (fs.statSync(f).size > 95e6) big.push(f); } }; walk(DIST); none(big);
  none(ALL.filter(([, h]) => /<(?:script|img|iframe|audio|video|source)[^>]*\ssrc="(?:https?:)?\/\//.test(h)).map(([u]) => u));
});
test('案例的答案：中文页和英文页标的是同一个选项', () => {
  const pick = (u) => (read(u).match(/data-pick="(\d)"/) || [])[1]; let n = 0;
  for (const p of Object.values(D.zh)) { const e = D.en[p.src]; if (!e || !/\/cases\//.test(p.url)) continue; assert.equal(pick(e.url), pick(p.url), p.url); if (pick(p.url)) n++; }
  assert.ok(n >= 5, '有答案的案例只有 ' + n); assert.equal(pick('/en/hardware/cases/8d-rejected-twice/'), '2');
});
test('做题页不提软件题，旧的 #software 链接还能用', () => { for (const l of ['', 'en/']) { assert.ok(!/软件交付|software delivery/.test(read(`/${l}quiz/`).replace(/<head>[^]*<\/head>/, '')), l); assert.ok(read(`/${l}quiz/all/`).includes('id="software"')); } });
test('打开首页才会按浏览器的语言换到中文，直接打开 /en/ 不会', () => { assert.match(read('/'), /location\.replace\('\/zh\/'/); for (const u of ['/en/', '/zh/']) assert.ok(!/location\.replace\('\/zh\/'/.test(read(u)), u); });

/** 一页正文里的表（模板那种空表另算）：类名、表头、每一行的格子 */
const tables = (h) => [...new JSDOM(h.slice(h.indexOf('<main'))).window.document.querySelectorAll('.tb')].map((t) => ({ t, form: t.matches('.form-t'), head: [...t.querySelectorAll('thead th')].map((x) => x.textContent.replace(/\u200b/g, '').trim()), rows: [...t.querySelectorAll('tbody tr')] }));
test('「谁能定什么」：手机上一列一块，每一块都有自己的表头；两种语言一样；有行名的表不受影响', async () => {
  const bad = [], seen = { zh: 0, en: 0 }, who = /^(你自己定|You decide)$/;
  for (const l of ['zh', 'en']) for (const p of Object.values(D[l]).filter((x) => !/^(en|index)\.md$/.test(x.src))) {
    await rest(); const T = tables(read(p.url)), lists = T.filter((x) => x.t.matches('.lists')), other = D[l === 'zh' ? 'en' : 'zh'][p.src]; seen[l] += lists.length;
    for (const x of T) { if (x.t.matches('.lists') !== (!x.form && who.test(x.head[0]))) bad.push(`${p.url} ${x.head.join(' / ')}：是不是清单，认错了`); if (x.t.matches('.lists') && (x.rows.length !== 1 || x.t.matches('.slim, .one, .cards') || [...x.rows[0].children].some((c, i) => c.dataset.l?.replace(/\u200b/g, '') !== x.head[i]))) bad.push(`${p.url}：清单要合成一行，每格带自己的表头`); }
    if (other && l === 'zh') { const n = tables(read(other.url)).filter((x) => x.t.matches('.lists')).length; if (n !== lists.length) bad.push(`${p.url}：中文 ${lists.length} 张，英文 ${n} 张`); }
  }
  none(bad); assert.ok(seen.zh > 9 && seen.en === seen.zh, JSON.stringify(seen)); assert.match(fs.readFileSync(new URL('../src/styles/site.css', import.meta.url), 'utf8'), /\.tb\.lists[^{]*td\[data-l\][^{]*::before \{ content: attr\(data-l\)/);
});
test('标签和内容成对：正文里不排成「标签、内容、标签、内容」四列，手机上第二个标签会被念成内容；空表里可以，手机上每个标签带着自己那一格', async () => {
  const bad = []; let forms = 0; for (const l of ['zh', 'en']) for (const p of Object.values(D[l]).filter((x) => !/^(en|index)\.md$/.test(x.src))) { await rest(); for (const x of tables(read(p.url))) {
    const n = x.head.length, half = x.head.slice(0, n / 2).join('|'), pairs = n > 2 && n % 2 === 0 && (half === x.head.slice(n / 2).join('|') || (!x.head[1] && !x.head[3]));
    if (!x.form && pairs && !x.t.matches('.slim')) bad.push(`${p.url} ${x.head.join(' / ')}`); // 手机上照样排成格子的（slim）读得对
    if (x.form && x.t.matches('.kv')) { forms++; if (x.head.length || x.rows.some((r) => r.children.length % 2)) bad.push(`${p.url}：空表的标签没有配上格子`); }
  } }
  none(bad); assert.ok(forms > 10, `只看到 ${forms} 张`);
});
test('用了别人的东西：README 里列的许可全文，都跟着网站发布', () => { const list = [...fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8').matchAll(/`(?:static|docs)\/([\w./-]*LICENSE[\w.-]*)`/g)].map((m) => m[1]); assert.ok(list.length >= 4); for (const f of list) assert.ok(fs.statSync(path.join(DIST, f)).size > 500, f); });
test('宽度规则用旧手机也认得的写法：max-width、min-width，不用 (width<=…)', () => {
  // Safari 16.4、Chrome 104 以前的浏览器跳过新写法，手机上就出来电脑的版面。写法由 astro.config.mjs 的 cssTarget 定
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const newForm = (css) => /@(media|container)[^{]*[<>]/.test(css), own = walk(DIST).filter((f) => f.endsWith('.css') && !/[\\/](vendor|pagefind)[\\/]/.test(f));
  assert.ok(own.length && newForm('@media (width<=767px){') && newForm('@media (400px <= width <= 700px){') && !newForm('@media (max-width:767px){'));
  none(own.filter((f) => newForm(fs.readFileSync(f, 'utf8'))).map((f) => path.relative(DIST, f)));
  none(ALL.filter(([, h]) => [...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].some((m) => newForm(m[1]))).map(([u]) => u));
});

// 更新以后十分钟内，浏览器里可能还是旧文件。网址带内容指纹，旧脚本就配不上新页面
const finger = (...b) => { const h = createHash('sha256'); b.forEach((x) => h.update(x)); return h.digest('hex').slice(0, 10); };
test('每个脚本和题库的网址都带内容指纹，指纹对得上文件', () => {
  const bad = new Set(), mark = finger(...['/titles.json', '/ask.json', '/en/titles.json', '/en/ask.json', '/way/cards-zh.json', '/way/cards-en.json'].map((p) => fs.readFileSync(file(p))));
  for (const [u, h] of [...pages(), ['/404.html', read('/404.html')]]) {
    if (h.match(/<html[^>]* data-v="([^"]*)"/)?.[1] !== mark) bad.add(`${u} 的 data-v`);
    const wants = [...h.matchAll(/<script\b[^>]* src="([^"]+)"/g), ...h.matchAll(/ data-(?:src|fsrs|way|guard|table)="([^"]+)"/g), ...h.matchAll(/<link\b[^>]*href="([^"]+)"[^>]* as="(?:fetch|script)"/g)].map((m) => m[1]);
    if (!wants.length) bad.add(`${u} 没有脚本`);
    for (const x of wants) { const f = file(new URL(x, ORIGIN + u).pathname); if (!f || new URL(x, ORIGIN + u).search !== '?v=' + finger(fs.readFileSync(f))) bad.add(`${u} 要的 ${x}`); }
  }
  assert.deepEqual([...bad], []);
  for (const f of ['app.js', 'ask.js', 'cut.js']) for (const m of read('/' + f).matchAll(/(?:fetch|get)\([^)]*\.json[^)]*/g)) assert.match(m[0], /\?v=/, `${f} 取数据没带指纹`);
});
