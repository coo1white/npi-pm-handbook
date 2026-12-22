"use strict";
/* 站内搜索搜得到、第一条合理。直接执行构建出来的主题搜索 worker，读构建出来的索引和配置，不经过页面（页面那一段由 loading.test.js 测）。
   改了 mkdocs.yml、mkdocs.en.yml 里 search 的设置或升级主题后，靠这里发现「一条都没有」。先构建中英两站再跑。 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const SITE = path.resolve(process.env.SITE_DIR || path.join(__dirname, "../../site"));

async function engine(root) {
  const workers = path.join(root, "assets/javascripts/workers");
  const file = fs.readdirSync(workers).find((f) => /^search\..*\.js$/.test(f));
  const read = (f) => fs.readFileSync(path.join(workers, f), "utf8");
  let handler, answer;
  const scope = {
    console, setTimeout, URL,
    addEventListener: (type, f) => { handler = f; },
    postMessage: (m) => answer(m.data),
    importScripts: (...list) => list.forEach((f) => vm.runInContext(read(f), scope)),
  };
  scope.self = scope;
  vm.runInContext(read(file), vm.createContext(scope));
  const send = (type, data) => new Promise((ok) => { answer = ok; handler({ data: { type, data } }); });
  const { config, docs } = JSON.parse(fs.readFileSync(path.join(root, "search/search_index.json"), "utf8"));
  // 索引里所有以英文字母开头的词，按这个站自己的切法切
  const words = new Set(docs.flatMap((d) => (d.title + " " + d.text).replace(/<[^>]*>|&\w+;/g, " ").toLowerCase()
    .split(new RegExp(config.separator))).filter((w) => /^[a-z]\w*$/.test(w)));
  await send(0, { config, docs, options: { suggest: true } }); // 0 = 建索引，2 = 查询，主题自己的编号
  return { words, lunr: scope.lunr, search: async (q) => (await send(2, q)).items.map(([top]) => top) };
}

// 词 → 第一条的「网址 标题」应该像什么。写宽一点：内容改了、排序小变不该失败，换成不相干的页才该失败
const zh = engine(SITE), en = engine(path.join(SITE, "en"));
for (const [name, site, cases] of [
  ["中文站", zh, {
    FPY: /line-transfer|glossary|metrics|yield/,
    WBS: /glossary|build-schedule/,
    README: /rule-in-five-places|alpha-beta|agents-md/,
    良率: / .*良率/,
    首件: /glossary|line-transfer|sop| .*首件/,
    FAT: / .*FAT/,
    SAT: / .*SAT/,
  }],
  ["英文站", en, {
    FPY: /line-transfer|metrics|yield|glossary/,
    SAT: / .*SAT/,
    agents: / .*agents/i,
    Ishikawa: /root-cause|quality-tools|glossary/,
    "stage gate": /stage-gates/,
  }],
]) {
  for (const [word, expected] of Object.entries(cases)) {
    test(name + "搜「" + word + "」，第一条合理", async () => {
      const [top] = await (await site).search(word);
      assert.ok(top, "一条都没有");
      assert.match(top.location + " " + top.title.replace(/<[^>]*>/g, ""), expected);
    });
  }
}

for (const [name, site] of [["中文站", zh], ["英文站", en]]) {
  test(name + "：页面里写着的每个英文词都搜得到", async () => {
    const { words, lunr, search } = await site, none = [];
    assert.ok(words.size > 500, "只切出 " + words.size + " 个词，下面的结论不可信");
    for (const w of words) if (!(await search(w)).length) none.push(w);
    // the、how 这类停用词英文站故意不进索引
    assert.deepEqual(none.filter((w) => name === "中文站" || lunr.stopWordFilter(w)), []);
  });
}
