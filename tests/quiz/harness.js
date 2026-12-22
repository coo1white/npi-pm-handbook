"use strict";
/* 在 jsdom 里打开构建出来的做题页，执行真实的 quiz.js、questions.json 和 ts-fsrs，再像读者一样点按钮。
   只有四样是假的：时钟、随机数、localStorage（可以模拟写满、禁用、两个标签页共用）、confirm / alert。 */
process.env.TZ = "Asia/Shanghai"; // 固定时区，跨午夜的用例在哪台机器上跑都一样
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM, VirtualConsole } = require("jsdom");

const SITE = path.resolve(process.env.SITE_DIR || path.join(__dirname, "../../site"));
const BASE = "https://example.test/book/"; // 故意放在子路径下，路径写成绝对地址就会露馅
const KEY = "npi-pm-handbook:quiz:v1";
const NOON = new Date(2026, 11, 22, 12, 0, 0).getTime();
const MIN = 60000, DAY = 24 * 60 * MIN;

if (!fs.existsSync(path.join(SITE, "quiz/index.html"))) {
  throw new Error("找不到 " + SITE + "/quiz/index.html，先在仓库根目录跑 mkdocs build --strict");
}

// 网址 → site/ 里的文件；目录取 index.html；不存在返回 null
function siteFile(url) {
  const u = new URL(url);
  if (!u.href.startsWith(BASE)) return null;
  let f = path.join(SITE, decodeURIComponent(u.pathname.slice(new URL(BASE).pathname.length)));
  if (u.pathname.endsWith("/")) f = path.join(f, "index.html");
  return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}

const DATA = JSON.parse(fs.readFileSync(path.join(SITE, "quiz/questions.json"), "utf8"));

// 两个标签页共用一份存储时，把同一个对象传给两次 open()
function storage(initial) {
  const s = { full: false, disabled: false, map: {} };
  if (initial !== undefined) s.map[KEY] = typeof initial === "string" ? initial : JSON.stringify(initial);
  s.saved = () => JSON.parse(s.map[KEY] || "null");
  s.api = {
    getItem: (k) => (k in s.map ? s.map[k] : null),
    setItem: (k, v) => { if (s.full) throw new Error("QuotaExceededError"); s.map[k] = String(v); },
    removeItem: (k) => { delete s.map[k]; },
  };
  return s;
}

const tick = () => new Promise((ok) => setTimeout(ok, 5));

async function open(opts) {
  opts = opts || {};
  const store = opts.store && opts.store.api ? opts.store : storage(opts.store);
  const clock = opts.clock || { now: NOON };
  const data = opts.data ? opts.data(structuredClone(DATA)) : DATA;
  const errors = [], vc = new VirtualConsole(); // 事件处理里抛的异常 jsdom 只会打印，这里收集起来让用例失败
  vc.on("jsdomError", (e) => { if (e.type !== "not-implemented") errors.push(e); });
  const dom = new JSDOM(fs.readFileSync(path.join(SITE, "quiz/index.html"), "utf8"),
    { url: BASE + "quiz/", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window, d = w.document;
  const app = { w, d, store, clock, dialogs: [], answer: true, data, errors };

  const RealDate = w.Date;
  w.Date = new Proxy(RealDate, {
    construct: (T, a) => (a.length ? new T(...a) : new T(clock.now)),
    get: (T, k) => (k === "now" ? () => clock.now : T[k]),
  });
  let seed = opts.seed || 1;
  w.Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  Object.defineProperty(w, "localStorage", {
    configurable: true,
    get() { if (store.disabled) throw new Error("SecurityError"); return store.api; },
  });
  w.confirm = (m) => { app.dialogs.push(m); return app.answer; };
  w.alert = (m) => { app.dialogs.push(m); };
  w.scrollTo = () => {};
  w.URL.createObjectURL = (blob) => { app.blob = blob; return "blob:x"; };
  w.HTMLAnchorElement.prototype.click = function () { app.download = this.getAttribute("download"); };
  w.fetch = (src) => {
    const f = siteFile(new URL(src, w.location.href));
    return Promise.resolve({ ok: !!f, status: f ? 200 : 404, json: () => Promise.resolve(structuredClone(data)) });
  };
  const append = d.head.appendChild;
  d.head.appendChild = function (n) {
    if (n.tagName !== "SCRIPT") return append.call(this, n);
    const f = siteFile(n.src);
    setTimeout(() => { if (f) { w.eval(fs.readFileSync(f, "utf8")); n.onload(); } else n.onerror(new Error("404 " + n.src)); }, 0);
    return n;
  };
  w.eval(fs.readFileSync(path.join(SITE, "assets/quiz.js"), "utf8"));
  await tick(); await tick();

  app.root = d.getElementById("quiz-app");
  app.text = () => app.root.textContent;
  app.buttons = () => [...app.root.querySelectorAll("button")];
  app.button = (label) => app.buttons().find((b) => b.textContent.startsWith(label));
  // 正常人两次点击之间隔一会儿；fast 表示双击的第二下，时钟不走
  app.click = (label, fast) => {
    const b = typeof label === "string" ? app.button(label) : label;
    if (!b) throw new Error("页面上没有按钮「" + label + "」，只有：" + app.buttons().map((x) => x.textContent).join(" | "));
    if (!fast) clock.now += 1000;
    b.click();
    if (errors.length) throw errors[0];
  };
  // 用键盘按：焦点先在按钮上。按完看焦点落在哪
  app.press = (label) => { const b = typeof label === "string" ? app.button(label) : label; b.focus(); app.click(b); return d.activeElement; };
  app.current = () => {
    const id = [...app.root.querySelectorAll(".qz-meta span")].map((s) => s.textContent).find((t) => /^q\d+$/.test(t));
    if (id) return data.questions.find((q) => q.id === id);
    const stem = app.root.querySelector(".qz-stem");
    return stem && data.cards.find((c) => c.front === stem.textContent);
  };
  // 回答当前这一题（只答，不点下一题）
  app.answerNow = (right) => {
    const q = app.current();
    if (q.type === "open") { app.click("显示参考答案"); return q; }
    if (!q.type) { app.click("显示答案"); return q; }
    const keys = right ? q.answer : [Object.keys(q.options).find((k) => !q.answer.includes(k))];
    keys.forEach((k) => app.click(k + ". "));
    if (q.type === "multi") app.click("提交");
    return q;
  };
  app.set = (input, on) => {
    if (input.type === "checkbox" || input.type === "radio") input.checked = on; else input.value = on;
    input.dispatchEvent(new w.Event("change", { bubbles: true }));
  };
  // 自选练习：只留给定题型 / 方式，返回页面上写的题数
  app.practice = async (types, mode) => {
    await tick();
    d.querySelectorAll('input[name="type"]').forEach((i) => app.set(i, types.includes(i.value)));
    app.set(d.querySelector('input[name="mode"][value="' + (mode || "all") + '"]'), true);
    const m = /共 (\d+) 题/.exec(d.querySelector(".qz-count").textContent);
    return m ? +m[1] : 0;
  };
  // jsdom 的提交按钮会触发表单 submit 事件
  app.start = () => app.click("开始练习");
  app.importFile = async (text) => {
    const input = app.root.querySelector('input[type="file"]');
    Object.defineProperty(input, "files", { configurable: true, value: [{ text: () => Promise.resolve(text) }] });
    input.dispatchEvent(new w.Event("change", { bubbles: true }));
    await tick();
    return input;
  };
  app.exportText = () => { app.click("导出记录"); return new Promise((ok) => {
    const r = new w.FileReader(); r.onload = () => ok(r.result); r.readAsText(app.blob); }); };
  app.shown = () => d.dispatchEvent(new w.Event("visibilitychange"));
  app.due = () => { const m = /复习 (\d+) 张到期的，学 (\d+) 张新的/.exec(app.text()); return m ? [+m[1], +m[2]] : [0, 0]; };
  return app;
}

// 一张已经进入复习阶段的卡
function card(due, extra) {
  return Object.assign({ due: new Date(due).toISOString(), stability: 2.3065, difficulty: 2.1112, scheduled_days: 2, reps: 2,
    lapses: 0, learning_steps: 0, state: 2, last_review: new Date(due - 2 * DAY).toISOString() }, extra);
}
function record(extra) {
  return Object.assign({ q: {}, srs: {}, days: {}, settings: { newPerDay: 10, scope: ["q", "c"] } }, extra);
}

module.exports = { open, storage, card, record, tick, siteFile, DATA, KEY, NOON, MIN, DAY, BASE };
