// 问答框的资料库：把手册自己的页切成一段一段，带上页名、小标题、地址和审核状态。构建时生成，不连外部网站。
import * as cheerio from 'cheerio';
import spoken from '../config/spoken.json'; import words from '../config/scope-words.json';
import { T, CHAPTERS, chapterUrl, terms, site, tagOf, off, ready, page, kind, situations, reviewOf, RV, L, question, type Lang, type Page } from './data'; import { plain } from './enhance';
const SKIP = new Set(['并入入口', '首页', '关于']);
const lines = ($: cheerio.CheerioAPI, el: any, l: Lang): string[] => {
  const n = $(el), tag = el.tagName;
  if (n.is('.form, .raw, .footnote')) return [];
  if (['pre', 'script', 'style', 'svg'].includes(tag)) return [];
  // 表格一行变一句话：第一格打头，后面每格带上自己的表头。表头那一行不单独成句
  if (tag === 'table' || n.find('table').length) return n.find('table').addBack('table').toArray().flatMap((t) => {
    const zh = l === 'zh', cell = (c: any) => { const k = $(c).clone(); k.find('sup').remove(); k.find('br, p, li').after(' '); return plain(k.text(), l).replace(/\s+/g, ' ').trim(); }, bare = (s: string) => s.replace(/[。.；;，,：:]$/, '');
    const head = $(t).find('thead th').toArray().map(cell), colon = zh ? '：' : ': ', semi = zh ? '；' : '; ';
    return $(t).find('tbody tr').toArray().map((r) => { const v = $(r).children().toArray().map(cell), rest = v.slice(1).map((x, i) => (!x || /^[—–-]$/.test(x) ? '' : (head[i + 1] && v.length > 2 ? head[i + 1] + colon : '') + bare(x))).filter(Boolean); return !v[0] && !rest.length ? '' : (v[0] ? bare(v[0]) + (rest.length ? (v.length > 2 && zh ? '。' : v.length > 2 ? '. ' : colon) : '') : '') + rest.join(semi) + (zh ? '。' : '.'); }).filter(Boolean);
  });
  if (tag === 'ul' || tag === 'ol') return n.children('li').toArray().map((li) => plain($(li).text(), l).replace(/\s+/g, ' ').trim());
  if (['div', 'section', 'blockquote', 'details'].includes(tag)) return n.children().toArray().flatMap((c) => lines($, c, l));
  return [plain(n.text(), l).replace(/\s+/g, ' ').trim()];
};
export const askData = (l: Lang) => {
  const P: any[] = [], S: any[] = [];
  // 修订中的页也收，倒数第二格标 1：ask.js 拿它来比，但不给读者看。没有它，问到一页没写好的，会错把另一页当成答案
  // 一页一行：网址、标题、类型、核对过没有（0、2）、另一个网址、简介、回答的问题、没写好是 1、核对的日期。ask.js 按位置取，加一格要加在最后
  for (const p of Object.values<Page>(site[l].pages)) {
    const t = tagOf.get(p.src);
    if (!t || off(p.src) || SKIP.has(t.kind) || /^(quiz\/|en\.md)|_template|glossary/.test(p.src)) continue;
    const i = P.length, rv = reviewOf(l, p.src); P.push([p.url, p.h1, kind(l, t.kind), rv.state, 0, p.desc, question(l, t), ready(l, p.src) ? 0 : 1, rv.date || '']);
    if (p.scene) { const s = p.scene[l]; S.push([i, '', '', [s.title, s.first, s.why, ...s.say.map((x: any) => x.t), ...s.push.map((x: any) => `${x.q} ${x.a}`)].filter(Boolean).join('\n').slice(0, 1500)]); continue; }
    const $ = cheerio.load(p.html, null, false); let id = '', h = '', buf: string[] = [], fold: string[] = []; const clean = (b: string[]) => b.filter((y) => y.length > 1 && !/^(标签|类别|分类|Tags|Category)[：:]/.test(y)).join('\n');
    const push = () => { if (/^(相关|延伸|Related|See also|自测|Check yourself|Self-check|参考|Sources|References)/i.test(h)) { buf = []; fold = []; return; } const x = clean(buf).slice(0, 1800), y = clean(fold).slice(0, 1800 - x.length); if (x.length + y.length > 15) S.push(y ? [i, id, h, x, y] : [i, id, h, x]); buf = []; fold = []; };
    $.root().children().each((_, el: any) => { if (/^h[1-4]$/.test(el.tagName)) { if (el.tagName !== 'h1') { push(); id = $(el).attr('id') || id; h = plain($(el).text().trim(), l); } } else if (el.tagName === 'details') fold.push(...lines($, el, l)); else { $(el).find('details').each((_, k: any) => { fold.push(...lines($, k, l)); $(k).remove(); }); buf.push(...lines($, el, l)); } });
    push();
  }
  // 术语：一个词一段，问「X 是什么意思」直接给解释。一个词在哪几页用得最多，问到它时那几页也往前排
  const ti = P.push([`${l === 'zh' ? '/' : '/en/'}terms/`, L(l, '术语索引', 'Term index'), kind(l, '速查'), 0, 0, '']) - 1;
  for (const t of terms as any[]) S.push([ti, t.id, [L(l, t.zh, t.en), t.ab, L(l, t.en, t.zh)].filter(Boolean).join(' / '), cheerio.load(L(l, t.dz, t.de)).root().text().trim()]);
  // 别名：同一个词的中英文和缩写，问哪个都能找到；人话：直接指到那一页
  const names = terms.map((t: any) => [t.zh, t.en, t.ab, ...(t.azh || []), ...(t.aen || [])].filter(Boolean)).filter((x: string[]) => x.length > 1);
  const used = (terms as any[]).map((t: any) => [t, (t.pages as string[]).filter((id) => !off(id)).slice(0, 2)]);
  names.push(...(T.talk as string[][]));
  const at = (id: string) => P.findIndex((x) => x[0] === page(l, id)?.url);
  const says = [...situations(l, true).map((s: any) => [s.says + ' ' + s.t, at(s.asks)]), ...(T.asks as string[][]).map(([zh, en, id]) => [L(l, zh, en), at(id)])].filter((x) => (x[1] as number) >= 0);
  const U = used.map(([t, ids]) => [L(l, t.zh, t.en), ids.map(at).filter((x: number) => x >= 0)]).filter((x) => (x[1] as number[]).length);
  return JSON.stringify({ P, S, T: ti, U, V: Object.entries(spoken as Record<string, any>).map(([id, x]) => [at(id), x[l] || []]).filter((x) => (x[0] as number) >= 0), A: names, W: says, G: [words.work[l], words.weak[l], words.life[l]], Y: words.same[l], H: { p: at(words.hide.page), ...words.hide[l] }, R: RV(l), K: CHAPTERS.map((c) => [chapterUrl(l, c.id), L(l, c.zh, c.en)]) });
};
