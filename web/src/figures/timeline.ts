// 时间线，没有箭头：时间往哪边走，两头用字写明。两种样子：一串点（points），或者切成几段（zones）。点和点之间隔多远不按比例。
// 蓝色只说一件事：一段时间有多长（spans、reach），或者从哪里开始数（back）
import { bracket, line, lines, LH, mark, PEN, spot, svg, text, wrap } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** 没有 number 的点只是开头，画一个小圆点。gap 是从这一点到下一点之间花时间的事，手机上写得下一整句（gapPhone） */
type Point = { number?: number; name: string | string[]; text?: string | string[]; gap?: string; gapPhone?: string };
/** span 从第几个点到第几个点（0 是第一个）；手机上第一条画在右边，第二条画在左边 */
type Points = { points: Point[]; spans?: { from: number; to: number; name: string }[]; /** 往回数：第一个点在最右边，手机上在最上面 */ back?: { start: string; end: string } };
/** 一段：名字，每一行问题的答案。reach 是一种料的交期，从今天伸到第几段 */
type Zones = { today: string; later: string; zones: { number: number; name: string }[]; rows: { label: string; cells: string[] }[]; reach: { to: number; name: string; namePhone?: string | string[] } };
const spots = (x: number, y: number, p: Point) => (p.number ? mark(x, y, p.number) : spot(x, y, 'pen', 4));

const pointsWide = ({ points: P, spans = [], back }: Points) => {
  const n = P.length, slot = 704 / n, X = (i: number) => slot * ((back ? n - 1 - i : i) + 0.5), top = back ? 30 : 0, gaps = P.map((p) => (p.gap ? wrap(p.gap, slot - 26) : [])), high = Math.max(0, ...gaps.map((g) => g.length)) * LH;
  const y = top + (spans.length ? spans.length * 44 : 0) + (high ? high + 8 : 8) + 9; let s = line([[X(back ? n - 1 : 0), y], [X(back ? 0 : n - 1), y]]);
  spans.forEach((b, i) => { const yy = y - 26 - i * 40; s += bracket([X(b.from), yy], [X(b.to), yy], 'accent', i ? 14 : 12) + text((X(b.from) + X(b.to)) / 2, yy - 8, b.name, { at: 'middle', w: 600 }); });
  P.forEach((p, i) => { if (p.gap) s += lines((X(i) + X(i + 1)) / 2, y - 12 - (gaps[i].length - 1) * LH, gaps[i], { at: 'middle', c: 'muted' }); });
  const names = P.map((p) => wrap(p.name, slot - 10, true)), texts = P.map((p) => (p.text ? wrap(p.text, slot - 12) : [])), low = (i: number) => y + 34 + names[i].length * 20;
  P.forEach((p, i) => { s += spots(X(i), y, p) + names[i].map((t, k) => text(X(i), y + 32 + k * 20, t, { at: 'middle', w: 600, big: true })).join('') + lines(X(i), low(i), texts[i], { at: 'middle' }); });
  if (back) s += text(704, 14, back.start, { at: 'end', w: 600, c: 'accent' }) + line([[X(0), 24], [X(0), y - 12]], 'accent') + text(0, 14, back.end, { c: 'muted' });
  return svg(704, Math.max(...texts.map((t, i) => low(i) + (t.length - 1) * LH)) + 8, s);
};
const pointsSmall = ({ points: P, spans = [], back }: Points) => {
  const two = spans.length > 1, ax = two ? 100 : 10, tx = ax + 22, right = spans.length ? 250 : 342, Y: number[] = []; let y = back ? 40 : 12, s = '';
  const body = P.map((p, i) => { const w = (spans[0] && i <= spans[0].to ? right - 10 : 342) - tx; return { name: wrap(p.name, w, true), text: p.text ? wrap(p.text, w) : [] }; });
  body.forEach((b, i) => { Y.push(y); y += b.name.length * 20 + b.text.length * LH + (P[i].gap ? 34 : 14); });
  s += line([[ax, Y[0]], [ax, Y.at(-1)!]]);
  body.forEach((b, i) => { s += spots(ax, Y[i], P[i]) + b.name.map((t, k) => text(tx, Y[i] + 5 + k * 20, t, { w: 600, big: true })).join('') + lines(tx, Y[i] + 5 + b.name.length * 20, b.text); if (P[i].gap) s += text(tx, Y[i + 1] + 5 - (34 + LH) / 2, P[i].gapPhone || P[i].gap!, { c: 'muted' }); });
  spans.forEach((b, i) => { const a = Y[b.from], z = Y[b.to], m = (a + z) / 2, x = i ? ax - 26 : right, ls = wrap(b.name, i ? x - 8 : 342 - right - 10); s += bracket([x, a], [x, z], 'accent', 0, i ? 12 : -12) + lines(i ? x - 8 : x + 10, m - ((ls.length - 1) * LH) / 2 + 4.5, ls, { w: 600, at: i ? 'end' : 'start' }); });
  if (back) s += text(0, 14, back.start, { w: 600, c: 'accent' }) + text(tx, y + 8, back.end, { c: 'muted' });
  return svg(342, back ? y + 16 : y - 8, s);
};

const zonesWide = ({ today, later, zones: Z, rows, reach }: Zones) => {
  const w = 704 / Z.length, pad = PEN.pad, y = 84, X = (i: number) => i * w + (i ? pad : 0), room = w - 2 * pad; let s = text(0, 14, today, { c: 'muted' }) + text(704, 14, later, { c: 'muted', at: 'end' });
  s += bracket([1, 46], [(reach.to - 0.5) * w, 46], 'accent', 12) + text(((reach.to - 0.5) * w) / 2, 37, reach.name, { at: 'middle', w: 600 });
  s += line([[0, y], [704, y]]); let at = y + 30;
  Z.forEach((z, i) => { s += mark(X(i) + 10, at - 5, z.number) + text(X(i) + 27, at, z.name, { w: 600, big: true }); }); at += 30;
  rows.forEach((r) => { const cs = r.cells.map((c) => wrap(c, room)), h = Math.max(...cs.map((c) => c.length)); s += r.cells.map((_, i) => text(X(i), at, r.label, { c: 'muted' }) + lines(X(i), at + LH, cs[i], { w: 600 })).join(''); at += LH * (h + 1) + 12; });
  at -= 18; for (let i = 1; i < Z.length; i++) s += line([[i * w, y - 12], [i * w, at]]);
  return svg(704, at + 2, s + spot(0 + 4, y, 'pen', 4));
};
const zonesSmall = ({ today, later, zones: Z, rows, reach }: Zones) => {
  const ax = 100, tx = ax + 16, w = 342 - tx, Y: number[] = []; let y = 26, s = text(tx, 12, today, { c: 'muted' });
  Z.forEach((z, i) => { Y.push(y); if (i) s += line([[ax - 10, y], [342, y]]); let at = y + 26; s += mark(tx + 9, at - 5, z.number) + text(tx + 26, at, z.name, { w: 600, big: true }); at += 24; rows.forEach((r) => { const c = wrap(r.cells[i], w); s += text(tx, at, r.label, { c: 'muted' }) + lines(tx, at + LH, c, { w: 600 }); at += LH * (c.length + 1) + 6; }); y = at - 4; });
  s += line([[ax, 8], [ax, y]]) + text(tx, y + 14, later, { c: 'muted' }) + spot(ax, 8, 'pen', 4);
  const x = ax - 22, z = Y[reach.to - 1] + (y - Y.at(-1)!) / 2, ls = wrap(reach.namePhone || reach.name, x - 8); return svg(342, y + 20, s + bracket([x, 9], [x, z], 'accent', 0, 12) + lines(x - 8, (9 + z) / 2 - ((ls.length - 1) * LH) / 2, ls, { w: 600, at: 'end' }));
};
export const timeline = (d: Data): Figure => d.zones ? { wide: (l) => zonesWide(say(l, d)), small: (l) => zonesSmall(say(l, d)), alt: alt(d) } : { wide: (l) => pointsWide(say(l, d)), small: (l) => pointsSmall(say(l, d)), alt: alt(d) };
