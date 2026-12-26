// 全站内容的唯一入口。页面怎么分类、首页放什么，都来自 config/taxonomy.json 和 pages.json，改数据就能搬，不用改版式。
import fs from 'node:fs';
import path from 'node:path';
import tax from '../config/taxonomy.json';
import places from '../config/pages.json';
import review from '../config/review.json';
import done from '../config/ready.json';
/** read/read.py 从仓库读出来的数据；没有就先跑 npm run read */
const read = (f: string) => JSON.parse(fs.readFileSync(path.resolve('.data', f), 'utf8'));
export type Lang = 'zh' | 'en';
/** 一页的标签（config/pages.json）。chapter 只有一个：九章之一，或者 beside:…（不在九章里的地方）。question 是这一页回答的那一个问题；also 是相关的章；next 是读完接着看的一两页；order 是成套的文件里的第几份 */
export type Two = { zh: string; en: string };
export type Tag = { id: string; title: string; chapter: string; group?: string; order?: number; question?: Two; also?: string[]; next?: string[]; kind: string; line: string; stage: string };
export type Page = { scene?: any; src: string; url: string; h1: string; toc: Toc[]; html: string; title: string; desc: string; date: string; mark?: string };
export type Toc = { id: string; t: string; l: number; c: Toc[] };
export const site: Record<Lang, any> = { zh: read('zh.json'), en: read('en.json') };
export const terms: any[] = read('terms.json').filter((t: any) => t.cat !== '软件');
export const tags: Tag[] = [...(places as Tag[])];
export const T = tax;
/** 网站默认用英文：大门 / 是英文首页，中文首页在 /zh/；其余网址一个不动（中文页没有前缀，英文页在 /en/） */
export const homeUrl = (l: Lang) => (l === 'zh' ? '/zh/' : '/');
for (const l of ['zh', 'en'] as const) { site[l].pages['index.md'].url = homeUrl(l); for (const p of Object.values<any>(site[l].pages)) p.html = p.html.replace(l === 'zh' ? /href="\/(#[^"]*)?"/g : /href="\/en\/(#[^"]*)?"/g, `href="${homeUrl(l)}$1"`); }
/** 场景练习：content/scenes 里一个文件一个场景，自动进站、进搜索、进它那一章 */
const scenes = Object.values(import.meta.glob('../content/scenes/*.json', { eager: true, import: 'default' })) as any[];
for (const s of scenes) {
  const id = `scenes/${s.id}.md`;
  tags.push({ id, title: s.zh.title, chapter: s.chapter, group: s.group, question: s.question, also: s.also, kind: '场景练习', line: '通用', stage: s.stage || '全程' });
  for (const l of ['zh', 'en'] as const) site[l].pages[id] = { src: id, url: `${l === 'zh' ? '/' : '/en/'}scenes/${s.id}/`, h1: s[l].title, toc: [], html: `<p>${s[l].line}</p>`, title: s[l].title, desc: s[l].first, date: '', scene: s };
}
/** 语音文件不进 Git（见 speech/get.mjs）；没有它，「开口练」就不给「转成文字」的按钮 */
export const hasSpeech = fs.existsSync(path.resolve('.public/stt/transformers.min.js'));
/** 手册只讲硬件制造。不在范围里的页照样生成、旧地址照样能开，只是不进菜单、列表和搜索；改 taxonomy.json 的 scope 就能放回来 */
export const off = (id: string) => T.scope.off.some((x: string) => (x.endsWith('/') ? id.startsWith(x) : id === x));
for (const t of tags) if (off(t.id)) t.chapter = 'off';
export const L = (l: Lang, zh: string, en: string) => (l === 'zh' ? zh : en);
/** 核对标记：只有真的由 AI 对照公开资料核对过的页才写「核对过」，记在 review.json（用 read/approve.py 写），中文、英文分开记。别的页一律写「还没核对」。没有人审过哪一页，这里不能写成有人审过。
    0 是还没核对，2 是核对过（样式表给 2 一个绿点）。页改过以后日期不变，check/data.test.mjs 会提醒 */
export const RV = (l: Lang): Record<number, string> => ({ 0: L(l, '还没核对', 'Not checked yet'), 2: L(l, 'AI 对照公开资料核对过', 'Checked by AI against public sources') });
export const reviewOf = (l: Lang, id: string) => { const m = (review.pages as any)[id]?.[l]; return { state: m ? 2 : 0, date: m?.date as string | undefined }; };
export const tagOf = new Map(tags.map((t) => [t.id, t]));
export const page = (l: Lang, id: string): Page | undefined => site[l].pages[id];
/** 像写书一样：先有大纲，一章一章写。每页在每种语言里是三种状态之一：ready 写好了（config/ready.json），revising 有页、在修订，unwritten 还没有页。
    菜单、搜索、问答、llms.txt、首页只送读者去写好的页；修订中的页留在原来的网址，正文一个字不少，开头一句话说明。
    做题页和术语表是自动生成的，首页、「关于」和投稿模板不是手册的内容，不分状态。不再更新的软件页另有说明（off） */
export type State = 'ready' | 'revising' | 'unwritten';
const plainPage = (id: string) => /^quiz\/|^core\/reference\/glossary\.md$/.test(id) || ['首页', '关于', '写作模板'].includes(tagOf.get(id)?.kind || '');
export const stateOf = (l: Lang, id: string): State => (!page(l, id) ? 'unwritten' : off(id) || plainPage(id) || (done.pages as any)[id]?.[l] ? 'ready' : 'revising');
export const ready = (l: Lang, id: string) => stateOf(l, id) === 'ready' && !off(id);
export const STATE = (l: Lang): Record<State, string> => ({ ready: '', revising: L(l, '修订中', 'Being revised'), unwritten: L(l, '还没写', 'Not written yet') });
export const REVISING = (l: Lang) => L(l, '这一页正在修订，内容还可以看，结构会变。', 'This page is being revised. The text still holds; its structure will change.');
export const base = (l: Lang) => (l === 'zh' ? '/' : '/en/');
/** 九章（config/taxonomy.json 的 chapters）。前五章是路上的五段（on: path），后四章整条路都用（on: all） */
export type Step = Two & { name: string; who: Two; page?: string };
export type Chapter = Two & { id: string; n: number; on: string; d: string; den: string; groups?: (Two & { id: string })[]; steps?: Step[] };
export const CHAPTERS = tax.chapters as Chapter[];
export const chapter = (id?: string) => CHAPTERS.find((c) => c.id === id);
export const chapterUrl = (l: Lang, id: string) => `${base(l)}chapters/${id}/`;
/** 九章分两组，菜单和首页的图用同样的字 */
export const PARTS = (l: Lang) => [{ on: 'path', t: L(l, '路上的五段', 'Five parts of the path') }, { on: 'all', t: L(l, '整条路都用的', 'Used all the way') }].map((p) => ({ ...p, list: CHAPTERS.filter((c) => c.on === p.on) }));
/** 首页那张图说的话，写成字：给读屏软件，也放在 llms.txt 最前面。先后、哪两段同时、为什么往回走，都和图上一样 */
export const ROUTE = (l: Lang) => {
  const [road, all] = PARTS(l).map((p) => p.list.map((c) => `${c.n} ${L(l, c.zh, c.en)}`)), won = CHAPTERS.find((c) => c.n === 5)!.steps!.at(-1)!, back = T.back[l].join(L(l, '', ' '));
  return L(l, `1 到 5 按先后走成一圈：${road.slice(0, 3).join('，')}，然后 ${road[3]}和 ${road[4]}同时进行，再回到 1。中间是客户信任：${won.zh}。从 5 往回走有两条路：${back}6 到 9 整条路都用：${all.join('，')}。`,
    `Chapters 1 to 5 make one round, in this order: ${road.slice(0, 3).join(', ')}. Then ${road[3]} and ${road[4]} run at the same time, and the round starts again at 1. In the middle stands customer trust: ${won.en[0].toLowerCase() + won.en.slice(1)}. Two ways lead back from 5. ${back} Chapters 6 to 9 are used all the way: ${all.join(', ')}.`);
};
/** 短标题：冒号后面的解释去掉，列表里用；整句在页面上 */
export const short = (t: string) => {
  const [a, b] = t.replace(/^(扩展|Extension)[：:]\s*/, '').split(/[：:]/);
  return b && (a.length < 5 || /^(Customer call|DFM review|FAT day|Who decides|Quality sense)$/.test(a)) && !/^\d/.test(a) ? t : a.trim();
};
export type Item = { id: string; url: string; t: string; full: string; tag: Tag; state: State };
/** 缩短以后和别的页撞名的（两页都叫「中途接手一个项目」），就用整个标题 */
const same: Partial<Record<Lang, Set<string>>> = {};
const twice = (l: Lang) => (same[l] ||= (() => { const seen = new Set<string>(), out = new Set<string>(); for (const t of tags) { if (off(t.id)) continue; const p = page(l, t.id); if (!p) continue; const x = short(p.h1); if (seen.has(x)) out.add(x); seen.add(x); } return out; })());
export const item = (l: Lang, t: Tag): Item | null => {
  const p = page(l, t.id);
  return p ? { id: t.id, url: p.url, t: twice(l).has(short(p.h1)) ? p.h1 : short(p.h1), full: p.h1, tag: t, state: stateOf(l, t.id) } : null;
};
const every = (l: Lang, f: (t: Tag) => boolean): Item[] => tags.filter((t) => !off(t.id) && f(t)).map((t) => item(l, t)).filter(Boolean) as Item[];
/** 写好的页。要连修订中的一起，用 later */
export const items = (l: Lang, f: (t: Tag) => boolean) => every(l, f).filter((i) => i.state === 'ready');
export const later = (l: Lang, f: (t: Tag) => boolean) => every(l, f).filter((i) => i.state !== 'ready');
/** 搜一个词，先给讲它的页，再给用到它的页：0 讲清楚一件事（怎么做、为什么、速查、检查表），1 拿来用的（模板、英语情境、场景练习、目录），2 例子和练习（两个虚构项目、案例、题）。只看类型，不为哪个词开例外 */
export const rank = (t?: Tag): 0 | 1 | 2 => (!t || ['案例', '练习'].includes(t.kind) || /^beside:(heron|falcon)$/.test(t.chapter) ? 2 : ['怎么做', '为什么', '速查', '检查表'].includes(t.kind) ? 0 : 1);
const hidden = new Set(['并入入口', '首页', '关于']);
/** 计划要写、还没有页的（taxonomy.json 的 planned）。那一页进了 pages.json，这里自动不算，不用两边改 */
const planned = (l: Lang, k: string): Item[] => T.planned.filter((x) => x.chapter === k && !page(l, x.id)).map((x) => ({ id: x.id, url: '', t: x[l], full: x[l], tag: { id: x.id, title: x.zh, chapter: k, group: (x as any).group, kind: '', line: '', stage: '' }, state: 'unwritten' }));
/** 一章或一个 beside: 地方的大纲：三种状态都在，先看 order，再看小标题，再看 pages.json 里写的先后；还没写的排在自己那一组最后 */
export const outline = (l: Lang, k: string): Item[] => {
  const groups = chapter(k)?.groups?.map((g) => g.id) || [], at = (i: Item) => i.tag.order ?? groups.indexOf(i.tag.group || '');
  return [...every(l, (t) => t.chapter === k && (!hidden.has(t.kind) || !!chapter(k))), ...planned(l, k)].sort((a, b) => at(a) - at(b));
};
/** 其中写好的。上一页下一页、llms.txt、页数都用它 */
export const inside = (l: Lang, k: string) => outline(l, k).filter((i) => i.state === 'ready');
/** 一章的大纲，分成带小标题的几组；没有小标题的章只有一组 */
export const grouped = (l: Lang, k: string): { t: string; list: Item[] }[] => {
  const list = outline(l, k), groups = chapter(k)?.groups;
  return groups ? groups.map((g) => ({ t: L(l, g.zh, g.en), list: list.filter((i) => i.tag.group === g.id) })) : [{ t: '', list }];
};
/** 步骤里没有页可以指的那几步。菜单把它们列在「还没写」里 */
export const openSteps = (l: Lang, k: string) => (chapter(k)?.steps || []).filter((s) => !s.page || (!page(l, s.page) && !T.planned.some((x) => x.id === s.page))).map((s) => L(l, s.zh, s.en));
export const question = (l: Lang, t?: Tag) => t?.question?.[l] || '';
/** 首页「你现在卡在哪」：人话在前，只指到写好的页。to 是搜索和问答从这句话直接去的那一页：场景、p、「先做」的第一页，都没写好就没有；asks 不管写好没有，只给问答框比词用。一页写好的都没有，这一行就不出现 */
export const situations = (l: Lang, all = false) => tax.situations.map((s: any) => {
  const [does, say, cases] = [s.do, s.say, s.case].map((ids: string[] = []) => ids.filter((id) => ready(l, id))), scene = s.scene && ready(l, `scenes/${s.scene}.md`) ? s.scene : '', to: string = scene ? `scenes/${scene}.md` : s.p && ready(l, s.p) ? s.p : does[0] || '';
  return { ...s, asks: s.scene ? `scenes/${s.scene}.md` : s.p, scene, do: does, say, case: cases, t: L(l, s.zh, s.en), says: L(l, s.line, s.lineen), by: L(l, s.who, s.whoen), to, url: to && page(l, to)!.url };
}).filter((s) => all || s.scene || s.do.length || s.say.length || s.case.length);
// 「并入入口」是归类用的内部叫法，给读者看写「目录」
export const kind = (l: Lang, k: string) => (l === 'zh' ? (k === '并入入口' ? '目录' : k) : (tax.kinds as any)[k] || k);
/** 接着用：pages.json 里给这一页手写的一两页，只放写好的。没有就不放 */
export const next = (l: Lang, t?: Tag) => (t?.next || []).map((id) => tagOf.get(id)).filter((x) => x && ready(l, x.id)).map((x) => item(l, x!)) as Item[];

/** 卡片上的一行说明：这一页自己的第一句话。去掉「结果：」这类开头；太长被截断的，停在第一个说得通的地方，不用省略号 */
export const blurb = (l: Lang, id: string): string => {
  const p = page(l, id); if (!p || p.scene) return p?.scene ? p.scene[l].line : '';
  let s = p.desc.replace(/^(结果|目标|这一步决定什么|Result|Goal|Outcome|What you practi[cs]e)[：:]\s*/, ''), first = (s.match(/^.+?[。！？](?![”」』）])|^.+?[.!?](?=\s+[A-Z"“]|$)/) || [s])[0];
  if (first.endsWith('…') || first.length > (l === 'zh' ? 64 : 130)) {
    let deep = 0, cut = 0; const least = l === 'zh' ? 14 : 36;
    for (const [i, c] of [...first].entries()) { if (/[（(「“]/.test(c)) deep++; else if (/[）)」”]/.test(c)) deep--; else if (!deep && i >= least && (/[：；，]/.test(c) || (/[:;,]/.test(c) && first[i + 1] === ' '))) { cut = i; break; } }
    first = cut ? first.slice(0, cut) : '';
  }
  first = first.replace(/[。.：:；;，,]$/, '').replace(/\p{Extended_Pictographic}/gu, '').trim(); return first && first[0].toUpperCase() + first.slice(1);
};
