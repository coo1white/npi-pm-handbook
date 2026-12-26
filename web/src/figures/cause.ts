// 鱼骨图和 5 Whys。通用的样子和例子用同一段程序画，字和数在 content/figures/
import type { Lang } from '../lib/data'; import { arrow, box, line, lines, LH, mark, PEN, svg, text, wide, S, type P } from './draw'; import { alt, say, type Data, type Figure } from './data';
/** text 是电脑上的几行，textPhone 是手机上的几行（不写就一样）；state 是查到哪一步，tag 是写在线下面的那个词 */
type Cause = { number: number; state: 'yes' | 'open' | 'out'; text: string[]; textPhone?: string[]; tag: string[] };
/** note 是这根骨头还没有原因时写的一句；any 是通用的样子里小骨上的「原因」 */
type Bone = { name: string; cause?: Cause; note?: string[]; any?: string };
/** second 是中文图上跟在骨头名字后面的英文，通用的样子不写 */
type Fish = { head: string[]; bones: Bone[]; second: string[] };
const fishOf = (l: Lang, d: Data): Fish => ({ ...say(l, d), second: l === 'zh' && d.mark !== 'general' ? d.bones.map((b: any) => b.name.en) : [] });
const UNDER = PEN.air + 9;
/** 一条原因：小骨是一条平线，接到大骨上，没有箭头。上面是号和原因，下面一个词是查到的结论；已确认和最可能的词用蓝色 */
const cause = (c: Cause, t: string[], tag: string[], x0: number, x1: number, y: number, right = false) => {
  const g = right ? -1 : 1, at = right ? 'end' as const : 'start' as const, top = y - PEN.air - (t.length - 1) * LH, yes = c.state === 'yes';
  return line([[x0, y], [x1, y]]) + mark(x0 + g * 10, top - 4.5, c.number) + lines(x0 + g * 26, top, t, { w: 600, at }) + lines(x0, y + UNDER, tag, { c: yes ? 'accent' : 'muted', w: yes ? 600 : 400, at });
};
const head = (x: number, y: number, w: number, h: number, t: string[]) => box(x, y, w, h, 'pen', 'tint') + t.map((s, i) => text(x + w / 2, y + h / 2 + (i - (t.length - 1) / 2) * 21 + 5, s, { at: 'middle', w: i ? 400 : 600 })).join('');
/** 骨头的名字：中文后面跟英文。返回宽度和画法 */
const label = (F: Fish, i: number) => { const b = F.bones[i], e = F.second[i] || '', a = wide(b.name, true); return { wd: a + (e ? 6 + wide(e) : 0), draw: (x: number, y: number) => text(x, y, b.name, { w: 600, big: true, c: 'ink' }) + (e ? text(x + a + 6, y, e, { c: 'muted' }) : '') }; };
/** 横着的鱼：头在右边。xb 是三根骨头接到脊上的地方，dx 是骨头斜多少，len 是每条原因的线有多长 */
const lying = (l: Lang, F: Fish, w: number, h: number, hw: number, hh: number, xb: number[], dx: number, len: number) => {
  const y = h / 2, x1 = w - hw - 1; let s = arrow([[0, y], [x1, y]], 'pen', PEN.spine) + head(x1, y - hh / 2, hw, hh, F.head);
  [0, 3].forEach((row) => {
    const up = row === 0, ye = up ? 28 : h - 28, xe = xb.map((x) => x - dx), L = xe.map((_, i) => label(F, row + i)), nx = xe.map((x, i) => Math.max(0, x - L[i].wd / 2));
    // 名字对着骨头，挨得太近就往两边让
    for (let i = 1; i < 3; i++) { const near = nx[i - 1] + L[i - 1].wd + PEN.air - nx[i]; if (near > 0) { const room = i > 1 ? nx[i - 1] - nx[i - 2] - L[i - 2].wd - PEN.air : nx[0], back = Math.max(0, Math.min(near * 0.6, room)); nx[i - 1] -= back; nx[i] += near - back; } }
    xb.forEach((x, i) => {
      const b = F.bones[row + i], on = (yy: number) => x - (dx * (yy - y)) / (ye - y), yy = (ye + y) / 2 + (up ? 6 : 2), xx = on(yy);
      s += line([[xe[i], ye], [x, y]]) + L[i].draw(nx[i], up ? ye - 12 : ye + 23);
      if (b.note) s += lines(on(yy + LH) - PEN.air - 3, yy - 4, b.note, { c: 'muted', at: 'end' });
      if (b.any) s += line([[xx - len, yy], [xx, yy]]) + text(xx - len, yy - PEN.air + 4, b.any);
      if (b.cause) { const c = b.cause; s += cause(c, c.text, [c.tag.join(l === 'zh' ? '' : ' ')], Math.max(1, xx - len), xx, yy); }
    });
  });
  return svg(w, h, s);
};
const fish = (l: Lang, F: Fish) => { const hw = l === 'zh' ? 118 : 132, pit = (704 - hw - 13) / 3; return lying(l, F, 704, 404, hw, 88, [1, 2, 3].map((i) => pit * i - 6), pit * 0.28, pit - 24); };
/** 手机：头朝上，左右各三根骨头 */
const upright = (F: Fish, hh: number, pit: number) => {
  const w = 342, cx = w / 2, lean = 68, run = pit - 50, h = hh + 3 * pit + 14; let s = arrow([[cx, h - 2], [cx, hh + 1]], 'pen', PEN.spine) + head(cx - 80, 1, 160, hh, F.head);
  [0, 3, 1, 4, 2, 5].forEach((o, i) => {
    const b = F.bones[o], left = i % 2 === 0, g = left ? -1 : 1, at = left ? 'start' as const : 'end' as const, yb = hh + 22 + Math.floor(i / 2) * pit, ye = yb + run, xe = cx + g * lean, on = (yy: number) => cx + (g * lean * (yy - yb)) / run, ex = left ? 1 : w - 1, L = label(F, o), yy = yb + 54, u = yb + run * 0.6;
    s += line([[xe, ye], [cx, yb]]) + L.draw(Math.min(Math.max(xe - L.wd / 2, 0), w - L.wd), ye + 21);
    if (b.any) s += line([[on(u) + g * 56, u], [on(u), u]]) + text(on(u) + g * 56, u - PEN.air + 4, b.any, { at });
    if (b.note) s += lines(ex, yy - 6, b.note, { c: 'muted', at });
    if (b.cause) { const c = b.cause; s += cause(c, c.textPhone || c.text, c.tag, ex, on(yy), yy, !left); }
  });
  return svg(w, h, s);
};
/** 通用的样子 342 宽，放在四行用法旁边；例子 704 宽，手机上头朝上 */
export const fishbone = (d: Data): Figure => d.mark === 'general'
  ? { wide: (l) => lying(l, fishOf(l, d), 342, 224, 78, 44, [70, 159, 248], 26, 56), small: (l) => upright(fishOf(l, d), 40, 112), alt: alt(d) }
  : { wide: (l) => fish(l, fishOf(l, d)), small: (l) => upright(fishOf(l, d), 88, 176), alt: alt(d) };

/** 一层：number 是鱼骨图上的号，rows 是占几行，action 是对策 */
type Level = { text: string[]; evidence: string[]; number?: number; rows?: number; action?: { step: string; text: string[]; textPhone?: string } };
type Why = { problem: string[]; chains: { name: string; asks: string; levels: Level[] }[] };
const WORDS = { zh: { evidence: '证据：', why: '为什么？', level: '管这一层', root: '根因' }, en: { evidence: 'Evidence: ', why: 'Why?', level: 'for this level', root: 'Root cause' } }, sum = (L: Level[]) => L.reduce((a, v) => a + (v.rows || 1), 0);
const LV = 74, GAP = 34, BW = 210;
/** 一层的框：原因用粗字，证据用灰字；最后一层是根因，浅蓝底 */
const level = (x: number, y: number, w: number, h: number, t: string[], e: string[], last: boolean, k?: number) => { const y0 = y + h / 2 - ((t.length + e.length - 1) * LH) / 2 + S * 0.36; return box(x, y, w, h, 'pen', last ? 'tint' : 'bg') + lines(x + PEN.pad, y0, t, { w: 600 }) + lines(x + PEN.pad, y0 + t.length * LH, e, { c: 'muted' }) + (k ? mark(x + w - PEN.pad - 9, y0 - 4.5, k) : ''); };
const problem = (x: number, w: number, t: string[]) => box(x, 1, w, 56, 'pen', 'tint') + text(x + w / 2, 24, t[0], { at: 'middle', w: 600 }) + text(x + w / 2, 45, t[1], { at: 'middle', c: 'muted' });
const why = (l: Lang, t: Why) => {
  const w = 704, c = w / 2, side = 130, y0 = 148, y = (r: number) => y0 + r * (LV + GAP); let s = problem(c - 134, 268, t.problem);
  t.chains.forEach(({ name, asks, levels }, i) => {
    const g = i ? 1 : -1, x = i ? w - side - BW : side, m = x + BW / 2; let r = 0; s += arrow([[c + g * 60, 57], [c + g * 60, 76], [m, 76], [m, 91]]) + text(m, 110, name, { at: 'middle', big: true, w: 600 }) + text(m, 131, asks, { at: 'middle', c: 'muted' });
    levels.forEach((v, j) => {
      const top = y(r), rows = v.rows || 1, h = rows * LV + (rows - 1) * GAP, yy = top + h / 2; r += rows;
      s += level(x, top, BW, h, v.text, v.evidence, j === levels.length - 1, v.number) + (j ? arrow([[m, top - GAP], [m, top]]) + text(m + PEN.air, top - GAP / 2 + 4, WORDS[l].why, { c: 'muted' }) : '');
      // 对策和它管的那一层一样高，用一条平线连着，没有箭头；最后一行写明它管这一层
      if (v.action) { const edge = i ? x + BW : x, tx = edge + g * 22, at = i ? 'start' as const : 'end' as const, ty = yy - ((v.action.text.length + 1) * LH) / 2 + S * 0.36; s += line([[edge, yy], [edge + g * 14, yy]]) + text(tx, ty, v.action.step, { at, w: 600, c: 'accent' }) + lines(tx, ty + LH, v.action.text, { at }) + text(tx, ty + LH * (1 + v.action.text.length), WORDS[l].level, { at, c: 'muted' }); }
    });
  });
  const end = y(Math.max(...t.chains.map((k) => sum(k.levels))) - 1) + LV;
  t.chains.forEach((_, i) => { s += text(i ? w - side - BW / 2 : side + BW / 2, end + 20, WORDS[l].root, { at: 'middle', w: 600 }); });
  return svg(w, end + 26, s);
};
const onePhone = (l: Lang, a: NonNullable<Level['action']>) => a.textPhone || a.text.join(l === 'zh' ? '' : ' ');
/** 手机：两条链一前一后，对策接在它管的那一层下面 */
const whySmall = (l: Lang, t: Why) => {
  const w = 342, ev = WORDS[l].evidence; let s = problem(1, w - 2, t.problem), y = 57;
  t.chains.forEach(({ name, asks, levels }, i) => { y += i ? 40 : 34; s += text(0, y, name, { big: true, w: 600 }) + text(wide(name, true) + 10, y, asks, { c: 'muted' }); y += 14;
    levels.forEach((v, r) => { if (r) { s += arrow([[26, y], [26, y + 30]]) + text(26 + PEN.air, y + 19, WORDS[l].why, { c: 'muted' }); y += 30; }
      // 框更宽，原因写成一行；证据还是一条一行
      const T = v.text.join(l === 'zh' ? '' : ' '), E = v.evidence[0].endsWith(',') ? [v.evidence.join(' ')] : v.evidence, h = 22 + (1 + E.length) * LH, x = 1 + PEN.pad, y0 = y + 25;
      s += box(1, y, w - 2, h, 'pen', r === levels.length - 1 ? 'tint' : 'bg') + text(x, y0, T, { w: 600 }) + text(x, y0 + LH, ev, { c: 'muted' }) + lines(x + wide(ev), y0 + LH, E, { c: 'muted' }) + (v.number ? mark(w - 22, y0 - 4.5, v.number) : ''); y += h;
      if (v.action) { s += box(1, y, w - 2, 32) + text(x, y + 21, v.action.step, { c: 'accent', w: 600 }) + text(x + wide(v.action.step) + 8, y + 21, onePhone(l, v.action)); y += 32; } }); s += text(1 + PEN.pad, y + 20, WORDS[l].root + (l === 'zh' ? '：最下面这一层' : ': the last level'), { c: 'muted' }); y += 22; });
  return svg(w, y + 1, s);
};
/** 通用的样子：和例子一样的框 */
const whyPlain = (l: Lang, { levels, evidence }: { levels: string[]; evidence: string }) => {
  const gap = 30, m = 1 + BW / 2; let s = '', y = 1;
  levels.forEach((t, i) => {
    if (i) { s += arrow([[m, y], [m, y + gap]]) + text(m + PEN.air, y + gap / 2 + 4, WORDS[l].why, { c: 'muted' }); y += gap; }
    if (t === '…') { s += text(m, y + 13, t, { at: 'middle', w: 600 }); y += 22; return; }
    const h = i ? 54 : 38; s += level(1, y, BW, h, [t], i ? [evidence] : [], i === 0 || i === levels.length - 1); y += h;
  });
  return svg(342, y + 1, s);
};
/** 例子的文字说明由同一份数据拼出来，不另写，改了一层就跟着改 */
const whyAlt = (l: Lang, t: Why) => {
  const zh = l === 'zh', one = (L: Level[]) => L.map((v, i) => `${i + 1}. ${v.text.join(zh ? '' : ' ')}${v.number ? (zh ? `，图上的号是 ${v.number}` : `, marked ${v.number}`) : ''}${i === L.length - 1 ? (zh ? '，这是根因' : ', the root cause') : ''} (${WORDS[l].evidence}${v.evidence.join(zh ? '，' : v.evidence[0].endsWith(',') ? ' ' : '; ')})${v.action ? ` ← ${v.action.step}: ${onePhone(l, v.action)}` : ''}`).join(zh ? '；' : '; ');
  return (zh ? `5 Whys，从同一个问题分出两条链。问题：${t.problem.join('，')}。旁边写的是管那一层的对策；最后一层是根因。` : `5 Whys in two chains from one problem: ${t.problem.join(', ')}. The action for a level sits next to it. The last level of each chain is the root cause. `) + t.chains.map((k) => `${k.name}${zh ? '：' : ': '}${k.asks} ${one(k.levels)}`).join(zh ? '。' : '. ') + (zh ? '。' : '.');
};
export const fiveWhys = (d: Data): Figure => d.mark === 'general'
  ? { wide: (l) => whyPlain(l, say(l, d)), alt: alt(d) }
  : { wide: (l) => why(l, say(l, d)), small: (l) => whySmall(l, say(l, d)), alt: (l) => whyAlt(l, say(l, d)) };
