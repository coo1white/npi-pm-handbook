// 几步接着做，可以有一条回到前面某一步的路。电脑上一行，手机上一列；回去的那条线是蓝的，旁边写为什么回去
import { arrow, box, lines, LH, M, mark, S, svg, text, wide, wrap, type P } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** text 是这一步的一句话，可以不写。back.to 是回到第几步，back.text 是为什么 */
type Step = { number: number; name: string; text?: string | string[]; textPhone?: string | string[] };
type Loop = { steps: Step[]; back?: { to: number; text: string; textPhone?: string | string[] } };
const across = ({ steps, back }: Loop) => {
  const n = steps.length, gap = 24, w = (704 - 1.4 - gap * (n - 1)) / n, big = steps.every((x) => wide(x.name, true) < w - 8), under = steps.map((x) => (x.text ? wrap(x.text, w - 16) : [])), rows = Math.max(...under.map((u) => u.length)), h = 58 + (rows ? 6 + rows * LH : 0), X = (i: number) => 0.7 + i * (w + gap), mid = (i: number) => X(i) + w / 2;
  let s = '';
  steps.forEach((x, i) => { s += box(X(i), 1, w, h) + mark(mid(i), 20, x.number) + text(mid(i), 47, x.name, { at: 'middle', w: 600, big }) + lines(mid(i), 68, under[i], { at: 'middle' }); if (i) s += arrow([[X(i) - gap, 1 + h / 2], [X(i), 1 + h / 2]]); });
  if (!back) return svg(704, h + 2, s);
  const a = mid(n - 1), b = mid(back.to - 1), low = h + 25;
  return svg(704, low + 24, s + arrow([[a, h + 1], [a, low], [b, low], [b, h + 1]], 'accent') + text((a + b) / 2, low + 18, back.text, { at: 'middle' }));
};
const down = ({ steps, back }: Loop) => {
  const gap = 20, side = back ? 108 : 0, w = 342 - 1.4 - side, under = steps.map((x) => (x.text ? wrap(x.textPhone || x.text, w - 48) : [])), Y: number[] = [], H = under.map((u) => 40 + (u.length ? u.length * LH + 2 : 0)); let y = 1, s = '';
  steps.forEach((x, i) => { Y.push(y); s += box(0.7, y, w, H[i]) + mark(22, y + 20, x.number) + text(42, y + 20 + M * 0.35, x.name, { w: 600, big: true }) + lines(42, y + 45, under[i]); if (i) s += arrow([[w / 2, y - gap], [w / 2, y]]); y += H[i] + gap; });
  if (!back) return svg(342, y - gap + 1, s);
  const x = 0.7 + w, r = x + 20, a = Y.at(-1)! + H.at(-1)! / 2, t = back.to - 1, b = Y[t] + H[t] / 2, says = wrap(back.textPhone || back.text, 342 - r - 10), way: P[] = [[x, a], [r, a], [r, b], [x, b]];
  return svg(342, y - gap + 1, s + arrow(way, 'accent') + lines(r + 10, (a + b) / 2 - ((says.length - 1) * LH) / 2 + S * 0.36, says));
};
export const loop = (d: Data): Figure => ({ wide: (l) => across(say(l, d)), small: (l) => down(say(l, d)), alt: alt(d) });
