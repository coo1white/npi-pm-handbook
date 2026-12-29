// 给 AI 读的那一份：每个内容页都有 Markdown，字没丢，都写着核对过没有、只是参考；总目录不多不少
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { JSDOM } from 'jsdom'; import { NOTICE } from '../src/lib/site.ts'; import { DIST, LIVE, STATES, data, file, pages, read, stateAt, tax } from './site.mjs';
const none = (l) => assert.deepEqual(l.slice(0, 12), []), COPIES = []; const walk = (d, u) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) e.isDirectory() ? walk(path.join(d, e.name), u + e.name + '/') : e.name.endsWith('.md') && COPIES.push(u + e.name); }; walk(DIST, '/');
const lang = (u) => (u.startsWith('/en/') ? 'en' : 'zh'), page = (u) => u.replace(/\.md$/, '/'), text = new Map(COPIES.map((u) => [u, read(u)]));
test('每个带核对标记的内容页都有一份 Markdown，页头和页面上都指过去；别的页没有', () => {
  const bad = [];
  for (const [u, h] of pages()) { const md = u.replace(/\/$/, '.md'), link = h.includes(`type="text/markdown" href="${md}"`), seen = h.includes(`<a href="${md}">`) || h.includes(`<a class="link" href="${md}">`); if (!!file(md) !== link) bad.push(u + ' 页头'); if (link && !seen && !/\/scenes\//.test(u)) bad.push(u + ' 看得见的链接'); if (link && !/class="rv"/.test(h)) bad.push(u + ' 没有核对标记'); }
  none(bad); assert.ok(COPIES.length > 200); none(COPIES.filter((u) => /\/_|\/software\//.test(u)));
});
test('每份都写着核对过没有、只是参考、网页地址，而且和网页上的审核标记一样', () => {
  none(COPIES.filter((u) => { const t = text.get(u), mark = new JSDOM(read(page(u))).window.document.querySelector('.rv').textContent.trim(), top = t.slice(0, 1200); return !(t.startsWith('# ') && top.includes(mark.split(/[，,]/)[0]) && top.includes(NOTICE[lang(u)]) && top.includes(LIVE + page(u))); }));
});
test('字没丢：网页正文里的每一段，Markdown 里都有', () => {
  const plain = (s) => s.replace(/&(amp|lt|gt|quot|nbsp|#\d+);/g, '').replace(/[^\p{L}\p{N}]/gu, ''), lost = [];
  for (const l of ['zh', 'en']) for (const p of Object.values(data(l).pages)) { const t = text.get(p.url.replace(/\/$/, '.md')); if (!t) continue; const all = plain(t.replace(/\]\([^)]*\)/g, ']')), d = new JSDOM(p.html).window.document; d.querySelectorAll('.fbar, .raw summary, .footnote-backref, sup, .admonition-title, .mermaid, script, style').forEach((e) => e.remove()); const w = d.createTreeWalker(d.body, 4); while (w.nextNode()) { const x = plain(w.currentNode.data); if (x.length > 3 && !all.includes(x)) { lost.push(p.url + ' ' + w.currentNode.data.trim().slice(0, 60)); break; } } }
  none(lost);
});
test('没有剩下网站工具专用的写法，链接都是完整网址，而且打得开', () => {
  const bad = []; for (const [u, t] of text) { const body = t.replace(/^ *(`{3,}|~{3,})[^]*?^ *\1/gm, '').replace(/`[^`\n]*`/g, ''); for (const x of [/^\s*(!!!|\?\?\?|===)[ +]/m, /\{:?\s*[#.][\w-]+[^}]*\}/, /:(material|octicons|fontawesome)-/, /<\/?(div|span|small)\b/]) if (x.test(body)) bad.push(u + ' ' + body.match(x)[0].trim()); for (const [, a] of body.matchAll(/\]\(([^)\s]+)/g)) { if (a.startsWith('#') || /^https?:\/\/(?!yokoten\.app)/.test(a) || a.startsWith('mailto:')) continue; if (!a.startsWith(LIVE)) bad.push(u + ' ' + a); else if (!file(decodeURI(a.slice(LIVE.length)).replace(/[#?].*/, ''))) bad.push(u + ' 断链 ' + a); } }
  none(bad);
});
test('首页说「九章里每一页都有 Markdown 版」：真的都有', () => { const list = STATES.filter((x) => /^\d-/.test(x.tag.chapter) && x.tag.kind !== '并入入口'); /* 入口页只有链接，不是文章 */ assert.ok(list.length > 100); none(list.filter((x) => !COPIES.includes(x.url.replace(/\/$/, '.md'))).map((x) => x.url)); });
// 总目录只列写好的页，加上术语索引。一种语言太长时会自动拆成一章一个文件（lib/agent.ts 的 LIMIT），这里把拆开的拼回来看
const LIMIT = 30000, LISTED = COPIES.filter((u) => /\/terms\.md$/.test(u) || stateAt(u) === 'ready'), WAITING = COPIES.filter((u) => !LISTED.includes(u)), rowsOf = (t) => [...t.matchAll(/^- \[(.+?)\]\((\S+?\.md)\): (.+)$/gm)];
const files = (k) => [`/llms-${k}.txt`, ...[...read(`/llms-${k}.txt`).matchAll(new RegExp(`\\]\\(\\S+?(/llms-${k}-[\\w-]+\\.txt)\\)`, 'g'))].map((m) => m[1])], whole = (k) => files(k).map(read).join('\n');
test('llms.txt 正好列出写好的页，每页一行，中英文分开，写明只是参考；修订中的不列', () => {
  const t = read('/llms.txt'), rows = rowsOf(t), urls = rows.map((r) => r[2].slice(LIVE.length));
  assert.deepEqual([...urls].sort(), [...LISTED].sort()); none(rows.filter((r) => r[3].length < 12).map((r) => r[0])); for (const l of ['zh', 'en']) assert.ok(t.includes(NOTICE[l]));
  let l = ''; for (const x of t.split('\n')) { if (x.startsWith('## ')) l = x.startsWith('## 中文') ? 'zh' : 'en'; const m = x.match(/^- \[.+?\]\(https:\/\/[^/]+(\S+?)\)/); if (m) assert.equal(lang(m[1]), l, x); }
  for (const k of ['en', 'zh']) assert.deepEqual(rowsOf(whole(k)).map((r) => r[2].slice(LIVE.length)).sort(), LISTED.filter((u) => lang(u) === k).sort());
  assert.match(read('/robots.txt'), /llms\.txt/); for (const u of ['/', '/zh/']) assert.match(read(u).split('<main')[1], /<a [^>]*href="\/llms\.txt"/, u); // 看得见的链接，<head> 里那个不算
});
test('每份总目录 AI 一次取得完', (t) => {
  for (const k of ['en', 'zh']) { for (const f of files(k)) assert.ok(read(f).length < LIMIT, `${f} 有 ${read(f).length} 个字符，AI 一次取不完`); const n = read(`/llms-${k}.txt`).length; t.diagnostic(`提醒：llms-${k}.txt ${files(k).length > 1 ? `已经拆成一章一个文件，一共 ${files(k).length - 1} 个` : `有 ${n} 个字符，还能加 ${LIMIT - n} 个，再多会自动拆成一章一个文件`}`); }
});
test('修订中的页，Markdown 还在原来的地址，第一行就写明正在修订；写好的页没有这一行', () => {
  const say = { zh: /^# .+\n\n> \*\*这一页正在修订/, en: /^# .+\n\n> \*\*This page is being revised/ }; none(COPIES.filter((u) => say[lang(u)].test(text.get(u)) !== WAITING.includes(u)));
});
// 一页写好的都没有的章不列
test('llms.txt 按九章排，先后和网站一样；每页写着它回答哪个问题', () => {
  for (const [k, name] of [['zh', '中文：'], ['en', 'English: ']]) { const h = [...whole(k).matchAll(/^## (.+)$/gm)].map((x) => x[1]).filter((x) => /(：|: )\d\. /.test(x)), want = tax.chapters.filter((c) => STATES.some((x) => x.l === k && x.state === 'ready' && x.tag.chapter === c.id)); assert.deepEqual(h, want.map((c) => `${name}${c.n}. ${c[k]}`)); }
  assert.match(text.get('/core/how-to/run-8d.md'), /^> 回答的问题: .+？$/m); assert.match(text.get('/en/core/how-to/run-8d.md'), /^> Answers: .+\?$/m);
});
test('做题页的 Markdown 里也没有软件题', () => { for (const u of ['/quiz/all.md', '/en/quiz/all.md']) assert.ok(!/^## (软件交付|Software delivery)/m.test(text.get(u)), u); });
