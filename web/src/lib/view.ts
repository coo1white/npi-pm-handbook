import * as cheerio from 'cheerio';
import { CHAPTERS, chapter, chapterUrl, item, items, kind, site, terms, RV, reviewOf, off, homeUrl, T, page, tagOf, stateOf, STATE, L, base, type Lang, type Page, type Tag } from './data';
import { enhance, LAYOUTS, type Out } from './enhance';
export const NAV = (l: Lang) => [
  { id: 'toolbox', t: L(l, '工具', 'Tools'), u: base(l) + 'toolbox/' },
  { id: 'chapters', t: L(l, '手册', 'Handbook'), u: base(l) + 'chapters/' },
  { id: 'projects', t: L(l, '示例', 'Examples'), u: base(l) + 'projects/' },
];
/** 手机菜单最上面的去处：页头在手机上收起来的三个也在这里 */
export const ALSO = (l: Lang) => [{ id: 'home', t: L(l, '首页', 'Home'), u: homeUrl(l) }, ...NAV(l), { id: 'ask', t: L(l, '问手册', 'Ask the handbook'), u: base(l) + 'ask/' }];
/** 首页和新页头的菜单用的九章 */
export const chapterList = (l: Lang) => CHAPTERS.map((c) => ({ n: c.n, id: c.id, on: c.on, name: L(l, c.zh, c.en), url: chapterUrl(l, c.id) }));
/** 页头里亮哪一个去处。三个去处和首页一样：工具、手册、示例。练习、问手册、术语算在手册里 */
export const placeOf = (sec?: string) => ({ ask: 'chapters', quiz: 'chapters', terms: 'chapters' } as Record<string, string>)[sec || ''] || sec || '';
export const sectionOf = (t?: Tag) => (chapter(t?.chapter) ? 'chapters' : ({ 'beside:falcon': 'projects', 'beside:heron': 'projects', 'beside:toolbox': 'toolbox', 'beside:cases': 'toolbox', 'beside:practice': 'quiz' } as Record<string, string>)[t?.chapter || ''] || '');
/** 附录：不在九章里的六个入口。菜单和首页最后一排共用 */
export const BESIDE = (l: Lang) => { const n = (...ks: string[]) => items(l, (t) => ks.includes(t.kind)).length, c = site[l].counts;
  const d: Record<string, string> = { toolbox: L(l, `${n('模板', '检查表')} 份，可以直接用`, `${n('模板', '检查表')} forms ready to use`), cases: L(l, `${n('案例')} 个`, `${n('案例')} cases`), terms: L(l, `${terms.length} 个词，中英文`, `${terms.length} terms, English and Chinese`), practice: L(l, `${c.questions} 道题，${c.cards} 张卡`, `${c.questions} questions, ${c.cards} cards`), ...Object.fromEntries(T.projects.map((p) => [p.id, L(l, p.d, p.den)])) };
  return T.beside.map((x) => ({ id: x.id, t: L(l, x.zh, x.en), u: base(l) + x.to, d: d[x.id] })); };
export const project = (t?: Tag) => T.projects.find((p) => 'beside:' + p.id === t?.chapter);
export const altOf = (l: Lang, id: string) => page(l === 'zh' ? 'en' : 'zh', id)?.url;
export const isCase = (t?: Tag) => t?.kind === '案例';
/** 目录页（工具箱、案例、英语这些的首页，两个虚构项目的首页）本身就是一张单子。单子里还没写好的页写成灰字「修订中」，不能点，和章页一样；看的是 ready.json，写好了自己变回链接。
    单子是表格里的链接，和一条开头的链接；一句话中间的链接是正文，不动。Markdown 原文也不动，旧网站还在用 */
export const isIndex = (t?: Tag) => ['并入入口', '项目入口'].includes(t?.kind || '');
const byUrl = new Map((['zh', 'en'] as Lang[]).flatMap((l) => Object.values<Page>(site[l].pages).map((p) => [p.url, [l, p.src]] as const)));
const listed = (l: Lang, p: Page) => {
  if (!isIndex(tagOf.get(p.src))) return p.html;
  const $ = cheerio.load(p.html, null, false);
  $('td a[href], li a[href]').each((_, a) => {
    const to = byUrl.get($(a).attr('href')!.split('#')[0]); if (!to || off(to[1]) || stateOf(...to) !== 'revising') return;
    const li = $(a).closest('td, li'); if (li.is('li') && !li.text().trim().startsWith($(a).text().trim())) return;
    $(a).replaceWith(`<span class="wait"><span>${$(a).html()}</span> <i class="word">${STATE(l).revising}</i></span>`);
  });
  return $.html();
};
/** 表的排法两遍定：先各自看放不放得下；再让同一张表的中文和英文、同一页里表头一样的几张，都用其中最窄的那一种 */
const own = new Map<string, Out>(), first = (l: Lang, p: Page) => { const k = l + p.src; if (!own.has(k)) own.set(k, enhance(listed(l, p), l, isCase(tagOf.get(p.src)))); return own.get(k)!; };
const made = (l: Lang, p: Page): Out => {
  const e = first(l, p), q = page(l === 'zh' ? 'en' : 'zh', p.src), o = q && first(l === 'zh' ? 'en' : 'zh', q).modes, pair = o?.length === e.modes.length ? o : [], at = (m?: string) => LAYOUTS.indexOf(m || 'fit');
  const all = e.modes.map(({ head }, i) => LAYOUTS[Math.max(...e.modes.flatMap((x, n) => (n === i || (head && x.head === head) ? [at(x.own), at(pair[n]?.own)] : [])))]);
  return all.every((m, i) => m === e.modes[i].own) ? { ...e } : enhance(listed(l, p), l, isCase(tagOf.get(p.src)), all);
};
export const view = (l: Lang, p: Page) => { const t = tagOf.get(p.src); const e = made(l, p); if (off(p.src)) e.html = `<p class="goal arch"><strong>${L(l, '这一页不再更新。', 'This page is no longer updated.')}</strong> ${L(l, '手册现在只讲硬件制造。软件交付的内容留在原来的地址，能看，但不在菜单和搜索里。', 'The handbook now covers hardware manufacturing only. The software pages stay at their old addresses, but they are not in the menu or the search.')}</p>` + e.html; return { t, ...e }; };
/** 审核标记，写在页头。目录页、首页、「关于」不带 */
export const markOf = (l: Lang, p: Page) => { const t = tagOf.get(p.src); if (off(p.src) || (t && ['并入入口', '首页', '关于'].includes(t.kind))) return; const r = reviewOf(l, p.src); return { state: r.state, t: RV(l)[r.state] + (r.state === 2 ? L(l, '，', ', ') + r.date : '') }; };
export const stageName = (l: Lang, t: Tag) => { const s = T.stages.find((x) => x.id === t.stage); return !t.stage ? '' : !s ? L(l, '全程', 'All stages') : L(l, s.zh, s.en); };
/** 页头要用的东西 */
export const headOf = (l: Lang, p: Page) => {
  const t = tagOf.get(p.src), c = chapter(t?.chapter), pr = project(t);
  // 标题就是菜单里那几个字（data.ts 的 short：冒号前面那一段，说不成一件事的短标签不拆）；冒号后面的放进下面那一句
  const h = (t && item(l, t)?.t) || p.h1, tail = p.h1.startsWith(h) ? p.h1.slice(h.length).replace(/^\s*[：:]\s*/, '') : '', sub = l === 'en' ? tail.charAt(0).toUpperCase() + tail.slice(1) : tail;
  const chips = t && t.line ? [kind(l, t.kind), !['通用', '硬件'].includes(t.line) ? L(l, t.line, (T.lines as any)[t.line]) : '', t.stage ? stageName(l, t) : ''].filter(Boolean) : [];
  return { h, sub, chips, up: c ? [chapterUrl(l, c.id), L(l, c.zh, c.en)] : pr ? [`${base(l)}projects/#${pr.id}`, L(l, pr.zh, pr.en)] : undefined };
};

/** 场景练习的七步：页里的小标题和右边目录用同一份 */
export const sceneSteps = (l: Lang) => { const t = l === 'zh' ? ['先问的一句', '怎么说', '对方会怎么顶回来', '你来', '对照', '什么时候升级', '想细看'] : ['Ask this first', 'What to say', 'How they push back', 'Your turn', 'Check yourself', 'When to escalate', 'Read more']; return ['first', 'say', 'push', 'turn', 'check', 'up', 'more'].map((id, i) => ({ id, t: t[i], c: [] })); };
