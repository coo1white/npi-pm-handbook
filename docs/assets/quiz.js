/* 在线做题与复习：纯前端，无后端、无登录，记录只存在本浏览器的 localStorage。
   数据：构建时由 questions/*.yml 和 docs/practice/decks/*.tsv 生成的 quiz/questions.json。
   复习排程：开源的 FSRS 算法（ts-fsrs，MIT），只在本页按需加载。
   中文站和英文站用同一个文件，界面文字都在下面的 TEXT 里，按 <html lang> 选；加一句界面文字要两种语言都写。 */
(function () {
  "use strict";
  var root = document.getElementById("quiz-app");
  if (!root) return;

  /* ---------- 界面文字 ---------- */
  function n1(n, one, many) { return n + " " + (n === 1 ? one : many); }
  var TEXT = {
    zh: {
      rating: { 1: "重来", 2: "困难", 3: "良好", 4: "简单" },
      rateAria: function (rating, when) { return rating + "，" + when + "后再出现"; },
      progress: "做题进度", progressText: function (i, total) { return "已完成 " + i + " / " + total; },
      minutes: function (n) { return n + " 分钟"; }, hours: function (n) { return n + " 小时"; },
      days: function (n) { return n + " 天"; }, months: function (n) { return n + " 个月"; },
      sep: "、", semi: "；", colon: "：",
      dim: "主题", newPerDayAria: "每天几题新的", newPerDay: "每天新的", scope: "从哪里出", scopes: { q: "题库", c: "自测卡" },
      todayAll: function (n) { return "今天练 " + n + " 题"; },
      todo: function (due, fresh) { return !due ? "今天都是新的，题库和自测卡混着出。" : !fresh ? due + " 题到了该复习的时间。" : due + " 题到了该复习的时间，" + fresh + " 题是新的。"; },
      fsrs: "记得牢的隔很久再出，容易忘的很快再出。",
      startReview: function (n) { return "开始今天的 " + n + " 题"; },
      doneTitle: "今天练完了", doneToday: "明天再来。还想练，可以再随机做一组，也可以把每天新的调多一点。", doneAll: "全部内容都学过了，等到了复习的时间再来。", more: "再随机做 10 题",
      streak: function (n) { return "连续 " + n + " 天"; },
      plan: function (n, names) { return "每天 " + n + " 题新的 · " + names.join("和"); }, change: "改",
      left: function (n) { return "还没学过的有 " + n + " 题。"; },
      own: "想练别的", practice: "自己挑", rows: "点一行就开始。每次 10 题，没做过的先出。",
      every: "所有主题，随机出", mistakes: "错题本", of: function (ok, total) { return "答对 " + ok + " / " + total; }, total: function (n) { return n + " 题"; },
      filters: "按难度、题型挑", anyHint: "不选就是全都要。", level: "难度", type: "题型", mode: "出多少",
      modes: { rand10: "随机 10 题", all: "全部", fresh: "只要没做过的", wrong: "只要错题" },
      startPractice: "开始练习", count: function (n) { return "这组共 " + n + " 题"; }, empty: "这个范围里没有题，换个条件试试。",
      records: "我的记录", recordsText: "只存在这个浏览器里。换设备前，先导出，再到新设备上导入。",
      noRecords: "还没有记录，做完第一题就有了。",
      stats: function (done, total, ok, wrong) { return "题库做过 " + done + " / " + total + " 题，最近一次答对 " + ok + " 题，错题本 " + wrong + " 题。"; },
      exportBtn: "导出记录", importBtn: "导入记录", clearBtn: "清空记录",
      importAsk: "用这个文件替换本浏览器里的记录？", importBad: "这个文件不是本站导出的做题记录。",
      clearAsk: "清空本浏览器里的全部做题和复习记录？此操作无法撤销。",
      unsaved: "浏览器没能保存做题记录（可能是存储空间满了，或禁用了本站的存储），关掉这一页就会丢。离开前请回到练习首页点「导出记录」。",
      right: "答对了。", wrong: "不对。", answer: "答案：", isRight: "✓ 正确答案", isWrong: "✗ 你选的", points: "要点：", reference: "参考答案要点：", followup: "面试官追问：",
      standards: "相关标准：", standardsLink: "（标准速查）", readAgain: "回去读：", report: "题目有错？提 issue，题号已填好（新标签页）",
      quit: "结束", card: "自测卡 · ", reveal: "显示答案", cardHint: "先在心里（最好出声）答一遍，再翻面。", cardRate: "对照答案，你刚才答得怎么样？",
      pending: "待校验", pendingTitle: "AI 出题或改写，还没有独立核对过",
      checked: "AI 已核对", checkedTitle: "新题，另一个 AI 独立核对过，还没有从业者看过",
      openReveal: "显示参考答案", openHint: "先自己说一遍（最好出声），再看参考答案。", openRate: "对照参考答案，你能讲到这些要点吗？",
      openYes: "能讲到", openNo: "还讲不到",
      submit: "提交", rateRight: "答对了。这道题对你来说有多难？", next: "下一题", results: "看结果",
      endReview: "今天的复习先到这里", endPractice: "这一组做完了",
      summary: function (seen, ok) { return "看了 " + seen + " 次，答对或记得 " + ok + " 次。"; },
      afterReview: "下次复习的时间已经排好，明天再来。", afterPractice: "错的题进了错题本，也会出现在今日复习里。", back: "回到练习首页", nextSet: "再来 10 题",
      failed: ["加载失败。可以刷新重试，或去 ", "全部题目", " 页直接看。"]
    },
    en: {
      rating: { 1: "Again", 2: "Hard", 3: "Good", 4: "Easy" },
      rateAria: function (rating, when) { return rating + ", comes back in " + when; },
      progress: "Progress in this set", progressText: function (i, total) { return i + " of " + total + " done"; },
      minutes: function (n) { return n + " min"; }, hours: function (n) { return n1(n, "hour", "hours"); },
      days: function (n) { return n1(n, "day", "days"); }, months: function (n) { return n1(n, "month", "months"); },
      sep: ", ", semi: "; ", colon: ": ",
      dim: "Topic", newPerDayAria: "New cards per day", newPerDay: "New per day", scope: "Take from", scopes: { q: "questions", c: "flashcards" },
      todayAll: function (n) { return n1(n, "card", "cards") + " for today"; },
      todo: function (due, fresh) { return !due ? "All new today: questions and flashcards, mixed." : !fresh ? n1(due, "card is", "cards are") + " due for review." : n1(due, "card is", "cards are") + " due for review and " + n1(fresh, "is", "are") + " new."; },
      fsrs: "What you know well comes back later. What you forget comes back soon.",
      startReview: function (n) { return "Start today's " + n; },
      doneTitle: "Done for today", doneToday: "Come back tomorrow. If you want more now, do another random set, or raise the number of new cards per day.",
      doneAll: "You have been through everything. Come back when cards are due.", more: "Do 10 more at random",
      streak: function (n) { return n1(n, "day", "days") + " in a row"; },
      plan: function (n, names) { return n + " new a day · " + names.join(" and "); }, change: "Change",
      left: function (n) { return "Not learned yet: " + n1(n, "card", "cards") + "."; },
      own: "Want something else?", practice: "Choose your own", rows: "Press a row to start. 10 questions each time, new ones first.",
      every: "All topics, at random", mistakes: "My mistakes", of: function (ok, total) { return ok + " of " + total + " right"; }, total: function (n) { return String(n); },
      filters: "Choose by level or type", anyHint: "Pick nothing to get everything.", level: "Level", type: "Question type", mode: "How many",
      modes: { rand10: "10 at random", all: "All", fresh: "Only new ones", wrong: "Only my mistakes" },
      startPractice: "Start practice", count: function (n) { return n1(n, "question", "questions") + " in this set"; },
      empty: "No questions match. Try other filters.",
      records: "My records", recordsText: "Stored only in this browser. Before you change device, export them here, then import them there.",
      noRecords: "Nothing here yet. It fills in after your first question.",
      stats: function (done, total, ok, wrong) { return "Questions tried: " + done + " of " + total + ". Right last time: " + ok + ". On your mistake list: " + wrong + "."; },
      exportBtn: "Export records", importBtn: "Import records", clearBtn: "Clear records",
      importAsk: "Replace the records in this browser with this file?", importBad: "This file was not exported from this site's quiz.",
      clearAsk: "Clear all quiz and review records in this browser? This cannot be undone.",
      unsaved: "The browser could not save your records (storage may be full, or turned off for this site). They will be lost when you close this page. Before you leave, use \"Export records\" on the quiz home page.",
      right: "Correct. ", wrong: "Not correct. ", answer: "Answer: ", isRight: "✓ Correct answer", isWrong: "✗ Your choice", points: "Key points: ", reference: "Model answer (key points): ", followup: "Interviewer follow-up: ",
      standards: "Related standards: ", standardsLink: "(quick reference)", readAgain: "Read again: ",
      report: "Something wrong with this question? Open an issue with the number filled in (new tab)",
      quit: "End", card: "Flashcard · ", reveal: "Show answer", cardHint: "Answer first, out loud if you can. Then turn the card over.", cardRate: "Compare with the answer. How well did you do?",
      pending: "Not yet verified", pendingTitle: "Written or rewritten by AI, not independently checked yet",
      checked: "Checked by AI", checkedTitle: "New question. A second AI checked it, but no one who works in the industry has reviewed it yet",
      openReveal: "Show model answer", openHint: "Say your answer first, out loud if you can. Then look at the model answer.", openRate: "Compare with the model answer. Did you cover these points?",
      openYes: "Yes, I covered them", openNo: "Not yet",
      submit: "Submit", rateRight: "Correct. How hard was this question for you?", next: "Next question", results: "See results",
      endReview: "That is all for today's review", endPractice: "You finished this set",
      summary: function (seen, ok) { return "Cards seen: " + seen + ". Right or remembered: " + ok + ". "; },
      afterReview: "Your next reviews are scheduled. Come back tomorrow.",
      afterPractice: "Questions you got wrong are on your mistake list and will also come up in today's review.", back: "Back to quiz home", nextSet: "Do 10 more",
      failed: ["The quiz did not load. Refresh the page, or read the questions on the ", "All questions", " page."]
    }
  };
  var T = /^en/i.test(document.documentElement.lang) ? TEXT.en : TEXT.zh;

  // 两种语言共用一份记录：题号相同，英文自测卡的编号也取自对应的中文卡（见 scripts/qb/build.py），
  // 两站又在同一个域名下。所以换语言接着复习，不用从头来，连续天数和每天新卡名额也只算一份。
  // 某种语言里没有的题，记录原样留着，不丢也不显示。
  var KEY = "npi-pm-handbook:quiz:v1";
  var NEW_PER_DAY = [5, 10, 20, 30, 50];
  var SOON = 20 * 60000; // 学习阶段的卡：这段时间内又到期，就算这一轮的
  var DATA = null, F = null, scheduler = null, ITEMS = {};
  var raw = null, unsaved = false; // raw：上次读到或写进存储的原文；unsaved：最近一次没存进去
  var store = load();
  // 页名（h1）和两张画写在网页里，重画时拿来用；没有画的地方（离线预览、旧网站）就不画
  var title = root.querySelector("h1"), arts = root.querySelectorAll("[data-art]"), planOpen = false;
  function art(i) { return arts[i] ? arts[i].cloneNode(true) : null; }
  function name() { return title && title.cloneNode(true); }
  var session = null, shown = "", swapped = 0; // shown：首页画出来时的状态；swapped：上次换题的时刻

  // 首页改了设置、清空或导入记录，整块重画，数字悄悄变了：把新的那句放进这里，读屏会念。放在 root 外面，重画时不拆。
  // 念完就清掉，不然往下逐行读时，会在页面底部又听到一遍
  var live = el("p", { class: "qz-live", role: "status" }), quiet = 0;
  root.parentNode.insertBefore(live, root.nextSibling);
  function say(sel) {
    live.textContent = root.querySelector(sel).textContent;
    clearTimeout(quiet); quiet = setTimeout(function () { live.textContent = ""; }, 5000);
  }

  /* ---------- 存储 ---------- */
  function blank() { return { q: {}, srs: {}, days: {}, settings: { newPerDay: 10, scope: ["q", "c"] } }; }
  function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function okCard(c) {
    return typeof c.due === "string" && !isNaN(Date.parse(c.due)) && (!c.last_review || !isNaN(Date.parse(c.last_review))) &&
      [0, 1, 2, 3].indexOf(c.state) >= 0 && isFinite(c.reps) && c.stability > 0 && c.difficulty > 0;
  }
  // 旧的、残缺的、手改过的记录：补上缺的设置，只丢掉读不懂的那几条
  function tidy(s) {
    if (!isObj(s)) return blank();
    ["q", "srs", "days"].forEach(function (part) {
      if (!isObj(s[part])) s[part] = {};
      Object.keys(s[part]).forEach(function (id) {
        var v = s[part][id];
        if (!isObj(v) || (part === "srs" && !okCard(v))) delete s[part][id];
        else if (part === "days") { v.reviews = +v.reviews || 0; v.fresh = +v.fresh || 0; }
      });
    });
    var d = blank().settings, t = isObj(s.settings) ? s.settings : (s.settings = d);
    t.newPerDay = NEW_PER_DAY.indexOf(+t.newPerDay) >= 0 ? +t.newPerDay : d.newPerDay;
    t.scope = d.scope.filter(function (k) { return Array.isArray(t.scope) && t.scope.indexOf(k) >= 0; });
    if (!t.scope.length) t.scope = d.scope;
    return s;
  }
  function parse(text) { try { return tidy(JSON.parse(text)); } catch (e) { return blank(); /* 坏数据当作没有 */ } }
  function load() {
    try { raw = localStorage.getItem(KEY); } catch (e) { unsaved = true; return blank(); }
    return parse(raw);
  }
  // 别的标签页可能写过新记录：改动之前先读最新的，免得整份盖掉。本页还有没存上的，就并进去
  function sync() {
    var now;
    try { now = localStorage.getItem(KEY); } catch (e) { return false; }
    if (now === raw) return false;
    var mine = unsaved ? store : null, base = mine && parse(raw); // load 会换掉 raw，底稿要先读
    store = load();
    if (mine) merge(mine, base);
    return true;
  }
  // 拿上次存好的那份（base）当底稿，只并本页改过的。没改过的以存储里的为准：别处清空、导入过，旧记录才不会又冒出来
  function merge(mine, base) {
    var twice = {}; // 同一张新卡两边都学了，只占一个新卡名额
    // put(题号, 存储里的, 本页的, 本页改过没有, 另一页改过没有)
    function each(part, put) {
      Object.keys(Object.assign({}, base[part], mine[part])).forEach(function (id) {
        var was = JSON.stringify(base[part][id]), a = store[part][id], b = mine[part][id];
        put(id, a, b, JSON.stringify(b) !== was, JSON.stringify(a) !== was);
      });
    }
    // 两边都改过同一题，留较新的一次；本页删掉的，另一页没再动过才删
    function newer(part, time) {
      each(part, function (id, a, b, here, there) {
        if (!here) return;
        if (!b) { if (!there) delete store[part][id]; }
        else if (!a || !there || !(time(a) > time(b))) store[part][id] = b;
      });
    }
    each("srs", function (id, a, b) {
      if (a && b && !base.srs[id]) { var t = today(new Date(b.last_review)); twice[t] = (twice[t] || 0) + 1; }
    });
    newer("q", function (r) { return r.at || 0; });
    newer("srs", function (c) { return Date.parse(c.last_review) || 0; });
    each("settings", function (k, a, b, here) { if (here) store.settings[k] = b; });
    // 次数：两边加起来，减掉都算进去了的底稿
    each("days", function (t, a, b) {
      var none = { reviews: 0, fresh: 0 }, c = base.days[t] || none;
      a = a || none; b = b || none;
      function sum(k, less) { return Math.max(0, a[k] + b[k] - c[k] - less); }
      store.days[t] = { reviews: sum("reviews", 0), fresh: sum("fresh", twice[t] || 0) };
      if (!store.days[t].reviews) delete store.days[t];
    });
  }
  // 清空和导入：换掉的是此刻存储里的全部，所以先读最新的当底稿
  function replace(s) { sync(); store = s; save(); home(); say(".qz-stats"); }
  function save() {
    var text = JSON.stringify(store);
    try { localStorage.setItem(KEY, text); raw = text; unsaved = false; } catch (e) { unsaved = true; }
    notice();
  }
  // 没存上就在页面顶部提示，存上了就撤掉
  function notice() {
    var old = root.querySelector(".qz-unsaved");
    if (old && !unsaved) old.remove();
    if (!old && unsaved) root.insertBefore(el("p", { class: "qz-unsaved", role: "alert",
      text: T.unsaved }), root.firstChild);
  }
  function today(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }

  /* ---------- 小工具 ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  // 中文站里整段是英文的（英文题的追问、英文卡的背面），标上语言，读屏才换成英文语音。口径同 scripts/lang_hook.py
  function langOf(s) {
    return T === TEXT.zh && !/[\u3040-\u30ff\u3400-\u9fff]/.test(s) && (s.match(/\S*[a-z]\S*/g) || []).length >= 3 ? "en" : null;
  }
  function said(s) { return el("span", { lang: langOf(s), text: s }); }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // 换了内容，原来的按钮没了，焦点会掉回页首：放到新内容的开头，键盘和读屏从这里接着走
  function land(n, scroll) {
    n.setAttribute("tabindex", "-1"); n.focus({ preventScroll: true });
    if (scroll) window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 80 });
  }
  function pageUrl(p) { return "../" + p.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "/"); }
  function span(ms) {
    var m = Math.max(1, Math.round(ms / 60000));
    if (m < 60) return T.minutes(m);
    var h = Math.round(m / 60);
    if (h < 24) return T.hours(h);
    var d = Math.round(h / 24);
    if (d < 31) return T.days(d);
    return T.months(Math.round(d / 3) / 10);
  }
  function loadScript(src) {
    return new Promise(function (ok, bad) {
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
    });
  }

  /* ---------- FSRS ---------- */
  function cardOf(id, at) {
    var c = store.srs[id];
    if (!c) return F.createEmptyCard(new Date());
    var copy = {}; Object.keys(c).forEach(function (k) { copy[k] = c[k]; });
    copy.due = new Date(c.due);
    // 设备日期调错过，上次复习的时间会比现在晚，算法见了会报错：当作刚刚复习过
    if (c.last_review) copy.last_review = new Date(Math.min(new Date(c.last_review), at));
    return copy;
  }
  function preview(id, at) { return scheduler.repeat(cardOf(id, at), at); }
  // at：按钮上的间隔是按哪一刻算的。算法会随机微调间隔，用同一刻算，存下的才和按钮上写的一样
  function rate(id, rating, at) {
    sync();
    var c = store.srs[id];
    if (!at || (c && c.last_review && new Date(c.last_review) > at)) at = new Date();
    var next = scheduler.next(cardOf(id, at), at, rating).card;
    var plain = {}; Object.keys(next).forEach(function (k) { plain[k] = next[k] instanceof Date ? next[k].toISOString() : next[k]; });
    var isNew = !store.srs[id];
    store.srs[id] = plain;
    var t = today();
    var day = store.days[t] || (store.days[t] = { reviews: 0, fresh: 0 });
    day.reviews++; if (isNew) day.fresh++;
    save();
    return next;
  }
  function streak() {
    var n = 0, d = new Date();
    if (!store.days[today(d)]) d.setDate(d.getDate() - 1);
    while (store.days[today(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function reviewQueue() {
    var soon = Date.now() + SOON, scope = store.settings.scope, due = [], fresh = [];
    Object.keys(ITEMS).forEach(function (id) {
      var it = ITEMS[id];
      if (scope.indexOf(it.kind) < 0) return;
      var c = store.srs[id];
      if (c) { if (new Date(c.due).getTime() <= soon) due.push(id); }
      else fresh.push(id);
    });
    due.sort(function (a, b) { return new Date(store.srs[a].due) - new Date(store.srs[b].due); });
    var doneToday = (store.days[today()] || {}).fresh || 0;
    var room = Math.max(0, store.settings.newPerDay - doneToday);
    // 新卡：题目和自测卡交替出现，题目内部打乱
    var nq = shuffle(fresh.filter(function (id) { return ITEMS[id].kind === "q"; }));
    var nc = fresh.filter(function (id) { return ITEMS[id].kind === "c"; });
    var mixed = [];
    while (nq.length || nc.length) { if (nq.length) mixed.push(nq.shift()); if (nc.length) mixed.push(nc.shift()); }
    return { due: due, fresh: mixed.slice(0, room), freshLeft: fresh.length };
  }

  /* ---------- 统计 ---------- */
  function dimStats() {
    var s = {};
    Object.keys(DATA.dims).forEach(function (d) { s[d] = { total: 0, done: 0, ok: 0 }; });
    DATA.questions.forEach(function (q) {
      var r = store.q[q.id];
      s[q.dim].total++;
      if (r) { s[q.dim].done++; if (r.last) s[q.dim].ok++; }
    });
    return s;
  }
  function wrongIds() { return DATA.questions.map(function (q) { return q.id; }).filter(function (id) { return store.q[id] && !store.q[id].last; }); }
  /* ---------- 首页 ---------- */
  function pick(type, name, value, text, on) { // 一个可以按的选项：真的勾选框藏在里面，键盘和读屏照用
    return el("label", { class: "qz-pick" }, [el("input", { type: type, name: name, value: value, checked: on }), el("span", { text: text })]);
  }
  // 一行条件：标题就是这组选项的名字，读屏进到哪一组都会先念
  function group(title, name, kids, role) {
    return el("div", { class: "qz-set", role: role || "group", "aria-labelledby": "qz-l-" + name }, [el("b", { id: "qz-l-" + name, text: title }), el("div", { class: "qz-picks" }, kids)]);
  }
  function picked(form, name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }
  function start(mode, list, again) { session = { mode: mode, list: list, i: 0, ok: 0, seen: 0, again: again }; show(); }
  // 从这些题里抽 10 道：没做过的先出，再是上次答错的，最后才是答对过的
  function ten(ids) {
    function rank(id) { var r = store.q[id]; return !r ? 0 : r.last ? 2 : 1; }
    return shuffle(ids.slice()).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 10);
  }
  function practise(ids) { sync(); var list = ten(ids()); if (list.length) start("practice", list, ids); else home(); }
  function idsOf(dim) { return DATA.questions.filter(function (q) { return !dim || q.dim === dim; }).map(function (q) { return q.id; }); }

  // 左边那一半：今天做什么，一个按钮
  function todayPart() {
    var rq = reviewQueue(), due = rq.due.length, fresh = rq.fresh.length, n = due + fresh, st = streak(), set = store.settings;
    var sel = el("select", { "aria-label": T.newPerDayAria, onchange: function () { sync(); store.settings.newPerDay = +sel.value; save(); home(); say(".qz-big"); } },
      NEW_PER_DAY.map(function (v) { return el("option", { value: v, selected: v === set.newPerDay, text: v }); }));
    var scope = group(T.scope, "scope", Object.keys(T.scopes).map(function (k) { return pick("checkbox", "scope", k, T.scopes[k], set.scope.indexOf(k) >= 0); }));
    scope.addEventListener("change", function () {
      var v = picked(scope, "scope");
      if (!v.length) { home(); return; }
      sync(); store.settings.scope = v; save(); home(); say(".qz-big");
    });
    var plan = el("details", { class: "qz-plan", open: planOpen, ontoggle: function () { planOpen = plan.open; } }, [
      el("summary", {}, [T.plan(set.newPerDay, set.scope.map(function (k) { return T.scopes[k]; })) + (st ? " · " + T.streak(st) : ""), el("u", { text: T.change })]),
      el("div", { class: "qz-set" }, [el("b", { text: T.newPerDay }), sel]), scope,
      el("p", { class: "qz-hint", text: T.left(rq.freshLeft) })]);
    return el("section", { class: "qz-today", "data-due": due, "data-new": fresh }, [
      art(0), name(),
      el("h2", { class: "qz-big", text: n ? T.todayAll(n) : T.doneTitle }),
      el("p", { class: "qz-lead", text: n ? T.todo(due, fresh) + (T === TEXT.zh ? "" : " ") + T.fsrs : rq.freshLeft ? T.doneToday : T.doneAll }),
      n ? el("button", { class: "qz-main", "data-k": "start", text: T.startReview(n), onclick: function () {
        sync(); rq = reviewQueue(); // 首页可能是昨天画的
        var list = rq.due.concat(rq.fresh);
        if (list.length) start("review", list); else home();
      } }) : el("button", { class: "qz-main", text: T.more, onclick: function () { practise(function () { return idsOf(); }); } }),
      plan
    ]);
  }

  // 右边那一半：一个主题一行，点了就开始。下面那条线涂蓝的一截，是最近一次答对的比例
  function row(text, right, share, ids, first) {
    return el("li", {}, [el("button", { class: "qz-line" + (first ? " qz-first" : ""), "data-k": text, onclick: function () { practise(ids); } }, [
      el("span", { text: text }), el("i", { text: right }), share ? el("s", { style: "width:" + Math.round(100 * share) + "%" }) : null])]);
  }
  function ownPart(old) {
    var stats = dimStats(), wrong = wrongIds();
    var rows = [row(T.every, T.total(DATA.questions.length), 0, function () { return idsOf(); }, true)];
    if (wrong.length) rows.push(row(T.mistakes, T.total(wrong.length), 0, wrongIds));
    Object.keys(DATA.dims).forEach(function (d) {
      var s = stats[d];
      rows.push(row(DATA.dims[d], s.done ? T.of(s.ok, s.total) : T.total(s.total), s.done && s.ok / s.total, function () { return idsOf(d); }));
    });
    return el("section", { class: "qz-own" }, [art(1), el("p", { class: "qz-k", text: T.own }), el("h2", { text: T.practice }), el("p", { class: "qz-lead", text: T.rows }), el("ul", { class: "qz-lines" }, rows), filters(old)]);
  }

  // 想挑得更细的人才打开。old：重画前的表单，选好的条件照搬过来
  function filters(old) {
    var modes = T.modes;
    function any(name, map) { return Object.keys(map).map(function (k) { return pick("checkbox", name, k, map[k], false); }); }
    var levels = {}; DATA.levels.forEach(function (l) { levels[l] = l; });
    var form = el("form", {}, [
      el("p", { class: "qz-hint", text: T.anyHint }),
      group(T.dim, "dim", any("dim", DATA.dims)), group(T.level, "lvl", any("lvl", levels)), group(T.type, "type", any("type", DATA.types)),
      group(T.mode, "mode", Object.keys(modes).map(function (k) { return pick("radio", "mode", k, modes[k], k === "rand10"); }), "radiogroup"),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-btn", type: "submit", text: T.startPractice }), el("p", { class: "qz-count", role: "status" })])
    ]);
    var was = old && old.querySelectorAll("input");
    if (was) Array.prototype.forEach.call(form.querySelectorAll("input"), function (i, n) { i.checked = was[n].checked; });
    function pool() {
      var dims = picked(form, "dim"), lv = picked(form, "lvl"), ty = picked(form, "type"), mode = picked(form, "mode")[0], wrong = wrongIds();
      function ok(list, v) { return !list.length || list.indexOf(v) >= 0; } // 一个都没选，就是不限
      var list = DATA.questions.filter(function (q) {
        if (!ok(dims, q.dim) || !ok(lv, q.difficulty) || !ok(ty, q.type)) return false;
        if (mode === "fresh") return !store.q[q.id];
        if (mode === "wrong") return wrong.indexOf(q.id) >= 0;
        return true;
      }).map(function (q) { return q.id; });
      list = shuffle(list);
      return mode === "rand10" ? list.slice(0, 10) : list;
    }
    function update() {
      var n = pool().length;
      form.querySelector(".qz-count").textContent = n ? T.count(n) : T.empty;
      form.querySelector("button[type=submit]").disabled = !n;
    }
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); var list = pool(); if (list.length) start("practice", list, pool); });
    update();
    return el("details", { class: "qz-more", open: old && old.parentNode.open }, [el("summary", { text: T.filters }), form]);
  }

  // 最下面一条：记录放在哪、怎么带走
  function recordsPart() {
    var stats = dimStats(), done = 0, ok = 0;
    Object.keys(stats).forEach(function (d) { done += stats[d].done; ok += stats[d].ok; });
    var none = !done && !Object.keys(store.srs).length;
    var file = el("input", { type: "file", accept: "application/json,.json", hidden: true, onchange: function () {
      var f = file.files[0]; if (!f) return;
      var text = f.text();
      file.value = ""; // 不清空的话，再选同一个文件不会触发 change
      text.then(function (t) {
        var s = JSON.parse(t);
        if (!isObj(s) || !isObj(s.q) || !isObj(s.srs) || !isObj(s.days)) throw new Error("bad");
        if (window.confirm(T.importAsk)) replace(tidy(s));
      }).catch(function () { window.alert(T.importBad); });
    } });
    return el("section", { class: "qz-rec" }, [
      el("h2", { text: T.records }),
      el("p", { class: "qz-stats", text: none ? T.noRecords : T.stats(done, DATA.questions.length, ok, wrongIds().length) }),
      el("p", { text: T.recordsText }),
      el("div", { class: "qz-links" }, [
        el("button", { text: T.exportBtn, disabled: none, onclick: function () {
          sync();
          var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(store)], { type: "application/json" })),
            download: "npi-pm-handbook-progress-" + today() + ".json" });
          document.body.appendChild(a); a.click(); a.remove();
        } }),
        el("button", { text: T.importBtn, onclick: function () { file.click(); } }),
        // 清空收不回来，所以用红字、放在最后
        el("button", { class: "qz-danger", text: T.clearBtn, disabled: none, onclick: function () { if (window.confirm(T.clearAsk)) replace(blank()); } }),
        file
      ])
    ]);
  }

  function wipe() {
    var keep = root.querySelector(".qz-unsaved"); // 它总在最前面；留着不重建，读屏就不会每题都念一遍
    while (root.lastChild !== keep) root.lastChild.remove();
    live.textContent = "";
    notice();
  }
  function homeState() { return today() + " " + reviewQueue().due.length; }
  // 按钮上的数字会变，所以先认 data-k；两行小标题靠外面那一块的类名分开
  function same(n) { return n.tagName + (n.name || "") + (n.getAttribute("data-k") || (n.tagName === "BUTTON" ? n.textContent : n.tagName === "INPUT" ? n.value : n.tagName === "SUMMARY" ? n.parentNode.className : "")); }
  // top：从结束页回来，焦点放到首页开头。其他时候是重画（改了设置、切回来），焦点还给原来那个控件
  function home(top) {
    var form = root.querySelector("form"), had = document.activeElement;
    if (!root.contains(had)) had = null;
    session = null;
    sync(); shown = homeState();
    wipe();
    root.appendChild(el("div", { class: "qz-doors" }, [todayPart(), ownPart(form)]));
    root.appendChild(recordsPart());
    var back = had && !top && Array.prototype.filter.call(root.querySelectorAll("button, input, select, summary"), function (n) {
      return !n.disabled && same(n) === same(had);
    })[0];
    if (back) back.focus({ preventScroll: true });
    else if (had || top) land(root.querySelector(".qz-big"), top);
  }

  /* ---------- 做题与翻卡 ---------- */
  function recordQ(id, ok) {
    sync();
    var r = store.q[id] || { tries: 0, ok: 0 };
    r.tries++; if (ok) r.ok++; r.last = ok; r.at = Date.now();
    store.q[id] = r; save();
  }
  function explain(q) {
    var open = q.type === "open";
    var box = el("div", { class: "qz-explain" }, [
      el("p", { class: "qz-key", id: "qz-key" }, [el("b", { text: open ? T.reference : T.points }), said(open ? q.reference : q.explanation)])]);
    function part(head, kids) { box.appendChild(el("p", { class: "qz-part" }, [el("b", { text: head })].concat(kids))); }
    part(T.followup, [said(q.followup)]);
    if (q.standards) part(T.standards, [q.standards.join(T.sep) + " ", el("a", { href: "../hardware/reference/standards/", text: T.standardsLink })]);
    if (q.pages) {
      var links = [];
      q.pages.forEach(function (p, i) { if (i) links.push(T.semi); links.push(el("a", { href: pageUrl(p), text: DATA.pages[p] || p })); });
      part(T.readAgain, links);
    }
    // 标签上的 title 只有鼠标停上去才看得到，手机、键盘、读屏都碰不到，所以答完后在正文里再写一次
    var note = q.status === T.pending ? T.pendingTitle : q.status === T.checked ? T.checkedTitle : "";
    if (note) box.appendChild(el("p", { class: "qz-hint", text: q.status + T.colon + note }));
    if (DATA.issue) box.appendChild(el("p", { class: "qz-hint" }, [ // 新标签页打开，做到一半的这组题不会丢
      el("a", { href: DATA.issue + q.id, target: "_blank", rel: "noopener", text: T.report })]));
    return box;
  }
  // 复习模式下的打分按钮，按钮上写着下次什么时候再出现
  function ratingRow(id, ratings, after) {
    var at = new Date(), now = at.getTime(), pv = preview(id, at);
    var row = el("div", { class: "qz-rate" });
    ratings.forEach(function (g) {
      var when = span(pv[g].card.due.getTime() - now);
      row.appendChild(el("button", { "aria-label": T.rateAria(T.rating[g], when),
        onclick: function () { after(g, at); } }, [T.rating[g], el("small", { text: when })]));
    });
    return row;
  }
  function settle(id, rating, at) {
    var next = rate(id, rating, at);
    // 学习阶段的卡（十几分钟内又到期）本轮末尾再出一次
    if (session.mode === "review" && next.due.getTime() - Date.now() <= SOON) session.list.push(id);
  }
  function step() {
    session.i++;
    if (session.i < session.list.length) show(); else finish();
  }
  function advance(id, rating, at) { settle(id, rating, at); step(); }
  function show() {
    var id = session.list[session.i], it = ITEMS[id], total = session.list.length, review = session.mode === "review";
    session.seen++; swapped = Date.now();
    wipe();
    var tags = [];
    var card = el("section", { class: "qz-run" });
    var actions = el("div", { class: "qz-actions" });
    var quit = el("button", { class: "qz-quit", text: T.quit, onclick: finish });
    var en = it.data.lang === "en" ? "en" : null; // 英文题让读屏换成英文语音
    // 换题后焦点直接到题干，跳过了上面那行标签：第几题、单选还是多选，当成题干的说明念出来
    var stem = el("h2", { class: "qz-stem", id: "qz-stem", "aria-describedby": "qz-pos qz-kind", lang: en, text: it.kind === "c" ? it.data.front : it.data.stem });
    function put(n) { card.insertBefore(n, actions); return n; }
    // 问一句，下面一排按钮；这句话就是这排按钮的名字
    function ask(text, row) {
      put(el("p", { class: "qz-hint", id: "qz-ask", text: text }));
      row.setAttribute("role", "group"); row.setAttribute("aria-labelledby", "qz-ask");
      return put(row);
    }
    // 翻出来的答案：焦点放上去，读屏直接念要点那一段
    function reveal(box) { box.setAttribute("role", "group"); box.setAttribute("aria-labelledby", "qz-key"); land(put(box)); }

    if (it.kind === "c") {
      var c = it.data;
      tags.push(el("span", { id: "qz-kind", text: T.card + DATA.decks[c.deck] }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(stem);
      var flip = el("button", { class: "qz-main", text: T.reveal, onclick: function () {
        flip.remove();
        reveal(el("div", { class: "qz-back", id: "qz-key", lang: langOf(c.back), text: c.back }));
        ask(T.cardRate, ratingRow(id, [1, 2, 3, 4], function (g, at) { if (g > 1) session.ok++; advance(id, g, at); }));
      } });
      card.appendChild(el("p", { class: "qz-hint", text: T.cardHint }));
      actions.appendChild(flip);
    } else {
      var q = it.data;
      if (q.stem.indexOf(DATA.types[q.type]) === 0) stem.setAttribute("aria-describedby", "qz-pos"); // 开放题的题干自己就以「开放题：」开头，不念两遍
      tags.push(el("span", { text: DATA.dims[q.dim] }), el("span", { id: "qz-kind", text: DATA.types[q.type] }), el("span", { text: q.difficulty }));
      if (q.status === T.checked) tags.push(el("span", { title: T.checkedTitle, text: T.checked }));
      if (q.status === T.pending) tags.push(el("span", { class: "qz-warn", title: T.pendingTitle, text: T.pending }));
      tags.push(el("span", { text: q.id }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(stem);

      if (q.type === "open") {
        var show2 = el("button", { class: "qz-main", text: T.openReveal, onclick: function () {
          show2.remove();
          reveal(explain(q));
          ask(T.openRate, review
            ? ratingRow(id, [1, 2, 3, 4], function (g, at) { recordQ(id, g > 1); if (g > 1) session.ok++; advance(id, g, at); })
            : el("div", { class: "qz-rate" }, [[T.openYes, true], [T.openNo, false]].map(function (b) {
              return el("button", { text: b[0], onclick: function () { recordQ(id, b[1]); if (b[1]) session.ok++; advance(id, b[1] ? 3 : 1); } });
            })));
        } });
        card.appendChild(el("p", { class: "qz-hint", text: T.openHint }));
        actions.appendChild(show2);
      } else {
        var chosen = [], btns = {}, done = false;
        var submit = el("button", { class: "qz-main", text: T.submit, disabled: true });
        var opts = el("div", { class: "qz-opts", role: "group", "aria-labelledby": "qz-stem" });
        var result = el("div", { role: "status" }); // 先空着放好，后面加进去的字读屏才会念
        var grade = function () {
          if (done) return; done = true;
          var ok = chosen.slice().sort().join() === q.answer.slice().sort().join();
          Object.keys(btns).forEach(function (k) {
            btns[k].disabled = true;
            // 对错不只靠颜色，也写出来；英文题的按钮标着英文，这几个字要标回页面的语言
            function mark(c, t) { btns[k].classList.add(c); btns[k].appendChild(el("em", { lang: en ? document.documentElement.lang : null, text: t })); }
            if (q.answer.indexOf(k) >= 0) mark("qz-right", T.isRight);
            else if (chosen.indexOf(k) >= 0) mark("qz-wrong", T.isWrong);
          });
          recordQ(id, ok);
          if (ok) session.ok++;
          submit.remove();
          result.appendChild(el("p", { class: "qz-verdict " + (ok ? "ok" : "bad"), text: (ok ? T.right : T.wrong) + T.answer + q.answer.join(T.sep) }));
          put(explain(q));
          if (review && ok) {
            // 焦点放在整排上，不放在某个按钮上：按住回车也不会误打分
            land(ask(T.rateRight, ratingRow(id, [2, 3, 4], function (g, at) { advance(id, g, at); })));
          } else {
            settle(id, ok ? 3 : 1); // 现在就打分：接着点「结束」或关掉页面也算数
            var next = el("button", { class: "qz-main", text: session.i + 1 < session.list.length ? T.next : T.results,
              onclick: step });
            actions.appendChild(next); next.focus(); swapped = Date.now();
          }
        };
        submit.addEventListener("click", grade);
        Object.keys(q.options).forEach(function (k) {
          var b = el("button", { class: "qz-opt", type: "button", lang: en, "aria-pressed": q.type === "multi" ? "false" : null,
            onclick: function () {
            if (done) return;
            if (q.type === "single") { chosen = [k]; b.classList.add("qz-picked"); grade(); return; }
            var at = chosen.indexOf(k);
            if (at >= 0) { chosen.splice(at, 1); b.classList.remove("qz-picked"); } else { chosen.push(k); b.classList.add("qz-picked"); }
            b.setAttribute("aria-pressed", String(at < 0));
            if (chosen.length) submit.removeAttribute("disabled"); else submit.setAttribute("disabled", "");
          } }, [el("b", {}, [k, el("i", { text: ". " })]), el("span", { text: q.options[k] })]);
          btns[k] = b; opts.appendChild(b);
        });
        card.appendChild(opts); card.appendChild(result);
        if (q.type === "multi") actions.appendChild(submit);
      }
    }
    card.appendChild(actions);
    root.appendChild(el("div", { class: "qz-bar" }, [name(), el("span", { class: "qz-pos", id: "qz-pos", text: (session.i + 1) + " / " + total }), quit,
      el("div", { class: "qz-progress", role: "progressbar", "aria-label": T.progress, "aria-valuemin": 0, "aria-valuemax": total,
        "aria-valuenow": session.i, "aria-valuetext": T.progressText(session.i, total) }, [el("i", { style: "width:" + (100 * session.i / total) + "%" })])]));
    root.appendChild(card);
    land(stem, true);
  }
  function finish() {
    var s = session; swapped = Date.now();
    wipe();
    var review = s.mode === "review", more = !review && s.again && s.again().length; // 只练错题、只练没做过的，可能已经没有下一组了
    var home10 = el("button", { class: !more ? "qz-main" : "qz-btn", text: T.back, onclick: function () { home(true); } });
    root.appendChild(el("section", { class: "qz-today qz-done" }, [
      art(0), name(), el("h2", { class: "qz-big", text: review ? T.endReview : T.endPractice }),
      el("p", { class: "qz-lead", text: T.summary(s.seen, s.ok) + (review ? T.afterReview : T.afterPractice) }),
      el("div", { class: "qz-actions" }, [more ? el("button", { class: "qz-main", text: T.nextSet, onclick: function () { practise(s.again); } }) : null, home10])
    ]));
    land(root.querySelector(".qz-big"), true);
  }

  // 双击的第二下会落在刚换上来的内容上（比如下一题的选项），刚换完 0.3 秒内的点击不算
  root.addEventListener("click", function (e) {
    if (Math.abs(Date.now() - swapped) < 300) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  // 首页开着过了一夜，或在别的标签页做过题：切回来时重画
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && DATA && !session && (sync() || homeState() !== shown)) home();
  });

  // 两个窗口并排开着，不会有「切回来」这一下：别的窗口一写记录就重画
  window.addEventListener("storage", function (e) { if ((!e.key || e.key === KEY) && DATA && !session && sync()) home(); });

  Promise.all([
    fetch(root.getAttribute("data-src")).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }),
    loadScript(root.getAttribute("data-fsrs"))
  ]).then(function (res) {
    DATA = res[0];
    F = window.FSRS;
    scheduler = F.fsrs(F.generatorParameters({ enable_fuzz: true }));
    DATA.questions.forEach(function (q) { ITEMS[q.id] = { kind: "q", data: q }; });
    (DATA.cards || []).forEach(function (c) { ITEMS[c.id] = { kind: "c", data: c }; });
    home();
  }).catch(function () {
    root.innerHTML = "";
    if (title) root.appendChild(title);
    root.appendChild(el("p", { class: "qz-unsaved", role: "alert" }, [T.failed[0], el("a", { href: "all/", text: T.failed[1] }), T.failed[2]]));
  });
})();
