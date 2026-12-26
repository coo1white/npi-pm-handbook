// 画图的程序 mermaid 拆成几十个小文件，一层引一层；让浏览器自己一层一层发现，手机上要多等大半秒。
// 这里在构建时把一页要的文件全部查出来，写进页头，浏览器一次要齐。文件名每次升级都变，所以现查，不手写
import fs from 'node:fs'; import path from 'node:path';
const HOME = path.resolve('../docs/assets/vendor/mermaid'), ENTRY = path.join(HOME, 'mermaid.esm.min.mjs');
/** 图开头的那个词 → 画它的文件（文件名去掉后面的编号）；流程图和状态图还要排位置的 dagre。没写在这里的图照样画得出来，只是没有提前要，check/speed.test.mjs 会说缺哪一种 */
const PART: Record<string, string[]> = { flowchart: ['flowDiagram', 'dagre'], graph: ['flowDiagram', 'dagre'], 'stateDiagram-v2': ['stateDiagram-v2', 'dagre'], gantt: ['ganttDiagram'], sequenceDiagram: ['sequenceDiagram'] };
const text = (f: string) => fs.readFileSync(f, 'utf8'), found = (f: string, re: RegExp) => [...text(f).matchAll(re)].map((m) => path.resolve(path.dirname(f), m[1]));
const walk = (f: string, seen: Set<string>) => { if (!seen.has(f)) { seen.add(f); found(f, /(?:from|import)\s*"(\.[^"]+)"/g).forEach((x) => walk(x, seen)); } return seen; };
/** 页面里的图要的全部文件的网址；没有图就是 undefined */
export const diagramFiles = (html: string): string[] | undefined => {
  if (!html.includes('class="mermaid"')) return;
  const seen = walk(ENTRY, new Set()), later = [...seen].flatMap((f) => found(f, /import\("(\.[^"]+)"\)/g));
  for (const [, kind] of html.matchAll(/<pre class="mermaid"><code>\s*(?:---[\s\S]*?---\s*)?([\w-]+)/g)) for (const name of PART[kind] || []) { const f = later.find((x) => path.basename(x).startsWith(name + '-')); if (!f) throw new Error(`mermaid 里找不到 ${name}，升级后改名了？改 src/lib/diagram.ts 的 PART`); walk(f, seen); }
  return [...seen].map((f) => '/assets/vendor/mermaid/' + path.relative(HOME, f).split(path.sep).join('/'));
};
