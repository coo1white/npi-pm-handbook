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
      radar: "各维度最近一次答对率雷达图",
      radarDim: function (d) { return DATA.dims[d].replace("扩展：", ""); },
      mastery: "我的掌握度",
      masteryText: function (done, total, ok, wrong) { return "题库做过 " + done + " / " + total + " 题，最近一次答对 " + ok + " 题，错题本 " + wrong + " 题。"; },
      dim: "维度", thDone: "做过 / 总数", thOk: "最近一次答对",
      review: "今日复习", newPerDayAria: "每天新卡数", newPerDay: "每天新卡", scope: "范围", scopes: { q: "题库", c: "自测卡" },
      todo: function (due, fresh) { return "今天要复习 " + due + " 张到期的，学 " + fresh + " 张新的。"; },
      doneToday: "今天的任务完成了。想多学点，可以把每天新卡数调高。", doneAll: "全部内容都学过了，等到期再来。",
      streak: function (n) { return "已连续学习 " + n + " 天"; }, dayOne: "今天开始第一天",
      left: function (n) { return "未学过的还有 " + n + " 张"; },
      startReview: "开始复习", fsrs: "复习时间由 FSRS 间隔重复算法安排：记得牢的隔得久，容易忘的很快再出现。每天花 10 分钟就够。",
      practice: "自选练习", level: "难度", type: "题型", mode: "方式",
      modes: { rand10: "随机 10 题", all: "全部（乱序）", fresh: "只做没做过的", wrong: "只做错题本" },
      startPractice: "开始练习", count: function (n) { return "这组共 " + n + " 题。"; }, empty: "这个范围里没有题，换个条件试试。",
      records: "我的记录", recordsText: "记录只存在这个浏览器里。换手机或电脑前，先导出，再到新设备上导入。",
      exportBtn: "导出记录", importBtn: "导入记录", clearBtn: "清空记录",
      importAsk: "用这个文件替换本浏览器里的记录？", importBad: "这个文件不是本站导出的做题记录。",
      clearAsk: "清空本浏览器里的全部做题和复习记录？此操作无法撤销。",
      unsaved: "浏览器没能保存做题记录（可能是存储空间满了，或禁用了本站的存储），关掉这一页就会丢。离开前请在首页「导出记录」。",
      right: "答对了。", wrong: "不对。", answer: "答案：", points: "要点：", reference: "参考答案要点：", followup: "面试官追问：",
      standards: "相关标准：", standardsLink: "（标准速查）", readAgain: "回去读：", report: "题目有错？提 issue，题号已填好（新标签页）",
      quit: "结束", card: "自测卡 · ", reveal: "显示答案", cardHint: "先在心里（最好出声）答一遍，再翻面。", cardRate: "对照答案，你刚才答得怎么样？",
      pending: "待校验", pendingTitle: "AI 出题或改写，还没有独立核对过",
      checked: "AI 已核对", checkedTitle: "新题，另一个 AI 独立核对过，还没有从业者看过",
      openReveal: "显示参考答案", openHint: "先自己说一遍（最好出声），再看参考答案。", openRate: "对照参考答案，你能讲到这些要点吗？",
      openYes: "能讲到", openNo: "还讲不到",
      submit: "提交", rateRight: "答对了。这道题对你来说有多难？", next: "下一题", results: "看结果",
      endReview: "今天的复习先到这里", endPractice: "这一组做完了",
      summary: function (seen, ok) { return "看了 " + seen + " 次，答对或记得 " + ok + " 次。"; },
      afterReview: "下次复习的时间已经排好，明天再来。", afterPractice: "错的题进了错题本，也会出现在今日复习里。", back: "回到首页",
      failed: ["加载失败。可以刷新重试，或去 ", "全部题目", " 页直接看。"]
    },
    en: {
      rating: { 1: "Again", 2: "Hard", 3: "Good", 4: "Easy" },
      rateAria: function (rating, when) { return rating + ", comes back in " + when; },
      progress: "Progress in this set", progressText: function (i, total) { return i + " of " + total + " done"; },
      minutes: function (n) { return n + " min"; }, hours: function (n) { return n1(n, "hour", "hours"); },
      days: function (n) { return n1(n, "day", "days"); }, months: function (n) { return n1(n, "month", "months"); },
      sep: ", ", semi: "; ", colon: ": ",
      radar: "Radar chart: share of questions you got right last time, by topic",
      radarDim: function (d) { return DATA.short[d]; },
      mastery: "My progress",
      masteryText: function (done, total, ok, wrong) {
        return "Questions tried: " + done + " of " + total + ". Right last time: " + ok + ". On your mistake list: " + wrong + ".";
      },
      dim: "Topic", thDone: "Tried / total", thOk: "Right last time",
      review: "Today's review", newPerDayAria: "New cards per day", newPerDay: "New cards per day", scope: "Include", scopes: { q: "Questions", c: "Flashcards" },
      todo: function (due, fresh) { return "Today: " + n1(due, "card", "cards") + " to review and " + n1(fresh, "new card", "new cards") + " to learn."; },
      doneToday: "You are done for today. To learn more, raise the number of new cards per day.",
      doneAll: "You have been through everything. Come back when cards are due.",
      streak: function (n) { return n1(n, "day", "days") + " in a row"; }, dayOne: "Today is day one",
      left: function (n) { return "Not learned yet: " + n1(n, "card", "cards"); },
      startReview: "Start review",
      fsrs: "The FSRS spaced-repetition algorithm sets the review dates: what you remember well comes back later, what you forget comes back soon. 10 minutes a day is enough.",
      practice: "Practice by topic", level: "Level", type: "Question type", mode: "Which questions",
      modes: { rand10: "10 at random", all: "All (shuffled)", fresh: "Only ones I have not tried", wrong: "Only my mistakes" },
      startPractice: "Start practice", count: function (n) { return n1(n, "question", "questions") + " in this set."; },
      empty: "No questions match. Try other filters.",
      records: "My records", recordsText: "Your records are stored only in this browser. Before you change phone or computer, export them here and import them on the new device.",
      exportBtn: "Export records", importBtn: "Import records", clearBtn: "Clear records",
      importAsk: "Replace the records in this browser with this file?", importBad: "This file was not exported from this site's quiz.",
      clearAsk: "Clear all quiz and review records in this browser? This cannot be undone.",
      unsaved: "The browser could not save your records (storage may be full, or turned off for this site). They will be lost when you close this page. Before you leave, use \"Export records\" on the quiz home page.",
      right: "Correct. ", wrong: "Not correct. ", answer: "Answer: ", points: "Key points: ", reference: "Model answer (key points): ", followup: "Interviewer follow-up: ",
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
      afterPractice: "Questions you got wrong are on your mistake list and will also come up in today's review.", back: "Back to quiz home",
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
  function replace(s) { sync(); store = s; save(); home(); say(".qz-stats p"); }
  function save() {
    var text = JSON.stringify(store);
    try { localStorage.setItem(KEY, text); raw = text; unsaved = false; } catch (e) { unsaved = true; }
    notice();
  }
  // 没存上就在页面顶部提示，存上了就撤掉
  function notice() {
    var old = root.querySelector(".qz-unsaved");
    if (old && !unsaved) old.remove();
    if (!old && unsaved) root.insertBefore(el("p", { class: "qz-panel qz-verdict bad qz-unsaved", role: "alert",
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

  /* ---------- 统计与雷达图 ---------- */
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
  function radar(stats) {
    var dims = Object.keys(DATA.dims), n = dims.length, cx = 230, cy = 150, R = 95;
    var svg = '<svg viewBox="0 0 460 300" role="img" aria-label="' + T.radar + '" aria-describedby="qz-dims">';
    function pt(i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      svg += '<polygon class="qz-radar-grid" points="' + dims.map(function (_, i) { return pt(i, R * f).join(","); }).join(" ") + '"/>';
    });
    dims.forEach(function (d, i) {
      var p = pt(i, R), l = pt(i, R + 22), st = stats[d];
      svg += '<line class="qz-radar-grid" x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '"/>';
      var anchor = Math.abs(l[0] - cx) < 5 ? "middle" : (l[0] > cx ? "start" : "end");
      var pct = st.done ? Math.round(100 * st.ok / st.done) + "%" : "–";
      svg += '<text class="qz-radar-label" x="' + l[0] + '" y="' + l[1] + '" text-anchor="' + anchor + '" dominant-baseline="middle">' +
        T.radarDim(d) + " " + pct + "</text>";
    });
    svg += '<polygon class="qz-radar-shape" points="' + dims.map(function (d, i) {
      var st = stats[d]; return pt(i, R * (st.done ? st.ok / st.done : 0)).join(",");
    }).join(" ") + '"/>';
    return svg + "</svg>";
  }
  function dashboard() {
    var stats = dimStats(), done = 0, ok = 0;
    Object.keys(stats).forEach(function (d) { done += stats[d].done; ok += stats[d].ok; });
    var fig = el("div"); fig.innerHTML = radar(stats);
    var rows = Object.keys(stats).map(function (d) {
      var s = stats[d];
      return el("tr", {}, [el("td", { text: DATA.dims[d] }), el("td", { text: s.done + " / " + s.total }),
        el("td", { text: s.done ? Math.round(100 * s.ok / s.done) + "%" : "–" })]);
    });
    return el("div", { class: "qz-panel" }, [
      el("h2", { text: T.mastery }),
      el("div", { class: "qz-dash" }, [fig, el("div", { class: "qz-stats" }, [
        el("p", { text: T.masteryText(done, DATA.questions.length, ok, wrongIds().length) }),
        el("table", { id: "qz-dims" }, [
          el("thead", {}, [el("tr", {}, [el("th", { text: T.dim }), el("th", { text: T.thDone }), el("th", { text: T.thOk })])]),
          el("tbody", {}, rows)])
      ])])
    ]);
  }

  /* ---------- 首页 ---------- */
  function checks(name, map, on) {
    return Object.keys(map).map(function (k) {
      return el("label", {}, [el("input", { type: "checkbox", name: name, value: k, checked: on ? on.indexOf(k) >= 0 : true }), " " + map[k]]);
    });
  }
  // 一行条件：标题就是这组选项的名字，读屏进到哪一组都会先念
  function group(title, name, kids, role) {
    return el("div", { class: "qz-row", role: role || "group", "aria-labelledby": "qz-l-" + name }, [el("b", { id: "qz-l-" + name, text: title })].concat(kids));
  }
  function picked(form, name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }

  function reviewPanel() {
    var rq = reviewQueue(), n = rq.due.length + rq.fresh.length, st = streak();
    var sel = el("select", { "aria-label": T.newPerDayAria, onchange: function () { sync(); store.settings.newPerDay = +sel.value; save(); home(); say(".qz-big"); } },
      NEW_PER_DAY.map(function (v) { return el("option", { value: v, selected: v === store.settings.newPerDay, text: v }); }));
    var scope = el("span", { role: "group", "aria-labelledby": "qz-l-scope" }, checks("scope", T.scopes, store.settings.scope));
    scope.addEventListener("change", function () {
      var v = Array.prototype.map.call(scope.querySelectorAll("input:checked"), function (i) { return i.value; });
      if (!v.length) { home(); return; }
      sync(); store.settings.scope = v; save(); home(); say(".qz-big");
    });
    var msg = n
      ? T.todo(rq.due.length, rq.fresh.length)
      : (rq.freshLeft ? T.doneToday : T.doneAll);
    return el("div", { class: "qz-panel qz-review" }, [
      el("h2", { text: T.review }),
      el("p", { class: "qz-big", text: msg }),
      el("p", { class: "qz-meta" }, [
        el("span", { text: st ? T.streak(st) : T.dayOne }),
        el("span", { text: T.left(rq.freshLeft) })
      ]),
      el("div", { class: "qz-row" }, [el("b", { id: "qz-l-scope", text: T.scope }), scope, el("b", { text: T.newPerDay }), sel]),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-primary", disabled: !n, text: T.startReview, onclick: function () {
        sync(); rq = reviewQueue(); // 首页可能是昨天画的
        var list = rq.due.concat(rq.fresh);
        if (!list.length) { home(); return; }
        session = { mode: "review", list: list, i: 0, ok: 0, seen: 0 }; show();
      } })]),
      el("p", { class: "qz-hint", text: T.fsrs })
    ]);
  }

  // old：重画前的表单，选好的条件照搬过来
  function practicePanel(old) {
    var levels = {}; DATA.levels.forEach(function (l) { levels[l] = l; });
    var modes = T.modes;
    var form = el("form", { class: "qz-panel" }, [
      el("h2", { text: T.practice }),
      group(T.dim, "dim", checks("dim", DATA.dims)),
      group(T.level, "lvl", checks("lvl", levels)),
      group(T.type, "type", checks("type", DATA.types)),
      group(T.mode, "mode", Object.keys(modes).map(function (k) {
        return el("label", {}, [el("input", { type: "radio", name: "mode", value: k, checked: k === "rand10" }), " " + modes[k]]);
      }), "radiogroup"),
      el("p", { class: "qz-count", role: "status" }),
      el("div", { class: "qz-actions" }, [el("button", { type: "submit", text: T.startPractice })])
    ]);
    var was = old && old.querySelectorAll("input");
    if (was) Array.prototype.forEach.call(form.querySelectorAll("input"), function (i, n) { i.checked = was[n].checked; });
    function pool() {
      var dims = picked(form, "dim"), lv = picked(form, "lvl"), ty = picked(form, "type"), mode = picked(form, "mode")[0];
      var wrong = wrongIds();
      var list = DATA.questions.filter(function (q) {
        if (dims.indexOf(q.dim) < 0 || lv.indexOf(q.difficulty) < 0 || ty.indexOf(q.type) < 0) return false;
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
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var list = pool();
      if (list.length) { session = { mode: "practice", list: list, i: 0, ok: 0, seen: 0 }; show(); }
    });
    update();
    return form;
  }

  function dataPanel() {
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
    return el("div", { class: "qz-panel" }, [
      el("h2", { text: T.records }),
      el("p", { text: T.recordsText }),
      el("div", { class: "qz-actions" }, [
        el("button", { text: T.exportBtn, onclick: function () {
          sync();
          var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(store)], { type: "application/json" })),
            download: "npi-pm-handbook-progress-" + today() + ".json" });
          document.body.appendChild(a); a.click(); a.remove();
        } }),
        el("button", { text: T.importBtn, onclick: function () { file.click(); } }),
        el("button", { text: T.clearBtn, onclick: function () {
          if (window.confirm(T.clearAsk)) replace(blank());
        } }),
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
  function same(n) { return n.tagName + (n.name || "") + (n.tagName === "BUTTON" ? n.textContent : n.tagName === "INPUT" ? n.value : ""); }
  // top：从结束页回来，焦点放到首页开头。其他时候是重画（改了设置、切回来），焦点还给原来那个控件
  function home(top) {
    var form = root.querySelector("form"), had = document.activeElement;
    if (!root.contains(had)) had = null;
    session = null;
    sync(); shown = homeState();
    wipe();
    root.appendChild(reviewPanel());
    root.appendChild(dashboard());
    root.appendChild(practicePanel(form));
    root.appendChild(dataPanel());
    var back = had && !top && Array.prototype.filter.call(root.querySelectorAll("button, input, select"), function (n) {
      return !n.disabled && same(n) === same(had);
    })[0];
    if (back) back.focus({ preventScroll: true });
    else if (had || top) land(root.querySelector("h2"), top);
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
      el("p", { id: "qz-key" }, [el("b", { text: open ? T.reference : T.points }), said(open ? q.reference : q.explanation)])]);
    box.appendChild(el("p", {}, [el("b", { text: T.followup }), said(q.followup)]));
    if (q.standards) box.appendChild(el("p", {}, [el("b", { text: T.standards }), q.standards.join(T.sep) + " ",
      el("a", { href: "../hardware/reference/standards/", text: T.standardsLink })]));
    var links = el("p", {}, [el("b", { text: T.readAgain })]);
    (q.pages || []).forEach(function (p, i) {
      if (i) links.appendChild(document.createTextNode(T.semi));
      links.appendChild(el("a", { href: pageUrl(p), text: DATA.pages[p] || p }));
    });
    if (q.pages) box.appendChild(links);
    // 标签上的 title 只有鼠标停上去才看得到，手机、键盘、读屏都碰不到，所以答完后在正文里再写一次
    var note = q.status === T.pending ? T.pendingTitle : q.status === T.checked ? T.checkedTitle : "";
    if (note) box.appendChild(el("p", { class: "qz-hint", text: q.status + T.colon + note }));
    if (DATA.issue) box.appendChild(el("p", {}, [ // 新标签页打开，做到一半的这组题不会丢
      el("a", { href: DATA.issue + q.id, target: "_blank", rel: "noopener", text: T.report })]));
    return box;
  }
  // 复习模式下的打分按钮，按钮上写着下次什么时候再出现
  function ratingRow(id, ratings, after) {
    var at = new Date(), now = at.getTime(), pv = preview(id, at);
    var row = el("div", { class: "qz-actions qz-rate" });
    ratings.forEach(function (g) {
      var when = span(pv[g].card.due.getTime() - now);
      row.appendChild(el("button", { class: g === 3 ? "qz-primary" : null, "aria-label": T.rateAria(T.rating[g], when),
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
    var tags = [el("span", { id: "qz-pos", text: (session.i + 1) + " / " + total })];
    var card = el("div", { class: "qz-panel" });
    var actions = el("div", { class: "qz-actions" });
    var quit = el("button", { text: T.quit, onclick: finish });
    var en = it.data.lang === "en" ? "en" : null; // 英文题让读屏换成英文语音
    // 换题后焦点直接到题干，跳过了上面那行标签：第几题、单选还是多选，当成题干的说明念出来
    var stem = el("div", { class: "qz-stem", id: "qz-stem", role: "heading", "aria-level": 2, "aria-describedby": "qz-pos qz-kind", lang: en, text: it.kind === "c" ? it.data.front : it.data.stem });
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
      tags.push(el("span", { class: "qz-tag", id: "qz-kind", text: T.card + DATA.decks[c.deck] }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(stem);
      var flip = el("button", { class: "qz-primary", text: T.reveal, onclick: function () {
        flip.remove();
        reveal(el("div", { class: "qz-back", id: "qz-key", lang: langOf(c.back), text: c.back }));
        ask(T.cardRate, ratingRow(id, [1, 2, 3, 4], function (g, at) { if (g > 1) session.ok++; advance(id, g, at); }));
      } });
      card.appendChild(el("p", { class: "qz-hint", text: T.cardHint }));
      actions.appendChild(flip);
    } else {
      var q = it.data;
      if (q.stem.indexOf(DATA.types[q.type]) === 0) stem.setAttribute("aria-describedby", "qz-pos"); // 开放题的题干自己就以「开放题：」开头，不念两遍
      tags.push(el("span", { class: "qz-tag", text: DATA.dims[q.dim] }), el("span", { class: "qz-tag", id: "qz-kind", text: DATA.types[q.type] }),
        el("span", { class: "qz-tag", text: q.difficulty }));
      if (q.status === T.checked) tags.push(el("span", { class: "qz-tag", title: T.checkedTitle, text: T.checked }));
      if (q.status === T.pending) tags.push(el("span", { class: "qz-tag qz-warn", title: T.pendingTitle, text: T.pending }));
      tags.push(el("span", { text: q.id }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(stem);

      if (q.type === "open") {
        var show2 = el("button", { class: "qz-primary", text: T.openReveal, onclick: function () {
          show2.remove();
          reveal(explain(q));
          ask(T.openRate, review
            ? ratingRow(id, [1, 2, 3, 4], function (g, at) { recordQ(id, g > 1); if (g > 1) session.ok++; advance(id, g, at); })
            : el("div", { class: "qz-actions" }, [[T.openYes, true], [T.openNo, false]].map(function (b) {
              return el("button", { text: b[0], onclick: function () { recordQ(id, b[1]); if (b[1]) session.ok++; advance(id, b[1] ? 3 : 1); } });
            })));
        } });
        card.appendChild(el("p", { class: "qz-hint", text: T.openHint }));
        actions.appendChild(show2);
      } else {
        var chosen = [], btns = {}, done = false;
        var submit = el("button", { class: "qz-primary", text: T.submit, disabled: true });
        var opts = el("div", { role: "group", "aria-labelledby": "qz-stem" });
        var result = el("div", { class: "qz-explain", role: "status" }); // 先空着放好，后面加进去的字读屏才会念
        var grade = function () {
          if (done) return; done = true;
          var ok = chosen.slice().sort().join() === q.answer.slice().sort().join();
          Object.keys(btns).forEach(function (k) {
            btns[k].disabled = true;
            if (q.answer.indexOf(k) >= 0) btns[k].classList.add("qz-right");
            else if (chosen.indexOf(k) >= 0) btns[k].classList.add("qz-wrong");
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
            var next = el("button", { class: "qz-primary", text: session.i + 1 < session.list.length ? T.next : T.results,
              onclick: step });
            actions.insertBefore(next, quit); next.focus(); swapped = Date.now();
          }
        };
        submit.addEventListener("click", grade);
        Object.keys(q.options).forEach(function (k) {
          var b = el("button", { class: "qz-opt", type: "button", lang: en, "aria-pressed": q.type === "multi" ? "false" : null,
            text: k + ". " + q.options[k], onclick: function () {
            if (done) return;
            if (q.type === "single") { chosen = [k]; b.classList.add("qz-picked"); grade(); return; }
            var at = chosen.indexOf(k);
            if (at >= 0) { chosen.splice(at, 1); b.classList.remove("qz-picked"); } else { chosen.push(k); b.classList.add("qz-picked"); }
            b.setAttribute("aria-pressed", String(at < 0));
            if (chosen.length) submit.removeAttribute("disabled"); else submit.setAttribute("disabled", "");
          } });
          btns[k] = b; opts.appendChild(b);
        });
        card.appendChild(opts); card.appendChild(result);
        if (q.type === "multi") actions.appendChild(submit);
      }
    }
    actions.appendChild(quit);
    card.appendChild(actions);
    root.appendChild(el("div", { class: "qz-progress", role: "progressbar", "aria-label": T.progress, "aria-valuemin": 0, "aria-valuemax": total,
      "aria-valuenow": session.i, "aria-valuetext": T.progressText(session.i, total) }, [el("i", { style: "width:" + (100 * session.i / total) + "%" })]));
    root.appendChild(card);
    land(stem, true);
  }
  function finish() {
    var s = session; swapped = Date.now();
    wipe();
    root.appendChild(el("div", { class: "qz-panel" }, [
      el("h2", { text: s.mode === "review" ? T.endReview : T.endPractice }),
      el("p", { text: T.summary(s.seen, s.ok) +
        (s.mode === "review" ? T.afterReview : T.afterPractice) }),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-primary", text: T.back, onclick: function () { home(true); } })])
    ]));
    land(root.querySelector("h2"), true);
  }

  // 双击的第二下会落在刚换上来的内容上（比如下一题的选项），刚换完 0.3 秒内的点击不算
  root.addEventListener("click", function (e) {
    if (Math.abs(Date.now() - swapped) < 300) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  // 首页开着过了一夜，或在别的标签页做过题：切回来时重画
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && DATA && !session && (sync() || homeState() !== shown)) home();
  });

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
    root.appendChild(el("p", { role: "alert" }, [T.failed[0], el("a", { href: "all/", text: T.failed[1] }), T.failed[2]]));
  });
})();
