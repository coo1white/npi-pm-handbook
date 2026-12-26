import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const seen = new Map<string, string>();
/** 网址后面带上文件内容的指纹：/app.js → /app.js?v=1a2b3c4d5e。
 *  GitHub Pages 让浏览器把文件留十分钟。没有指纹时，刚来过的人在更新后的十分钟里会拿旧脚本配新页面（2026-12-26 上线时做题页就这样乱过）。
 *  文件变了，网址就变，浏览器只能取新的。脚本和题库都要从这里拿网址；/_astro/ 里的样式，Astro 已经写进文件名了。 */
export function asset(url: string): string {
  const known = seen.get(url); if (known) return known;
  const hash = createHash('sha256').update(fs.readFileSync(path.join(process.cwd(), '.public', url))).digest('hex').slice(0, 10);
  seen.set(url, `${url}?v=${hash}`); return seen.get(url)!;
}
