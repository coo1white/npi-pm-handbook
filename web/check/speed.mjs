// 一页要多久才打开完：不开浏览器，照真实的大小和先后顺序算出来。同一份网站每次算出来都一样，所以拿它当放行的尺子不会时红时绿
// 算的是网络这一段。手机排版、跑脚本的时间算不出来，给它留了余地（见 speed.test.mjs 的 LIMIT），上线后用真的浏览器量
import fs from 'node:fs'; import path from 'node:path'; import { gzipSync } from 'node:zlib'; import { classesIn, rulesOf } from '../design/system-check.mjs';

/** 网络条件。延迟是一个来回的毫秒数，速度是每秒兆比特；server 是服务器自己要的时间 */
export const NETS = {
  usual: { name: '普通 4G', rtt: 70, mbps: 12, server: 20 },   // 接近 Google 收集的真实手机访问（debugbear.com/blog/site-speed-device-configuration）
  quiet: { name: '普通 4G，附近最近十分钟没人看过', rtt: 70, mbps: 12, server: 250 }, // 读者附近的 GitHub 机器上没有，要回美国取。2026-12-26 在新加坡量到 253 毫秒，伦敦、印度差不多；网站访问少时，多数第一次来的人是这样
  slow: { name: '很慢的 4G', rtt: 150, mbps: 1.6, server: 20 }, // Lighthouse 给手机用的那一档
  far: { name: '离服务器很远', rtt: 200, mbps: 12, server: 20 },
};
const HEAD = 500, FIRST_WINDOW = 14600; // 每个回应的头；TCP 第一趟最多送这么多，收到确认再加倍

/** 打开一座建好的网站（dist/），给出 load(网址, 网络, 是哪一种来法) */
export function site(DIST) {
  const at = (u) => { const p = decodeURIComponent(u.split(/[?#]/)[0]); return path.join(DIST, p, p.endsWith('/') ? 'index.html' : ''); };
  const known = new Map(), get = (u) => { if (!known.has(u)) { const b = fs.readFileSync(at(u)), packed = /\.(woff2|png|jpe?g|webp|avif|gif)$/.test(u); known.set(u, { text: packed ? '' : b.toString('utf8'), raw: b.length, sent: packed ? b.length : gzipSync(b, { level: 6 }).length }); } return known.get(u); };
  const full = (u, from) => { const x = new URL(u.replace(/&amp;/g, '&'), 'https://site.test' + from); return x.origin === 'https://site.test' ? x.pathname : null; };
  const attr = (tag, k) => (tag.match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1];
  const imports = (u) => [...get(u).text.matchAll(/(?:from|import)\s*"(\.[^"]+)"/g)].map((m) => full(m[1], u));
  // 样式表里每种字体：文件、粗细、是不是等宽
  const faces = (css) => [...get(css).text.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, b]) => ({ url: full(b.match(/url\(["']?([^"')]+)/)[1], css), mono: /Mono/.test(b), weight: +b.match(/font-weight:\s*(\d+)/)[1], part: /unicode-range/.test(b) })).filter((f) => !f.part);

  // 样式表里的图片：这一页用到那个类名才算。手机上不下载的也算进来，按电脑上最多的情况算
  const pictures = (css, html) => rulesOf(get(css).text).filter((r) => !r.selector.startsWith('@')).flatMap((r) => r.body.flatMap(([, v]) => [...v.matchAll(/url\(["']?([^"')]+)/g)].map((m) => m[1])).filter((u) => !u.startsWith('data:') && r.selector.split(',').some((s) => [...classesIn(`${s}{}`)].every((c) => new RegExp(`class="([^"]* )?${c}[ "]`).test(html)))));
  /** 这一页要的每个文件：{ url, after: 等哪些到了才会去要, rank: 小的先送 }。站外的文件一律报错 */
  function wants(url) {
    const html = get(url).text, tags = html.replace(/<!--[\s\S]*?-->/g, '').match(/<(link|script|img|source|iframe|video|audio)\b[^>]*>/g) || [], list = new Map();
    const add = (u, after, rank, from = url) => { const p = full(u, from); if (!p) throw new Error(`${url} 要了站外的文件 ${u}`); const old = list.get(p); if (!old) list.set(p, { url: p, after, rank }); else if (!after.length) old.after = []; return p; };
    let css = []; const scripts = [];
    // <picture>：浏览器只拿其中一份。按最多的情况算：电脑上，排在最前面的格式里最大的那一份；手机上另有小的
    const inside = new Set(); for (const [box] of html.matchAll(/<picture\b[^]*?<\/picture>/g)) { const list = box.match(/<(?:source|img)\b[^>]*>/g), best = list.find((t) => /^<source/.test(t) && !attr(t, 'media')); for (const t of list) if (best || /^<source/.test(t)) inside.add(t); if (best) add(attr(best, 'srcset').split(',').map((x) => x.trim().split(/\s+/)).sort((a, b) => parseInt(b[1], 10) - parseInt(a[1], 10))[0][0], [], 5); }
    for (const t of tags) {
      if (inside.has(t)) continue;
      const rel = attr(t, 'rel') || '', src = attr(t, 'src'), href = attr(t, 'href');
      if (/^<link/.test(t) && /(^| )(stylesheet)( |$)/.test(rel)) css.push(add(href, [], 1));
      else if (/^<link/.test(t) && /^(preload|modulepreload)$/.test(rel)) add(href, [], attr(t, 'as') === 'fetch' ? 4 : attr(t, 'as') === 'font' ? 2 : 3);
      else if (/^<script/.test(t) && src) scripts.push(add(src, [], 3));
      else if (src && attr(t, 'loading') !== 'lazy' && attr(t, 'preload') !== 'none') add(src, [], 5);
    }
    // 字体：样式到了、开始排版才去要。三种粗细每页都有；等宽的看页面里有没有用到的地方；写了 unicode-range 的，页面里有那些字才要，首页大字的那几份在 <head> 里写明先拿哪一份，不在这里猜
    const mono400 = /<(kbd|code|pre)\b|class="[^"]*\bmono\b/.test(html), mono500 = false; // 等宽的 500 只在做题、录音开始以后才用到
    for (const c of css) for (const f of faces(c)) if (!f.mono || (f.weight === 500 ? mono500 : mono400)) add(f.url, css, 2);
    for (const c of [...css]) for (const u of pictures(c, html)) add(u, [c], 5, c);
    // 脚本自己再去要的
    const run = (re) => { const s = scripts.find((x) => re.test(x)); return s && [...css, ...scripts.slice(0, scripts.indexOf(s) + 1)]; };
    const quiz = run(/\/quiz\.js$/), app = quiz && html.match(/<[^>]*id="quiz-app"[^>]*>/)[0]; if (quiz) for (const k of ['data-src', 'data-fsrs']) add(attr(app, k), quiz, 4);
    const pic = run(/\/mermaid-diagrams\.js$/), kinds = pic && [...html.matchAll(/<pre class="mermaid"><code>\s*(?:---[\s\S]*?---\s*)?([\w-]+)/g)].map((m) => m[1]);
    if (pic) for (const f of diagram(kinds)) add(f.url, f.after.length ? f.after : pic, 4);
    return [...list.values()];
  }
  /** 画图的程序 mermaid 拆成很多小文件，一层引一层。给出这几种图要的每个文件和它等谁：先入口，再画这种图的，流程图和状态图最后还要排位置的 dagre */
  const ENTRY = '/assets/vendor/mermaid/mermaid.esm.min.mjs', PART = { flowchart: ['flowDiagram', 'dagre'], graph: ['flowDiagram', 'dagre'], 'stateDiagram-v2': ['stateDiagram-v2', 'dagre'], gantt: ['ganttDiagram'], sequenceDiagram: ['sequenceDiagram'] };
  function diagram(kinds) {
    const out = new Map(), walk = (u, after) => { if (out.has(u)) return; out.set(u, { url: u, after }); for (const x of imports(u)) walk(x, [u]); };
    walk(ENTRY, []); const later = [...out.keys()].flatMap((u) => [...get(u).text.matchAll(/import\("(\.[^"]+)"\)/g)].map((m) => full(m[1], u)));
    for (const k of new Set(kinds)) for (const name of PART[k] || [k]) { const f = later.find((x) => path.basename(x).startsWith(name + '-')); if (!PART[k] || !f) throw new Error(`不认得的图：${k}（${name}）。在 check/speed.mjs 和 src/lib/diagram.ts 的 PART 里各加一行`); walk(f, [...out.keys()]); }
    return [...out.values()];
  }

  /** 算一次。how：first 第一次来；next 刚看过站里别的页（样式、字体、公用脚本都在，连接也还在）；again 过了十分钟再来（GitHub Pages 只让存十分钟，每个文件要问一声变没变） */
  function load(url, net, how = 'first') {
    const page = get(url), shared = new Set(how === 'next' ? wants('/404.html').map((x) => x.url) : []);
    const files = [{ url, after: null, rank: 0 }, ...wants(url).filter((x) => !shared.has(x.url))].map((x) => ({ ...x, left: HEAD + (how === 'again' ? 0 : get(x.url).sent), got: 0, asked: null, done: null }));
    const by = new Map(files.map((x) => [x.url, x])), [doc] = files, half = net.rtt / 2, perMs = net.mbps * 125, inAir = [];
    let t = how === 'next' ? 0 : 3 * net.rtt /* 查地址、接通、加密，各一个来回 */, room = how === 'next' ? 4 * FIRST_WINDOW : FIRST_WINDOW, link = 0, seen = null, text = null; doc.asked = t;
    const done = (u) => { const f = by.get(u); return !f || f.done !== null; };
    for (; files.some((f) => f.done === null); t++) {
      if (t > 60000) throw new Error(`${url} 一分钟还没算完，是不是有文件互相等？`);
      while (inAir.length && inAir[0].at <= t) { const { f, n } = inAir.shift(); f.got += n; room += 2 * n; /* 确认回来：腾出这么多，窗口再大这么多 */ if (f.left <= 1e-6 && f.got >= f.size - 1) f.done = t; if (f === doc && seen === null) seen = t; }
      if (seen !== null) for (const f of files) if (f.asked === null && (f.after.length ? f.after.every(done) && (!f.after.some((u) => /\.js$/.test(u)) || doc.done !== null) : true)) f.asked = t;
      if (text === null && seen !== null && files.every((f) => f.rank !== 1 || f.done !== null)) text = t; // 样式到了，字就画出来了
      link = Math.min(link + perMs, perMs * 2);
      for (const f of [...files].sort((a, b) => a.rank - b.rank)) { if (f.asked === null || f.left <= 1e-6 || t < f.asked + net.rtt / 2 + net.server) continue; f.size ??= f.left; const n = Math.min(f.left, link, room); if (n <= 0) break; f.left -= n; link -= n; room -= n; inAir.push({ at: t + half, f, n }); }
    }
    const elements = (page.text.replace(/<script[\s\S]*?<\/script>/g, '').match(/<[a-z]/g) || []).length;
    return { url, text, all: Math.max(...files.map((f) => f.done)), files: files.length, sent: files.reduce((n, f) => n + get(f.url).sent, 0), html: page.sent, elements, list: files.map((f) => ({ url: f.url, asked: f.asked, done: f.done, sent: get(f.url).sent })) };
  }
  /** 每一页的网址；moved 是只负责跳走的旧网址 → 新网址 */
  const pages = [], moved = new Map();
  (function walk(d, u) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) { if (!/^(assets|stt|pagefind|_astro)$/.test(e.name)) walk(path.join(d, e.name), u + e.name + '/'); } else if (e.name === 'index.html') { const to = get(u).text.match(/http-equiv="refresh" content="0; url=([^"]+)"/); to ? moved.set(u, to[1]) : pages.push(u); } } })(DIST, '/');
  pages.push('/404.html');
  return { pages: pages.sort(), moved, load, wants, diagram, get };
}

// node check/speed.mjs [dist] [几页]：把最慢的列出来
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const s = site(path.resolve(process.argv[2] || path.join(import.meta.dirname, '../dist'))), n = +(process.argv[3] || 20), ms = (x) => String(Math.round(x)).padStart(6);
  for (const [k, net] of Object.entries(NETS)) {
    const all = s.pages.map((u) => ({ ...s.load(u, net), next: s.load(u, net, 'next').all, again: s.load(u, net, 'again').all })).sort((a, b) => b.all - a.all), mid = (f) => { const v = all.map(f).sort((a, b) => a - b); return v[v.length >> 1]; };
    console.log(`\n${net.name}（来回 ${net.rtt} 毫秒，${net.mbps} Mbps）：${all.length} 页，全部到齐超过 1 秒的 ${all.filter((x) => x.all > 1000).length} 页；中间那一页 见字 ${mid((x) => x.text)}、到齐 ${mid((x) => x.all)}、站内翻页 ${mid((x) => x.next)}、过十分钟再来 ${mid((x) => x.again)}\n  见字  到齐  翻页  再来  文件  传输KB  元素  网址`);
    if (k === 'usual') for (const x of all.slice(0, n)) console.log(ms(x.text), ms(x.all), ms(x.next), ms(x.again), ms(x.files), ms(x.sent / 1024), ms(x.elements), ' ' + x.url);
  }
}
