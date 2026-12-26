// 实体关系图：这个网站记哪几样东西，谁连着谁。只有这一张，字和位置是一回事，所以写在这里，不另放 JSON（见 design/DATA.md）。不放在任何一页上，所以没有手机的画法
import type { Lang } from '../lib/data'; import { box, line, lines, PEN, text, svg, LH, type P } from './draw'; import type { Figure } from './data';
/** 线的一头有几个：one 正好一个，maybe 没有或一个，some 至少一个，any 没有、一个或很多个 */
type End = 'one' | 'maybe' | 'some' | 'any';
type Box = { x: number; row: number; rows?: number; name: string; id: string; more: string[] };
const W = 180, HEAD = 28, ROW = 98, GAP = 50, L = 1, M = 262, R = 523, at = (row: number) => 1 + row * (ROW + GAP);
const TXT = {
  zh: { boxes: {
    skill: ['能力', 'improve', ['八项：中英文名、回答什么']], stage: ['阶段', '试产或试用', ['七个，或者写「全程」']], project: ['项目', 'heron', ['中英文名、一句说明']], question: ['题目', 'q004', ['题干、选项、答案', '难度、状态']],
    page: ['页', 'core/how-to/run-8d.md', ['标题、类型', '放在哪：一项能力、', '一个项目，或者工具箱', '这类地方', '阶段、适用哪条线', '还属于哪几项能力', '', '编号就是文件路径，', '网址由编号来，不另记', '', '图、术语的链接、脚注', '都写在正文里原来的地方，', '不另做一张对照表', '', '题目和页的关系', '写在题目那一头']],
    scene: ['场景', 'no-reply', ['自己就是一页', '中英文的一问一答']], figure: ['图', '8d-fishbone', ['种类、数据标记', '数字、中英文字、文字说明']], source: ['出处', 'asq_8d', ['名称、网址、读了多少']], term: ['术语', 'control_plan', ['中英文名、解释、状态']],
    text: ['一页的文字', 'zh / en', ['中文是源头，英文照着译', '脚注里写这一页的出处']], review: ['核对记录', 'zh / en', ['日期、对照了什么', '当时那一版的指纹']] },
    says: { skill: '属于', stage: '用在', project: '属于', question: '回去读', scene: '变成', figure: '用', term: '提到', text: '写成', review: '核对过', from: '来自' }, key: ['没有', '一个', '很多个'], wide: '怎么看线的两头' },
  en: { boxes: {
    skill: ['Skill', 'improve', ['name, what it answers']], stage: ['Stage', '试产或试用', ['7 stages, or "all"']], project: ['Project', 'heron', ['name, one line']], question: ['Question', 'q004', ['stem, options, answer', 'level, status']],
    page: ['Page', 'core/how-to/run-8d.md', ['title, kind', 'home: a skill, a project', 'or a place such as', 'the toolbox', 'stage, line', 'other skills it helps', '', 'The ID is the file path.', 'The address follows it.', '', 'Figures, links to terms', 'and footnotes stay in', 'the text where they are', 'used. No second list.', '', 'A question names its', 'pages, not the other way']],
    scene: ['Scene', 'no-reply', ['is a page of its own', 'a talk in zh and en']], figure: ['Figure', '8d-fishbone', ['kind, mark, numbers', 'words, description']], source: ['Source', 'asq_8d', ['title, address', 'how much of it was read']], term: ['Term', 'control_plan', ['zh, en, meaning, status']],
    text: ['Text of a page', 'zh / en', ['zh is the original', 'footnotes hold its sources']], review: ['Check record', 'zh / en', ['date, against what', 'fingerprint of that text']] },
    says: { skill: 'belongs to', stage: 'used in', project: 'belongs to', question: 'points to', scene: 'becomes', figure: 'uses', term: 'mentions', text: 'written as', review: 'checked', from: 'from' }, key: ['none', 'one', 'many'], wide: 'How to read a line end' },
};
/** 线的一头：p 是碰到框的点，(dx, dy) 指向线的里面。脚爪是很多个，一横是一个，圆圈是没有 */
const foot = ([x, y]: P, dx: number, dy: number, e: End) => {
  const to = (a: number, b: number): P => [x + dx * a - dy * b, y + dy * a + dx * b], cut = (a: number) => line([to(a, -5), to(a, 5)]), [cx, cy] = to(16, 0);
  return (e === 'one' ? cut(6) + cut(11) : e === 'maybe' ? cut(8) : line([to(0, -6), to(11, 0), to(0, 6)]) + (e === 'some' ? cut(14) : '')) + (e === 'maybe' || e === 'any' ? `<circle cx="${cx}" cy="${cy}" r="4" class="s-pen f-bg" stroke-width="${PEN.fine}"/>` : '');
};
const erd = (l: Lang) => {
  const t = TXT[l], B = (k: keyof typeof t.boxes, x: number, row: number, rows = 1): Box => { const [name, id, more] = t.boxes[k] as [string, string, string[]]; return { x, row, rows, name, id, more }; };
  const draw = (b: Box) => { const y = at(b.row), h = (b.rows || 1) * (ROW + GAP) - GAP; return box(b.x, y, W, h) + box(b.x, y, W, HEAD, 'pen', 'tint') + text(b.x + PEN.pad, y + 19.5, b.name, { big: true, w: 600 }) + text(b.x + PEN.pad, y + HEAD + 19, `${b.id}`, { c: 'accent', w: 600 }) + lines(b.x + PEN.pad, y + HEAD + 19 + LH - 1, b.more, { c: 'muted' }); };
  const side = (row: number, left: boolean, a: End, b: End, s: string) => { const y = at(row) + ROW / 2, x1 = left ? L + W : M + W, x2 = left ? M : R; return line([[x1, y], [x2, y]]) + foot([x1, y], 1, 0, a) + foot([x2, y], -1, 0, b) + text((x1 + x2) / 2, y - 11, s, { c: 'muted', at: 'middle' }); };
  const drop = (x: number, row: number, a: End, b: End, s: string) => { const y1 = at(row) + ROW, y2 = y1 + GAP; return line([[x, y1], [x, y2]]) + foot([x, y1], 0, 1, a) + foot([x, y2], 0, -1, b) + text(x + PEN.air, y1 + GAP / 2 + 4.5, s, { c: 'muted' }); };
  const w = t.says, ky = at(4), row = (i: number, e: string, s: string) => { const y = ky + 34 + i * 22; return line([[L + 12, y], [L + 52, y]]) + e + text(L + 64, y + 4.5, s, { c: 'muted' }); };
  const zero = (y: number) => `<circle cx="${L + 32}" cy="${y}" r="4" class="s-pen f-bg" stroke-width="${PEN.fine}"/>`, y = (i: number) => ky + 34 + i * 22;
  return svg(704, at(5) - GAP + 1,
    side(0, true, 'maybe', 'any', w.skill) + side(1, true, 'maybe', 'any', w.stage) + side(2, true, 'maybe', 'any', w.project) + side(3, true, 'any', 'some', w.question)
    + side(0, false, 'one', 'maybe', w.scene) + side(1, false, 'any', 'any', w.figure) + side(3, false, 'any', 'any', w.term) + drop(R + W / 2, 1, 'any', 'any', w.from) + drop(R + W / 2, 2, 'any', 'any', w.from)
    + drop(M + W / 2, 3, 'one', 'some', w.text) + side(4, false, 'one', 'maybe', w.review)
    + [B('skill', L, 0), B('stage', L, 1), B('project', L, 2), B('question', L, 3), B('page', M, 0, 4), B('scene', R, 0), B('figure', R, 1), B('source', R, 2), B('term', R, 3), B('text', M, 4), B('review', R, 4)].map(draw).join('')
    + text(L + 12, ky + 14, t.wide, { w: 600 }) + row(0, zero(y(0)), t.key[0]) + row(1, line([[L + 32, y(1) - 5], [L + 32, y(1) + 5]]), t.key[1]) + row(2, line([[L + 52, y(2) - 6], [L + 41, y(2)], [L + 52, y(2) + 6]]), t.key[2]));
};
const erdAlt = (l: Lang) => l === 'zh'
  ? '实体关系图，中间是页。一页最多属于一项能力或一个项目，最多标一个阶段；一项能力、一个阶段、一个项目下有很多页。一道题至少指回一页。一个场景自己就是一页。一页可以用很多张图、提到很多个术语，一张图、一个术语也可以用在很多页。图和术语来自出处，出处可以共用。一页写成一种或两种语言的文字，中文是源头；每种语言的文字各有自己的核对记录，没核对过就没有。蓝字是不变的编号的例子。'
  : 'Entity relationship diagram with the page in the middle. A page belongs to at most one skill or one project and carries at most one stage; a skill, a stage or a project has many pages. A question points back to at least one page. A scene is a page of its own. A page can use many figures and mention many terms, and a figure or a term can appear on many pages. Figures and terms come from sources, which can be shared. A page is written as text in one or two languages, and Chinese is the original. Each text has its own check record, or none if it has not been checked. The words in blue are examples of permanent IDs.';
export const entities: Figure = { wide: erd, alt: erdAlt };
