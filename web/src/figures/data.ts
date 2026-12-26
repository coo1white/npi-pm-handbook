// 图的内容不在画图的程序里，在 content/figures/：一张图一个 JSON，有哪些字段见 design/DATA.md。这里只做一件事：换成一种语言，把数字填进句子
import type { Lang } from '../lib/data';
export type Draw = (l: Lang) => string;
/** 一张图：电脑上的画法、手机上的画法（不写就用同一张）、文字说明 */
export type Figure = { wide: Draw; small?: Draw; alt: Draw };
export type Data = { id: string; kind: string; mark: 'made-up' | 'adapted' | 'public' | 'general'; sources?: string[]; alt?: { zh: string; en: string }; [field: string]: any };
/** { zh, en } 换成这种语言的字；字里的 {名字} 换成同一份数据里的数字，近的先用。数字只写一次，两种语言不会对不上 */
export const say = (l: Lang, x: any, numbers: Record<string, number> = {}): any => {
  if (typeof x === 'string') return x.replace(/\{(\w+)\}/g, (all, k) => numbers[k]?.toLocaleString('en') ?? all);
  if (Array.isArray(x)) return x.map((y) => say(l, y, numbers));
  if (!x || typeof x !== 'object') return x;
  if ('zh' in x && 'en' in x) return say(l, x[l], numbers);
  const near = { ...numbers, ...x.numbers, ...Object.fromEntries(Object.entries(x).filter(([, v]) => typeof v === 'number')) };
  return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, say(l, v, near)]));
};
export const alt = (d: Data): Draw => (l) => say(l, { numbers: d.numbers, alt: d.alt }).alt;
