// 从 RULES.md 的表里读出颜色、字号、间距、圆角、阴影。网站、检查、设计系统页都用这一份。
import fs from 'node:fs'; import path from 'node:path';
const file = path.join(import.meta.dirname, 'RULES.md');
/** 一张表：按表头第一格找 */
const tables = (md) => md.split(/\n(?!\|)/).filter((b) => /^\|/.test(b.trim())).map((b) => b.trim().split('\n').map((l) => l.slice(1, -1).split('|').map((c) => c.trim())));
export const rules = () => {
  const text = fs.readFileSync(file, 'utf8'), all = tables(text), of = (...head) => all.filter((t) => head.every((h, i) => t[0][i] === h)).flatMap((t) => t.slice(2));
  const colors = of('Name', 'Light', 'Dark').map(([name, light, dark, use]) => ({ name, light, dark, use }));
  const type = of('Style').map(([name, computer, phone, height, weight, use]) => ({ name, computer, phone, height, weight, use }));
  const spaces = of('Name', 'Computer').map(([name, computer, phone, use]) => ({ name, computer, phone, use }));
  const widths = of('Name', 'Value').map(([name, value, use]) => ({ name, value, use }));
  const corners = of('Corner').map(([name, value, use]) => ({ name, value, use }));
  const shadows = of('Shadow').map(([name, light, dark, use]) => ({ name, light, dark, use }));
  const pen = Object.fromEntries(of('Part', 'Value').map(([name, value]) => [name, +value]));
  return { text, pen, colors, type, spaces, widths, corners, shadows, sizes: [...new Set(type.flatMap((t) => [t.computer, t.phone]))], weights: ['400', '500', '600'], radii: corners.map((c) => c.value), lines: ['1px', '2px'] };
};
/** 真的样式表，查对比度时要看里面写的数 */
export const SITE = fs.readFileSync(path.join(import.meta.dirname, '../src/styles/site.css'), 'utf8');
/** 打开就看得到的图最高多少：RULES.md 第 8 节那一句里的两个数 */
export const TALL = (() => { const m = fs.readFileSync(file, 'utf8').match(/at most (\d+)px high on a computer and (\d+)px on a phone/); if (!m) throw new Error('RULES.md 第 8 节没有写图最高多少'); return { computer: +m[1], phone: +m[2] }; })();
/** 换版面的三个宽度：第 4 节写的那三个数 */
export const BREAK = { phone: 768, menu: 1024, toc: 1280 };
export const FONT = { sans: '"IBM Plex Sans", "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif', mono: '"IBM Plex Mono", ui-monospace, Menlo, Consolas, "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC", monospace' };
// 字体文件放在 static/fonts/，由 @fontsource 的 IBM Plex 拉丁字母那一份来，许可在同一个文件夹
const faces = [['Sans', 'sans', 400], ['Sans', 'sans', 500], ['Sans', 'sans', 600], ['Mono', 'mono', 400], ['Mono', 'mono', 500]].map(([n, f, w]) => `@font-face { font-family: "IBM Plex ${n}"; font-weight: ${w}; font-display: swap; src: url("/fonts/ibm-plex-${f}-${w}.woff2") format("woff2"); }`).join('\n');
export const css = () => {
  const r = rules(), v = (l) => l.map(([k, x]) => `  --${k}: ${x};`).join('\n');
  const both = (k) => v([...r.colors.map((c) => [c.name, c[k]]), ...r.shadows.map((s) => ['shadow-' + s.name, s[k]])]);
  const step = (k) => [...r.type.map((t) => ['size-' + t.name, t[k]]), ...r.spaces.map((s) => [s.name, s[k]])];
  return `/* 由 design/RULES.md 生成（node design/tokens.mjs），不要手改 */
:root {
  color-scheme: light;
${both('light')}
${v(step('computer'))}
${v(r.widths.map((w) => [w.name, w.value]))}
${v(r.corners.map((c) => ['corner-' + c.name, c.value]))}
${v([['sans', FONT.sans], ['mono', FONT.mono]])}
}
@media screen {
:root[data-theme="dark"] {
  color-scheme: dark;
${both('dark')}
}
}
@media screen and (max-width: ${BREAK.phone - 1}px) {
  :root {
${v(step('phone')).replace(/^/gm, '  ')}
  }
}
${faces}
`;
};
/** 画图要用的数：线、箭头、留白，和两档字号 */
export const pen = () => { const r = rules(), px = (n) => parseFloat(r.type.find((t) => t.name === n).phone); return JSON.stringify({ ...r.pen, caption: px('caption'), small: px('small') }) + '\n'; };
if (process.argv[1] === import.meta.filename) { fs.writeFileSync(path.join(import.meta.dirname, '../src/styles/tokens.css'), css()); fs.writeFileSync(path.join(import.meta.dirname, '../src/figures/pen.json'), pen()); const r = rules(); console.log('tokens.css', r.colors.length, 'colours', r.type.length, 'styles', r.sizes.join(' ')); }
