// 每一页一秒内打开。算法在 speed.mjs：不看钟，同一份网站每次结果一样，机器忙也不会误报
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { NETS, site } from './speed.mjs';
const DIST = path.resolve(process.env.SITE_DIR || path.join(import.meta.dirname, '../dist'));
const LIMIT = 800;     // 毫秒：第一次来、普通 4G、全部文件到齐。目标是 1 秒，剩下 200 毫秒留给手机排版和跑脚本
const CROWDED = 5000;  // 一页的元素多过这个数，旧手机排版会慢。只提醒，不拦
const s = site(DIST), slow = (x) => `${x.url}：${x.all} 毫秒，${x.files} 个文件，${Math.round(x.sent / 1024)} KB。最后到的：${x.list.filter((f) => f.done > LIMIT - 100).sort((a, b) => b.done - a.done).slice(0, 3).map((f) => `${f.url}（${f.asked} 毫秒才开始要，${Math.round(f.sent / 1024)} KB）`).join('、')}`;

test(`每一页第一次打开，${NETS.usual.name}（来回 ${NETS.usual.rtt} 毫秒，${NETS.usual.mbps} Mbps），${LIMIT} 毫秒内全部到齐`, () => {
  assert.ok(s.pages.length > 300, `只找到 ${s.pages.length} 页，下面的结论不可信`); const all = s.pages.map((u) => s.load(u, NETS.usual));
  for (const x of all) if (x.elements > CROWDED) console.log(`提醒：${x.url} 有 ${x.elements} 个元素，旧手机上会慢，考虑分页`);
  assert.deepEqual(all.filter((x) => x.all > LIMIT).map(slow), []);
});
test(`每一页第一次打开，${NETS.quiet.name}：超过 1 秒的提醒，超过 1.2 秒不放行`, () => {
  const all = s.pages.map((u) => s.load(u, NETS.quiet)), over = all.filter((x) => x.all > 1000); if (over.length) console.log(`提醒：附近没人看过时，${over.length} 页要 ${Math.min(...over.map((x) => x.all))} 到 ${Math.max(...over.map((x) => x.all))} 毫秒才全部到齐：${over.map((x) => x.url).join('、')}`);
  assert.deepEqual(all.filter((x) => x.all > 1200).map(slow), []);
});
test('旧网址多跳一次，也在一秒内', () => {
  const { rtt, server } = NETS.usual; assert.deepEqual([...s.moved].map(([from, to]) => [from, s.load(to, NETS.usual).all + rtt + server]).filter(([, ms]) => ms > 1000), []);
});
test('这把尺子抓得到慢的页：文件太重、一个等一个', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'speed-')), put = (f, t) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); }, noise = (n) => { let x = 1, o = ''; while (o.length < n) { x = (x * 48271) % 2147483647; o += x.toString(36); } return o; };
  try {
    put('a.css', 'p{}'); put('small.js', '1'); put('big.js', noise(2_000_000)); const page = (js) => `<link rel="stylesheet" href="/a.css"><p>x</p><script src="${js}" defer></script>`;
    put('index.html', page('/small.js')); put('heavy/index.html', page('/big.js')); put('404.html', page('/small.js')); put('chain/index.html', page('/mermaid-diagrams.js') + '<pre class="mermaid"><code>gantt\n</code></pre>'); put('mermaid-diagrams.js', '1');
    const home = 'assets/vendor/mermaid/'; put(home + 'mermaid.esm.min.mjs', 'import"./c1.mjs";import("./ganttDiagram-X.mjs")'); for (let i = 1; i < 6; i++) put(`${home}c${i}.mjs`, `import"./c${i + 1}.mjs"`); put(home + 'c6.mjs', '1'); put(home + 'ganttDiagram-X.mjs', '1');
    const t = site(dir), ms = (u) => t.load(u, NETS.usual).all; assert.ok(ms('/') < 500, `小页也要 ${ms('/')}`); assert.ok(ms('/heavy/') > LIMIT, `很重的页只要 ${ms('/heavy/')}`); assert.ok(ms('/chain/') > LIMIT, `一个等一个的页只要 ${ms('/chain/')}`);
    put('photo.css', '@media screen and (min-width:768px){.first{background-image:url("/photo.webp")}}'); put('photo.webp', noise(2_000_000)); const look = (cls) => `<link rel="stylesheet" href="/photo.css"><p class="${cls}">x</p>`; put('photo/index.html', look('a first')); put('plain/index.html', look('firsts')); assert.ok(ms('/photo/') > LIMIT, `样式里的大照片没算进去：${ms('/photo/')}`); assert.ok(ms('/plain/') < 500);
    put('small.avif', noise(9000)); put('big.avif', noise(2_000_000)); for (const [name, set] of [['heavy', '/small.avif 900w, /big.avif 2400w'], ['light', '/small.avif 900w']]) put(`${name}-photo/index.html`, page('/small.js') + `<picture><source type="image/avif" media="(max-width:767px)" srcset="/small.avif 900w"><source type="image/avif" srcset="${set}"><img src="/photo.webp"></picture>`); assert.ok(ms('/heavy-photo/') > LIMIT, `<picture> 里的大照片没算进去：${ms('/heavy-photo/')}`); assert.ok(ms('/light-photo/') < 500, `没拿的那几份也算进去了：${ms('/light-photo/')}`);
    put('outside/index.html', '<script src="https://example.com/x.js"></script>'); assert.throws(() => site(dir).load('/outside/', NETS.usual), /站外/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
