"use strict";
/* 在线做题页的测试。先构建中文站和英文站，再在仓库根目录跑：node --test tests/quiz/quiz.test.js */
const test = require("node:test");
const assert = require("node:assert/strict");
const { open, storage, card, record, tick, siteFile, read, DATA, DATA_EN, KEY, NOON, MIN, DAY } = require("./harness");

const single = DATA.questions.find((q) => q.type === "single");
const multi = DATA.questions.find((q) => q.type === "multi" && Object.keys(q.options).length > q.answer.length);
const FAILED = "加载失败";
const NOT_SAVED = "没能保存";

/* ---------- 旧的、残缺的存储 ---------- */
for (const [name, settings] of [["空对象", {}], ["缺 scope", { newPerDay: 20 }], ["缺 newPerDay", { scope: ["q"] }],
  ["scope 不是数组", { newPerDay: 10, scope: 5 }], ["不是对象", "x"], ["scope 里没有认识的值", { newPerDay: 10, scope: ["zzz"] }]]) {
  test("存储里的 settings " + name + "，页面照常打开，新卡名额正常", async () => {
    const a = await open({ store: record({ settings }) });
    assert.ok(!a.text().includes(FAILED));
    assert.equal(a.due()[1], settings.newPerDay || 10);
  });
}
test("存储里个别记录坏了，只丢那几条，其他记录还在", async () => {
  const a = await open({ store: record({
    q: { q001: null, q002: { tries: 1, ok: 1, last: true, at: 1 }, q003: 7 },
    srs: { q001: null, q002: card(NOON - MIN), q003: "x" }, days: { "2026-12-22": 3, "2026-12-21": { reviews: 2, fresh: 1 } } }) });
  assert.ok(!a.text().includes(FAILED));
  assert.match(a.text(), /题库做过 1 \/ \d+ 题，最近一次答对 1 题，错题本 0 题/);
  assert.deepEqual(a.due(), [1, 10]);
  assert.match(a.text(), /连续 1 天/);
  a.click("开始今天的");
  a.answerNow(false);
  assert.equal(a.store.saved().days["2026-12-22"].reviews, 1);
});
for (const [name, bad] of [["stability 不是数字", { stability: "x" }], ["难度是 null", { difficulty: null }], ["没有 state", { state: undefined }],
  ["due 不是日期", { due: "x" }], ["last_review 不是日期", { last_review: "x" }]]) {
  test("复习卡" + name + "：当新卡重新学，不会点了没反应", async () => {
    const c = DATA.cards[0];
    const a = await open({ store: record({ srs: { [c.id]: card(NOON - MIN, bad) }, settings: { newPerDay: 50, scope: ["c"] } }) });
    assert.deepEqual(a.due(), [0, 50]);
    a.click("开始今天的");
    assert.equal(a.current().id, c.id);
    a.click("显示答案"); a.click("良好");
    assert.equal(a.store.saved().srs[c.id].reps, 1);
  });
}
test("题库里已经删掉的题不算进错题本", async () => {
  const wrong = { tries: 1, ok: 0, last: false, at: 1 };
  const a = await open({ store: record({ q: { q001: wrong, q999: wrong }, srs: { q999: card(NOON - MIN) } }) });
  assert.match(a.text(), /题库做过 1 \/ \d+ 题，最近一次答对 0 题，错题本 1 题/);
  assert.equal(a.due()[0], 0);
  assert.equal(await a.practice(["single", "multi", "open"], "wrong"), 1);
});
test("题目改了题型，旧记录照样能用", async () => {
  const a = await open({
    data: (d) => { const q = d.questions.find((x) => x.id === single.id); q.type = "open"; q.reference = "要点"; delete q.options; delete q.answer; return d; },
    store: record({ q: { [single.id]: { tries: 1, ok: 0, last: false, at: 1 } }, srs: { [single.id]: card(NOON - MIN) }, settings: { newPerDay: 10, scope: ["q"] } }) });
  a.click("开始今天的");
  assert.equal(a.current().id, single.id);
  a.click("显示参考答案"); a.click("良好");
  assert.equal(a.store.saved().q[single.id].last, true);
});

/* ---------- 导入导出 ---------- */
test("导入 settings 残缺的文件：记录进来，刷新后页面还能打开", async () => {
  const a = await open();
  await a.importFile(JSON.stringify({ q: { q001: { tries: 1, ok: 1, last: true, at: 1 } }, srs: {}, days: {}, settings: {} }));
  assert.equal(a.dialogs.length, 1, "只该有一次确认，不该再弹「不是本站导出」：" + a.dialogs);
  const b = await open({ store: a.store });
  assert.match(b.text(), /题库做过 1 \/ /);
});
for (const [name, text] of [["数组", "[]"], ["null", "null"], ["不是 JSON", "hello"], ["字段类型不对", '{"q":"x","srs":[],"days":1}'], ["别的 JSON", '{"a":1}']]) {
  test("导入的文件是" + name + "：提示不认识，原记录不动", async () => {
    const before = record({ q: { q001: { tries: 1, ok: 1, last: true, at: 1 } } });
    const a = await open({ store: before });
    await a.importFile(text);
    assert.deepEqual(a.dialogs, ["这个文件不是本站导出的做题记录。"]);
    assert.deepEqual(a.store.saved(), before);
  });
}
test("导入时点了取消，再选同一个文件还能触发", async () => {
  const a = await open();
  a.answer = false;
  const input = a.root.querySelector('input[type="file"]');
  // 浏览器只在选中的文件变了时才发 change，所以每次读完要把 value 清空
  const set = []; Object.defineProperty(input, "value", { configurable: true, set: (v) => set.push(v), get: () => "x" });
  await a.importFile(JSON.stringify(record()));
  assert.deepEqual(set, [""]);
});
test("导出再导入到新设备，记录逐字段一致", async () => {
  const a = await open();
  a.click("开始今天的");
  for (let i = 0; i < 6; i++) {
    a.answerNow(i % 2 === 0);
    a.click(a.button("下一题") ? "下一题" : "良好");
  }
  a.click("结束"); a.click("回到练习首页");
  const text = await a.exportText();
  assert.equal(a.download, "npi-pm-handbook-progress-2026-12-22.json");
  const b = await open({ clock: a.clock });
  await b.importFile(text);
  assert.deepEqual(b.store.saved(), a.store.saved());
  assert.equal(b.root.querySelector(".qz-today").textContent, a.root.querySelector(".qz-today").textContent);
});
test("导入文件里的 HTML 不会变成页面元素", async () => {
  const x = '<img src=x onerror="window.hit=1">';
  const a = await open();
  await a.importFile(JSON.stringify({ q: { [x]: { tries: x, ok: x, last: x, at: x }, q001: { tries: x, ok: x, last: x } },
    srs: { [x]: card(NOON) }, days: { "2026-12-22": { reviews: x, fresh: x } }, settings: { newPerDay: x, scope: [x] } }));
  assert.equal(a.root.querySelector("img"), null);
  assert.ok(!a.text().includes("<img"));
  assert.deepEqual(a.due(), [0, 10]);
});

/* ---------- 存不进去时要让人知道 ---------- */
test("存储写满：答完一题就提示没存上，恢复后提示消失", async () => {
  const a = await open();
  await a.practice(["single"]); a.start();
  assert.ok(!a.text().includes(NOT_SAVED));
  a.store.full = true;
  a.answerNow(true); a.click("下一题");
  assert.ok(a.text().includes(NOT_SAVED));
  a.store.full = false;
  a.answerNow(true); a.click("下一题");
  assert.ok(!a.text().includes(NOT_SAVED));
  assert.equal(Object.keys(a.store.saved().q).length, 2, "没存上的那题要在下一次一起存进去");
});
test("没存上、别的标签页也没写过：答题时不重读存储里的整份记录；写过才读", async () => {
  const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
  await a.practice(["single"]); a.start(); a.answerNow(true); a.click("下一题");
  const parse = a.w.JSON.parse; let reads = 0;
  a.w.JSON.parse = (t) => { if (t === store.map[KEY] || t === before) reads++; return parse(t); };
  const before = store.map[KEY];
  store.full = true;
  for (let i = 0; i < 3; i++) { a.answerNow(true); a.click("下一题"); }
  assert.ok(a.text().includes(NOT_SAVED));
  assert.equal(reads, 0);
  store.full = false; perDay(b, 20); store.full = true;
  a.answerNow(true);
  assert.equal(reads, 2, "上次的底稿和另一页写的各读一遍");
});
test("答完最后一题没存上：不用换题，当场就提示；只提示一次", async () => {
  const a = await open();
  await a.practice(["single"], "rand10"); a.start();
  for (let i = 0; i < 10; i++) { if (i) a.click("下一题"); a.store.full = i === 9; a.answerNow(true); }
  assert.ok(a.button("看结果"));
  assert.equal(a.text().split(NOT_SAVED).length, 2);
});
test("本站存储被禁用：一打开就提示，做题照常", async () => {
  const store = storage(); store.disabled = true;
  const a = await open({ store });
  assert.ok(a.text().includes(NOT_SAVED));
  await a.practice(["single"]); a.start();
  a.answerNow(false); a.click("结束"); a.click("回到练习首页");
  assert.match(a.text(), /错题本 1 题/);
  assert.ok(a.text().includes(NOT_SAVED));
});
test("导入时存储写满：提示没存上", async () => {
  const a = await open(); a.store.full = true;
  await a.importFile(JSON.stringify(record({ q: { q001: { tries: 1, ok: 1, last: true, at: 1 } } })));
  assert.match(a.text(), /题库做过 1 \/ /);
  assert.ok(a.text().includes(NOT_SAVED));
});

/* ---------- 两个标签页 ---------- */
test("两个标签页都开着：后做的不会冲掉先做的", async () => {
  const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
  await a.practice(["single"]); a.start(); const q1 = a.answerNow(true);
  await b.practice(["single"]); b.start(); const q2 = b.answerNow(true);
  assert.notEqual(q1.id, q2.id);
  assert.deepEqual(Object.keys(store.saved().q).sort(), [q1.id, q2.id].sort());
  assert.equal(Object.keys(store.saved().srs).length, 2);
});
test("另一个标签页有新记录：改设置不会冲掉，切回来首页会更新", async () => {
  const store = storage(), a = await open({ store }), b = await open({ store });
  await b.practice(["single"]); b.start(); b.answerNow(true);
  a.shown();
  assert.match(a.text(), /题库做过 1 \/ /);
  b.click("下一题"); b.answerNow(true);
  a.set(a.root.querySelector("select"), "20");
  assert.equal(Object.keys(store.saved().q).length, 2);
  assert.equal(store.saved().settings.newPerDay, 20);
});

test("存不上的时候另一个标签页写了新记录：两边的都留着，导出也是全的", async () => {
  const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
  await a.practice(["single"]); a.start();
  for (let i = 0; i < 5; i++) {
    if (i === 2) store.full = true;
    a.answerNow(i % 2 === 0); a.click("下一题");
  }
  assert.equal(Object.keys(store.saved().q).length, 2);
  store.full = false;
  b.set(b.root.querySelector("select"), "20");
  await b.practice(["multi"]); b.start(); const other = b.answerNow(true);
  a.click("结束"); a.click("回到练习首页");
  assert.match(a.text(), /题库做过 6 \/ \d+ 题，最近一次答对 4 题，错题本 2 题/);
  assert.ok(a.text().includes(NOT_SAVED), "还没存上，提示要在");
  const out = JSON.parse(await a.exportText());
  assert.equal(Object.keys(out.q).length, 6); assert.equal(Object.keys(out.srs).length, 6);
  assert.equal(out.days["2026-12-22"].reviews, 6, "一边 5 次、一边 1 次，当天一共答了 6 次");
  assert.equal(out.settings.newPerDay, 20);
  await a.practice(["single"], "fresh"); a.start(); a.answerNow(true);
  assert.equal(Object.keys(store.saved().q).length, 7);
  assert.ok(store.saved().q[other.id]);
  assert.ok(!a.text().includes(NOT_SAVED));
});
// 本页有没存上的记录，另一页又写过：只并本页改过的，其余以存储里的为准
const cardsOnly = (n) => record({ settings: { newPerDay: n, scope: ["c"] } });
const someRecord = () => record({ q: { [DATA.questions.find((q) => q.type === "open").id]: { tries: 1, ok: 1, last: true, at: 1 } } });
const home = (a) => { a.click("结束"); a.click("回到练习首页"); };
const perDay = (a, n) => a.set(a.root.querySelector("select"), String(n));
// 答 5 道单选，后 3 道没存上
async function stuck(a) {
  await a.practice(["single"]); a.start();
  const ids = [];
  for (let i = 0; i < 5; i++) { a.store.full = i > 1; ids.push(a.answerNow(true).id); a.click("下一题"); }
  a.store.full = false;
  return ids;
}
test("另一个标签页清空或导入过：本页一存，只补没存上的，早就存好的不会复活", async () => {
  for (const act of ["clear", "import"]) {
    const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
    const ids = await stuck(a), other = multi.id;
    b.shown(); // 切到另一页，它先读到本页存好的，「清空记录」才能按
    if (act === "clear") b.click("清空记录");
    else await b.importFile(JSON.stringify(record({ q: { [other]: { tries: 1, ok: 1, last: true, at: 1 } } })));
    home(a); perDay(a, 20);
    const s = store.saved();
    assert.deepEqual(Object.keys(s.q).sort(), ids.slice(2).concat(act === "clear" ? [] : other).sort(), act);
    assert.deepEqual(Object.keys(s.srs).sort(), ids.slice(2).sort(), act);
    assert.deepEqual(s.days["2026-12-22"], { reviews: 3, fresh: 3 }, act);
  }
});
test("本页清空或导入时没存上，另一个标签页又写过：旧记录不会回来，另一页后来答的留着", async () => {
  for (const act of ["clear", "import"]) {
    const store = storage(someRecord()), a = await open({ store }), b = await open({ store, seed: 7 }); // 有记录，「清空记录」才能按
    await b.practice(["single"]); b.start(); b.answerNow(true); b.click("下一题"); // 本页还没读到的，也在「全部记录」里
    store.full = true;
    if (act === "clear") a.click("清空记录");
    else await a.importFile(JSON.stringify(record({ q: { [multi.id]: { tries: 1, ok: 1, last: true, at: 1 } }, settings: { newPerDay: 30, scope: ["q"] } })));
    store.full = false;
    const later = b.answerNow(true);
    a.shown(); perDay(a, 50);
    const s = store.saved();
    assert.deepEqual(Object.keys(s.q).sort(), [later.id].concat(act === "clear" ? [] : multi.id).sort(), act);
    assert.deepEqual(s.days["2026-12-22"], { reviews: 1, fresh: 1 }, act);
    assert.deepEqual(s.settings.scope, act === "clear" ? ["q", "c"] : ["q"]);
  }
});
test("改了设置没存上，另一个标签页改了另一项：两项都留着，不会退回", async () => {
  const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
  store.full = true; perDay(a, 20); store.full = false;
  b.set(b.root.querySelector('input[name="scope"][value="c"]'), false); // 另一页改的是另一项，两项都留
  a.shown();
  assert.equal(a.root.querySelector("select").value, "20");
  assert.equal(a.root.querySelector('input[name="scope"][value="c"]').checked, false);
});
test("当天次数：两边各学各的要加起来，学了同一张新卡只占一个名额", async () => {
  const store = storage(cardsOnly(10)), a = await open({ store }), b = await open({ store });
  store.full = true; a.click("开始今天的");
  for (let i = 0; i < 6; i++) { a.answerNow(); a.click("简单"); }
  store.full = false; b.click("开始今天的"); // 自测卡按固定顺序出，这 4 张和上面的前 4 张一样
  for (let i = 0; i < 4; i++) { b.answerNow(); b.click("简单"); }
  home(b); await b.practice(["single"]); b.start();
  for (let i = 0; i < 2; i++) { b.answerNow(true); b.click("下一题"); }
  home(a);
  assert.deepEqual(JSON.parse(await a.exportText()).days["2026-12-22"], { reviews: 12, fresh: 8 });
  assert.deepEqual(a.due(), [0, 2]);
});
test("日期调错过的卡打了分没存上，另一个标签页又写过：这次打分还在", async () => {
  const c = DATA.cards[0], late = card(NOON - MIN, { last_review: new Date(NOON + 30 * DAY).toISOString() });
  const store = storage(Object.assign(cardsOnly(5), { srs: { [c.id]: late } })), a = await open({ store }), b = await open({ store });
  a.click("开始今天的"); store.full = true;
  assert.equal(a.answerNow().id, c.id); a.click("良好");
  store.full = false; perDay(b, 20); home(a);
  assert.equal(JSON.parse(await a.exportText()).srs[c.id].reps, 3);
});
// 随机操作，和一份只记「谁在什么时候答了什么」的流水账对照：没存上的不丢，清空、导入掉的不复活
test("两个标签页随机答题、清空、导入，存储时好时坏：最后和流水账对得上", async () => {
  for (let seed = 1; seed <= 8; seed++) await randomRun(seed, 25);
});
async function randomRun(seed, steps) {
  let x = seed * 7919; const rnd = (n) => (x = (x * 48271) % 2147483647) % n;
  const singles = DATA.questions.filter((q) => q.type === "single").slice(0, 6);
  const store = storage(), clock = { now: NOON }, tabs = [];
  for (let i = 0; i < 2; i++) tabs.push({ app: await open({ store, clock, seed: seed * 2 + i, data: (d) => { d.questions = singles; d.cards = []; return d; } }), pending: [], gone: [] });
  let saved = []; const ops = []; // saved：存储里该有的作答；pending：这一页没存上的；gone：这一页清掉了、还没存上的
  const flush = (t) => { if (store.full) return; saved = saved.filter((e) => !t.gone.includes(e)).concat(t.pending); t.pending = []; t.gone = []; t.wiped = false; };
  for (let k = 0; k < steps + 2; k++) {
    const last = k >= steps, t = tabs[last ? k - steps : rnd(2)], a = t.app, busy = tabs.some((o) => o !== t && o.wiped);
    // 一页清空了还没存上，另一页也清空：谁先谁后存储里看不出来，没有标准答案，不测
    const op = last ? 9 : busy ? 2 + rnd(8) : rnd(10);
    store.full = !last && rnd(5) < 2; clock.now += MIN;
    ops.push(tabs.indexOf(t) + ":" + op + (store.full ? "满" : ""));
    if (op < 2) {
      t.gone = saved.slice(); t.pending = []; t.wiped = true;
      if (op && !a.button("清空记录").disabled) a.click("清空记录"); // 这一页以为还没有记录时按不了，改成导入，走的是同一段代码
      else {
        const e = { id: singles[rnd(6)].id, ok: true, at: k + 1, old: true }; t.pending.push(e);
        await a.importFile(JSON.stringify(record({ q: { [e.id]: { tries: 1, ok: 1, last: true, at: e.at } } })));
      }
    } else if (op < 8) {
      await a.practice(["single"]); a.start();
      const ok = !!rnd(2); t.pending.push({ id: a.answerNow(ok).id, ok, at: clock.now }); home(a);
    } else { await tick(); perDay(a, a.root.querySelector("select").value === "20" ? 30 : 20); }
    flush(t);
  }
  const want = {}, s = store.saved(), what = "种子 " + seed + "：" + ops.join(" ");
  saved.slice().sort((p, q) => p.at - q.at).forEach((e) => { want[e.id] = e.ok; });
  assert.deepEqual(Object.fromEntries(Object.keys(s.q).sort().map((id) => [id, s.q[id].last])), Object.fromEntries(Object.keys(want).sort().map((id) => [id, want[id]])), what);
  const done = saved.filter((e) => !e.old);
  assert.deepEqual(Object.keys(s.srs).sort(), [...new Set(done.map((e) => e.id))].sort(), what);
  assert.equal((s.days["2026-12-22"] || { reviews: 0 }).reviews, done.length, what);
}
test("存不上的时候两个标签页做了同一题：留较新的一次", async () => {
  const only = (d) => { d.questions = d.questions.filter((q) => q.id === single.id); d.cards = []; return d; };
  for (const lateA of [true, false]) {
    const store = storage(), clock = { now: NOON };
    const a = await open({ store, clock, data: only }), b = await open({ store, clock, data: only });
    await a.practice(["single"]); a.start(); await b.practice(["single"]); b.start();
    const doA = () => { store.full = true; a.answerNow(true); store.full = false; };
    if (lateA) { b.answerNow(false); doA(); b.click("看结果"); b.click("回到练习首页"); b.set(b.root.querySelector("select"), "20"); }
    else { doA(); clock.now += MIN; b.answerNow(false); }
    a.click("看结果"); a.click("回到练习首页");
    assert.match(a.text(), lateA ? /错题本 0 题/ : /错题本 1 题/);
  }
});
test("翻自测卡前，另一个标签页做过题：不会冲掉", async () => {
  const store = storage(record({ settings: { newPerDay: 10, scope: ["c"] } }));
  const a = await open({ store }), b = await open({ store });
  a.click("开始今天的");
  await b.practice(["single"]); b.start(); const q = b.answerNow(true);
  const c = a.answerNow(); a.click("良好");
  assert.deepEqual(Object.keys(store.saved().srs).sort(), [c.id, q.id].sort());
  assert.equal(store.saved().days["2026-12-22"].reviews, 2);
});
test("同一张卡在另一个标签页刚打过分：按现在的时刻接着算，复习时间不倒退", async () => {
  const store = storage(record({ settings: { newPerDay: 10, scope: ["c"] } })), clock = { now: NOON };
  const a = await open({ store, clock }), b = await open({ store, clock });
  a.click("开始今天的"); b.click("开始今天的");
  const c = a.answerNow(); assert.equal(b.answerNow().id, c.id);
  clock.now += MIN; b.click("良好");
  const first = store.saved().srs[c.id].last_review;
  a.click("良好");
  const s = store.saved().srs[c.id];
  assert.equal(s.reps, 2);
  assert.ok(s.last_review > first, s.last_review + " 应该晚于 " + first);
});
test("改复习范围、导出、从结束页回首页：都先读另一个标签页的新记录", async () => {
  for (const act of ["scope", "export", "home"]) {
    const store = storage(someRecord()), a = await open({ store }), b = await open({ store, seed: 7 }); // 有记录，「导出记录」才能按
    if (act === "home") { a.click("开始今天的"); a.click("结束"); }
    await b.practice(["single"]); b.start(); b.answerNow(true);
    if (act === "scope") {
      a.set(a.root.querySelector('input[name="scope"][value="c"]'), false);
      assert.deepEqual(store.saved().settings.scope, ["q"]);
      assert.equal(Object.keys(store.saved().q).length, 2);
    } else if (act === "export") assert.equal(Object.keys(JSON.parse(await a.exportText()).q).length, 2);
    else { a.click("回到练习首页"); assert.match(a.text(), /题库做过 2 \/ /); }
  }
});
// 两个窗口并排开着，不会有「切回来」这一下，浏览器只发 storage 事件
test("首页打开时还没有记录，另一个窗口做了题：不用切走再切回来，就能导出和清空", async () => {
  const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
  await b.practice(["single"]); b.start(); const q = b.answerNow(true);
  a.w.dispatchEvent(new a.w.StorageEvent("storage", { key: KEY }));
  assert.deepEqual([a.button("导出记录").disabled, a.button("清空记录").disabled], [false, false]);
  assert.deepEqual(Object.keys(JSON.parse(await a.exportText()).q), [q.id]);
  a.click("清空记录"); assert.deepEqual(store.saved().q, {});
});

/* ---------- 复习队列 ---------- */
test("新卡名额：学过几张就少几张，调高后补上；题库和自测卡交替", async () => {
  const a = await open();
  assert.deepEqual(a.due(), [0, 10]);
  a.click("开始今天的");
  const kinds = [];
  for (let i = 0; i < 4; i++) {
    const q = a.answerNow(true); kinds.push(q.type ? "q" : "c"); a.click("简单"); }
  assert.deepEqual(kinds, ["q", "c", "q", "c"]);
  a.click("结束"); a.click("回到练习首页");
  assert.deepEqual(a.due(), [0, 6]);
  a.set(a.root.querySelector("select"), "20");
  assert.deepEqual(a.due(), [0, 16]);
});
test("一整轮复习：学习阶段的卡在末尾再出一次，做完当天不再出现", async () => {
  const a = await open({ store: record({ settings: { newPerDay: 5, scope: ["c"] } }) });
  a.click("开始今天的");
  const seen = {}; let n = 0, last = 0;
  while (a.button("显示答案")) {
    const c = a.current(); seen[c.id] = (seen[c.id] || 0) + 1; n++;
    const [i, total] = a.at().split(" / ").map(Number);
    assert.equal(i, n); assert.ok(total >= i);
    const w = parseFloat(a.root.querySelector(".qz-progress i").style.width); assert.ok(w >= last); last = w;
    a.click("显示答案"); a.click("良好");
    assert.ok(n < 50);
  }
  assert.deepEqual(Object.values(seen), [2, 2, 2, 2, 2]);
  assert.match(a.text(), /看了 10 次，答对或记得 10 次/);
  a.click("回到练习首页");
  assert.match(a.text(), /今天练完了/);
  assert.equal(a.button("开始今天的"), undefined);
});
test("练习里答错的题，回首页马上就在今日复习里（结束页是这么写的）", async () => {
  const a = await open();
  await a.practice(["single"], "rand10"); a.start();
  for (let i = 0; i < 10; i++) { a.answerNow(false); a.click(i < 9 ? "下一题" : "看结果"); }
  assert.match(a.text(), /看了 10 次，答对或记得 0 次。错的题进了错题本，也会出现在今日复习里/);
  a.click("回到练习首页");
  assert.match(a.text(), /错题本 10 题/);
  assert.equal(a.due()[0], 10);
});
for (const mode of ["practice", "review"]) {
  test("答错后直接点「结束」：这次作答也要排进复习（" + mode + "）", async () => {
    const a = await open({ store: record({ settings: { newPerDay: 10, scope: ["q"] } }) });
    if (mode === "practice") { await a.practice(["single"]); a.start(); } else a.click("开始今天的");
    while (a.current().type === "open") { a.click("显示参考答案"); a.click("简单"); }
    const q = a.answerNow(false);
    a.click("结束");
    const s = a.store.saved();
    assert.equal(s.q[q.id].last, false);
    assert.equal(s.srs[q.id].reps, 1);
    a.click("回到练习首页");
    assert.equal(a.due()[0], 1);
  });
}
test("复习时最后一张答错：还会再出一次，按钮写「下一题」不写「看结果」", async () => {
  const a = await open({ store: record({ srs: { [single.id]: card(NOON - MIN) }, days: { "2026-12-22": { reviews: 10, fresh: 10 } } }) });
  assert.deepEqual(a.due(), [1, 0]);
  a.click("开始今天的");
  a.answerNow(false);
  assert.equal(a.button("看结果"), undefined);
  a.click("下一题");
  assert.equal(a.current().id, single.id);
  assert.equal(a.store.saved().srs[single.id].reps, 3, "一次作答只打一次分");
  assert.equal(a.store.saved().days["2026-12-22"].reviews, 11);
});
test("首页开着过了午夜：切回来名额、连续天数是新一天的", async () => {
  const a = await open({ store: record({ srs: { [single.id]: card(NOON + 20 * 60 * MIN) }, days: { "2026-12-22": { reviews: 10, fresh: 10 } } }) });
  assert.match(a.text(), /今天练完了/);
  a.clock.now += DAY;
  a.shown();
  assert.deepEqual(a.due(), [1, 10]);
  assert.equal(a.button("开始今天的").disabled, false);
});
test("首页开着过了午夜没切走：点「开始今天的」用当时的队列", async () => {
  const a = await open({ store: record({ srs: { [single.id]: card(NOON + 20 * 60 * MIN) }, days: { "2026-12-22": { reviews: 5, fresh: 5 } } }) });
  assert.deepEqual(a.due(), [0, 5]);
  a.clock.now += DAY;
  a.click("开始今天的");
  assert.equal(a.at(), "1 / 11");
  assert.equal(a.current().id, single.id);
});
test("切回来时什么都没变：不重画首页，选好的练习条件还在", async () => {
  const a = await open();
  await a.practice(["multi"], "all");
  a.shown();
  assert.equal(a.d.querySelectorAll('input[name="type"]:checked').length, 1);
});
test("切回来时有卡到期了：首页更新，选好的练习条件还在", async () => {
  const a = await open({ store: record({ srs: { [single.id]: card(NOON + 60 * MIN) } }) });
  const n = await a.practice(["multi"], "all");
  a.clock.now += 50 * MIN; a.shown(); await tick();
  assert.equal(a.due()[0], 1);
  assert.deepEqual([...a.d.querySelectorAll('input[name="type"]:checked, input[name="mode"]:checked')].map((i) => i.value), ["multi", "all"]);
  assert.match(a.text(), new RegExp("这组共 " + n + " 题"));
  a.set(a.root.querySelector("select"), "20"); await tick(); // 改设置也会重画
  assert.match(a.text(), new RegExp("这组共 " + n + " 题"));
});
test("做题做到一半切走再回来，不会被打回首页", async () => {
  const a = await open(); a.click("开始今天的"); const id = a.current().id;
  a.clock.now += DAY; a.shown();
  assert.equal(a.current().id, id);
});
test("连续天数：昨天学过今天没学也算，断一天归零", async () => {
  const day = { reviews: 1, fresh: 0 };
  let a = await open({ store: record({ days: { "2026-12-21": day, "2026-12-20": day, "2026-12-18": day } }) });
  assert.match(a.text(), /连续 2 天/);
  a = await open({ store: record({ days: { "2026-12-20": day } }) });
  assert.doesNotMatch(a.text(), /连续/);
});

test("按钮上写几天后，存下来的就是几天后", async () => {
  const srs = {}; // 稳定度 20 天的卡，间隔会被算法随机微调几天
  DATA.cards.slice(0, 10).forEach((c) => { srs[c.id] = card(NOON - MIN, { stability: 20, scheduled_days: 20, last_review: new Date(NOON - 20 * DAY).toISOString() }); });
  const a = await open({ store: record({ srs, settings: { newPerDay: 5, scope: ["c"] } }) });
  a.click("开始今天的");
  for (let i = 0; i < 10; i++) {
    const c = a.current(); a.click("显示答案");
    const at = a.clock.now, label = a.button("困难").querySelector("small").textContent;
    a.clock.now += 5000; a.click("困难");
    const days = Math.round((new Date(a.store.saved().srs[c.id].due) - at) / DAY);
    assert.equal(days < 31 ? days + " 天" : Math.round(days / 3) / 10 + " 个月", label);
  }
});

/* ---------- 判分与误触 ---------- */
test("多选题：选对、漏选、错选、取消后再提交", async () => {
  const wrongKey = Object.keys(multi.options).find((k) => !multi.answer.includes(k));
  const cases = [[multi.answer.slice().reverse(), true], [multi.answer.slice(1), false], [multi.answer.concat(wrongKey), false],
    [[wrongKey, wrongKey].concat(multi.answer), true]];
  for (const [keys, ok] of cases) {
    const a = await open({ data: (d) => { d.questions = d.questions.filter((q) => q.id === multi.id); return d; } });
    await a.practice(["multi"]); a.start();
    assert.equal(a.button("提交").disabled, true);
    keys.forEach((k) => a.click(k + ". "));
    const submit = a.button("提交");
    a.click(submit); a.click(submit, true);
    const r = a.store.saved().q[multi.id];
    assert.deepEqual([r.tries, r.ok, r.last], [1, ok ? 1 : 0, ok]);
    assert.ok(a.text().includes(ok ? "答对了。" : "不对。"));
  }
});
test("上次复习的时间比现在晚（手机日期调错过）：照样能判分、打分，不会卡住", async () => {
  const c = DATA.cards[0], late = { last_review: new Date(NOON + 30 * DAY).toISOString() };
  const store = record({ srs: { [single.id]: card(NOON - 2 * MIN, late), [c.id]: card(NOON - MIN, late) } });
  const a = await open({ store }); a.click("开始今天的");
  assert.equal(a.answerNow(false).id, single.id); a.click("下一题");
  assert.equal(a.answerNow().id, c.id); a.click("良好");
  const srs = a.store.saved().srs;
  for (const id of [single.id, c.id]) { assert.equal(srs[id].reps, 3); assert.equal(srs[id].last_review.slice(0, 10), "2026-12-22"); }
});
test("双击「结束」：第二下落在「回到练习首页」「再来 10 题」上，不会跳过结果", async () => {
  const a = await open(); a.click("开始今天的");
  a.click("结束"); a.click("回到练习首页", true);
  assert.match(a.text(), /今天的复习先到这里/);
  a.click("回到练习首页"); await a.practice(["single"]); a.start();
  a.click("结束"); a.click("再来 10 题", true);
  assert.match(a.text(), /这一组做完了/);
});
test("单选题：答完再点别的选项不改结果", async () => {
  const a = await open(); await a.practice(["single"]); a.start();
  const q = a.answerNow(true);
  Object.keys(q.options).forEach((k) => a.click(k + ". "));
  assert.deepEqual(a.store.saved().q[q.id].tries, 1);
  assert.equal(a.store.saved().q[q.id].last, true);
});
test("双击「下一题」：第二下落在新题的选项上，不算作答", async () => {
  const a = await open(); await a.practice(["single"]); a.start();
  a.answerNow(true);
  a.click("下一题");
  a.click(a.root.querySelector(".qz-opt"), true);
  assert.equal(Object.keys(a.store.saved().q).length, 1);
  a.clock.now += 1000;
  a.answerNow(true);
  assert.equal(Object.keys(a.store.saved().q).length, 2);
});
test("双击选项：页面滚动后第二下落在「下一题」上，不会跳过解析", async () => {
  const a = await open(); await a.practice(["single"]); a.start();
  const q = a.answerNow(false);
  a.click("下一题", true);
  assert.equal(a.current().id, q.id);
  assert.ok(a.text().includes("要点："));
});
test("系统时钟往回调，按钮照样能点", async () => {
  const a = await open(); await a.practice(["single"]); a.start();
  a.clock.now -= 60 * MIN;
  a.answerNow(true);
  assert.equal(Object.keys(a.store.saved().q).length, 1);
});

/* ---------- 自选练习 ---------- */
test("页面写的题数和实际一组的题数一致", async () => {
  const store = record({ q: { [single.id]: { tries: 1, ok: 0, last: false, at: 1 } } });
  for (const [types, mode, want] of [[["single", "multi", "open"], "rand10", 10], [["multi"], "all"], [["single"], "fresh"], [["single"], "wrong", 1]]) {
    const a = await open({ store });
    const n = await a.practice(types, mode);
    if (want) assert.equal(n, want);
    a.start();
    assert.equal(a.at(), "1 / " + n);
  }
  const a = await open();
  assert.equal(await a.practice(["single"], "wrong"), 0);
  assert.equal(a.button("开始练习").disabled, true);
});
test("点一行就开始、再来一组：题数对得上，没做过的先出，再是答错的，最后才是答对过的", async () => {
  const dim = single.dim, ids = DATA.questions.filter((q) => q.dim === dim).map((q) => q.id), did = (last) => ({ tries: 1, ok: +last, last, at: 1 });
  const q = Object.fromEntries(ids.slice(3).map((id, i) => [id, did(i > 1)])), store = record({ q, days: { "2026-12-22": { reviews: 10, fresh: 10 } } });
  const a = await open({ store }), order = (n) => { const out = []; for (let i = 0; i < n; i++) { out.push(a.current().id); a.answerNow(true); a.click(a.button("能讲到") || (i < n - 1 ? "下一题" : "看结果")); } return out; };
  for (const [label, n] of [["再随机做 10 题", 10], ["所有主题", 10], ["错题本", 2]]) {
    a.click(label); assert.equal(a.at(), "1 / " + n); assert.equal(!q[a.current().id], n === 10, label); home(a); }
  a.click(DATA.dims[dim]); assert.equal(a.at(), "1 / 10");
  const got = order(10);
  assert.deepEqual([got.slice(0, 3).sort(), got.slice(3, 5).sort()], [ids.slice(0, 3).sort(), ids.slice(3, 5).sort()]);
  a.click("再来 10 题"); assert.equal(a.at(), "1 / 10"); assert.equal(a.current().dim, dim);
});
test("错题做对了，没有下一组：结束页不给「再来 10 题」，只留「回到练习首页」", async () => {
  const store = record({ q: { [single.id]: { tries: 1, ok: 0, last: false, at: 1 } } });
  for (const right of [true, false]) {
    const a = await open({ store }); a.click("错题本"); a.answerNow(right); a.click("看结果");
    assert.equal(!!a.button("再来 10 题"), !right); assert.equal(a.button("回到练习首页").className, right ? "qz-main" : "qz-btn");
  }
});

/* ---------- 键盘和读屏 ---------- */
const only = (type) => (d) => { d.questions = d.questions.filter((q) => q.type === type); return d; };
const inQ = () => record({ settings: { newPerDay: 10, scope: ["q"] } });
// 名字、描述指到的元素都在，id 不重复
function refsOk(a) {
  const ids = [...a.d.querySelectorAll("[id]")].map((n) => n.id);
  a.root.querySelectorAll("[id]").forEach((n) => assert.equal(ids.filter((i) => i === n.id).length, 1, "重复的 id：" + n.id));
  for (const attr of ["aria-labelledby", "aria-describedby"]) a.root.querySelectorAll("[" + attr + "]").forEach((n) => {
    for (const id of n.getAttribute(attr).split(" ")) {
      const t = a.d.getElementById(id);
      assert.ok(t && a.root.contains(t) && t.textContent.trim(), n.outerHTML.slice(0, 120));
    }
  });
}
test("只用键盘走完各种题：焦点每一步都在新内容上，不会掉回页首", async () => {
  const at = (a, n, what) => { assert.ok(n && a.root.contains(n) && n !== a.d.body, what + "：焦点丢了"); refsOk(a); return n; };
  for (const type of ["single", "multi", "open"]) for (const mode of ["review", "practice"]) {
    const a = await open({ data: only(type), store: inQ() }), what = type + " " + mode;
    assert.equal(a.d.activeElement, a.d.body, "刚打开页面时不抢焦点");
    if (mode === "practice") await a.practice([type]);
    for (let i = 0; i < 2; i++) {
      const stem = at(a, a.press(i ? (a.button("下一题") ? "下一题" : a.button("良好") ? "良好" : "能讲到") : mode === "review" ? "开始今天的" : "开始练习"), what);
      assert.equal(stem.textContent, a.current().stem);
      if (type === "open") assert.match(at(a, a.press("显示参考答案"), what).textContent, /^参考答案要点：/);
      else {
        const q = a.current(); let f;
        q.answer.forEach((k) => { f = a.press(k + ". "); });
        if (type === "multi") f = a.press("提交");
        at(a, f, what);
        if (mode === "practice") assert.equal(f.textContent, "下一题");
        else { assert.equal(f.getAttribute("role"), "group"); assert.ok(f.contains(a.button("良好"))); }
      }
    }
    assert.match(at(a, a.press("结束"), what).textContent, mode === "review" ? /今天的复习先到这里/ : /这一组做完了/);
    assert.match(at(a, a.press("回到练习首页"), what).textContent, /^今天练 \d+ 题$/);
  }
  const a = await open({ store: record({ settings: { newPerDay: 10, scope: ["c"] } }) });
  assert.equal(at(a, a.press("开始今天的"), "翻卡").textContent, a.current().front);
  assert.equal(at(a, a.press("显示答案"), "翻卡").textContent, a.current().back);
  assert.equal(at(a, a.press("良好"), "翻卡").textContent, a.current().front);
});
test("首页重画后，焦点还在刚才那个控件上；控件不能用了就到开头", async () => {
  const a = await open({ store: record({ srs: { [single.id]: card(NOON + 60 * MIN) }, settings: { newPerDay: 5, scope: ["q"] } }) });
  const boxes = [".qz-plan", ".qz-more"].map((s) => () => a.root.querySelector(s).open); // 收起来的话，里面的控件就拿不到焦点了
  a.root.querySelectorAll("details").forEach((n) => { n.open = true; }); await tick();
  const sel = a.root.querySelector("select"); sel.focus(); a.set(sel, "20");
  assert.equal(a.d.activeElement, a.root.querySelector("select"));
  const c = a.root.querySelector('input[name="scope"][value="c"]'); c.focus(); a.set(c, true);
  assert.equal(a.d.activeElement, a.root.querySelector('input[name="scope"][value="c"]'));
  const m = a.root.querySelector('input[name="mode"][value="wrong"]'); m.focus(); a.set(m, true);
  a.clock.now += 50 * MIN; a.shown();
  assert.notEqual(a.d.activeElement, m); assert.equal(a.d.activeElement.value, "wrong");
  a.button("清空记录").focus(); a.clock.now += DAY; a.shown();
  assert.equal(a.d.activeElement, a.button("清空记录"));
  assert.deepEqual(boxes.map((f) => f()), [true, true]);
  assert.equal(a.press("清空记录"), a.root.querySelector(".qz-big")); assert.equal(a.button("清空记录").disabled, true);
});
// 按钮上的数字变了、小标题不止一个，也还是同一个控件
for (const [name, find] of [["「开始今天的」按钮", (a) => a.button("开始今天的")], ["做过题的那一行主题", (a, q) => a.button(DATA.dims[q.dim])],
  ["「每天几题」那一行", (a) => a.root.querySelector(".qz-plan summary")], ["「按难度、题型挑」", (a) => a.root.querySelector(".qz-more summary")]]) {
  test("另一个标签页做过题，切回来首页重画：焦点还在" + name + "上", async () => {
    const store = storage(), a = await open({ store }), b = await open({ store, seed: 7 });
    perDay(b, 20); await b.practice(["single"]); b.start(); const q = b.answerNow(true), was = find(a, q);
    was.focus(); assert.equal(a.d.activeElement, was); a.shown();
    assert.notEqual(find(a, q), was, "首页没有重画");
    assert.equal(a.d.activeElement, find(a, q), "焦点跑到了「" + a.d.activeElement.textContent.slice(0, 20) + "」");
  });
}
test("判分结果加进早就在页面上的播报区", async () => {
  for (const right of [true, false]) {
    const a = await open({ data: only("multi") }); await a.practice(["multi"]); a.start();
    const live = a.root.querySelector('[role="status"]');
    assert.equal(live.textContent, "");
    const q = a.answerNow(right);
    assert.ok(a.root.contains(live));
    assert.equal(live.textContent, (right ? "答对了。" : "不对。") + "答案：" + q.answer.join("、"));
  }
});
test("焦点到题干时，第几题、单选还是多选也念得到", async () => {
  const said = (a) => a.d.activeElement.getAttribute("aria-describedby").split(" ").map((id) => a.d.getElementById(id).textContent);
  for (const [type, name] of [["single", "单选"], ["multi", "多选"], ["open", "开放题"]]) for (const prefix of ["", name + "："]) { // 题干自己写了题型的，不再念一遍
    const data = (d) => { d = only(type)(d); d.questions.forEach((q) => { q.stem = prefix + "怎么办？"; }); return d; };
    const a = await open({ data }), n = await a.practice([type]); a.start();
    assert.deepEqual(said(a), prefix ? ["1 / " + n] : ["1 / " + n, name]);
  }
  const a = await open({ store: record({ settings: { newPerDay: 10, scope: ["c"] } }) }); a.click("开始今天的");
  assert.deepEqual(said(a), ["1 / 10", "自测卡 · " + DATA.decks[a.current().deck]]);
});
test("首页改设置、清空记录后，新的数字进播报区；播报区不跟着重画，开始做题就清掉", async () => {
  const a = await open({ store: inQ() }), live = a.d.querySelector(".qz-live");
  assert.ok(live.getAttribute("role") === "status" && !a.root.contains(live));
  assert.equal(live.textContent, "", "刚打开页面时不念");
  let timers = new Map(), last = 0; // 自己管定时器，不真等
  a.w.setTimeout = (f) => { timers.set(++last, f); return last; }; a.w.clearTimeout = (i) => { timers.delete(i); };
  const now = (sel) => { assert.equal(a.d.querySelector(".qz-live"), live); return a.root.querySelector(sel).textContent; };
  a.set(a.root.querySelector("select"), "20");
  assert.match(live.textContent, /^今天练 20 题$/); assert.equal(live.textContent, now(".qz-big"));
  a.set(a.root.querySelector('input[name="scope"][value="c"]'), true); assert.equal(live.textContent, now(".qz-big"));
  assert.equal(timers.size, 1, "前一句的定时器要取消，不然会把后一句提前清掉");
  timers.forEach((f) => f()); assert.equal(live.textContent, "", "念完清掉，往下逐行读时不会再听到一遍");
  a.set(a.root.querySelector("select"), "10"); assert.match(live.textContent, /^今天练 10 题$/);
  a.click("开始今天的"); assert.equal(live.textContent, "");
  if (a.answerNow(false).type === "open") a.click("良好"); // 当天抽到开放题：自评以后才有记录可清
  a.click("结束"); a.click("回到练习首页"); assert.equal(live.textContent, "");
  a.click("清空记录"); assert.match(live.textContent, /^还没有记录/); assert.equal(live.textContent, now(".qz-stats"));
});
test("待校验、AI 已核对的题（选择题、开放题都一样），答完后正文里写明是什么意思，不只在鼠标提示里；已校验的不写", async () => {
  const notes = { zh: { "待校验": /待校验：AI 出题/, "AI 已核对": /AI 已核对：另一个 AI/, "已校验": null },
    en: { "Not yet verified": /Not yet verified: Written/, "Checked by AI": /Checked by AI: A second AI/, "Verified": null } };
  for (const lang of ["zh", "en"]) for (const type of ["single", "open"]) for (const [status, want] of Object.entries(notes[lang])) {
    const a = await open({ lang, data: (d) => { d.questions = d.questions.filter((q) => q.type === type).slice(0, 1).map((q) => ({ ...q, status })); return d; } });
    await a.practice([type]); a.start();
    for (const w of Object.values(notes[lang])) if (w) assert.doesNotMatch(a.text(), w);
    a.answerNow(true);
    const text = a.root.querySelector(".qz-explain").textContent;
    for (const w of Object.values(notes[lang])) if (w) (w === want ? assert.match : assert.doesNotMatch)(text, w);
  }
});
test("多选题选没选中，读屏能知道；选项这一组的名字就是题干", async () => {
  const a = await open({ data: only("multi") }); await a.practice(["multi"]); a.start();
  const b = a.root.querySelector(".qz-opt"), pressed = () => b.getAttribute("aria-pressed");
  assert.equal(pressed(), "false");
  a.click(b); assert.equal(pressed(), "true");
  a.click(b); assert.equal(pressed(), "false");
  assert.equal(a.d.getElementById(b.closest('[role="group"]').getAttribute("aria-labelledby")).textContent, a.current().stem);
});
test("进度条有角色和数值", async () => {
  const a = await open(); await a.practice(["single"], "rand10"); a.start(); a.answerNow(true); a.click("下一题");
  const p = a.root.querySelector('[role="progressbar"]'), v = (k) => p.getAttribute("aria-" + k);
  assert.deepEqual([v("valuemin"), v("valuenow"), v("valuemax"), v("valuetext"), v("label")], ["0", "1", "10", "已完成 1 / 10", "做题进度"]);
});
test("打分按钮念得清楚，念的时间和写的一样", async () => {
  const a = await open({ store: record({ settings: { newPerDay: 10, scope: ["c"] } }) }); a.click("开始今天的"); a.click("显示答案");
  const bs = [...a.root.querySelectorAll(".qz-rate button")];
  assert.equal(bs.length, 4);
  bs.forEach((b) => assert.equal(b.getAttribute("aria-label"), b.firstChild.textContent + "，" + b.querySelector("small").textContent + "后再出现"));
});
test("首页每组条件都有名字；每个主题答对多少写成字，不只画一条线", async () => {
  const q = Object.fromEntries(DATA.questions.map((x, i) => [x.id, { tries: 1, ok: +(i % 3 > 0), last: i % 3 > 0, at: 1 }])), first = DATA.questions[0].dim;
  DATA.questions.forEach((x) => { if (x.dim === first) delete q[x.id]; }); // 第一个主题还没做过
  const a = await open({ store: record({ q }) }); refsOk(a);
  const name = (n) => a.d.getElementById(n.getAttribute("aria-labelledby")).textContent;
  a.root.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach((i) => assert.ok(i.closest('[role="group"], [role="radiogroup"]'), i.name));
  assert.deepEqual([...a.root.querySelectorAll('[role="group"], [role="radiogroup"]')].map(name), ["从哪里出", "主题", "难度", "题型", "出多少"]);
  for (const [dim, label] of Object.entries(DATA.dims)) {
    const all = DATA.questions.filter((x) => x.dim === dim), ok = all.filter((x) => q[x.id] && q[x.id].last).length, b = a.button(label), line = b.querySelector("s");
    assert.equal(b.textContent, label + (dim === first ? all.length + " 题" : "答对 " + ok + " / " + all.length));
    assert.equal(line && line.style.width, dim === first ? null : Math.round(100 * ok / all.length) + "%", label);
  }
  a.root.querySelectorAll("svg").forEach((n) => assert.equal(n.getAttribute("aria-hidden"), "true", "画只是装饰，不念"));
  // 画写在新网站的网页里（data-art），旧网站的做题页没有：新的一定要画出来，旧的一定没有
  assert.equal(Boolean(a.root.querySelector("svg")), !a.d.querySelector('meta[name="generator"][content^="mkdocs-"]'));
});
test("英文题的题干和选项标明是英文", async () => {
  for (const lang of ["en", "zh"]) {
    const a = await open({ data: (d) => { d.questions = d.questions.filter((q) => q.lang === lang && q.type === "single"); return d; } });
    await a.practice(["single"]); a.start();
    a.root.querySelectorAll(".qz-stem, .qz-opt").forEach((n) => assert.equal(n.getAttribute("lang"), lang === "en" ? "en" : null));
  }
});
test("中文站里整段英文的卡片背面、面试官追问标明是英文，中文的不标", async () => {
  const han = /[\u4e00-\u9fff]/;
  for (const english of [true, false]) {
    let a = await open({ store: cardsOnly(5), data: (d) => { d.cards = d.cards.filter((c) => c.deck === "english" && !han.test(c.back) === english); return d; } });
    a.click("开始今天的"); a.answerNow();
    assert.equal(a.root.querySelector(".qz-back").getAttribute("lang"), english ? "en" : null);
    a = await open({ data: (d) => { d.questions = d.questions.filter((q) => q.type === "single" && !han.test(q.followup) === english); return d; } });
    await a.practice(["single"]); a.start(); const q = a.answerNow(true);
    const said = [...a.root.querySelectorAll(".qz-explain span")].find((n) => n.textContent === q.followup);
    assert.equal(said.getAttribute("lang"), english ? "en" : null);
  }
});
test("没存上的提示：换题时不重建，读屏不会每题念一遍", async () => {
  const a = await open(); await a.practice(["single"]); a.start(); a.store.full = true;
  a.answerNow(true); const n = a.root.querySelector('[role="alert"]');
  a.click("下一题"); a.answerNow(true); a.click("结束"); a.click("回到练习首页");
  assert.equal(a.root.querySelector('[role="alert"]'), n);
  assert.equal(a.root.firstChild, n);
});

/* ---------- 回去读 ---------- */
test("每种题的解析下面都有「题目有错？」：题号是这一题，网址和全部题目页的一样，新标签页打开", async () => {
  const all = read("quiz/all/index.html").replaceAll("&amp;", "&");
  for (const type of ["single", "multi", "open"]) {
    const a = await open({ data: only(type) }); await a.practice([type]); a.start();
    assert.equal(a.root.querySelector('a[target="_blank"]'), null, "没答之前不出现");
    const q = a.answerNow(false), link = a.root.querySelector('.qz-explain a[target="_blank"]');
    assert.match(link.textContent, /^题目有错？/);
    assert.ok(link.href.endsWith("&title=" + q.id), link.href);
    assert.ok(all.includes('href="' + link.href + '"'), "全部题目页里没有 " + link.href);
  }
});
test("题目里每个「回去读」和标准链接都指向构建出来的页", async () => {
  const a = await open({ data: (d) => {
    const q = d.questions.find((x) => x.type === "open"); q.id = "q000"; q.standards = ["8D"];
    q.pages = [...new Set(DATA.questions.flatMap((x) => x.pages))].concat("index.md", "core/index.md"); d.questions = [q]; return d; } });
  await a.practice(["open"]); a.start(); a.click("显示参考答案");
  const links = [...a.root.querySelectorAll('.qz-explain a:not([target="_blank"])')].map((x) => x.href);
  assert.ok(links.length > 50);
  assert.deepEqual(links.filter((h) => !siteFile(h) || /[^:]\/\//.test(h)), []);
});

/* ---------- 英文站 ---------- */
const CJK = /[\u3000-\u9fff\uff00-\uffef]/;
function assertEnglish(text, where) {
  const m = CJK.exec(text);
  assert.equal(m && text.slice(Math.max(0, m.index - 40), m.index + 20), null, where + " 里有中文");
}
test("界面文字表：中英两种语言的条目一样，英文里没有中文", () => {
  const src = read("assets/quiz.js"), from = src.indexOf("function n1("), to = src.indexOf("var T = ");
  assert.ok(from > 0 && to > from, "TEXT 表的位置变了，跟着改这个用例");
  const { zh, en } = new Function(src.slice(from, to) + "return TEXT;")();
  const shape = (x) => (x && typeof x === "object" ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, shape(x[k])])) : typeof x);
  assert.deepEqual(shape(en), shape(zh));
  const strings = (x) => (typeof x === "object" ? Object.values(x).flatMap(strings) : [String(x)]);
  assertEnglish(strings(en).join("\n"), "TEXT.en");
});
test("样式表里念给读屏听的中文，都有英文站的版本", () => {
  for (const file of ["assets/quiz.css", "assets/theme.css"]) {
    const css = read(file).replace(/\/\*[\s\S]*?\*\//g, "");
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => /content:/.test(m[2]));
    const en = new Map(rules.filter((m) => m[1].includes(":lang(en)")).map((m) => [m[1].trim().replace(":root:lang(en) ", ""), m[2]]));
    for (const [, sel, body] of rules) {
      if (sel.includes(":lang(en)")) assertEnglish(body, file + " " + sel);
      else if (CJK.test(body)) assert.ok(en.has(sel.trim()), file + " 的「" + sel.trim() + "」没有英文版");
    }
  }
});
test("英文站的生成物里没有中文；题目和答案跟中文站一致", () => {
  assertEnglish(JSON.stringify(DATA_EN), "questions.json");
  for (const deck of ["question-bank", ...new Set(DATA_EN.cards.map((c) => c.deck))]) assertEnglish(read("en/practice/decks/" + deck + ".tsv"), deck);
  for (const page of ["quiz/", "quiz/all/", "practice/"]) {
    const article = /<article[\s\S]*<\/article>/.exec(read("en/" + page + "index.html"));
    assertEnglish(article[0], page);
  }
  for (const q of DATA_EN.questions) {
    const z = DATA.questions.find((x) => x.id === q.id);
    for (const k of ["dim", "type", "answer", "standards"]) assert.deepEqual(q[k], z[k], q.id + " 的 " + k);
    assert.deepEqual(Object.keys(q.options || {}), Object.keys(z.options || {}), q.id);
  }
  assert.equal(new Set(DATA_EN.cards.map((c) => c.id)).size, DATA_EN.cards.length);
  const ids = new Set(DATA.cards.map((c) => c.id)); // 原文刚改过的个别卡可以对不上，整组对不上就是编号算错了
  for (const deck of Object.keys(DATA_EN.decks)) {
    const cards = DATA_EN.cards.filter((c) => c.deck === deck);
    assert.ok(cards.filter((c) => ids.has(c.id)).length >= cards.length / 2, deck + " 的编号和中文站对不上，做题记录没法共用");
  }
});
test("英文站：每道题、每张卡都能走完，屏幕上没有中文，链接都在英文站里", async () => {
  const links = new Set(), all = read("en/quiz/all/index.html").replaceAll("&amp;", "&");
  const look = (a) => { assertEnglish(a.root.innerHTML, "屏幕"); a.root.querySelectorAll('a:not([target="_blank"])').forEach((x) => links.add(x.href)); };
  let a = await open({ lang: "en" });
  look(a);
  assert.ok(!/undefined|NaN|\[object/.test(a.text()), a.text());
  const n = await a.practice(["single", "multi", "open"]);
  assert.equal(n, DATA_EN.questions.length);
  a.start();
  for (let i = 0; i < n; i++) {
    const q = a.answerNow(i % 2 === 0); look(a);
    const report = a.root.querySelector('.qz-explain a[target="_blank"]').href;
    assert.ok(report.endsWith("?template=question-en.md&title=" + q.id) && all.includes('href="' + report + '"'), "全部题目页里没有 " + report);
    a.click(q.type === "open" ? "Yes, I covered them" : i < n - 1 ? "Next question" : "See results");
  }
  look(a); a.click("Back to quiz home"); look(a);
  assert.equal(Object.keys(a.store.saved().q).length, n);
  // 除了一张新卡，其他卡都设成今天到期，一轮走完整套自测卡
  const srs = Object.fromEntries(DATA_EN.cards.slice(1).map((c) => [c.id, card(NOON - MIN)]));
  a = await open({ lang: "en", store: record({ srs, settings: { newPerDay: 5, scope: ["c"] } }) });
  a.click("Start today's");
  const seen = new Set();
  while (a.button("Show answer")) { seen.add(a.answerNow(true).id); look(a); assert.ok(!a.text().includes("<br>")); a.click("Easy"); }
  assert.equal(seen.size, DATA_EN.cards.length);
  assert.deepEqual([...links].filter((h) => !siteFile(h, "en") || !h.includes("/en/")), []);
});
test("英文站：加载失败、导入错文件、存不进去，提示都是英文", async () => {
  let a = await open({ lang: "en", data: (d) => { d.questions = null; return d; } });
  assert.match(a.text(), /did not load/); assertEnglish(a.text(), "加载失败");
  a = await open({ lang: "en" }); a.store.full = true;
  await a.importFile("x"); await a.importFile(JSON.stringify(record()));
  assert.equal(a.dialogs.length, 2); assertEnglish(a.dialogs.join("\n"), "弹窗");
  assert.match(a.text(), /could not save/); assertEnglish(a.text(), "没存上");
});
test("换语言接着复习：中文站学的卡，英文站算学过，再换回来也对", async () => {
  const ids = new Set(DATA_EN.cards.map((c) => c.id));
  const only = (d) => { d.cards = d.cards.filter((c) => ids.has(c.id)); return d; }; // 原文新加、还没译的卡先不管
  const z = await open({ data: only, store: record({ settings: { newPerDay: 5, scope: ["c"] } }) });
  z.click("开始今天的"); const c = z.answerNow(false); z.click("重来");
  const e = await open({ lang: "en", store: z.store });
  assert.match(e.text(), /5 cards for today1 card is due for review and 4 are new\./);
  e.click("Start today's");
  assert.equal(e.current().id, c.id); assert.notEqual(e.current().front, c.front);
  e.answerNow(true); e.click("Easy");
  assert.deepEqual((await open({ data: only, store: z.store })).due(), [0, 4]);
});
test("英文站没有的题：记录原样留着，不显示也不算数", async () => {
  const wrong = { tries: 1, ok: 0, last: false, at: 1 }, due = card(NOON - MIN), gone = DATA_EN.questions[0].id;
  const a = await open({ lang: "en", data: (d) => { d.questions = d.questions.slice(1); return d; }, store: record({ q: { [gone]: wrong }, srs: { [gone]: due } }) });
  assert.match(a.text(), /On your mistake list: 0/);
  a.click("Start today's"); while (a.current().type) { a.answerNow(true); a.click(a.button("Next") ? "Next" : "Good"); }
  a.answerNow(true); a.click("Good");
  assert.deepEqual([a.store.saved().q[gone], a.store.saved().srs[gone]], [wrong, due]);
});
