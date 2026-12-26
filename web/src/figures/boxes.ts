// 并排的几个框。boxes：各写各的，下面压一条，说最后怎么定。papers：几张单子一行对一行，要一样的两格用线连起来。circles：两个相交的圆，中间是两边都要的
import { box, footer, line, lines, LH, PEN, svg, text, wide, wrap } from './draw'; import { alt, say, type Data, type Figure } from './data';
type Box = { title: string; text: string; example?: string };
type Boxes = { boxes: Box[]; below: string };
const pad = PEN.pad;
const boxesOf = (w: number, { boxes: B, below }: Boxes) => {
  const phone = w < 400, gap = phone ? 12 : 16, bw = phone ? w - 1.4 : (w - 1.4 - gap * (B.length - 1)) / B.length, body = B.map((b) => [wrap(b.text, bw - 2 * pad), b.example ? wrap(b.example, bw - 2 * pad) : []]), H = body.map(([a, b]) => 40 + (a.length + b.length) * LH + (b.length ? 6 : 0) + 6), tall = Math.max(...H); let y = 1, s = '';
  B.forEach((b, i) => { const x = 0.7 + (phone ? 0 : i * (bw + gap)), h = phone ? H[i] : tall; s += box(x, y, bw, h) + text(x + pad, y + 26, b.title, { w: 600, big: true }) + lines(x + pad, y + 50, body[i][0]) + lines(x + pad, y + 56 + body[i][0].length * LH, body[i][1], { c: 'muted' }); if (phone) y += h + gap; });
  if (!phone) y += tall + gap; const f = footer(w, y, below); return svg(w, y + f.h + 1, s + f.s);
};
export const boxes = (d: Data): Figure => ({ wide: (l) => boxesOf(704, say(l, d)), small: (l) => boxesOf(342, say(l, d)), alt: alt(d) });

/** 每一行有几格就有几张单子；same 是哪几张单子的这一格要一样（0 是第一张） */
type Papers = { papers: { title: string; text: string }[]; rows: { cells: string[]; same: number[] }[]; ends: { when: string; then: string }[] };
const papersOf = (w: number, { papers: P, rows: R, ends }: Papers) => {
  const phone = w < 400, gap = phone ? 18 : 44, pw = (w - 1.4 - gap * (P.length - 1)) / P.length, X = (i: number) => 0.7 + i * (pw + gap), room = pw - (phone ? 10 : 24), titles = P.map((p) => wrap(p.title, room, !phone)), texts = P.map((p) => wrap(p.text, room)), tr = Math.max(...titles.map((t) => t.length)), hr = Math.max(...texts.map((t) => t.length)), head = 22 + tr * 20 + hr * LH, cells = R.map((r) => r.cells.map((c) => (c ? wrap(c, room) : []))), rh = phone ? 56 : 42, H = head + R.length * rh + 6; let s = '';
  P.forEach((_, i) => { const m = X(i) + pw / 2; s += box(X(i), 1, pw, H) + titles[i].map((t, k) => text(m, 24 + k * 20, t, { at: 'middle', w: 600, big: !phone })).join('') + lines(m, 24 + tr * 20, texts[i], { at: 'middle', c: 'muted' }) + line([[X(i), head], [X(i) + pw, head]]); });
  R.forEach((r, j) => { const y = head + rh * (j + 0.5) + 3; r.same.slice(1).forEach((b, k) => { const a = r.same[k]; const half = (i: number) => Math.max(...cells[j][i].map((c) => wide(c))) / 2 + 8, x0 = X(a) + pw / 2 + half(a), x1 = X(b) + pw / 2 - half(b); s += line([[Math.min(x0, X(a) + pw - 4), y], [Math.max(x1, X(b) + 4), y]], 'accent', PEN.fine * 1.4); }); cells[j].forEach((c, i) => { s += lines(X(i) + pw / 2, y + 4.5 - ((c.length - 1) * LH) / 2, c, { at: 'middle', w: r.same.includes(i) ? 600 : 400, c: r.same.includes(i) ? 'ink' : 'muted' }); }); });
  let y = H + 17; const ew = phone ? w - 1.4 : (w - 1.4 - 16) / 2; ends.forEach((e, i) => { const x = 0.7 + (phone ? 0 : i * (ew + 16)), t = wrap(e.then, ew - 24), h = 38 + t.length * LH; s += box(x, y, ew, h, 'pen', 'tint') + lines(x + pad, y + 23, [e.when]) + lines(x + pad, y + 23 + LH, t, { w: 600 }); y += phone ? h + 10 : i ? h : 0; });
  return svg(w, y + (phone ? -9 : 1), s);
};
export const papers = (d: Data): Figure => ({ wide: (l) => papersOf(704, say(l, d)), small: (l) => papersOf(342, say(l, d)), alt: alt(d) });

/** example 是同一个例子里三边各说的一句 */
type Circles = { left: Box; right: Box; both: Box & { start: string }; };
const lens = (a: [number, number], b: [number, number], r: number) => `<path d="M${a.join(' ')}A${r} ${r} 0 0 1 ${b.join(' ')}A${r} ${r} 0 0 1 ${a.join(' ')}Z" class="f-tint"/>`, ring = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" class="s-pen f-bg" stroke-width="${PEN.fine}"/>`, open = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" class="s-pen" fill="none" stroke-width="${PEN.fine}"/>`;
/** room 是例子那几行能有多宽：两个圆中间的那块越往下越窄 */
const says = (x: number, y: number, w: number, b: Box, start?: string, top?: number, room = w) => { const t = wrap(b.title, w, true), e = b.example ? wrap(b.example, room) : [], h = t.length * 20 + (start ? LH : 0) + (e.length ? 8 + e.length * LH : 0); let at = top ?? y - h / 2 + 14, s = t.map((k, i) => text(x, at + i * 20, k, { at: 'middle', w: 600, big: true })).join(''); at += t.length * 20; if (start) { s += text(x, at, start, { at: 'middle', w: 600, c: 'accent' }); at += LH; } return s + lines(x, at + 6, e, { at: 'middle', c: 'muted' }); };
const circlesWide = ({ left, right, both }: Circles) => { const r = 158, y = r + 1, a = 253, b = 451, half = Math.sqrt(r * r - ((b - a) / 2) ** 2); return svg(704, 2 * r + 2, ring(a, y, r) + ring(b, y, r) + lens([352, y - half], [352, y + half], r) + open(a, y, r) + open(b, y, r) + says(195, y, 172, left, undefined, y - 30) + says(509, y, 172, right, undefined, y - 30) + says(352, y, 104, both, both.start, y - 30, 88)); };
const circlesSmall = ({ left, right, both }: Circles) => { const r = 142, x = 171, a = r + 1, b = a + 152, half = Math.sqrt(r * r - 76 ** 2), m = (a + b) / 2; return svg(342, b + r + 1, ring(x, a, r) + ring(x, b, r) + lens([x + half, m], [x - half, m], r) + open(x, a, r) + open(x, b, r) + says(x, a - 58, 200, left) + says(x, b + 58, 200, right) + says(x, m, 172, both, both.start)); };
export const circles = (d: Data): Figure => ({ wide: (l) => circlesWide(say(l, d)), small: (l) => circlesSmall(say(l, d)), alt: alt(d) });
