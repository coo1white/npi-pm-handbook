"use strict";
/* 在 jsdom 里打开构建出来的做题页，执行真实的 quiz.js、questions.json 和 ts-fsrs，再像读者一样点按钮。
   假的只有：时钟、随机数、localStorage（可以模拟写满、禁用、两个标签页共用）、confirm / alert，还有网络（fetch 和加载脚本都直接读构建出来的文件）。 */
process.env.TZ = "Asia/Shanghai"; // 固定时区，跨午夜的用例在哪台机器上跑都一样
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM, VirtualConsole } = require("jsdom");

const SITE = path.resolve(process.env.SITE_DIR || path.join(__dirname, "../../site"));
const BASE = "https://example.test/book/"; // 故意放在子路径下，路径写成绝对地址就会露馅
// 英文站借用中文站的脚本和样式，路径是 /assets/ 开头的绝对地址，所以和线上一样放在域名根目录
const SITES = {
  zh: { base: BASE, dir: "quiz/", start: "开始练习", open: "显示参考答案", card: "显示答案", submit: "提交", count: /共 (\d+) 题/ },
  en: { base: "https://example.test/", dir: "en/quiz/", start: "Start practice", open: "Show model answer", card: "Show answer", submit: "Submit",
    count: /(\d+) questions? in this set/ },
};
const KEY = "npi-pm-handbook:quiz:v1";
const NOON = new Date(2026, 11, 22, 12, 0, 0).getTime();
const MIN = 60000, DAY = 24 * 60 * MIN;

for (const { dir } of Object.values(SITES)) {
  if (!fs.existsSync(path.join(SITE, dir, "index.html"))) {
    throw new Error("找不到 " + SITE + "/" + dir + "index.html，先在仓库根目录跑 mkdocs build --strict，再跑 mkdocs build --strict -f mkdocs.en.yml");
  }
}

// 网址 → site/ 里的文件；目录取 index.html；不存在返回 null
function siteFile(url, lang) {
  const u = new URL(url), base = SITES[lang || "zh"].base;
  if (!u.href.startsWith(base)) return null;
  let f = path.join(SITE, decodeURIComponent(u.pathname.slice(new URL(base).pathname.length)));
  if (u.pathname.endsWith("/")) f = path.join(f, "index.html");
  return fs.existsSync(f) && fs.statSync(f).isFile() ? f : null;
}

const read = (rel) => fs.readFileSync(path.join(SITE, rel), "utf8");
const DATA = JSON.parse(read("quiz/questions.json"));
const DATA_EN = JSON.parse(read("en/quiz/questions.json"));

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
  const lang = opts.lang || "zh", site = SITES[lang], source = lang === "en" ? DATA_EN : DATA;
  const store = opts.store && opts.store.api ? opts.store : storage(opts.store);
  const clock = opts.clock || { now: NOON };
  const data = opts.data ? opts.data(structuredClone(source)) : source;
  const errors = [], vc = new VirtualConsole(); // 事件处理里抛的异常 jsdom 只会打印，这里收集起来让用例失败
  vc.on("jsdomError", (e) => { if (e.type !== "not-implemented") errors.push(e); });
  const dom = new JSDOM(read(site.dir + "index.html"),
    { url: site.base + site.dir, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc });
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
    const f = siteFile(new URL(src, w.location.href), lang);
    return Promise.resolve({ ok: !!f, status: f ? 200 : 404, json: () => Promise.resolve(structuredClone(data)) });
  };
  const append = d.head.appendChild;
  d.head.appendChild = function (n) {
    if (n.tagName !== "SCRIPT") return append.call(this, n);
    const f = siteFile(n.src, lang);
    setTimeout(() => { if (f) { w.eval(fs.readFileSync(f, "utf8")); n.onload(); } else n.onerror(new Error("404 " + n.src)); }, 0);
    return n;
  };
  w.eval(read("assets/quiz.js"));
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
  app.at = () => app.root.querySelector("#qz-pos").textContent; // 第几题 / 一共几题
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
    if (q.type === "open") { app.click(site.open); return q; }
    if (!q.type) { app.click(site.card); return q; }
    const keys = right ? q.answer : [Object.keys(q.options).find((k) => !q.answer.includes(k))];
    keys.forEach((k) => app.click(k + ". "));
    if (q.type === "multi") app.click(site.submit);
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
    const m = site.count.exec(d.querySelector(".qz-count").textContent);
    return m ? +m[1] : 0;
  };
  // jsdom 的提交按钮会触发表单 submit 事件
  app.start = () => app.click(site.start);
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
  // [到期的, 新的]。数字在 data-* 上，读者看到的是大标题、下面那句和按钮，几处要对得上（只用在中文站）
  app.due = () => {
    const t = app.root.querySelector(".qz-today"), due = +t.dataset.due, fresh = +t.dataset.new, n = due + fresh, seen = t.textContent;
    const want = !n ? ["今天练完了"] : ["今天练 " + n + " 题", "开始今天的 " + n + " 题",
      !due ? "今天都是新的" : due + " 题到了该复习的时间" + (fresh ? "，" + fresh + " 题是新的。" : "。")];
    want.forEach((s) => { if (!seen.includes(s)) throw new Error("首页写的和 data-due / data-new 对不上，没有「" + s + "」：" + seen); });
    return [due, fresh];
  };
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

module.exports = { open, storage, card, record, tick, siteFile, read, DATA, DATA_EN, KEY, NOON, MIN, DAY, BASE };
