"use strict";
/* 只给旧网站（MkDocs 构建出来的 site/）用：它直接跑主题的搜索 worker，新网站（web/dist）换成了 Pagefind。新网站上同样的事由 web/check/first-load.test.mjs 查，对照表见 README.md。
   站内搜索搜得到、第一条合理。直接执行构建出来的主题搜索 worker，读构建出来的索引和配置，不经过页面（页面那一段由 loading.test.js 测）。
   改了 mkdocs.yml、mkdocs.en.yml 里 search 的设置、scripts/search_hook.py 或升级主题后，靠这里发现「一条都没有」。先构建中英两站再跑。 */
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

// 第一条合理：标题里有这个词，或者是下面写的、标题里没有但确实在讲它的页（没有就写 null）。
// 所以以后加一页标题带这个词的，不用改这里；换成不相干的页才失败
const zh = engine(SITE), en = engine(path.join(SITE, "en"));
// 零宽空格是 scripts/search_hook.py 在词之间插的
const plain = (title) => title.replace(/<[^>]*>|\u200b/g, "");
const named = (word) => new RegExp(/^[a-z]/i.test(word) ? "\\b" + word + "s?\\b" : word, "i"); // SAT 不能算进 Saturday
for (const [name, site, cases] of [
  ["中文站", zh, {
    FPY: /line-transfer|glossary|metrics|yield/,
    WBS: /glossary|build-schedule/,
    README: /rule-in-five-places|alpha-beta|agents-md/,
    良率: null,
    首件: /glossary|line-transfer|sop/,
    FAT: null,
    SAT: null,
    // 在标题中间的词：「第一次项目启动会」「数字和术语怎么读」「入职前 4 周每日练习」
    启动会: null,
    怎么读: null,
    每日练习: null,
    // 主题原来只查前半截「风险」
    风险报告: null,
  }],
  ["英文站", en, {
    FPY: /line-transfer|glossary|metrics|yield/,
    SAT: null,
    agents: null,
    "stage gate": /stage-gates/,
  }],
]) {
  for (const [word, pages] of Object.entries(cases)) {
    test(name + "搜「" + word + "」，第一条合理", async () => {
      const [top] = await (await site).search(word);
      assert.ok(top, "一条都没有");
      assert.ok(named(word).test(plain(top.title)) || (pages && pages.test(top.location)), "第一条是 " + top.location + " " + plain(top.title));
    });
  }
}
// 正文里只提到一次的词，哪一节排第一会随内容变，只要求该看的页在前 5 条里
test("英文站搜「Ishikawa」，前 5 条里有质量工具页", async () => {
  const top = (await (await en).search("Ishikawa")).slice(0, 5).map((d) => d.location);
  assert.ok(top.some((url) => /quality-tools/.test(url)), "前 5 条是 " + JSON.stringify(top));
});
// 索引里要存成 GR&R，不是 GR&amp;R（见 seo_hook.py 的 on_post_build），不然一条都没有
test("英文站搜「GR&R」，搜得到", async () => {
  const found = (await (await en).search("GR&R")).length;
  assert.ok(found >= 5, "只有 " + found + " 条");
});

// 主题原来会丢掉最后一个词
test("中文站搜「停线通知」，两个词都查", async () => {
  const [top] = await (await zh).search("停线通知");
  assert.deepEqual(Object.keys(top.terms).sort(), ["停线", "通知"].sort());
});
test("中文站搜「客户的上级」，不查「的」", async () => {
  const [top] = await (await zh).search("客户的上级");
  assert.ok(!("的" in top.terms), "查了 " + Object.keys(top.terms));
});
test("中文站：没人写过的词也不会一条都没有，或者卡住", async () => {
  const { search } = await zh;
  assert.ok((await search("龘启动会")).length);
  const t = Date.now();
  await search("客户说这周的良率又掉了而且产线停了两次我们要在周五之前给出临时对策".repeat(3));
  assert.ok(Date.now() - t < 3000, "查了 " + (Date.now() - t) + " 毫秒");
});

for (const [name, site] of [["中文站", zh], ["英文站", en]]) {
  test(name + "：页面里写着的每个英文词都搜得到", async () => {
    const { words, lunr, search } = await site, none = [];
    assert.ok(words.size > 500, "只切出 " + words.size + " 个词，下面的结论不可信");
    for (const w of words) if (!(await search(w)).length) none.push(w);
    // the、how 这类停用词英文站故意不进索引
    assert.deepEqual(none.filter((w) => name === "中文站" || lunr.stopWordFilter(w)), []);
  });
}
