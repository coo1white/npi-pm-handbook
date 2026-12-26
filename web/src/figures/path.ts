// 一页报告：一件事从头到尾几步，每步做什么、交给下一步什么，旁边可以有一件同时做的事。它是真的列表，不是图：读屏念得到，字能复制，每一步链到自己那一节。
// 字在 content/figures/ 的一个 JSON 里，样子在 styles/site.css 的「一页报告」那一段
import type { Lang } from '../lib/data'; import { wide } from './draw'; import { say, type Data, type Figure } from './data';
/** code 是圈里的号（D0、1），link 是这一步那一节的锚点（两种语言不同就分开写） */
type Step = { code: string; link?: string; name: string; does: string; gives: string };
/** phases 只有一组、不写 name，就是不分阶段；beside 是从哪一步到哪一步同时做的事；back 是没过时退回哪里 */
type Path = { title: string; phases: { name?: string; steps: Step[] }[]; beside?: { from: string; to: string; name: string; text: string[] }; back?: string };
const WORDS = { zh: { head: ['步骤', '做什么', '交给下一步什么'], does: '做什么：', gives: '交出：', back: '没过，就退回。', colon: '：', stop: '。', open: '（', close: '）' }, en: { head: ['Step', 'What you do', 'What you hand on'], does: 'What you do: ', gives: 'Hand on: ', back: 'If it fails, go back. ', colon: ': ', stop: '. ', open: ' (', close: ')' } };
/** 整张不高过 540，第一屏放得下。ROW 是一行最矮多高，HEAD 是表头，BACK 是最下面那一行 */
const TALL = 540, ROW = 52, HEAD = 32, BACK = 44, SIDE = 112, LINE = 21.75, GAP = 8;
/** 几列各多宽，和 site.css 里写的一样（check/rules.test.mjs 会比）：阶段、号、名字；剩下的「做什么」和「交给下一步什么」按 5 比 4 分 */
export const COLUMNS = { zh: { plain: [40, 120], phased: [48, 40, 108] }, en: { plain: [40, 132], phased: [76, 40, 112] } };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const rowsOf = (t: string, w: number) => (/[\u2e80-\u9fff]/.test(t) ? [...t] : t.split(/(?<= )/)).reduce(([n, x], word) => { const k = wide(word, true) * 0.95; return x + k > w + 4 ? [n + 1, k] : [n, x + k]; }, [1, 0])[0];
const plan = (l: Lang, d: Data) => {
  const p = say(l, d) as Path, steps = p.phases.flatMap((g) => g.steps), phased = p.phases.some((g) => g.name), at = (c: string) => steps.findIndex((s) => s.code === c), from = p.beside ? at(p.beside.from) : -1, to = p.beside ? at(p.beside.to) : -1;
  const stop = (why: string): never => { throw new Error(`一页报告 ${d.id}（${l}）：${why}`); };
  if (steps.length < 4 || steps.length > 9) stop(`要 4 到 9 步，现在 ${steps.length} 步`); if (new Set(steps.map((s) => s.code)).size !== steps.length) stop('有一个号用了两次');
  for (const s of steps) { if (!s.code || !s.name || !s.does || !s.gives) stop(`${s.code || s.name} 缺字：每步要有 code、name、does、gives`); if (s.code.length > 3) stop(`号「${s.code}」太长，圈里放不下`); }
  if (p.beside && (from < 0 || to <= from)) stop(`同时做的事要从一步到后面一步，现在是 ${p.beside.from} 到 ${p.beside.to}`);
  const first = COLUMNS[l][phased ? 'phased' : 'plain'], rest = 704 - (p.beside ? SIDE : 0) - first.reduce((a, b) => a + b, 0) - GAP * (first.length + 1), tall = steps.map((s) => Math.max(ROW, LINE * Math.max(rowsOf(s.name, first.at(-1)!), rowsOf(s.does, (rest * 5) / 9), rowsOf(s.gives, (rest * 4) / 9)) + 8)), all = HEAD + tall.reduce((a, b) => a + b, 0) + (p.back ? BACK : 0);
  if (all > TALL + 5) stop(`有 ${Math.round(all)} 高，第一屏放不下。把字多的几步写短：${steps.filter((_, i) => tall[i] > ROW).map((s) => s.code).join('、')}`);
  return { p, steps, phased, from, to };
};
const html = (l: Lang, d: Data) => {
  const { p, phased, from, to } = plan(l, d), w = WORDS[l], b = p.beside; let i = -1;
  const row = (s: Step, phase?: string) => { i++; const side = i === from, name = `<span class="unseen">${esc(s.code)} </span>${esc(s.name)}`;
    return `<li${i >= from && i <= to && b ? ` class="in${side ? ' from' : ''}${i === to ? ' to' : ''}"` : ''}><div class="row">${phase ? `<span class="phase">${esc(phase)}</span>` : ''}<span class="code" aria-hidden="true"><i>${esc(s.code)}</i></span>${s.link ? `<a class="name" href="#${s.link}">${name}</a>` : `<span class="name">${name}</span>`}<span class="does"><i class="unseen">${w.does}</i>${esc(s.does)}</span><span class="gives"><i class="label-of">${w.gives}</i>${esc(s.gives)}</span></div>${side ? `<p class="beside"><b${b!.name === s.name ? ' class="same"' : ''}>${esc(b!.name)}</b>${l === 'zh' ? '' : ' '}${b!.text.map((t) => `<span>${esc(t)}</span>`).join(l === 'zh' ? '' : ' ')}</p>` : ''}</li>`; };
  return `<div class="path${phased ? ' phased' : ''}${b ? ' with-beside' : ''}${l === 'en' ? ' en' : ''}" role="group" aria-label="${esc(p.title)}"><p class="path-head" aria-hidden="true">${w.head.map((h) => `<span>${h}</span>`).join('')}</p><ol role="list">${p.phases.flatMap((g) => g.steps.map((s, k) => row(s, k ? undefined : g.name))).join('')}</ol>${p.back ? `<p class="path-back"><b>${w.back}</b>${esc(p.back)}</p>` : ''}</div>`;
};
/** 给 AI 读的那份：一步一条 */
const words = (l: Lang, d: Data) => {
  const { p } = plan(l, d), w = WORDS[l], b = p.beside, dot = (s: string) => (/[。.!?]$/.test(s) ? s : s + w.stop.trim());
  return [`**${p.title}**`, '', ...p.phases.flatMap((g) => g.steps.map((s) => `- **${s.code} ${s.name}**${g.name ? w.open + g.name + w.close : ''}${w.colon}${dot(s.does)}${l === 'zh' ? '' : ' '}${w.gives}${dot(s.gives)}`)), ...(b ? [`- **${l === 'zh' ? `同时做，${b.from} 到 ${b.to}` : `At the same time, ${b.from} to ${b.to}`}${w.colon}${b.name}**${w.stop}${b.text.join(l === 'zh' ? '' : ' ')}`] : []), ...(p.back ? ['', w.back + p.back] : [])].join('\n');
};
/** page 是「它就是页里的字，不是一张画」：不编图号，不对读屏藏起来 */
export type Sheet = Figure & { page: true };
export const path = (d: Data): Sheet => ({ page: true, wide: (l) => html(l, d), alt: (l) => words(l, d) });
