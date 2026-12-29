// 带路：把读者打的一句话对到一件事上。全在读者自己的浏览器里算，什么都不发出去。
// 数字表是从两万多句自己编的话练出来的（练的句子和程序没放进仓库）；这里的拆字方法要和练的时候一字不差，改了就要重练。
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

const MARKS = "0123456789+-*/=.";
/** 最后一格是「手册里没有的事」：它分走把握，但不当答案给出去 */
export function open(table, lang) {
  const at = new Map(), topics = table.topics, cells = table.cells;
  table.pieces.split("\n").forEach((p, i) => at.set(p, i));
  // 一格一个记号，十六种，都不是字母，免得碰巧拼出谁的名字
  const cell = (row, t) => (MARKS.indexOf(cells[row * topics + t]) - 8) * table.steps[row];
  /** 每件事的把握，从大到小；known 认得多少，other 是「手册里没有」的把握 */
  function rank(text) {
    const count = new Map();
    for (const p of pieces(text, lang)) if (at.has(p)) count.set(at.get(p), (count.get(at.get(p)) || 0) + 1);
    let size = 0; const parts = [];
    for (const [row, n] of count) { const v = (1 + Math.log(n)) * table.weight[row]; parts.push([row, v]); size += v * v; }
    const score = table.start.slice();
    for (const [row, v] of parts) for (let t = 0; t < topics; t++) score[t] += (v / Math.sqrt(size)) * cell(row, t);
    const top = Math.max(...score), e = score.map((x) => Math.exp((x - top) * table.sharp)), sum = e.reduce((a, b) => a + b, 0);
    return { known: count.size, other: e[topics - 1] / sum, list: e.map((x, t) => ({ t, p: x / sum })).slice(0, -1).sort((a, b) => b.p - a.p) };
  }
  /** 有把握就给一件事；没把握就反问，两到五件，差得远的不列；一个字都不认得、或者更像手册没有的事，就直说 */
  function find(text) {
    const { known, other, list } = rank(text);
    if (!known || other > 2 * list[0].p) return { kind: "lost", topics: [] };
    if (list[0].p >= table.sure) return { kind: "page", topics: [list[0].t] };
    return { kind: "ask", topics: list.slice(0, 5).filter((x, i) => i < 2 || x.p > list[0].p / 100).map((x) => x.t) };
  }
  return { rank, find };
}
