// 画图的笔。线的粗细、箭头、留白、字号都来自 design/RULES.md 第 8 节，这里没有别的数。颜色只写名字，深浅两套由样式表换。
import PEN from './pen.json'; // 由 design/tokens.mjs 从 RULES.md 生成，不要手改
export { PEN }; export const S = PEN.caption, M = PEN.small;
type Ink = 'ink' | 'muted' | 'accent' | 'pen' | 'quiet' | 'tint' | 'bg' | 'line' | 'on-accent';
const n = (x: number) => +x.toFixed(1), esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export type At = 'start' | 'middle' | 'end';
export const text = (x: number, y: number, s: string, o: { c?: Ink; w?: 400 | 500 | 600; at?: At; big?: boolean; mono?: boolean } = {}) => `<text x="${n(x)}" y="${n(y)}" class="f-${o.c || 'ink'}${o.mono ? ' mono' : ''}" font-size="${o.big ? M : S}" font-weight="${o.w || 400}"${o.at && o.at !== 'start' ? ` text-anchor="${o.at}"` : ''}>${esc(s)}</text>`;
/** 几行字，行距 1.5；y 是第一行的基线 */
export const LH = S * 1.5;
export const lines = (x: number, y: number, ls: string[], o: Parameters<typeof text>[3] = {}) => ls.map((l, i) => text(x, y + i * LH, l, o)).join('');
/** 几行字放在 cy 的正中 */
export const centred = (x: number, cy: number, ls: string[], o: Parameters<typeof text>[3] = {}) => lines(x, cy - ((ls.length - 1) * LH) / 2 + S * 0.36, ls, { at: 'middle', ...o });
export const path = (d: string, s: Ink = 'pen', w = PEN.fine, f?: Ink, dash = '') => `<path d="${d}" class="s-${s}${f ? ' f-' + f : ''}"${f ? '' : ' fill="none"'} stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
export type P = [number, number];
const poly = (ps: P[]) => 'M' + ps.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
export const line = (ps: P[], s: Ink = 'pen', w = PEN.fine, dash = '') => path(poly(ps), s, w, undefined, dash);
/** 只有一种箭头：实心，长 7。类名 arrow 给 design/check.mjs 数：只有写了「下一步」或指着问题的图才能有 */
export const arrow = (ps: P[], s: Ink = 'pen', w = PEN.fine) => {
  const [x2, y2] = ps.at(-1)!, [x1, y1] = ps.at(-2)!, a = Math.atan2(y2 - y1, x2 - x1), L = PEN.arrow + (w - PEN.fine) * 2, h = [1, -1].map((k) => [x2 - L * Math.cos(a + k * 0.42), y2 - L * Math.sin(a + k * 0.42)] as P);
  return line([...ps.slice(0, -1), [x2 - (L - 2) * Math.cos(a), y2 - (L - 2) * Math.sin(a)]], s, w) + `<path d="${poly([[x2, y2], ...h])}Z" class="f-${s} arrow"/>`;
};
export const box = (x: number, y: number, w: number, h: number, s: Ink = 'pen', f: Ink = 'bg', r = 0, sw = PEN.fine) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ''} class="s-${s} f-${f}" stroke-width="${sw}"/>`;
export const bar = (x: number, y: number, w: number, h: number, f: Ink = 'accent') => (h > 0 ? `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" class="f-${f}"/>` : '');
export const diamond = (x: number, y: number, w: number, h: number, s: Ink = 'pen') => path(`M${n(x + w / 2)} ${n(y)}L${n(x + w)} ${n(y + h / 2)}L${n(x + w / 2)} ${n(y + h)}L${n(x)} ${n(y + h / 2)}Z`, s, PEN.fine, 'bg');
export const spot = (x: number, y: number, f: Ink = 'pen', r = 2.5) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" class="f-${f}"/>`;
/** 号：全站一种样子，深色圈里一个数。查到哪一步写在旁边的字里，不靠号的样子 */
export const mark = (x: number, y: number, k: number) => `<circle cx="${n(x)}" cy="${n(y)}" r="9" class="s-pen f-bg" stroke-width="${PEN.fine}"/>` + text(x, y + S * 0.35, String(k), { at: 'middle', w: 600 });
export const svg = (w: number, h: number, body: string) => `<svg viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" aria-hidden="true">${body}</svg>`;
/** 估一行字有多宽（按 600 的粗细，宁宽勿窄）：汉字一个字宽，拉丁字母按胖瘦分五档 */
export const wide = (s: string, big = false) => [...s].reduce((a, c) => a + (c > '\u2e80' ? 1 : /[ijl.,:;' ]/.test(c) ? 0.29 : /[frtI/-]/.test(c) ? 0.39 : /[mwMW]/.test(c) ? 0.87 : /[A-Z]/.test(c) ? 0.66 : 0.58), 0) * (big ? M : S);
/** 把一句话折成几行，放进 w 宽：词不拆开，行数最少，中文尽量在标点后面换行，再让几行差不多长。写成几行的（数组）照原样，只查放不放得下 */
const SEG = new Intl.Segmenter('zh', { granularity: 'word' });
const pieces = (s: string) => (/[\u2e80-\u9fff]/.test(s) ? [...SEG.segment(s)].map((x) => x.segment) : s.split(/(?<= )/)).reduce<string[]>((out, w) => { if (out.length && (/^([，。、；：！？）」 ]|[的地得了吗]$)/.test(w) || /[（「 ]$/.test(out.at(-1)!) && out.at(-1)!.length < 2)) out[out.length - 1] += w; else out.push(w); return out; }, []);
export const wrap = (t: string | string[], w: number, big = false): string[] => {
  const stop = (s: string): never => { throw new Error(`「${s}」放不下 ${Math.round(w)} 宽，换短一点的字`); }, len = (s: string) => wide(s.trim(), big);
  if (Array.isArray(t)) return t.map((s) => (len(s) > w ? stop(s) : s));
  const ps = pieces(t), zh = /[\u2e80-\u9fff]/.test(t), best: { cost: number; ls: string[] }[] = [{ cost: 0, ls: [] }]; ps.forEach((p) => { if (len(p) > w) stop(p); });
  for (let i = 1; i <= ps.length; i++) for (let j = i - 1; j >= 0; j--) {
    const l = ps.slice(j, i).join(''), room = w - len(l); if (room < 0) break;
    const cost = best[j].cost + 1e6 + room * room + (zh && i < ps.length && !/[，。、；：！？]$/.test(l) ? 4000 : 0); if (!best[i] || cost < best[i].cost) best[i] = { cost, ls: [...best[j].ls, l.trim()] };
  }
  return best[ps.length].ls;
};
/** 图下面压着的一条：最后落到哪里（谁拍板、谁批准）。浅底，横着通到两头。返回画法和高 */
export const footer = (w: number, y: number, t: string | string[]) => { const ls = wrap(t, w - 2 * PEN.pad), h = 20 + ls.length * LH; return { h, s: box(0.7, y, w - 1.4, h, 'pen', 'tint') + centred(w / 2, y + h / 2, ls, { w: 600 }) }; };
/** 一段时间有多长：一条横线，两头往下（往右）折到时间线上。side 是折的方向 */
export const bracket = (a: P, b: P, s: Ink = 'accent', drop = 10, dx = 0) => line(dx ? [[a[0] + dx, a[1]], a, b, [b[0] + dx, b[1]]] : [[a[0], a[1] + drop], a, b, [b[0], b[1] + drop]], s, PEN.fine * 1.4);
