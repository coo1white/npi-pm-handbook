// 首页九章图的线：电脑上一张（960 宽），手机、平板和纸上另一张（358 宽；比 358 还窄的屏幕画 320 宽，字一样大，只把外面四圈收拢一点）。这里只画路、圈和箭头；名字是链接，位置在 styles/chapters.css，两边的数要一起改。
// 线的粗细和箭头来自 figures/draw.ts。路（淡蓝的带子）装着五段：右边分成 4、5 两条道，左边合回 1。外面四圈是整条路都用的四章，没有箭头，因为没有先后。
import { path, arrow, svg, wide, S, M, type P } from '../figures/draw';
type Named = { n: number; t: string };
const f = (x: number) => +x.toFixed(2);
/** 圆角方框：上面两个角的圆是 t，下面两个是 b */
const ring = (x: number, y: number, w: number, h: number, t: number, b = t) => `M${f(x + t)} ${f(y)}H${f(x + w - t)}A${t} ${t} 0 0 1 ${f(x + w)} ${f(y + t)}V${f(y + h - b)}A${b} ${b} 0 0 1 ${f(x + w - b)} ${f(y + h)}H${f(x + b)}A${b} ${b} 0 0 1 ${f(x)} ${f(y + h - b)}V${f(y + t)}A${t} ${t} 0 0 1 ${f(x + t)} ${f(y)}Z`;
/** 外面的一圈。类名 r6 到 r9：指着哪一章，哪一圈变蓝（chapters.css） */
const around = (i: number, d: string) => path(d, 'line', 1).replace('class="', `class="r${6 + i} `);
/** 只画箭头，不画线：尖在 to，从 from 那边来 */
const tip = (from: P, to: P, c: 'pen' | 'quiet' = 'pen') => arrow([from, to], c).replace(/^<path[^>]*\/>/, '');
/** 路：从 1 出发，右边走到 y5 分成两条道，左边合起来回到 1。R 是转弯的半径；y5、y4 是 5 和 4 的道。同一段只画一次。
    first 是进 1 的箭头尖。左上角的弯在它前面 12 就转完，箭头落在直的一段上，不歪 */
const road = (l: number, r: number, top: number, y5: number, y4: number, R: number, band: number, first: number) => {
  const a = `A${R} ${R} 0 0 1 `, turn = f(Math.min(R, first - 12 - l)), loop = `M${l} ${y5 - R}V${top + R}A${turn} ${R} 0 0 1 ${f(l + turn)} ${top}H${r - R}${a}${r} ${top + R}V${y5 - R}`;
  const all = [loop, ...[y5, y4].map((y) => `M${r} ${y5 - R}V${y - R}${a}${r - R} ${y}H${l + R}${a}${l} ${y - R}V${y5 - R}`)];
  return [y5, y4].map((y) => path(ring(l, top, r - l, y - top, R), 'tint', band)).join('') + all.map((d) => path(d)).join('');
};
/** 名字有多宽：圈 28，空 8，字，两边各空 12。英文断成两行，取长的一行 */
const label = (t: string[], size: number) => 28 + 8 + Math.max(...t.map((x) => (wide(x) / S) * size)) + 24;

export const wideLoop = (names: string[][], size: number) => {
  const W = 960, pitch = 28, top = 150, y5 = 370, y4 = 446, l = 138, r = W - l, R = 100, band = 52, X = [298, 480, 662], w = names.map((t) => label(t, size) / 2);
  const rings = [0, 1, 2, 3].map((i) => { const o = 1 + i * pitch, g = l - o, y = top - g; return around(i, ring(o, y, W - 2 * o, y4 - top + 2 * g, R + g)); }).join('');
  const back = [X[0], X[2]].map((x) => arrow([[x, y5], [x, top + 23]], 'quiet')).join('');
  const heads = [tip([0, top], [X[0] - w[0], top]), tip([0, top], [X[1] - w[1], top]), tip([0, top], [X[2] - w[2], top]), tip([W, y4], [480 + w[3], y4]), tip([W, y5], [480 + w[4], y5])].join('');
  return svg(W, y4 + top, rings + road(l, r, top, y5, y4, R, band, X[0] - w[0]) + back + heads);
};

export const tallLoop = (names: string[][], size: number, W: 358 | 320 = 358) => {
  const [l, pitch] = W === 358 ? [51, 6] : [38, 3], mid = W / 2, top = 184, y2 = 308, y3 = 462, y5 = 612, y4 = 676, r = W - l, R = 40, band = 44, first = mid - 92, lane = Math.max(label(names[3], size), label(names[4], size)) / 2;
  const rings = [0, 1, 2, 3].map((i) => { const o = 1 + i * pitch, y = 20 + i * 40, g = l - o; return around(i, ring(o, y, W - 2 * o, y4 + g - y, 44, R + g)); }).join('');
  const back = arrow([[mid - 66, y5 - band / 2], [mid - 66, top + 23]], 'quiet') + arrow([[mid + 64, y5 - band / 2], [mid + 64, y3 + 24]], 'quiet');
  const heads = [tip([0, top], [first, top]), tip([r, 0], [r, y2 - 18]), tip([r, 0], [r, y3 - 18]), tip([W, y4], [mid + lane, y4]), tip([W, y5], [mid + lane, y5])].join('');
  return svg(W, y4 + 52, rings + road(l, r, top, y5, y4, R, band, first) + back + heads);
};
export const SIZE = { zh: 20, en: M };
