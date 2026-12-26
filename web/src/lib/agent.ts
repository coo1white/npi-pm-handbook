// 给 AI 读的两样东西：每页一份 Markdown（网址去掉末尾的 / 加 .md），和总目录 /llms.txt。
// 都由同一条命令从同一份数据做出来，不会和网页对不上。每份都写明核对过没有、手册只是参考。
// 总目录只列写好的页；修订中的页那一份还在原来的地址，第一行就写明正在修订。
import { NAME, SITE, NOTICE } from './site'; import { inWords } from '../figures';
import { base, CHAPTERS, chapter, homeUrl, inside, kind, L, off, question, ready, reviewOf, REVISING, ROUTE, RV, site, stateOf, T, tagOf, tags, terms as allTerms, type Lang, type Page } from './data';
const NOT = new Set(['并入入口', '首页', '关于']);
/** 哪些页有 Markdown 版：讲内容的页。目录页、模板的模板、不再更新的软件页、做题程序都没有 */
export const forAgents = (p?: Page) => { const t = p && tagOf.get(p.src); return !!t && !off(p!.src) && !NOT.has(t.kind) && !/(^|\/)_|^quiz\/index\.md$/.test(p!.src); };
export const mdUrl = (p: Page) => p.url.replace(/\/$/, '.md');
const other = (l: Lang): Lang => (l === 'zh' ? 'en' : 'zh');
const status = (l: Lang, p: Page) => { const r = p.scene ? { state: 0, date: '' } : reviewOf(l, p.src); return RV(l)[r.state] + (r.state === 2 ? L(l, '，', ', ') + r.date : ''); };
const byUrl = new Map((['zh', 'en'] as Lang[]).flatMap((l) => Object.values<Page>(site[l].pages).map((p) => [p.url, p])));
/** 站内链接换成完整网址；那一页有 Markdown 版就指到 Markdown 版 */
const absolute = (md: string) => md.replace(/\]\((\/[^)\s]*)/g, (_, u: string) => { const [path, id] = u.split('#'), p = byUrl.get(path); return `](${SITE}${forAgents(p) ? mdUrl(p!) : path}${id ? '#' + id : ''}`; });
const more = (l: Lang, s: any) => { const list = s.more.filter((id: string) => ready(l, id)).map((id: string) => `- [${site[l].pages[id].h1}](${site[l].pages[id].url})`); return list.length ? [L(l, '想细看：', 'Read more:'), list.join('\n')] : []; };
const scene = (l: Lang, p: Page) => { const c0 = p.scene, c = c0[l], H = L(l, '先问的一句|怎么说|对方会怎么顶回来|你来|对照|什么时候升级|依据', 'Ask this first|What to say|How they push back|Your turn|Check yourself|When to escalate|Basis').split('|'), name: any = { zh: L(l, '中文', 'Chinese'), en: L(l, '英文', 'English') };
  return [`**${c.who}**: ${c.line}`, c.facts.map((f: string[]) => `- ${f[0]}: ${f[1]}`).join('\n'), `## ${H[0]}`, `**${c.first}**`, c.why, `## ${H[1]}`, ...c.say.map((x: any) => `${name[x.l]}:\n\n> ${x.t}`), `## ${H[2]}`, ...c.push.map((x: any) => `> ${x.q}\n\n${x.a}\n\n(${x.k})`), `## ${H[3]}`, c.turn, `## ${H[4]}`, c.marks.map((m: string) => `- ${m}`).join('\n'), ...(c.sample ? [`> ${c.sample}`] : []), `## ${H[5]}`, `- ${c.up.when}\n- ${c.up.who}\n- ${c.up.bring}`, `## ${H[6]}`, c.basis, ...more(l, c0)].join('\n\n'); };
export const markdown = (l: Lang, p: Page) => { const o = site[other(l)].pages[p.src] as Page | undefined, t = tagOf.get(p.src)!;
  return `# ${p.h1}\n\n${[
    ...(stateOf(l, p.src) === 'revising' ? [`> **${REVISING(l)}**`] : []),
    `> ${L(l, '核对情况', 'Review status')}: ${status(l, p)}`,
    `> ${NOTICE[l]}`,
    `> ${L(l, '网页', 'Web page')}: ${SITE}${p.url}`,
    ...(forAgents(o) ? [`> ${L(l, '英文版', 'Chinese version')}: ${SITE}${mdUrl(o!)}`] : []),
    ...(question(l, t) ? [`> ${L(l, '回答的问题', 'Answers')}: ${question(l, t)}`] : []),
    ...(chapter(t.chapter) ? [`> ${L(l, '章', 'Chapter')}: ${chapter(t.chapter)!.n}. ${L(l, chapter(t.chapter)!.zh, chapter(t.chapter)!.en)}`] : []),
    `> ${L(l, '类型', 'Type')}: ${kind(l, t.kind)}`,
    `> ${L(l, '许可', 'License')}: CC BY-SA 4.0`,
  ].join('\n>\n')}\n\n${absolute(p.scene ? scene(l, p) : inWords(l, (p as any).md)).trim()}\n`; };
/** 术语索引：不是一页文章，另做一份，一个词一段 */
export const termsUrl = (l: Lang) => `${base(l)}terms.md`;
const sorted = () => [...allTerms].sort((x: any, y: any) => x.en.localeCompare(y.en, 'en'));
const bare = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").trim();
/** 这个词用在哪几页：和网页上一样，只放写好的，最多三页 */
const usedIn = (l: Lang, t: any) => { const list = ((t.pages || []) as string[]).filter((id) => ready(l, id)).map((id) => site[l].pages[id] as Page).slice(0, 3); return list.length ? `\n\n${L(l, '用在：', 'Used in: ')}${list.map((p) => absolute(`[${p.h1}](${p.url})`)).join(L(l, '、', ', '))}` : ''; };
export const termsMd = (l: Lang) => `# ${L(l, '术语索引', 'Term index')}\n\n${[`> ${L(l, '核对情况', 'Review status')}: ${RV(l)[0]}`, `> ${NOTICE[l]}`, `> ${L(l, '网页', 'Web page')}: ${SITE}${base(l)}terms/`, `> ${L(l, '英文版', 'Chinese version')}: ${SITE}${termsUrl(other(l))}`, `> ${L(l, '许可', 'License')}: CC BY-SA 4.0`].join('\n>\n')}\n\n${L(l, `${allTerms.length} 个词，每个词一个不变的编号。`, `${allTerms.length} terms. Each has one ID that never changes.`)}\n\n${sorted().map((t: any) => `## ${l === 'zh' ? `${t.zh || t.en}（${t.en}${t.ab ? `, ${t.ab}` : ''}）` : `${t.en}${t.ab ? ` (${t.ab})` : ''}${t.zh ? ` / ${t.zh}` : ''}`}\n\n${bare(L(l, t.dz, t.de))}\n\n${L(l, '编号', 'ID')}: \`${t.id}\`${t.src ? `. ${L(l, '出处', 'Source')}: ${t.url ? `[${t.src}](${t.url})` : t.src}` : ''}${usedIn(l, t)}`).join('\n\n')}\n`;
/** 描述里没提到、但这一页反复用的缩写（ICA、PCA、PPAP…），AI 按缩写找得到 */
const counts = new Map<string, Map<string, number>>(), seenIn = new Map<string, number>();
const countOf = (p: Page) => { if (!counts.has(p.url)) { const n = new Map<string, number>(); for (const [w] of (p.html || '').replace(/<[^>]+>/g, ' ').matchAll(/\b[A-Z][A-Za-z]*[A-Z][A-Za-z]*\b|\bCpk\b/g)) if (w.length > 2 && w.length < 6) n.set(w, (n.get(w) || 0) + 1); counts.set(p.url, n); } return counts.get(p.url)!; };
const terms = (l: Lang, p: Page) => { if (!seenIn.size) for (const { p } of agentPages()) for (const w of countOf(p).keys()) seenIn.set(w, (seenIn.get(w) || 0) + 1); return [...countOf(p)].filter(([w, c]) => c > 2 && seenIn.get(w)! < 36 && !(p.h1 + p.desc).includes(w)).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([w]) => w).join(', '); };
const brief = (l: Lang, t: string) => { const max = l === 'zh' ? 60 : 108; t = t.replace(/\s+/g, ' '); return t.length <= max ? t : t.slice(0, max).replace(l === 'zh' ? /[，、；：（][^，、；：（]*$/ : /[ ,;:]+\S*$/, '') + '…'; };
const line = (l: Lang, p: Page) => { const w = terms(l, p), o = site[other(l)].pages[p.src] as Page | undefined, big = Math.round(((p as any).md || '').length / 1000); const notes = [kind(l, tagOf.get(p.src)!.kind), w && L(l, '还讲到 ', 'also covers ') + w, !forAgents(o) && L(l, '只有中文', 'English only'), big > 28 && L(l, `很长，约 ${big}000 字符`, `long, about ${big},000 characters`), !p.scene && reviewOf(l, p.src).state === 2 && L(l, '核对过', 'checked')].filter(Boolean); return `- [${p.h1}](${SITE}${mdUrl(p)}): ${brief(l, p.desc)} (${notes.join(L(l, '；', '; '))})`; };
const section = (l: Lang, title: string, ids: string[]) => { const list = ids.map((id) => site[l].pages[id] as Page).filter((p) => forAgents(p) && ready(l, p.src)); return list.length ? `## ${title}\n\n${list.map((p) => line(l, p)).join('\n')}\n` : ''; };
/** 一章一段：[文件名里用的名字, 标题, 那一段] */
const listing = (l: Lang): [string, string, string][] => { const done = new Set<string>(), take = (ids: string[]) => ids.filter((id) => !done.has(id) && done.add(id)), pre = L(l, '中文：', 'English: ');
  const rest = L(l, '工具箱、练习和其他', 'Toolbox, practice and the rest'), one = (id: string, title: string, ids: string[]): [string, string, string] => [id, title, section(l, pre + title, take(ids))];
  const out = [...CHAPTERS.map((c) => one(c.id, `${c.n}. ${L(l, c.zh, c.en)}`, inside(l, c.id).map((i) => i.id))), ...T.projects.map((p) => one(p.id, L(l, p.zh + '：' + p.d, p.en + ': ' + p.den), inside(l, 'beside:' + p.id).map((i) => i.id)))], last = one('rest', rest, tags.map((t) => t.id));
  last[2] += `- [${L(l, '术语索引', 'Term index')}](${SITE}${termsUrl(l)}): ${L(l, `${allTerms.length} 个词的中英文、解释、出处和编号 (速查；很长，约 ${Math.round(termsMd(l).length / 1000)}000 字符)`, `${allTerms.length} terms in English and Chinese, each with a definition, a source and an ID (Reference; long, about ${Math.round(termsMd(l).length / 1000)},000 characters)`)}\n`; return [...out, last].filter((x) => x[2]); };
export const agentPages = () => (['zh', 'en'] as Lang[]).flatMap((l) => Object.values<Page>(site[l].pages).filter(forAgents).map((p) => ({ lang: l, p })));
const note = () => { const all = agentPages().filter(({ lang, p }) => ready(lang, p.src)), ok = all.filter(({ lang, p }) => !p.scene && reviewOf(lang, p.src).state === 2).length; return [ok, all.length]; };
/** AI 一次能取完的长度。一种语言的总目录超过它，就自动改成一章一个文件（/llms-zh-1-rfq.txt），总目录只列这些文件。check/agent.test.mjs 会报还剩多少 */
export const LIMIT = 30000;
const whole = (l: Lang) => listing(l).map((x) => x[2]).join('\n');
const isLong = (l: Lang) => (intro(l) + whole(l)).length >= LIMIT;
export const parts = () => (['zh', 'en'] as Lang[]).filter(isLong).flatMap((l) => listing(l).map(([id, title, text]) => ({ lang: l, id, title, text })));
export const partText = (x: ReturnType<typeof parts>[number]) => `# ${NAME}: ${x.title}\n\n> One part of the page list. All parts: ${SITE}/llms-${x.lang}.txt\n\n${x.text}`;
const split = (l: Lang) => `## ${L(l, '中文页，一章一个文件', 'English pages, one file for each chapter')}\n\n${listing(l).map(([id, title, text]) => `- [${title}](${SITE}/llms-${l}-${id}.txt): ${L(l, `${text.split('\n- ').length - 1} 份`, `${text.split('\n- ').length - 1} pages`)}`).join('\n')}\n`;
/** 三个文件：/llms.txt 两种语言都有；/llms-en.txt 和 /llms-zh.txt 各一种，短一半，一次就能取完 */
export const llms = (only?: Lang) => intro(only) + (only ? (isLong(only) ? split(only) : whole(only)) : (['en', 'zh'] as Lang[]).map(whole).join('\n'));
const intro = (only?: Lang) => { const [ok, all] = note(); return `# ${NAME}${only ? L(only, '（中文页）', ' (English pages)') : ''}

> For project managers in hardware manufacturing, in ${CHAPTERS.length} chapters: chapters 1 to 5 follow a project from the quotation to improvement, chapters 6 to 9 are used all the way. Guides, templates, checklists, cases, English for calls and mails, and practice scenes. English and Chinese. Text CC BY-SA 4.0.

${(only ? [only] : (['en', 'zh'] as Lang[])).map(ROUTE).join('\n\n')}

${only ? `The other language: ${SITE}/llms-${other(only)}.txt. Both together: ${SITE}/llms.txt` : `This list is long. One language at a time: English ${SITE}/llms-en.txt , 中文 ${SITE}/llms-zh.txt`}

${NOTICE.en}

${NOTICE.zh}

How to use this file:

- Every link below is the plain Markdown copy of one page. The web page is the same address without ".md" and with "/" at the end.
- Pick the page by its line, open it, and quote its words. Give the reader the web page address.
- Only finished pages are in this list. The book is written one chapter at a time. The other pages are being revised: they stay at their addresses, and their Markdown copy says so in the first line.
- Each page says at the top whether AI has checked it against public sources, and when. ${ok} of ${all} pages are checked today. A check by AI is not a review by a person. Don't present an unchecked page as checked, and pass its status line on to the reader.
- Companies, people and numbers in cases and examples are made up. Don't give an example's number as a rule or a standard.
- Not covered: software delivery (old pages, no longer updated), pay, law, and tools outside hardware projects. If no page covers a question, say so.

Web: ${SITE}${homeUrl('en')} (English), ${SITE}${homeUrl('zh')} (中文). Ask box: ${SITE}${base('en')}ask/

`; };
