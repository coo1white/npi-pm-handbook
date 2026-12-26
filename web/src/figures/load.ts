// 负荷对产能图：每周一根柱子，是要的小时；两条横线，是正常能做的小时和上限。蓝色只说一件事：高过正常线的那一截
import { bar, bracket, box, line, svg, text } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** weeks 是每周要做几台。小时不写，由 rate（每小时几台良品）和 shared（同一条线上别的产品每周占几小时）算出来。fixed：最近几周已经排定，不动 */
type Load = { weeks: number[]; rate: number; shared: number; normal: number; limit: number; fixed: { to: number; name: string }; words: { normal: string; limit: string; week: string; axis: string } };
export const hours = (d: Pick<Load, 'weeks' | 'rate' | 'shared'>) => d.weeks.map((q) => q / d.rate + d.shared);
const chart = (w: number, d: Load) => {
  const phone = w < 400, need = hours(d), top = 24, tall = 240, base = top + tall, slot = w / need.length, bw = phone ? 28 : 52, up = (v: number) => (tall * v) / Math.max(d.limit, ...need), X = (i: number) => slot * (i + 0.5) - bw / 2; let s = '';
  need.forEach((v, i) => {
    const low = Math.min(v, d.normal); s += box(X(i), base - up(low), bw, up(low), 'pen', 'tint') + bar(X(i), base - up(v), bw, up(v) - up(low));
    s += text(X(i) + bw / 2, base - up(v) - 5, String(v), { at: 'middle', w: 600 }) + text(X(i) + bw / 2, base + 20, phone ? String(i + 1) : `${d.words.week}`.replace('#', String(i + 1)), { at: 'middle' });
  });
  for (const [v, word] of [[d.normal, d.words.normal], [d.limit, d.words.limit]] as const) s += line([[0, base - up(v)], [w, base - up(v)]]) + text(0, base - up(v) - 6, word, { w: 600 });
  s += line([[0, base], [w, base]]); const low = base + 32;
  s += bracket([X(0), low + 8], [X(d.fixed.to - 1) + bw, low + 8], 'pen', -8) + text((X(0) + X(d.fixed.to - 1) + bw) / 2, low + 24, d.fixed.name, { at: 'middle' }) + (phone ? text(w, low + 24, d.words.axis, { at: 'end', c: 'muted' }) : '');
  return svg(w, low + 32, s);
};
export const loadChart = (d: Data): Figure => ({ wide: (l) => chart(704, say(l, d)), small: (l) => chart(342, say(l, d)), alt: alt(d) });
