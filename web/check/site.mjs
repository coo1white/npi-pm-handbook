// 测试共用：在 jsdom 里像读者一样打开 dist/ 里的一页，执行真的脚本。网络是假的，只读得到 dist/，外站一律记下来
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
export const DIST = path.resolve(process.env.SITE_DIR || path.join(import.meta.dirname, '../dist'));
export const ORIGIN = 'https://example.test', LIVE = 'https://yokoten.app';
export const file = (p) => { const f = path.join(DIST, decodeURIComponent(p.split(/[?#]/)[0]), p.split(/[?#]/)[0].endsWith('/') ? 'index.html' : ''); return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null; };
export const read = (p) => fs.readFileSync(file(p) || assertFile(p), 'utf8');
const assertFile = (p) => { throw new Error(`网站里没有 ${p}`); };
export const data = (name) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '../.data', name + '.json'), 'utf8'));
export const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
export const until = async (what, f) => { for (let i = 0; i < 300; i++) { const v = f(); if (v) return v; await wait(20); } throw new Error('等了 6 秒还没有：' + what); };
/** 每一页：[网址, HTML]，不含跳转页 */
export const pages = () => { const out = []; const walk = (d, u) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) { if (!/^(assets|stt|pagefind|_astro)$/.test(e.name)) walk(path.join(d, e.name), u + e.name + '/'); } else if (e.name === 'index.html') { const h = fs.readFileSync(path.join(d, e.name), 'utf8'); if (!h.includes('http-equiv="refresh"')) out.push([u, h]); } } }; walk(DIST, '/'); return out; };
export async function open(url, { before, store = {}, language = 'zh-CN' } = {}) {
  const requests = [], errors = [], vc = new VirtualConsole();
  vc.on('jsdomError', (e) => { if (e.type !== 'not-implemented' && !/Not implemented|parse CSS/i.test(e.message)) errors.push(e.cause || e); });
  const found = file(url), dom = new JSDOM(found ? fs.readFileSync(found, 'utf8') : read('/404.html'), { url: ORIGIN + url, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window, d = w.document, get = (u) => { const x = new URL(u, w.location.href); requests.push(x.origin === ORIGIN ? x.pathname : x.href); return x.origin === ORIGIN ? file(x.pathname) : null; };
  Object.defineProperty(w.navigator, 'language', { value: language, configurable: true });
  for (const [k, v] of Object.entries(store)) w.localStorage.setItem(k, v);
  w.fetch = async (u) => { const f = get(u); return f ? new Response(fs.readFileSync(f)) : new Response('', { status: 404 }); };
  w.matchMedia = () => ({ matches: false, addEventListener() {} });
  w.HTMLDialogElement.prototype.showModal = function () { this.open = true; }; w.HTMLDialogElement.prototype.close = function () { this.open = false; };
  w.scrollTo = w.scrollBy = w.Element.prototype.scrollIntoView = () => {}; w.HTMLMediaElement.prototype.load = () => {};
  w.fakeImport = async (u) => { if (w.pagefindStub && /\/pagefind\//.test(u)) return w.pagefindStub; const f = get(u); if (!f || /\/pagefind\//.test(u)) throw new Error('没有 ' + u); /* 全文搜索另有一条测试 */ return import(pathToFileURL(f).href); };
  if (before) before(w);
  d.querySelectorAll('link[rel=stylesheet], link[rel=icon]').forEach((l) => get(l.href));
  // jsdom 的脚本里不能用 import()，换成上面的假的
  for (const s of d.querySelectorAll('script')) {
    if (s.src) { const f = get(s.src); if (!f) { errors.push(new Error('缺脚本 ' + s.src)); continue; } Object.defineProperty(d, 'currentScript', { value: s, configurable: true }); w.eval(fs.readFileSync(f, 'utf8').replace(/\bimport\(/g, 'fakeImport(')); }
    else if (!s.type) try { w.eval(s.textContent); } catch (e) { errors.push(e); }
  }
  w.dispatchEvent(new w.Event('load')); await wait(20);
  return { w, d, requests, errors, $: (s) => d.querySelector(s), $$: (s) => [...d.querySelectorAll(s)], close: () => w.close() };
}
/** 给 open 的 before：装好真的 mermaid 要用的东西。jsdom 不排版，字的宽高给个假的；颜色读 tokens.css。它写在全局上，所以一次只开一页 */
export const realMermaid = (w) => {
  for (const x of ['window', 'document', 'Element', 'SVGElement', 'HTMLElement', 'Node', 'DOMParser', 'XMLSerializer', 'CSSStyleSheet', 'MutationObserver', 'getComputedStyle']) globalThis[x] = x === 'window' ? w : w[x];
  globalThis.CSS = { supports: () => false, escape: (x) => x }; w.structuredClone = structuredClone; w.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 80, height: 20 }); w.SVGElement.prototype.getComputedTextLength = () => 80;
  const s = w.document.createElement('style'); s.dataset.fake = ''; s.textContent = fs.readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8').replace(/:root\[data-theme="?dark"?\]/g, 'html[data-theme=dark]'); w.document.head.append(s);
};

/** 三种状态，直接从 config/ 的几份数据算，不用网站自己的程序：这样网站算错了，检查看得出来 */
const config = (f) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, `../src/config/${f}.json`), 'utf8')), folder = path.join(import.meta.dirname, '../src/content/scenes');
export const tax = config('taxonomy'), READY = config('ready').pages, PLACES = [...config('pages'), ...fs.readdirSync(folder).filter((f) => f.endsWith('.json')).map((f) => { const s = JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8')); return { id: `scenes/${s.id}.md`, chapter: s.chapter, group: s.group, kind: '场景练习', scene: s }; })];
export const isOff = (id) => tax.scope.off.some((x) => (x.endsWith('/') ? id.startsWith(x) : id === x));
const plain = (id) => /^quiz\/|^core\/reference\/glossary\.md$/.test(id) || ['首页', '关于', '写作模板'].includes(PLACES.find((p) => p.id === id)?.kind);
/** 每一页：{ id, l, url, title, state }。不再更新的软件页是 off */
export const STATES = ['zh', 'en'].flatMap((l) => { const pages = data(l).pages; return PLACES.flatMap((t) => { const p = t.scene ? { url: `${l === 'zh' ? '/' : '/en/'}scenes/${t.scene.id}/`, h1: t.scene[l].title } : pages[t.id]; return !p || t.id === 'en.md' ? [] : [{ id: t.id, l, tag: t, url: t.id === 'index.md' ? (l === 'zh' ? '/zh/' : '/') : p.url, title: p.h1, state: isOff(t.id) ? 'off' : plain(t.id) || READY[t.id]?.[l] ? 'ready' : 'revising' }]; }); });
const byUrl = new Map(STATES.map((x) => [x.url, x]));
/** 一个网址是哪种状态；九章、工具箱这些不是一页文章的，返回 undefined */
export const stateAt = (u) => byUrl.get(u.replace(/[?#].*/, '').replace(/\.md$/, '/'))?.state;
/** 题目要的页（正则）有没有写好的：没有的话，那一题现在答不了，不算错 */
export const written = (l, want) => STATES.some((x) => x.l === l && x.state === 'ready' && want.test(x.url));
