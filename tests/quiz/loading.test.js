"use strict";
/* 只给旧网站（MkDocs 构建出来的 site/）用：它要主题自己的脚本和搜索 worker，新网站（web/dist）里没有。新网站上同样的事由 web/check/first-load.test.mjs 查，对照表见 README.md。
   一打开网页会下载什么。在 jsdom 里执行构建出来的页面、主题脚本和搜索 worker，网络是假的：本站地址读 site/，每个请求都记下来。
   主题升级后，overrides/ 里省流量的两处（仓库链接、搜索索引）可能悄悄失效，靠这里发现。先构建中英两站再跑。 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { pathToFileURL } = require("node:url");
const { JSDOM, VirtualConsole } = require("jsdom");

const SITE = path.resolve(process.env.SITE_DIR || path.join(__dirname, "../../site"));
const ORIGIN = "https://example.test";
const INDEX = /\/search_index\.json$/;

async function open(url, before) {
  const requests = [], vc = new VirtualConsole();
  vc.on("jsdomError", (e) => { if (e.type !== "not-implemented") requests.push("页面脚本出错：" + (e.cause || e)); });
  const read = (u) => {
    const { origin, pathname } = new URL(u);
    requests.push(origin === ORIGIN ? pathname : u);
    const f = path.join(SITE, pathname.endsWith("/") ? pathname + "index.html" : pathname);
    return origin === ORIGIN && fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
  };
  const w = new JSDOM(read(ORIGIN + url.split("?")[0]) || read(ORIGIN + "/404.html"), // 没有这一页时 GitHub Pages 给的是它
    { url: ORIGIN + url, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc }).window;
  const d = w.document;
  const observer = class { observe() {} unobserve() {} disconnect() {} };
  Object.assign(w, { ResizeObserver: observer, IntersectionObserver: observer, scrollTo() {} });
  if (before) before(w);
  w.matchMedia = (media) => ({ matches: /min-width/.test(media), media, addListener() {}, addEventListener() {}, removeEventListener() {} });
  w.XMLHttpRequest = class extends w.EventTarget {
    open(method, u) { this.url = u; }
    send() {
      const text = read(this.url);
      this.status = text === null ? 404 : 200;
      this.response = { text: () => Promise.resolve(text) };
      setTimeout(() => this.dispatchEvent(new w.Event("load")), 0);
    }
    abort() {}
  };
  w.Worker = class extends w.EventTarget {
    constructor(u) {
      super();
      u = new URL(u, w.location.href).href;
      const scope = {
        console, setTimeout, URL,
        addEventListener: (type, f) => { this.handler = f; },
        postMessage: (m) => this.dispatchEvent(new w.MessageEvent("message", { data: structuredClone(m) })),
        importScripts: (...list) => list.forEach((x) => vm.runInContext(read(new URL(x, u)), scope)),
      };
      scope.self = scope;
      vm.runInContext(read(u), vm.createContext(scope));
    }
    postMessage(m) { setTimeout(() => this.handler({ data: JSON.parse(JSON.stringify(m)) }), 0); }
  };
  d.querySelectorAll("link[rel=stylesheet]").forEach((l) => read(l.href));
  for (const s of d.querySelectorAll("script:not([type])")) {
    if (/\/quiz\.js$/.test(s.src)) requests.push(new URL(s.src).pathname); // 做题页的行为由 quiz.test.js 测
    // jsdom 的脚本里不能用 import()，有图的页由用例给一个假的
    else w.eval(s.src ? read(s.src).replace(/ import\("\.\/vendor/, ' fakeImport("./vendor') : s.textContent);
  }
  d.dispatchEvent(new w.Event("DOMContentLoaded")); // 主题等到这时才挂各个组件
  await new Promise((ok) => setTimeout(ok, 50));
  assert.ok(requests.some((r) => /\/workers\/search\./.test(r)), "主题脚本没跑起来，下面的结论不可信：" + requests);
  return { w, d, asked: (re) => requests.filter((r) => re.test(r)).length, requests,
    input: d.querySelector("[data-md-component=search-query]") };
}
async function until(what, f) {
  for (let i = 0; i < 500; i++) { if (f()) return; await new Promise((ok) => setTimeout(ok, 20)); }
  assert.fail("等了 10 秒还没有：" + what);
}

for (const url of ["/", "/core/how-to/run-mil/", "/quiz/", "/quiz/all/", "/en/core/how-to/run-mil/", "/en/quiz/", "/en/quiz/all/", "/404.html"]) {
  test("打开 " + url + "：不请求外站，不下载搜索索引，做题的脚本和样式只在做题页", async () => {
    const a = await open(url);
    assert.deepEqual(a.requests.filter((r) => !r.startsWith("/")), []);
    assert.equal(a.asked(INDEX), 0);
    assert.equal(a.asked(/\/quiz\.(js|css)$/), /^(\/en)?\/quiz\/$/.test(url) ? 2 : 0);
    if (url !== "/404.html") assert.ok(a.d.querySelector('a.md-source[href^="https://github.com/"]'), "仓库链接要还在");
    a.w.close();
  });
}

for (const [url, want] of [["/", "跳到正文"], ["/quiz/", "跳到正文"], ["/en/quiz/all/", "Skip to content"], ["/404.html", "跳到正文 / Skip to content"], ["/en/core/nope/", "Skip to content"]]) {
  test("打开 " + url + "：第一个链接能跳过导航，写明去处，去处在正文里", async () => {
    const a = await open(url), skip = a.d.querySelector("a[href]");
    assert.ok(skip.classList.contains("md-skip"));
    assert.equal([...skip.childNodes].filter((n) => !n.hidden).map((n) => n.textContent).join("").trim(), want);
    assert.ok(a.d.querySelector("article").contains(a.d.getElementById(decodeURIComponent(skip.getAttribute("href").slice(1)))));
    a.w.close();
  });
}
test("英文网址打错：整页和标题是英文，但中文的顶栏、导航仍标着中文，正文标着英文", async () => {
  for (const [url, page, body] of [["/en/core/nope/", "en", "zh"], ["/core/nope/", "zh", null]]) {
    const { w, d } = await open(url), lang = (n) => n.closest("[lang]").getAttribute("lang");
    assert.equal(d.documentElement.lang, page); assert.equal(d.body.getAttribute("lang"), body);
    assert.equal(lang(d.querySelector(".md-tabs")), "zh"); assert.equal(lang(d.querySelector(".md-footer")), "zh");
    const seen = [...d.querySelectorAll("article h1 > span, article section")].filter((n) => !n.hidden).map(lang);
    assert.deepEqual([...new Set(seen)], url.startsWith("/en/") ? ["en"] : ["zh", "en"]);
    w.close();
  }
});

const fire = (sel, type) => (a) => a.d.querySelector(sel).dispatchEvent(new a.w.MouseEvent(type, { bubbles: true }));
for (const [name, act] of [
  ["指针移到搜索框", fire("[data-md-component=search-query]", "pointerover")],
  ["点放大镜", fire(".md-header__inner > label[for=__search]", "click")],
  ["按 /", (a) => a.w.dispatchEvent(new a.w.KeyboardEvent("keydown", { key: "/", bubbles: true }))],
]) {
  test(name + "：开始下载搜索索引，只下载一次", async () => {
    const a = await open("/core/how-to/run-mil/");
    act(a); act(a);
    await until("索引请求", () => a.asked(INDEX));
    assert.equal(a.asked(INDEX), 1);
    a.w.close();
  });
}

for (const [url, word] of [["/core/how-to/run-mil/", "良率"], ["/en/core/how-to/run-mil/", "yield"]]) {
  test("在 " + url + " 搜「" + word + "」有结果，索引到之前打的字不丢", async () => {
    const a = await open(url);
    a.input.focus();
    a.input.value = word;
    a.input.dispatchEvent(new a.w.KeyboardEvent("keyup", { bubbles: true }));
    await until("搜索结果", () => a.d.querySelector(".md-search-result__item a"));
    a.w.close();
  });
}

test("英文站搜 Ishikawa 能找到质量工具页：左括号后面的词也切得开", async () => {
  const a = await open("/en/core/how-to/run-mil/?q=Ishikawa");
  await until("质量工具页", () => a.d.querySelector('.md-search-result__item a[href*="/quality-tools/"]'));
  a.w.close();
});

for (const query of ["?q=MIL", "?h=MIL"]) {
  test("网址带 " + query + "：马上下载索引", async () => {
    const a = await open("/core/how-to/run-mil/" + query);
    assert.equal(a.asked(INDEX), 1);
    a.w.close();
  });
}

/* 有流程图的页。mermaid 是假的，只返回一个给定大小的空图；主题脚本和 mermaid-loader.js 是真的。
   主题升级后如果不再调用 render 返回的 fn，这里会失败。 */
async function diagram(url, size) {
  const roots = [], boxes = [], given = {}, svg = '<svg width="100%" viewBox="0 0 ' + size + '" style="max-width: 1px;"></svg>';
  const a = await open(url, (w) => {
    const attach = w.Element.prototype.attachShadow;
    w.Element.prototype.attachShadow = function (o) { const r = attach.call(this, o); roots.push(r); return r; };
    w.ResizeObserver = class { constructor(f) { this.f = f; } observe(e) { if (e.className === "scroll") boxes.push([e, this.f]); } unobserve() {} disconnect() {} };
    w.fakeImport = () => Promise.resolve({ default: { initialize(c) { Object.assign(given, c); }, render: () => Promise.resolve({ svg }) } });
  });
  await until("图", () => roots.length && roots[0].querySelector("svg"));
  return { a, svg, root: roots[0], boxes, given };
}

for (const [size, why] of [["568 1260", "竖向图"], ["656 94", "放得下的横向图"], ["700 1200", "很宽但更高的图"]]) {
  test(why + "（" + size + "）原样放进页面", async () => {
    const { a, svg, root, boxes } = await diagram("/core/explanation/closed-loop/", size);
    assert.equal(root.innerHTML, svg);
    assert.equal(boxes.length, 0);
    a.w.close();
  });
}

for (const [url, name] of [["/core/explanation/closed-loop/", /左右滚动/], ["/en/core/explanation/closed-loop/", /scroll/]]) {
  test(url + "：横向长图在手机上左右滚，放不下时键盘能停在图上，放得下时不能", async () => {
    const { a, root, boxes } = await diagram(url, "916.5 94");
    const css = root.querySelector("style").textContent, media = /^@media screen and \(max-width:44\.984375em\)\{(.*?\})\}/.exec(css);
    assert.ok(media, "只管手机屏幕，电脑和打印不变：" + css);
    assert.match(media[1], /\.scroll\{overflow-x:auto\}\.scroll>svg\{min-width:687px\}/);
    assert.doesNotMatch(css.slice(media[0].length), /width|overflow/);
    const [[box, resized]] = boxes, seen = () => ["tabindex", "role", "aria-label"].map((k) => box.getAttribute(k));
    const width = (scroll, client) => { for (const [k, value] of [["scrollWidth", scroll], ["clientWidth", client]]) Object.defineProperty(box, k, { value, configurable: true }); resized(); };
    assert.ok(box.querySelector("svg"));
    width(687, 328);
    assert.deepEqual(seen().slice(0, 2), ["0", "region"]);
    assert.match(seen()[2], name);
    width(688, 688);
    assert.deepEqual(seen(), [null, null, null]);
    a.w.close();
  });
}

test("甘特图宽度固定，不跟窗口变；电脑和手机上字都不小于 11px", async () => {
  const W = 688, { a, root, given } = await diagram("/core/how-to/build-schedule/", W + " 340"), g = given.gantt;
  assert.equal(g.useWidth, W); // 没有它，mermaid 按窗口宽画，再缩进正文
  const dates = /\.grid \.tick text\{font-size:(\d+)px\}/.exec(given.themeCSS);
  const phone = +/min-width:(\d+)px/.exec(root.querySelector("style").textContent)[1];
  // 670：屏幕 720px 以上时正文最窄的宽度（960px 窗口，右边目录刚出现）
  for (const width of [670, phone])
    for (const size of [g.fontSize, g.sectionFontSize, +dates[1]]) assert.ok(size * width / W >= 11, size + "px 的字缩到 " + size * width / W);
  a.w.close();
});

// 这一条用真的 mermaid 画：竖条的类名是它内部起的，升级后改了名，loader 里的样式就悄悄失效。它要用全局的 window，所以放在最后
test("真的甘特图：周末竖条的颜色跟主题走，条上的白字够 4.5:1，图有名字和说明", async () => {
  const roots = [];
  const a = await open("/core/how-to/build-schedule/", (w) => {
    w.document.querySelector("pre.mermaid code").textContent =
      "gantt\n  accTitle: 图名\n  accDescr: 图的说明\n  dateFormat YYYY-MM-DD\n  excludes weekends\n  section A\n  one :a, 2026-01-05, 15d\n  two :crit, after a, 5d";
    const attach = w.Element.prototype.attachShadow;
    w.Element.prototype.attachShadow = function (o) { const r = attach.call(this, o); roots.push(r); return r; };
    w.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 50, height: 16 }); // jsdom 不排版
    w.structuredClone = structuredClone;
    w.fakeImport = (file) => {
      Object.assign(globalThis, { window: w, document: w.document });
      for (const k of ["Element", "DOMParser", "CSSStyleSheet"]) globalThis[k] = w[k];
      return import(pathToFileURL(path.join(SITE, "assets", file)).href);
    };
  });
  await until("图", () => roots.length && roots[0].querySelector("svg"));
  const style = a.d.createElement("style"), svg = a.d.importNode(roots[0].querySelector("svg"), true); // jsdom 不算 svg 里的样式，搬到页面上
  style.textContent = svg.querySelector("style").textContent;
  a.d.head.append(style); a.d.body.append(svg);
  a.d.body.style.setProperty("--hb-weekend", "rgb(1, 2, 3)"); // 假装换了一个主题
  const bars = [...svg.querySelectorAll('rect[id*="-exclude-"]')];
  const theme = fs.readFileSync(path.join(SITE, "assets/theme.css"), "utf8");
  assert.equal(theme.match(/--hb-weekend:/g).length, 2, "theme.css 里深色、浅色要各定一个");
  assert.ok(bars.length >= 3, "四个工作周至少隔着三个周末，只画了 " + bars.length + " 条");
  for (const b of bars) {
    assert.equal(a.w.getComputedStyle(b).getPropertyValue("fill"), "rgb(1, 2, 3)");
  }
  // 颜色写成 #5f66c5 还是 rgb(95, 102, 197)，看 jsdom 怎么输出样式表，两种都认
  const rgb = (color) => (/^#\w{6}$/.test(color) ? [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)) : (color.match(/^rgb\((\d+), (\d+), (\d+)\)$/) || assert.fail("认不出颜色「" + color + "」")).slice(1).map(Number));
  const light = (color) => rgb(color).map((c) => c / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const kind of ["task", "crit"]) { // 普通任务、关键路径
    const bar = svg.querySelector("rect." + kind + "0");
    assert.ok(bar, "没有画出 ." + kind + "0，mermaid 改了类名？");
    const fill = a.w.getComputedStyle(bar).getPropertyValue("fill");
    assert.ok(1.05 / (light(fill) + 0.05) >= 4.5, kind + " 的底色 " + fill + " 压白字不够 4.5:1");
  }
  for (const [attr, text] of [["aria-labelledby", "图名"], ["aria-describedby", "图的说明"]])
    assert.equal(svg.querySelector('[id="' + svg.getAttribute(attr) + '"]').textContent, text);
  a.w.close();
});
