import { ready, rank, terms, T, site, tagOf, kind, page, situations, L, type Lang, type Page, type Toc } from './data'; import { plain } from './enhance';
const GLOSSARY = 'core/reference/glossary.md';
const flat = (t: Toc[]): Toc[] => t.flatMap((x) => [x, ...flat(x.c)]);
/** 一个词的几种叫法，去掉空格和连字符再比：GR&R、gr & r、Stage-gate 都算 */
const names = (t: any) => [...new Set([t.en, t.zh, t.ab, ...t.aen, ...t.azh].filter(Boolean).map((x: string) => x.normalize('NFKC').toLowerCase().replace(/[\s-]+/g, '')))];
/** 搜索用的小索引，只收写好的页：先是人话（「不回我」），再是术语表（g 是网址，w 里一个词一行：编号、怎么写、几种叫法；打的就是这个词才出来），再是标题和小标题，讲它的页在前（r 是 data.ts 的 rank） */
export const titles = (l: Lang) => JSON.stringify([
  ...situations(l).filter((s) => s.url).flatMap((s) => [s.says, s.t].map((t) => ({ a: 1, u: s.url, t, k: '', p: s.t }))),
  ...(T.asks as string[][]).map(([zh, en, id]) => ready(l, id) && { a: 1, u: page(l, id)!.url, t: L(l, zh, en), k: '', p: page(l, id)!.h1 }).filter(Boolean),
  ...(ready(l, GLOSSARY) ? [{ g: page(l, GLOSSARY)!.url, p: page(l, GLOSSARY)!.h1, w: terms.map((t) => [t.id, L(l, t.zh ? `${t.zh}（${[t.ab, t.en].filter(Boolean).join('，')}）` : t.en, t.en + (t.ab ? ` (${t.ab})` : '')), ...names(t)]) }] : []),
  ...Object.values<Page>(site[l].pages).filter((p) => !/(^|\/)_|^en\.md$/.test(p.src) && ready(l, p.src)).map((p) => ({ p, r: rank(tagOf.get(p.src)) })).sort((a, b) => a.r - b.r).map(({ p, r }) => ({ ...(r ? { r } : {}), u: p.url, t: p.h1, k: kind(l, tagOf.get(p.src)?.kind || ''), h: flat(p.toc).filter((h) => p.src !== 'quiz/all.md').map((h) => [h.id, plain(h.t, l)]) })),
]);
