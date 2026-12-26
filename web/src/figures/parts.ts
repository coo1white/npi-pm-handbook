// 一根柱子由哪几块组成。price-bars：几根柱子对着一条价格线，成本在下，利润在上，蓝色是利润。stack：一摞方块加起来是一个数，每块旁边写负责人
import { bar, box, bracket, footer, line, lines, LH, mark, svg, text, wide, wrap } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** price 不写就是新价格。numbers 是这一根走了哪几条路 */
type Bar = { ways?: number[]; name: string | string[]; namePhone?: string | string[]; cost: number; price?: number };
type Prices = { mark: string; price: number; today: string; next: string; words: { cost: string; margin: string; loss: string }; bars: Bar[]; below?: string };
const prices = (w: number, d: Prices) => {
  const phone = w < 400, example = d.mark !== 'general', top = example ? 62 : 42, tall = 190, base = top + tall, slot = w / d.bars.length, bw = phone ? 60 : 104, most = Math.max(...d.bars.map((b) => Math.max(b.cost, b.price ?? d.price))), up = (v: number) => (tall * v) / most, num = (v: number) => (example ? v.toFixed(2) : ''), names = d.bars.map((b) => wrap((phone && b.namePhone) || b.name, slot - 4)), first = d.bars.findIndex((b) => b.price === undefined), now = `${d.today} ${num(d.bars[0].price!)}`.trim(), label = base - up(d.bars[0].price!) - 8 - (example ? 2 : 1) * LH; let s = '';
  d.bars.forEach((b, i) => {
    const p = b.price ?? d.price, m = slot * (i + 0.5), x = m - bw / 2, c = up(b.cost), t = up(p), rest = p - b.cost, over = Math.max(c, t), high = Math.abs(t - c), word = rest > 0 ? d.words.margin : d.words.loss;
    s += box(x, base - Math.min(c, t), bw, Math.min(c, t)) + text(m, base - c / 2, d.words.cost, { at: 'middle' }) + (example ? text(m, base - c / 2 + LH, num(b.cost), { at: 'middle', w: 600 }) : '');
    s += bar(x, base - over, bw, high, rest > 0 ? 'accent' : 'pen'); // 盈亏那一段太矮，写不进字，字写在柱顶上面
    s += text(m, base - over - 8 - (example ? LH : 0), word, { at: 'middle', w: 600, c: rest > 0 ? 'accent' : 'ink' }) + (example ? text(m, base - over - 8, num(Math.abs(rest)), { at: 'middle', w: 600, c: rest > 0 ? 'accent' : 'ink' }) : '');
    const ways = b.ways || []; ways.forEach((k, j) => { s += mark(m + (j - (ways.length - 1) / 2) * 24, base + 20, k); }); s += lines(m, base + (d.bars.some((z) => z.ways) ? 47 : 24), names[i], { at: 'middle' });
  });
  const y = base - up(d.price); s += line([[slot * first + (phone ? 2 : 8), y], [w, y]]) + line([[0, base], [w, base]]) + text(Math.max(slot / 2, wide(now) / 2), label, now, { at: 'middle', w: 600 }) + text(w, label, `${d.next} ${num(d.price)}`.trim(), { c: 'muted', at: 'end' });
  const low = base + 47 + (Math.max(...names.map((n) => n.length)) - 1) * LH + 18; if (!d.below) return svg(w, low - 10, s);
  const f = footer(w, low, d.below); return svg(w, low + f.h + 1, s + f.s);
};
export const priceBars = (d: Data): Figure => ({ wide: (l) => prices(704, say(l, d)), small: (l) => prices(342, say(l, d)), alt: alt(d) });

/** blocks 从下往上写；最上面一块是利润，左边一条蓝、字也是蓝的（深色背景上，蓝底里的字看不清）。apart 是旁边单独算的那一块，outside 是线外面的那一块 */
type Block = { name: string; owner: string };
type Stack = { total: string; owner: string; blocks: Block[]; decision: string; apart: Block & { note: string }; outside: { name: string; note: string } };
const stack = (w: number, d: Stack) => {
  const phone = w < 400, h = phone ? 40 : 34, x = phone ? 62 : 104, bw = phone ? 144 : 184, ox = x + bw + 12, room = (phone ? w : 470) - ox, n = d.blocks.length; let s = '', y = 0;
  const out = wrap(d.outside.note, phone ? w - 24 : w - 190), oh = phone ? 34 + out.length * LH : 38; s += box(0.7, 1, w - 1.4, oh) + (phone ? text(12, 21, d.outside.name, { w: 600 }) + lines(12, 41, out) : text(12, 24.5, d.outside.name, { w: 600 }) + lines(170, 24.5, out)); y = oh + 13;
  const f = footer(w, y, d.decision); s += f.s; y += f.h + 14; s += text(ox, y + 9, d.owner, { c: 'muted' }); y += 20; const top = y, base = top + n * h;
  [...d.blocks].reverse().forEach((b, i) => { const yy = top + i * h, own = wrap(b.owner, room); s += box(x, yy, bw, h) + (i ? '' : bar(x, yy, 8, h)) + text(x + bw / 2, yy + h / 2 + 4.5, b.name, { at: 'middle', w: 600, c: i ? 'ink' : 'accent' }) + lines(ox, yy + h / 2 + 4.5 - ((own.length - 1) * LH) / 2, own); });
  const total = wrap(d.total, x - 24); s += bracket([x - 14, top + 1], [x - 14, base - 1], 'pen', 0, 8) + lines(x - 22, (top + base) / 2 + 4.5 - ((total.length - 1) * LH) / 2, total, { at: 'end', w: 600 });
  if (!phone) { const ax = 500, aw = 203, name = wrap(d.apart.name, aw - 24), ah = 34 + name.length * LH + LH, note = wrap(d.apart.note, aw); s += box(ax, base - ah, aw, ah) + lines(ax + aw / 2, base - ah + 24, name, { at: 'middle', w: 600 }) + text(ax + aw / 2, base - ah + 26 + name.length * LH, `${d.owner}${/[\u4e00-\u9fff]/.test(d.owner) ? '：' : ': '}${d.apart.owner}`, { at: 'middle' }) + lines(ax + aw / 2, base - ah - 10 - (note.length - 1) * LH, note, { at: 'middle', c: 'muted' }) + line([[x, base], [w, base]]); return svg(w, base + 2, s); }
  const by = base + 30, name = wrap(d.apart.name, bw - 16), ah = 22 + name.length * LH; s += text(x, by - 8, d.apart.note, { c: 'muted' }) + box(x, by, bw, ah) + lines(x + bw / 2, by + 24, name, { at: 'middle', w: 600 }) + lines(ox, by + ah / 2 + 4.5, [d.apart.owner]); return svg(w, by + ah + 2, s);
};
export const stacked = (d: Data): Figure => ({ wide: (l) => stack(704, say(l, d)), small: (l) => stack(342, say(l, d)), alt: alt(d) });
