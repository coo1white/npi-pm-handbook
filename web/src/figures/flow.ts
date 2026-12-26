// 流程图。内容在 content/figures/：一列或三列，每列从上往下；判断的一边直着往下走，另一边走到旁边（out）或退回去（back）；三列时可以有一条同时走的路（lane）
import type { Lang } from '../lib/data'; import { arrow, bar, box, centred, diamond, line, spot, svg, text, wide } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** out 是走到旁边的那个框，then 是从那个框再接回哪一步；back 是退回哪一步。两样写一样；outPhone 是手机上的分行 */
type Branch = { out?: string | string[]; outPhone?: string | string[]; then?: string; back?: string };
/** 一步、起点终点（end）、判断（decision）。判断写 no 或 yes 中的一个：写的是不直着往下走的那一边 */
type Node = { id: string; shape?: 'end' | 'decision'; name?: string; text: string | string[]; textPhone?: string | string[]; yes?: Branch; no?: Branch };
type Lane = { from: string; to: string; text: string[]; textPhone?: string[]; until: string[]; untilPhone?: string[] };
type Flow = { columns: { title?: string; steps?: string; nodes: Node[] }[]; lane?: Lane };
const WORDS = { zh: { yes: '是', no: '否' }, en: { yes: 'Yes', no: 'No' } };
/** H 是框的高，D 是菱形的高，GAP 是框和框之间。起点终点和判断写成三行时，框自己长高（手机和电脑的行数要一样） */
const H = 42, D = 64, GAP = 27, list = (t: string | string[]) => (Array.isArray(t) ? t : [t]), half = (k: Node) => (k.shape === 'decision' ? (list(k.text).length > 2 ? D + 24 : D) / 2 : Math.max(H, 28 + (list(k.text).length - 1) * 16) / 2);
/** 两三行字靠紧一点 */
const tight = (x: number, y: number, t: string[]) => t.map((s, i) => text(x, y + 5 + (i - (t.length - 1) / 2) * 16, s, { at: 'middle', w: 500 })).join('');
const words = (x: number, y: number, t: string[], up = 0) => (t.length === 1 ? centred(x, y, t, { w: 500 }) : tight(x, y - up, t));
/** 放不下就停下来，不出一张字压着线的图：room 是离正中 dy 的那一行有多宽 */
const fits = (t: string[], room: (dy: number) => number) => t.forEach((s, i) => { if (wide(s) > room(Math.abs(i - (t.length - 1) / 2) * 16 + 5)) throw new Error(`流程图：「${t.join(' / ')}」放不下，换短一点的字，或者分行写（手机上的写在 textPhone）`); });
/** 菱形里长的那行放在菱形最宽的地方，字离边至少 12 */
const ask = (x: number, y: number, t: string[], c: 'pen' | 'accent', w: number, h = D) => (fits(t, (dy) => w * (1 - dy / (h / 2))), diamond(x, y - h / 2, w, h, c) + words(x + w / 2, y, t, t.length === 2 && t[1].length > t[0].length ? 4 : 0));
const end = (x: number, y: number, w: number, h: number, t: string[]) => box(x, y - h / 2, w, h, 'pen', 'bg', Math.min(h, H) / 2) + words(x + w / 2, y, t);
const step = (x: number, y: number, w: number, k: Node, t: string[], blue: boolean) => box(x, y - H / 2, w, H, blue ? 'accent' : 'pen', blue ? 'tint' : 'bg') + (k.name ? text(x + w / 2, y - 4, k.name, { at: 'middle', c: blue ? 'accent' : 'ink', w: 600, big: true }) + text(x + w / 2, y + 13, t[0], { at: 'middle', w: 500 }) : words(x + w / 2, y, t));
const node = (x: number, y: number, w: number, k: Node, blue: boolean, phone = false) => { const t = list((phone && k.textPhone) || k.text); if (k.shape !== 'decision') fits(t, () => w - 12); return k.shape === 'end' ? end(x, y, w, 2 * half(k), t) : k.shape === 'decision' ? ask(x, y, t, 'pen', w, 2 * half(k)) : step(x, y, w, k, t, blue); };
const says = (x: number, y: number, s: string, at: 'start' | 'middle' | 'end' = 'start') => text(x, y, s, { c: 'muted', at });
/** 直着往下走的那条线上写什么：写了 no 就是「是」，写了 yes 就是「否」 */
const down = (l: Lang, k: Node) => WORDS[l][k.no ? 'yes' : 'no'];
/** 判断不直着走的那一边。run 是往右那条线多长，put 是线上的字放在哪，lift 是「否」离线多高。退回的线都在左边 */
const aside = (l: Lang, nodes: Node[], x: number, w: number, Y: (id: string) => number, o: { run: number; put: number; lift: number; far: number; near: number; right: number; phone?: boolean; roomy?: boolean; into: (id: string) => number }) => {
  const at = (id: string) => nodes.findIndex((k) => k.id === id), backs = nodes.filter((k) => (k.no || k.yes)?.back).map((k) => ({ id: k.id, from: at(k.id), to: at((k.no || k.yes)!.back!) }));
  return nodes.map((k) => {
    const b = k.no || k.yes, y = Y(k.id), word = WORDS[l][k.no ? 'no' : 'yes']; if (!b) return '';
    if (b.out) { const t = list((o.phone && b.outPhone) || b.out), ex = x + w + o.run, ew = Math.round(Math.max(...t.map((s) => wide(s)))) + (t.length > 1 || o.roomy ? 24 : 11), eh = 28 + (t.length - 1) * 16; if (ex + ew > o.right) throw new Error(`流程图：「${t.join(' / ')}」伸到图外面去了，换短一点的字`);
      return arrow([[x + w, y], [ex, y]], k.no && !o.roomy ? 'quiet' : 'pen') + says(x + w + o.put, y - 12, word, 'middle') + end(ex, y, ew, eh, t) + (b.then ? arrow([[ex + ew / 2, y + eh / 2], [ex + ew / 2, Y(b.then)], [x + w, Y(b.then)]], 'quiet') : ''); }
    // 退回的线跨过另一条退回的线，就走外面那一道；两条退到同一步，里面那条并进外面那条
    const me = backs.find((z) => z.id === k.id)!, over = backs.some((z) => z !== me && z.to >= me.to && z.from < me.from), inside = backs.find((z) => z !== me && z.to === me.to && z.from > me.from), side = x - (over ? o.far : o.near), to = Y(b.back!) + o.into(b.back!), no = says(x - o.near + 12, y - o.lift, word);
    return (inside ? line([[x, y], [side, y], [side, to]], 'quiet') : arrow([[x, y], [side, y], [side, to], [x, to]], 'quiet')) + no;
  }).join('');
};

const flow = (l: Lang, { columns: C, lane }: Flow) => {
  const one = C.length === 1, w = one ? 210 : 150, outs = C[0].nodes.flatMap((k) => { const b = k.no || k.yes; return b?.out ? list(b.out).map((s) => wide(s) + 68) : b ? [-1e3] : []; }), X = one ? [(704 - w - Math.max(0, ...(Math.min(0, ...outs) < 0 ? [] : outs))) / 2] : [1, 280, 533], top = C[0].title ? 41 : 1, Y = new Map<string, number>(), y = (id: string) => Y.get(id)!, mid = (x: number) => x + w / 2;
  /** 一列从上往下排，框和框之间隔 gap，返回这一列的底 */
  const stack = (nodes: Node[], gap: number) => nodes.reduce((b, k, i) => { const m = b + (i ? gap : 0) + half(k); Y.set(k.id, m); return m + half(k); }, top);
  const bottom = Math.max(...C.slice(lane ? 1 : 0).map((c) => stack(c.nodes, GAP))), low = bottom + 18 + H / 2; let s = '';
  // 有一条同时走的路：第一列拉开一点，最后一步正好落在那条路上
  if (lane) stack(C[0].nodes, (low + H / 2 - top - C[0].nodes.reduce((a, k) => a + 2 * half(k), 0)) / (C[0].nodes.length - 1));
  C.forEach((c, i) => { if (c.title) s += text(X[i], 12, c.title, { w: 600, big: true }) + text(X[i], 29, c.steps || '', { c: 'muted' }); });
  C.forEach(({ nodes }, i) => {
    const x = X[i], first = y(nodes[0].id), last = C[i - 1]?.nodes.at(-1), split = lane && i === 1;
    if (last && !split) { const yy = y(last.id), turn = x - 53; s += arrow([[X[i - 1] + w, yy], [turn, yy], [turn, first], [x, first]]) + (last.shape === 'decision' ? says(X[i - 1] + w + 12, yy - 12, down(l, last)) : ''); }
    s += nodes.map((k, j) => { const p = nodes[j - 1], yy = y(k.id); return node(x, yy, w, k, k.id === lane?.from) + (p ? arrow([[mid(x), y(p.id) + half(p)], [mid(x), yy - half(k)]]) + (p.shape === 'decision' ? says(mid(x) + 12, y(p.id) + half(p) + 16, down(l, p)) : '') : ''); }).join('');
    // 退回一列的第一步：和上一段来的线隔开 18
    s += aside(l, nodes, x, w, y, { run: one ? 44 : 25, put: one ? 20 : 12, lift: 15, near: 24, far: 40, right: 704, roomy: one, into: (id) => (i && id === nodes[0].id ? 10 : 0) });
    // 从这里分两路：灰黑线往上去下一列，蓝线是同时走的那条路
    if (split) { const fork = x - 56; s += line([[X[0] + w, low], [fork, low]], 'accent') + arrow([[fork, low], [x, low]], 'accent') + arrow([[fork, low], [fork, first - 8], [x, first - 8]]) + spot(fork, low, 'accent'); }
  });
  if (!lane) return svg(704, bottom + 1, s);
  // 同时走的路：条件没满足就回去继续，满足了才能到 lane.to
  const [, B, E] = X, loop = low - D / 2 - 12, edge = E + w + 20, drop = B + w - 28, to = y(lane.to);
  s += box(B, low - H / 2, w, H, 'accent', 'tint') + tight(mid(B), low, lane.text) + arrow([[B + w, low], [E, low]], 'accent') + ask(E, low, lane.until, 'accent', w);
  s += arrow([[mid(E), low - D / 2], [mid(E), loop], [drop, loop], [drop, low - H / 2]], 'accent') + says(mid(E) + 12, low - D / 2 - 7, WORDS[l].no) + arrow([[E + w, low], [edge, low], [edge, to], [E + w, to]], 'accent') + says(edge - 12, low - 18, WORDS[l].yes, 'end');
  return svg(704, low + D / 2 + 1, s);
};

/** 手机：一列从上到下，同时走的路在右边，和第二列并排。阶段名是一条横带，线从带子后面穿过去 */
const flowSmall = (l: Lang, { columns: C, lane }: Flow) => {
  const all = C.flatMap((c) => c.nodes), X = 342, left = all.some((k) => (k.no || k.yes)?.back), w = lane || left ? 150 : 190, x = left ? 40 : 1, m = x + w / 2, titled = !!C[0].title, band = 28, gap = 22, Y = new Map<string, number>(), y = (id: string) => Y.get(id)!, heads = new Set(C.slice(1).map((c) => c.nodes[0].id));
  let at = titled ? band + gap : 1, s = '';
  all.forEach((k, i) => { if (i) at += titled && heads.has(k.id) ? band + 2 * gap : all[i - 1].shape === 'decision' ? 28 : gap; at += half(k); Y.set(k.id, at); at += half(k); });
  all.forEach((k, i) => { if (!i) return; const p = all[i - 1], from = y(p.id) + half(p); s += arrow([[m, from], [m, y(k.id) - half(k)]]) + (p.shape === 'decision' ? says(m + 12, from + 16, down(l, p)) : ''); });
  // 同时走的路：框从第二列的第一步画到最后一步，下面判断能不能停
  const rx = x + w + 16, rw = X - rx - 1, qw = 112, qh = 84, c = rx + qw / 2, back = X - 12, second = C[1]?.nodes || [], top = lane ? y(second[0].id) - H / 2 : 0, bottom = lane ? y(second.filter((k) => !k.shape).at(-1)!.id) - H / 2 : 0, q = bottom + 28 + qh / 2;
  if (lane) {
    s += arrow([[x + w, y(lane.from)], [c, y(lane.from)], [c, top]], 'accent') + arrow([[c, bottom], [c, q - qh / 2]], 'accent') + arrow([[c, q + qh / 2], [c, y(lane.to)], [x + w, y(lane.to)]], 'accent') + says(c + 12, q + qh / 2 + 16, WORDS[l].yes);
    s += arrow([[rx + qw, q], [back, q], [back, bottom]], 'accent') + says(back - 12, q - 24, WORDS[l].no, 'end');
  }
  if (titled) C.forEach((k, i) => { const yy = i ? y(k.nodes[0].id) - H / 2 - gap - band : 0; s += bar(0, yy, X, band, 'tint') + text(12, yy + 19.5, k.title!, { w: 600, big: true }) + text(X - 12, yy + 18.5, k.steps || '', { c: 'muted', at: 'end' }); });
  all.forEach((k) => { s += node(x, y(k.id), w, k, k.id === lane?.from, true); });
  C.forEach(({ nodes }, i) => { s += aside(l, nodes, x, w, y, { run: 32, put: 15, lift: 16, near: 20, far: 34, right: 342, phone: true, roomy: C.length === 1, into: (id) => (i && id === nodes[0].id ? 10 : 0) }); });
  if (lane) s += box(rx, top, rw, bottom - top, 'accent', 'tint') + centred(rx + rw / 2, (top + bottom) / 2, lane.textPhone || lane.text, { w: 500 }) + ask(rx, q, lane.untilPhone || lane.until, 'accent', qw, qh);
  return svg(X, at + 1, s);
};
export const flowchart = (d: Data): Figure => ({ wide: (l) => flow(l, say(l, d)), small: (l) => flowSmall(l, say(l, d)), alt: alt(d) });
