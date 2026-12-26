// 正文里写 <div class="figure" data-figure="名字">图下面那句话</div>，这里换成画。每张图有电脑和手机两种画法、一个号、一段文字说明。
// 图的内容一张一个 JSON，在 content/figures/；按 kind 交给会画这一种的程序。加一张同样种类的图，只加 JSON
import type { Lang } from '../lib/data'; import type { Data, Figure } from './data';
import { flowchart } from './flow'; import { fishbone, fiveWhys } from './cause'; import { stratification } from './layer'; import { loop } from './loop'; import { timeline } from './timeline'; import { priceBars, stacked } from './parts'; import { loadChart } from './load'; import { boxes, circles, papers } from './boxes'; import { entities } from './erd'; import { path, type Sheet } from './path'; import { swimlane } from './swimlane';
type Drawn = Figure | Sheet;
export const KINDS: Record<string, (d: Data) => Drawn> = { flowchart, fishbone, 'five-whys': fiveWhys, stratification, path, loop, timeline, 'price-bars': priceBars, 'load-chart': loadChart, stack: stacked, boxes, papers, circles, swimlane };
const DATA = Object.values(import.meta.glob('../content/figures/*.json', { eager: true, import: 'default' })) as Data[];
export const FIGURES: Record<string, Drawn> = { erd: entities, ...Object.fromEntries(DATA.map((d) => { if (!KINDS[d.kind]) throw new Error(`${d.id}：没有「${d.kind}」这一种，见 src/figures/index.ts`); return [d.id, KINDS[d.kind](d)]; })) };
/** 这张图是哪一种，写在页里给 design/check.mjs 看：哪几种可以有箭头 */
export const kindOf = (name: string) => DATA.find((d) => d.id === name)?.kind || name;
export const figure = (name: string) => { const f = FIGURES[name]; if (!f) throw new Error(`没有「${name}」这张图，见 src/content/figures/`); return f; };
/** 一页报告不是画，是页里的字：不编图号 */
export const isPage = (name: string) => 'page' in figure(name);
/** 换成 HTML。画对读屏软件藏起来，文字说明给它听；一页报告本来就是字，原样放 */
export const drawn = (l: Lang, name: string) => { const f = figure(name); if ('page' in f) return f.wide(l); return `<div class="pic" role="img" aria-label="${f.alt(l).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}">${f.small ? `<div class="on-wide">${f.wide(l)}</div><div class="on-phone">${f.small(l)}</div>` : f.wide(l)}</div>`; };
/** 给 AI 读的那份：图换成文字说明。表里的号由 read/read.py 写成 (1) */
export const inWords = (l: Lang, md: string) => { let n = 0; return md.replace(/^((?:> ?)*)<div class="figure" data-figure="([\w-]+)"[^>]*>([\s\S]*?)<\/div>/gm, (_, box, k, inside) => {
  const cap = inside.split('\n').map((x: string) => (x.startsWith(box.trimEnd()) ? x.slice(box.trimEnd().length).replace(/^ /, '') : x)).join('\n').trim(), zh = l === 'zh'; // 折起来的那一段，每一行前面都有 >；折起来的图不编号
  const out = isPage(k) ? [figure(k).alt(l), cap].filter(Boolean).join('\n\n') : `${box ? '' : `**${zh ? '图' : 'Figure'} ${++n}** `}${cap}\n\n${zh ? '（图上的内容：' : '(What the figure shows: '}${figure(k).alt(l)}${zh ? '）' : ')'}`;
  return out.split('\n').map((x) => (box + x).trimEnd()).join('\n'); }); };
