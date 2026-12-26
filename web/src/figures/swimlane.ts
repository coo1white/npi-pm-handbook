// 两条道的泳道图：谁那头的事画在谁的道里，按号从早到晚，一步一格。箭头是「然后」，跨过道的是交过去。两条道中间可以压一条：从一步到另一步之间的那段时间。
// 电脑上道是横的，手机上两条道并排、时间往下走。蓝框只有一格：拍板的那一步
import { arrow, box, centred, line, lines, LH, mark, PEN, svg, text, wrap, type P } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** lane 是第几条道（0 是第一条）；decides 是拍板的那一步。links 里 text 写带什么过去；gap 是中间那一段，从第几步到第几步 */
type Node = { number: number; lane: 0 | 1; name: string; text: string; decides?: boolean };
type Lanes = { lanes: { name: string | string[]; namePhone?: string }[]; nodes: Node[]; links: { from: number; to: number; text?: string }[]; gap: { from: number; to: number; name: string; text?: string } };
/** 一格里的字：号、名字、一句话，都在正中 */
const card = (x: number, y: number, w: number, h: number, n: Node, name: string[], under: string[]) => box(x, y, w, h, n.decides ? 'accent' : 'pen', 'bg', 0, n.decides ? PEN.fine * 1.4 : PEN.fine) + mark(x + w / 2, y + 19, n.number) + name.map((t, k) => text(x + w / 2, y + 46 + k * 20, t, { at: 'middle', w: 600, big: true })).join('') + lines(x + w / 2, y + 46 + name.length * 20, under, { at: 'middle' });
const wide = ({ lanes: L, nodes: N, links, gap }: Lanes) => {
  const side = 88, slot = (704 - side) / N.length, w = slot - 20, names = N.map((n) => wrap(n.name, w - 10, true)), unders = N.map((n) => wrap(n.text, w - 12)), X = (i: number) => side + i * slot + 10, mid = (i: number) => X(i) + w / 2;
  const h = Math.max(...N.map((_, i) => 46 + names[i].length * 20 + (unders[i].length - 1) * LH + 14)), lane = h + 24, bar = 58, Y = (k: number) => (k ? lane + bar : 0) + 13; let s = '';
  L.forEach((l, k) => { const y = Y(k) - 12; s += box(0.7, y, 702.6, lane) + centred(side / 2, y + lane / 2, wrap(l.name, side - 14, true), { w: 600, big: true }); });
  const a = gap.from - 1, b = gap.to - 1; s += box(mid(a), lane + 1, mid(b) - mid(a), bar, 'pen', 'tint') + centred((mid(a) + mid(b)) / 2, lane + 1 + bar / 2, [gap.name, ...(gap.text ? [gap.text] : [])], { w: 600 });
  s += line([[mid(a), Y(N[a].lane) + h], [mid(a), lane + 1]]) + line([[mid(b), lane + 1 + bar], [mid(b), Y(N[b].lane)]]);
  links.forEach((x) => { const i = x.from - 1, j = x.to - 1, y = Y(N[j].lane) + h / 2; if (N[i].lane === N[j].lane) s += arrow([[X(i) + w, y], [X(j), y]]); else s += arrow([[mid(i), Y(N[i].lane) + h], [mid(i), y], [X(j), y]]) + (x.text ? lines(mid(i) + PEN.air, y - 10, [x.text]) : ''); });
  return svg(704, 2 * lane + bar + 2, s + N.map((n, i) => card(X(i), Y(n.lane), w, h, n, names[i], unders[i])).join(''));
};
const small = ({ lanes: L, nodes: N, links, gap }: Lanes) => {
  const w = 122, X = (k: number) => (k ? 342 - 8 - w : 8), mid = (k: number) => X(k) + w / 2, names = N.map((n) => wrap(n.name, w - 8, true)), unders = N.map((n) => wrap(n.text, w - 10)), H = N.map((_, i) => 46 + names[i].length * 20 + (unders[i].length - 1) * LH + 12), Y: number[] = []; let y = 42;
  N.forEach((n, i) => { Y.push(y); y += H[i] + (N[i + 1] ? 22 : 0); }); const half = 171, tall = y + 12; let s = box(0.7, 0.7, half - 0.7, tall) + box(half, 0.7, half - 0.7, tall) + L.map((l, k) => text(k ? half + half / 2 : half / 2, 25, l.namePhone || String(l.name), { at: 'middle', w: 600, big: true })).join('');
  const a = gap.from - 1, b = gap.to - 1, top = Y[a] + H[a] / 2, end = Y[b] + H[b] / 2, x0 = X(0) + w + 9, x1 = X(1) - 9, says = wrap(gap.name, x1 - x0 - 8);
  s += line([[X(N[a].lane) + (N[a].lane ? 0 : w), top], [half, top], [half, top + 14]]) + line([[half, end - 14], [half, end], [X(N[b].lane) + (N[b].lane ? 0 : w), end]]) + box(x0, top + 14, x1 - x0, end - top - 28, 'pen', 'tint') + centred(half, (top + end) / 2, says, { w: 600 });
  links.forEach((x) => { const i = x.from - 1, j = x.to - 1, p = N[i].lane, q = N[j].lane; if (p === q) s += arrow([[mid(p), Y[i] + H[i]], [mid(p), Y[j]]]); else { const at = Y[i] + H[i] / 2, way: P[] = [[X(p) + (p ? 0 : w), at], [mid(q), at], [mid(q), Y[j]]], t = x.text ? wrap(x.text, w) : []; s += arrow(way) + lines(mid(q), at - 10 - (t.length - 1) * LH, t, { at: 'middle' }); } });
  return svg(342, tall + 2, s + N.map((n, i) => card(X(n.lane), Y[i], w, H[i], n, names[i], unders[i])).join(''));
};
export const swimlane = (d: Data): Figure => ({ wide: (l) => wide(say(l, d)), small: (l) => small(say(l, d)), alt: alt(d) });
