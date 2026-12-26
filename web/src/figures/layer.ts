// 层别法。通用的样子：两台机混在一起看不出，分开就看出来。例子：同样的不良，换两种分法。字和数在 content/figures/
import { bar, line, lines, LH, svg, text } from './draw'; import { alt, say, type Data, type Figure } from './data';
type Plain = { together: string; split: string; axis: string; groups: { name: string; shape: number[] }[] };
const layerPlain = ({ together, split, axis: under, groups: [A, B] }: Plain) => {
  const w = 342, pw = 156, x = w - pw, top = 95, low = 197, mid = 153, tall = 30 * 2.2; let s = '';
  const hump = (x: number, y: number, v: number[], c: 'accent' | 'quiet' | 'pen') => v.map((k, i) => bar(x + 6 + i * 13.2, y - k * 2.2, 11.7, k * 2.2, c)).join('') + line([[x, y], [x + pw, y]]), axis = (x: number, y: number) => text(x + pw / 2, y + 20, under, { c: 'muted', at: 'middle' });
  // 混在一起的那张放在两张分开的中间，标题紧挨着自己的图
  s += text(0, mid - tall - 16, together, { w: 600 }) + hump(0, mid, A.shape.map((a, i) => a + B.shape[i]), 'quiet') + axis(0, mid);
  s += text(x, top - tall - 16, split, { w: 600 }) + hump(x, top, A.shape, 'accent') + text(x + pw, top - tall + 16, A.name, { at: 'end' }) + hump(x, low, B.shape, 'pen') + text(x, low - tall + 16, B.name) + axis(x, low);
  return svg(w, low + 26, s);
};
type Panel = { title: string; unit: string[]; bars: { name: string; count: number; note: string }[] };
const LOW = 220, TALL = 130, H = LOW + 20 + LH + 6;
/** 一张柱图：不画格线，轴上只写 0 和最高的那个数 top，柱顶写数 */
const panel = (x: number, y: number, w: number, high: number, { title, unit, bars }: Panel) => {
  const b = y + LOW, ax = x + 28, u = (x + w - ax) / bars.length, up = (v: number) => (TALL * v) / high; let s = text(x, y + 14, title, { w: 600, big: true }) + lines(x, y + 36, unit, { c: 'muted' });
  [0, high].forEach((v) => { s += line([[ax - 5, b - up(v)], [ax, b - up(v)]]) + text(ax - 9, b - up(v) + 4.5, String(v), { c: 'muted', at: 'end' }); });
  bars.forEach(({ name, count: v, note }, i) => { const m = ax + u * (i + 0.5); s += bar(m - 16, b - up(v), 32, up(v)) + text(m, b - up(v) - 8, String(v), { at: 'middle', w: v ? 600 : 400, c: v ? 'accent' : 'muted' }) + text(m, b + 20, name, { at: 'middle' }) + text(m, b + 20 + LH, note, { at: 'middle', c: 'muted' }); });
  return s + line([[ax, b - TALL], [ax, b], [x + w, b]]);
};
type Split = { top: number; panels: [Panel, Panel] };
const layer = ({ top, panels: [a, b] }: Split) => svg(704, H, panel(0, 0, 332, top, a) + panel(372, 0, 332, top, b));
const layerSmall = ({ top, panels: [a, b] }: Split) => svg(342, 2 * H + 32, panel(0, 0, 342, top, a) + panel(0, H + 32, 342, top, b));
export const stratification = (d: Data): Figure => d.mark === 'general'
  ? { wide: (l) => layerPlain(say(l, d)), alt: alt(d) }
  : { wide: (l) => layer(say(l, d)), small: (l) => layerSmall(say(l, d)), alt: alt(d) };
