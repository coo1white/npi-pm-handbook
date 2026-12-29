// 带路：把读者打的一句话对到一件事上。全在读者自己的浏览器里算，什么都不发出去。
// 数字表由 web/way/teach.py 从 web/way/lines/ 的句子练出来；这里的拆字方法要和它一字不差。
const stem = (word) => {
  if (word.length < 4 || /\d/.test(word)) return word;
  let w = word.replace(/'s$|'$/, "").replace(/ies$/, "y").replace(/([^aious])s$/, "$1");
  if (w.length > 4) w = w.replace(/([aeiouy].*)(ing|ed)$/, "$1").replace(/([b-df-hj-kmnp-rtv-z])\1$/, "$1");
  return w.length > 3 ? w.replace(/e$/, "") : w;
};
const strip = (w) => w.replace(/^[.'\-/]+|[.'\-/]+$/g, "");

export function pieces(text, lang) {
  const s = text.toLowerCase().replaceAll("’", "'"), out = [];
  const words = (s.match(/[a-z0-9][a-z0-9'&/.+-]*/g) || []).map(strip).filter(Boolean).map(stem);
  for (const w of words) out.push("w:" + w);
  for (let i = 1; i < words.length; i++) out.push(`b:${words[i - 1]}_${words[i]}`);
  if (lang === "en") for (const w of words) if (w.length > 5) out.push("p:" + w.slice(0, 5));
  for (const run of s.match(/[\u4e00-\u9fff]+/g) || []) {
    for (let i = 0; i < run.length; i++) out.push("c:" + run[i]);
    for (let i = 0; i + 1 < run.length; i++) out.push("g:" + run.slice(i, i + 2));
    for (let i = 0; i + 2 < run.length; i++) out.push("t:" + run.slice(i, i + 3));
  }
  return out;
}

export function open(table, lang) {
  const at = new Map(), topics = table.topics, cells = Uint8Array.from(atob(table.cells), (c) => c.charCodeAt(0));
  table.pieces.split("\n").forEach((p, i) => at.set(p, i));
  const cell = (row, t) => { const k = row * topics + t, b = cells[k >> 1]; return ((k & 1 ? b >> 4 : b & 15) - 8) * table.steps[row]; };
  /** 每件事的把握，从大到小；known = 认得多少 */
  function rank(text) {
    const count = new Map();
    for (const p of pieces(text, lang)) if (at.has(p)) count.set(at.get(p), (count.get(at.get(p)) || 0) + 1);
    let size = 0; const parts = [];
    for (const [row, n] of count) { const v = (1 + Math.log(n)) * table.weight[row]; parts.push([row, v]); size += v * v; }
    const score = table.start.slice();
    for (const [row, v] of parts) for (let t = 0; t < topics; t++) score[t] += (v / Math.sqrt(size)) * cell(row, t);
    const top = Math.max(...score), e = score.map((x) => Math.exp((x - top) * table.sharp)), sum = e.reduce((a, b) => a + b, 0);
    return { known: count.size, list: e.map((x, t) => ({ t, p: x / sum })).sort((a, b) => b.p - a.p) };
  }
  /** 有把握就给一件事；没把握就反问，最多五件；一个字都不认得就直说 */
  function find(text) {
    const { known, list } = rank(text);
    if (!known) return { kind: "lost", topics: [] };
    if (list[0].p >= table.sure) return { kind: "page", topics: [list[0].t] };
    return { kind: "ask", topics: list.slice(0, 5).map((x) => x.t) };
  }
  return { rank, find };
}
