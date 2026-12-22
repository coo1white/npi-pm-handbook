/* 在线做题与复习：纯前端，无后端、无登录，记录只存在本浏览器的 localStorage。
   数据：构建时由 questions/*.yml 和 docs/practice/decks/*.tsv 生成的 quiz/questions.json。
   复习排程：开源的 FSRS 算法（ts-fsrs，MIT），只在本页按需加载。 */
(function () {
  "use strict";
  var root = document.getElementById("quiz-app");
  if (!root) return;

  var KEY = "npi-pm-handbook:quiz:v1";
  var RATING_LABEL = { 1: "重来", 2: "困难", 3: "良好", 4: "简单" };
  var NEW_PER_DAY = [5, 10, 20, 30, 50];
  var SOON = 20 * 60000; // 学习阶段的卡：这段时间内又到期，就算这一轮的
  var DATA = null, F = null, scheduler = null, ITEMS = {};
  var raw = null, unsaved = false; // raw：上次读到或写进存储的原文；unsaved：最近一次没存进去
  var store = load();
  var session = null, shown = "", swapped = 0; // shown：首页画出来时的状态；swapped：上次换题的时刻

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
    var now, mine = unsaved ? store : null, base = mine && parse(raw);
    try { now = localStorage.getItem(KEY); } catch (e) { return false; }
    if (now === raw) return false;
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
  function replace(s) { sync(); store = s; save(); home(); }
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
      text: "浏览器没能保存做题记录（可能是存储空间满了，或禁用了本站的存储），关掉这一页就会丢。离开前请在首页「导出记录」。" }), root.firstChild);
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
    if (m < 60) return m + " 分钟";
    var h = Math.round(m / 60);
    if (h < 24) return h + " 小时";
    var d = Math.round(h / 24);
    if (d < 31) return d + " 天";
    return (Math.round(d / 3) / 10) + " 个月";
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
    var svg = '<svg viewBox="0 0 460 300" role="img" aria-label="各维度最近一次答对率雷达图" aria-describedby="qz-dims">';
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
        DATA.dims[d].replace("扩展：", "") + " " + pct + "</text>";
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
      el("h2", { text: "我的掌握度" }),
      el("div", { class: "qz-dash" }, [fig, el("div", { class: "qz-stats" }, [
        el("p", { text: "题库做过 " + done + " / " + DATA.questions.length + " 题，最近一次答对 " + ok + " 题，错题本 " + wrongIds().length + " 题。" }),
        el("table", { id: "qz-dims" }, [
          el("thead", {}, [el("tr", {}, [el("th", { text: "维度" }), el("th", { text: "做过 / 总数" }), el("th", { text: "最近一次答对" })])]),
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
    var sel = el("select", { "aria-label": "每天新卡数", onchange: function () { sync(); store.settings.newPerDay = +sel.value; save(); home(); } },
      NEW_PER_DAY.map(function (v) { return el("option", { value: v, selected: v === store.settings.newPerDay, text: v }); }));
    var scope = el("span", { role: "group", "aria-labelledby": "qz-l-scope" }, checks("scope", { q: "题库", c: "自测卡" }, store.settings.scope));
    scope.addEventListener("change", function () {
      var v = Array.prototype.map.call(scope.querySelectorAll("input:checked"), function (i) { return i.value; });
      if (!v.length) { home(); return; }
      sync(); store.settings.scope = v; save(); home();
    });
    var msg = n
      ? "今天要复习 " + rq.due.length + " 张到期的，学 " + rq.fresh.length + " 张新的。"
      : (rq.freshLeft ? "今天的任务完成了。想多学点，可以把每天新卡数调高。" : "全部内容都学过了，等到期再来。");
    return el("div", { class: "qz-panel qz-review" }, [
      el("h2", { text: "今日复习" }),
      el("p", { class: "qz-big", text: msg }),
      el("p", { class: "qz-meta" }, [
        el("span", { text: st ? "已连续学习 " + st + " 天" : "今天开始第一天" }),
        el("span", { text: "未学过的还有 " + rq.freshLeft + " 张" })
      ]),
      el("div", { class: "qz-row" }, [el("b", { id: "qz-l-scope", text: "范围" }), scope, el("b", { text: "每天新卡" }), sel]),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-primary", disabled: !n, text: "开始复习", onclick: function () {
        sync(); rq = reviewQueue(); // 首页可能是昨天画的
        var list = rq.due.concat(rq.fresh);
        if (!list.length) { home(); return; }
        session = { mode: "review", list: list, i: 0, ok: 0, seen: 0 }; show();
      } })]),
      el("p", { class: "qz-hint", text: "复习时间由 FSRS 间隔重复算法安排：记得牢的隔得久，容易忘的很快再出现。每天花 10 分钟就够。" })
    ]);
  }

  // old：重画前的表单，选好的条件照搬过来
  function practicePanel(old) {
    var levels = {}; DATA.levels.forEach(function (l) { levels[l] = l; });
    var modes = { rand10: "随机 10 题", all: "全部（乱序）", fresh: "只做没做过的", wrong: "只做错题本" };
    var form = el("form", { class: "qz-panel" }, [
      el("h2", { text: "自选练习" }),
      group("维度", "dim", checks("dim", DATA.dims)),
      group("难度", "lvl", checks("lvl", levels)),
      group("题型", "type", checks("type", DATA.types)),
      group("方式", "mode", Object.keys(modes).map(function (k) {
        return el("label", {}, [el("input", { type: "radio", name: "mode", value: k, checked: k === "rand10" }), " " + modes[k]]);
      }), "radiogroup"),
      el("p", { class: "qz-count", role: "status" }),
      el("div", { class: "qz-actions" }, [el("button", { type: "submit", text: "开始练习" })])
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
      form.querySelector(".qz-count").textContent = n ? "这组共 " + n + " 题。" : "这个范围里没有题，换个条件试试。";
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
        if (window.confirm("用这个文件替换本浏览器里的记录？")) replace(tidy(s));
      }).catch(function () { window.alert("这个文件不是本站导出的做题记录。"); });
    } });
    return el("div", { class: "qz-panel" }, [
      el("h2", { text: "我的记录" }),
      el("p", { text: "记录只存在这个浏览器里。换手机或电脑前，先导出，再到新设备上导入。" }),
      el("div", { class: "qz-actions" }, [
        el("button", { text: "导出记录", onclick: function () {
          sync();
          var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(store)], { type: "application/json" })),
            download: "npi-pm-handbook-progress-" + today() + ".json" });
          document.body.appendChild(a); a.click(); a.remove();
        } }),
        el("button", { text: "导入记录", onclick: function () { file.click(); } }),
        el("button", { text: "清空记录", onclick: function () {
          if (window.confirm("清空本浏览器里的全部做题和复习记录？此操作无法撤销。")) replace(blank());
        } }),
        file
      ])
    ]);
  }

  function wipe() {
    var keep = root.querySelector(".qz-unsaved"); // 它总在最前面；留着不重建，读屏就不会每题都念一遍
    while (root.lastChild !== keep) root.lastChild.remove();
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
      el("p", { id: "qz-key" }, [el("b", { text: open ? "参考答案要点：" : "要点：" }), open ? q.reference : q.explanation])]);
    box.appendChild(el("p", {}, [el("b", { text: "面试官追问：" }), q.followup]));
    if (q.standards) box.appendChild(el("p", {}, [el("b", { text: "相关标准：" }), q.standards.join("、") + " ",
      el("a", { href: "../hardware/reference/standards/", text: "（标准速查）" })]));
    var links = el("p", {}, [el("b", { text: "回去读：" })]);
    q.pages.forEach(function (p, i) {
      if (i) links.appendChild(document.createTextNode("；"));
      links.appendChild(el("a", { href: pageUrl(p), text: DATA.pages[p] || p }));
    });
    box.appendChild(links);
    if (DATA.issue) box.appendChild(el("p", {}, [ // 新标签页打开，做到一半的这组题不会丢
      el("a", { href: DATA.issue + q.id, target: "_blank", rel: "noopener", text: "题目有错？提 issue，题号已填好（新标签页）" })]));
    return box;
  }
  // 复习模式下的打分按钮，按钮上写着下次什么时候再出现
  function ratingRow(id, ratings, after) {
    var at = new Date(), now = at.getTime(), pv = preview(id, at);
    var row = el("div", { class: "qz-actions qz-rate" });
    ratings.forEach(function (g) {
      var when = span(pv[g].card.due.getTime() - now);
      row.appendChild(el("button", { class: g === 3 ? "qz-primary" : null, "aria-label": RATING_LABEL[g] + "，" + when + "后再出现",
        onclick: function () { after(g, at); } }, [RATING_LABEL[g], el("small", { text: when })]));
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
    var tags = [el("span", { text: (session.i + 1) + " / " + total })];
    var card = el("div", { class: "qz-panel" });
    var actions = el("div", { class: "qz-actions" });
    var quit = el("button", { text: "结束", onclick: finish });
    var en = it.data.lang === "en" ? "en" : null; // 英文题让读屏换成英文语音
    var stem = el("div", { class: "qz-stem", id: "qz-stem", role: "heading", "aria-level": 2, lang: en, text: it.kind === "c" ? it.data.front : it.data.stem });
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
      tags.push(el("span", { class: "qz-tag", text: "自测卡 · " + DATA.decks[c.deck] }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(stem);
      var flip = el("button", { class: "qz-primary", text: "显示答案", onclick: function () {
        flip.remove();
        reveal(el("div", { class: "qz-back", id: "qz-key", text: c.back }));
        ask("对照答案，你刚才答得怎么样？", ratingRow(id, [1, 2, 3, 4], function (g, at) { if (g > 1) session.ok++; advance(id, g, at); }));
      } });
      card.appendChild(el("p", { class: "qz-hint", text: "先在心里（最好出声）答一遍，再翻面。" }));
      actions.appendChild(flip);
    } else {
      var q = it.data;
      tags.push(el("span", { class: "qz-tag", text: DATA.dims[q.dim] }), el("span", { class: "qz-tag", text: DATA.types[q.type] }),
        el("span", { class: "qz-tag", text: q.difficulty }));
      if (q.status === "待校验") tags.push(el("span", { class: "qz-tag qz-warn", title: "AI 出题，尚未经从业者逐题核对", text: "待校验" }));
      tags.push(el("span", { text: q.id }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(stem);

      if (q.type === "open") {
        var show2 = el("button", { class: "qz-primary", text: "显示参考答案", onclick: function () {
          show2.remove();
          reveal(explain(q));
          ask("对照参考答案，你能讲到这些要点吗？", review
            ? ratingRow(id, [1, 2, 3, 4], function (g, at) { recordQ(id, g > 1); if (g > 1) session.ok++; advance(id, g, at); })
            : el("div", { class: "qz-actions" }, [["能讲到", true], ["还讲不到", false]].map(function (b) {
              return el("button", { text: b[0], onclick: function () { recordQ(id, b[1]); if (b[1]) session.ok++; advance(id, b[1] ? 3 : 1); } });
            })));
        } });
        card.appendChild(el("p", { class: "qz-hint", text: "先自己说一遍（最好出声），再看参考答案。" }));
        actions.appendChild(show2);
      } else {
        var chosen = [], btns = {}, done = false;
        var submit = el("button", { class: "qz-primary", text: "提交", disabled: true });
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
          result.appendChild(el("p", { class: "qz-verdict " + (ok ? "ok" : "bad"), text: (ok ? "答对了。" : "不对。") + "答案：" + q.answer.join("、") }));
          put(explain(q));
          if (review && ok) {
            // 焦点放在整排上，不放在某个按钮上：按住回车也不会误打分
            land(ask("答对了。这道题对你来说有多难？", ratingRow(id, [2, 3, 4], function (g, at) { advance(id, g, at); })));
          } else {
            settle(id, ok ? 3 : 1); // 现在就打分：接着点「结束」或关掉页面也算数
            var next = el("button", { class: "qz-primary", text: session.i + 1 < session.list.length ? "下一题" : "看结果",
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
    root.appendChild(el("div", { class: "qz-progress", role: "progressbar", "aria-label": "做题进度", "aria-valuemin": 0, "aria-valuemax": total,
      "aria-valuenow": session.i, "aria-valuetext": "已完成 " + session.i + " / " + total }, [el("i", { style: "width:" + (100 * session.i / total) + "%" })]));
    root.appendChild(card);
    land(stem, true);
  }
  function finish() {
    var s = session; swapped = Date.now();
    wipe();
    root.appendChild(el("div", { class: "qz-panel" }, [
      el("h2", { text: s.mode === "review" ? "今天的复习先到这里" : "这一组做完了" }),
      el("p", { text: "看了 " + s.seen + " 次，答对或记得 " + s.ok + " 次。" +
        (s.mode === "review" ? "下次复习的时间已经排好，明天再来。" : "错的题进了错题本，也会出现在今日复习里。") }),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-primary", text: "回到首页", onclick: function () { home(true); } })])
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
    root.appendChild(el("p", { role: "alert" }, ["加载失败。可以刷新重试，或去 ", el("a", { href: "all/", text: "全部题目" }), " 页直接看。"]));
  });
})();
