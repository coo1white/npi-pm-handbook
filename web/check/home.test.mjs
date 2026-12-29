// 新首页说的话要是真的：数和 Excel 一样，台账和台账网页一样，引文真的在那一页上，每个链接都打得开，中英文是同一个结构
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
import { all, byClass, parse, words } from '../design/system-check.mjs'; import { CASES } from '../src/home/cases.ts';
const WEB = path.join(import.meta.dirname, '..'), ROOT = path.join(WEB, '..'), DIST = path.resolve(process.env.SITE_DIR || path.join(WEB, 'dist')), HOME = { en: '/', zh: '/zh/' };
const at = (u) => { const p = decodeURIComponent(u.split(/[?#]/)[0]), f = path.join(DIST, p, p.endsWith('/') ? 'index.html' : ''); return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null; }, read = (u) => fs.readFileSync(at(u) || assert.fail(`网站里没有 ${u}`), 'utf8');
const text = (e) => words(e).replace(/\s+/g, ' ').trim(), one = (e, name) => byClass(e, name)[0], PAGE = Object.fromEntries(Object.entries(HOME).map(([l, u]) => [l, parse(read(u))]));

test('首页的数和 Excel 里存着的一样', () => {
  const r = spawnSync(process.env.PYTHON || 'python3', ['scripts/home_files.py', '--check', 'web/src/home/files.json'], { cwd: ROOT, encoding: 'utf8' }); assert.equal(r.status, 0, `${r.error || ''}${r.stdout}${r.stderr}改了 Excel 就跑 python scripts/home_files.py --write web/src/home/files.json`);
});
/** 台账窗口上看得到的：前 n 行，和左边的几个数。「下一步」前面的状态记号（只有口头）首页不写，不比 */
const tracker = (e, n) => ({ sample: text(all(one(e, 'window-bar'), (x) => x.tag === 'small')[0]), counts: byClass(one(e, 'side-menu'), 'nav-row').map((x) => [text(one(x, 'nav-word')), text(one(x, 'side-number') || one(x, 'side-late'))]),
  rows: byClass(e, 'work-row').slice(0, n).map((x) => ({ id: text(one(x, 'work-id')), item: text(one(x, 'work-item')), next: text({ kids: one(x, 'work-next').kids.filter((k) => !/\bstate\b/.test(k.a?.class)) }), who: text(one(x, 'work-who').kids[0]), dept: text(one(x, 'dept')), colour: one(x, 'dept').a.class, due: all(x, (y) => y.tag === 'time')[0].a.datetime, says: text(one(x, 'work-due')), late: byClass(x, 'bad-word').length })) });
for (const [l, file] of [['en', 'project-book-en'], ['zh', 'project-book']]) test(`首页的台账窗口，就是按钮打开的那份台账的开头：编号、事项、下一步、找谁、日期、几条：${l}`, () => {
  const url = `/assets/downloads/${file}.html`, first = all(PAGE[l], (x) => x.tag === 'section').at(-1), html = read(url), book = parse(html.slice(0, html.indexOf('<script id="source"'))), view = all(book, (x) => x.a.id === 'needs-action')[0]; assert.ok(view, '台账网页里没有「近期待办」');
  assert.deepEqual(all(first, (x) => x.tag === 'a' && x.a.href).map((x) => x.a.href), [`/assets/downloads/${file}.xlsx`, url]);
  const mine = tracker(first, 9), theirs = tracker(book, 4); assert.equal(mine.rows.length, 4); assert.deepEqual(mine.rows, theirs.rows); assert.ok(theirs.counts.length >= mine.counts.length && mine.counts.length > 5);
  assert.deepEqual(mine.counts, theirs.counts.filter(([name]) => mine.counts.some(([x]) => x === name))); assert.equal(mine.sample, theirs.sample);
  // 读屏听到的那一句，说的是第一行
  const say = text(all(first, (x) => x.tag === 'figcaption')[0]); for (const x of [mine.rows[0].item, mine.rows[0].next.replace(/^.*?[:：]\s*/, '')]) assert.ok(say.includes(x), say);
});
test('九种情况：英文怎么说，一字不差写在它通到的三页里', () => {
  // 那句话不一定在「还能怎么说」通到的那一页，也可能在「看每一步」或工具那一页：三页里有一页写着就行
  const plain = (s) => s.replace(/[\s\u200b]+/g, '').replace(/[’']/g, "'"), source = (p) => plain(fs.readFileSync(path.join(ROOT, 'i18n/en', p), 'utf8')), cases = CASES.flatMap((g) => g.cases); assert.ok(cases.length > 5);
  for (const c of cases) assert.ok([c.steps, c.toolAt, c.wordsAt].some(({ page }) => source(page).includes(plain(c.words))), `${c.id}：三页上都没有这句话：${c.words}`);
});
for (const l of ['en', 'zh']) test(`页头、菜单、正文、页脚里每个链接都打得开，#后面的位置也在；要的文件都在：${l}`, () => {
  const bad = [], list = all(PAGE[l], (e) => e.tag === 'a' && e.a.href !== undefined); assert.ok(list.length > 60, `只看到 ${list.length} 个`);
  for (const e of list) { const u = new URL(e.a.href, 'https://site.test' + HOME[l]); if (u.origin !== 'https://site.test') { if (!u.href.startsWith('https://github.com/coo1white/yokoten')) bad.push(`外站 ${u.href}`); continue; } if (!at(u.pathname)) bad.push(`打不开 ${e.a.href}`); else if (u.hash && !new RegExp(`\\sid="?${u.hash.slice(1)}"?[\\s>]`).test(read(u.pathname))) bad.push(`没有这个位置 ${e.a.href}`); }
  for (const e of all(PAGE[l], (x) => ['script', 'link'].includes(x.tag))) { const u = e.a.src || (/stylesheet|preload|icon/.test(e.a.rel) && e.a.href); if (u && !at(u)) bad.push(`缺文件 ${u}`); } assert.deepEqual(bad, []);
});
test('以前首页上有的，现在各有去处：问手册、九章、模板在页脚，前五章在正文，两种语言互相指', () => {
  for (const [l, b] of [['en', '/en/'], ['zh', '/']]) {
    const links = (e) => all(e, (x) => x.tag === 'a' && x.a.href).map((x) => x.a.href), foot = links(all(PAGE[l], (e) => e.tag === 'footer')[0]), to = (e) => Object.fromEntries(all(e, (x) => x.a['data-lang-to'] !== undefined).map((x) => [x.a['data-lang-to'], x.a.href]));
    for (const u of ['ask/', 'chapters/', 'terms/', 'quiz/', 'toolbox/#templates', 'toolbox/#cases', 'projects/', 'about/']) assert.ok(foot.includes(b + u), b + u); assert.match(read(b + 'ask/'), /<form[^>]*\sdata-ask/); assert.equal(new Set(links(all(PAGE[l], (e) => e.tag === 'main')[0]).filter((u) => /\/chapters\/[1-9]-/.test(u))).size, 5);
    for (const part of [one(PAGE[l], 'site-head'), all(PAGE[l], (e) => e.tag === 'footer')[0], one(PAGE[l], 'drawer')]) assert.deepEqual(to(part), HOME, l);
  }
});
test('中文首页和英文首页是同一个结构', () => {
  // 不换行的 span 和断行是照各自的字定的，现在这种语言后面的勾也不在同一行，英文那句话的意思只有中文页写，都不算
  const shape = (e, deep = 0) => e.kids.flatMap((k) => (typeof k === 'string' || k.tag === 'br' || ['nav-tick', 'case-means'].includes(k.a.class) ? [] : k.tag === 'span' && k.a.class === 'nowrap' ? shape(k, deep) : [`${' '.repeat(deep)}${k.tag}.${k.a.class || ''}`, ...shape(k, deep + 1)])), body = (l) => shape(all(PAGE[l], (e) => e.tag === 'body')[0]);
  const [en, zh] = [body('en'), body('zh')]; assert.ok(en.length > 300, String(en.length)); assert.deepEqual(en, zh);
});
