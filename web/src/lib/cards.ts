// 首页的答案卡：读者说一句卡在哪，带路的程序（static/way/way.js）给出编号，这里是每个编号的卡。字在 home/topics.json，编号就是先后
import TOPICS from '../home/topics.json'; import words from '../config/scope-words.json';
import { L, base, page, ready, type Lang, type Toc, type Two } from './data';
type Place = { page: string; part?: Two | null };
type Topic = { id: number; page: string; pageEn?: string; ask: Two; first: Two; then: Two; who: (Place & { text: Two }) | null; tool: (Place & { text: Two }) | null; say: (Place & { text: string; exact: boolean }) | null };
const flat = (toc: Toc[]): Toc[] => toc.flatMap((x) => [x, ...flat(x.c)]), plain = (t: string) => t.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[’']/g, '').trim();
/** 手册里的一页，或者其中一节 → 网址。没有这一页、找不到那一节，就不让网站搭起来；有页、还在修订的返回空的，和菜单、搜索一样不送读者过去，写好了（ready.json）自己变成链接。part 写小标题的字：编号会变，字不会 */
const find = (l: Lang, { page: id, part }: Place) => { if (id === 'terms.md') return `${base(l)}terms/`; const p = page(l, id); if (!p) throw new Error(`答案卡要的这一页没有：${l} ${id}`);
  const at = part && flat(p.toc).find((x) => plain(x.t) === plain(part[l])); if (part && !at) throw new Error(`答案卡要的这一节没有：${p.url} ${part[l]}`); return ready(l, id) ? p.url + (at ? `#${at.id}` : '') : ''; };
/** 一张卡：ask 反问时的短句，first 第一步，then 接着做什么，url 看每一步（那一页还在修订就没有）；who 谁拍板、tool 用什么、say 英文怎么说，都是 [字, 网址]，没有就不写。hide 是手册不教的那些说法 */
export const cards = (l: Lang) => JSON.stringify({ hide: words.hide[l], cards: (TOPICS as Topic[]).map((t, i) => { if (t.id !== i) throw new Error(`答案卡的编号要从 0 起一个不缺：第 ${i} 张写的是 ${t.id}`); const url = find(l, { page: L(l, t.page, t.pageEn || t.page) });
  const cells = (['who', 'tool', 'say'] as const).flatMap((k) => { const x = t[k], to = x && find(l, x); return to ? [[k, [typeof x.text === 'string' ? x.text : x.text[l], to]]] : []; });
  return { ask: t.ask[l], first: t.first[l], then: t.then[l], ...(url && { url }), ...Object.fromEntries(cells) }; }) });
