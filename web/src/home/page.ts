// 首页三段：你刚听到哪句话（cases.ts）、想找别的、跟踪自己的未关事项。样子在 src/styles/system/，字在 words.ts，台账里的数在 files.json
import FILES from './files.json' with { type: 'json' };
import { COPY, MONTHS } from './words.ts'; import { escape as e, icon, places, type Chapter, type Lang } from './parts.ts'; import { cases, type Find } from './cases.ts';
type Words = typeof COPY.en; type Data = (typeof FILES)['en'];
const picture = 'aria-hidden="true" inert';
/** 部门的名字 → 样式里的颜色。没有颜色的部门只写名字（S4） */
const DEPARTMENTS: Record<string, string> = { Planning: 'purchasing', Purchasing: 'purchasing', Production: 'production', Quality: 'quality', Engineering: 'engineering', Customer: 'customer', PM: 'pm', 计划: 'purchasing', 采购: 'purchasing', 生产: 'production', 品质: 'quality', 工程: 'engineering', 客户: 'customer' };
const department = (name: string) => `<span class="dept${DEPARTMENTS[name] ? ' dept-' + DEPARTMENTS[name] : ''}">${e(name)}</span>`;
const button = (kind: string, href: string, text: string) => `<a class="btn${kind}" href="${href}"><span class="nowrap">${text}</span></a>`;
const more = (href: string, text: string) => `<a class="link more nowrap" href="${href}">${text}${icon('right', 16)}</a>`;

const trackerWindow = (c: Words, d: Data['tracker']) => { const t = c.tracker, count = (name: string, n: number, end = `<span class="side-count"><span class="side-number">${n}</span></span>`, now = '') => `<li><a class="nav-row"${now}><span class="nav-word">${name}</span>${end}</a></li>`, late = (n: number) => (n < 0 ? c.overdue(-n) : c.inDays(n));
  const row = (r: Data['tracker']['rows'][number], i: number) => `<li class="work-row${i ? '' : ' work-lead'}${i === d.rows.length - 1 ? ' work-fades' : ''}"><span class="work-id">${r.id}</span><div class="work-main"><a class="work-item">${e(r.item)}</a><p class="work-next">${t.next}${e(r.next)}</p></div><div class="work-who">${i ? `<span>${e(r.who)}</span>` : `<b>${e(r.who)}</b>`}${department(r.dept)}</div><div class="work-due${r.days < 0 ? ' bad-word' : ''}"><time datetime="${r.due}">${c.date(r.due)}</time><small>${late(r.days)}</small></div></li>`;
  return `<figure class="home-window"><figcaption class="visually-hidden">${t.say(e(d.rows[0].item), late(d.rows[0].days), e(d.rows[0].next))}</figcaption><div class="window" ${picture}><div class="window-bar"><b>${t.name}</b><small>${t.sample}</small></div><div class="window-body"><div class="side-menu"><p class="side-group">${t.items}</p><ul>${count(t.todo, d.needs_action, undefined, ' aria-current="page"')}${count(t.late, d.overdue, `<span class="side-late">${d.overdue}</span>`)}</ul><p class="side-group">${t.areas}</p><ul>${d.areas.map(([name, n]) => count(name as string, n as number)).join('')}</ul></div><div class="window-main"><div class="window-head"><p class="t-heading">${t.todo}</p></div><ul class="work-list" role="list">${d.rows.map(row).join('')}</ul></div></div></div></figure>`; };


/** 一栏去处：小标题、几个链接、最后一个「看全部」 */
const way = (name: string, list: [string, string][], all: [string, string]) => `<div class="way-list"><h3 class="t-heading">${name}</h3><ul role="list">${list.map(([href, text]) => `<li><a href="${href}">${e(text)}</a></li>`).join('')}</ul>${more(...all)}</div>`;

/** 月份和日子、数字和单位不分在两行。只换正文里的空格，不动标签 */
const keep = (lang: Lang, html: string) => html.replace(/>[^<]+/g, (text) => (lang === 'zh' ? text.replace(/(\d) (?=[\u4e00-\u9fff])|([\u4e00-\u9fff]) (?=\d)/g, '$1$2\u00a0') : text.replace(new RegExp(`\\b(${MONTHS.join('|')}) (?=\\d)`, 'g'), '$1\u00a0')));
/** 首页的正文，放在 <main> 里。find 把手册里的一页变成网址，由 Home.astro 给 */
export const homePage = (lang: Lang, chapters: Chapter[], find: Find) => keep(lang, body(lang, chapters, find));
const body = (lang: Lang, chapters: Chapter[], find: Find) => { const c: Words = COPY[lang], d = FILES[lang] as Data, u = places(lang), to = (list: [string, string][]) => list.map(([page, text]) => [find({ page }), text] as [string, string]);
  return `<section class="home-first"><div class="home-words on-black"><div class="wrap"><p class="home-who">${c.who}</p><h1 class="t-display">${c.h1.map((x) => `<span class="nowrap">${x}</span>`).join(lang === 'zh' ? '' : ' ')}</h1><p class="t-lead home-sub">${c.sub.map((x) => `<span>${x}</span>`).join(lang === 'zh' ? '' : ' ')}</p></div></div><div class="wrap">${cases(lang, find)}</div></section>
<section class="home-part wrap" aria-labelledby="else"><h2 class="t-title" id="else">${c.else.h}</h2><div class="ways-out">${way(c.else.templates, to(c.else.templateList), [u.templates, c.else.templateAll])}${way(c.else.stages, chapters.filter((x) => x.on === 'path').map((x) => [x.url, `${x.n}. ${x.name}${c.colon}${c.else.stageSay[x.n - 1]}`]), [u.handbook, c.else.stageAll])}${way(c.else.start, to(c.else.startList), [u.handbook + '#now', c.else.startAll])}</div></section>
<section class="home-part wrap" aria-labelledby="tracker"><div class="home-head"><div><h2 class="t-title" id="tracker">${c.own.h}</h2><p class="t-body muted home-own">${c.own.say}</p></div><div class="home-go"><div class="actions">${button(' main', u.trackerExcel, c.own.get)}${button('', u.tracker, c.own.open)}</div></div></div>${trackerWindow(c, d.tracker)}</section>`; };
