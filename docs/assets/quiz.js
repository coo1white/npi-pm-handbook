/* 在线做题与复习：纯前端，无后端、无登录，记录只存在本浏览器的 localStorage。
   数据：构建时由 questions/*.yml 和 docs/practice/decks/*.tsv 生成的 quiz/questions.json。
   复习排程：开源的 FSRS 算法（ts-fsrs，MIT），只在本页按需加载。 */
(function () {
  "use strict";
  var root = document.getElementById("quiz-app");
  if (!root) return;

  var KEY = "npi-pm-handbook:quiz:v1";
  var RATING_LABEL = { 1: "重来", 2: "困难", 3: "良好", 4: "简单" };
  var DATA = null, F = null, scheduler = null, ITEMS = {};
  var store = load();
  var session = null;

  /* ---------- 存储 ---------- */
  function blank() { return { q: {}, srs: {}, days: {}, settings: { newPerDay: 10, scope: ["q", "c"] } }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.q && s.srs && s.days) { s.settings = s.settings || blank().settings; return s; }
    } catch (e) { /* 坏数据当作没有 */ }
    return blank();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* 隐私模式下忽略 */ }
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
  function pageUrl(p) { return "../" + p.replace(/(index)?\.md$/, "").replace(/\/?$/, "/"); }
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
  function cardOf(id) {
    var c = store.srs[id];
    if (!c) return F.createEmptyCard(new Date());
    var copy = {}; Object.keys(c).forEach(function (k) { copy[k] = c[k]; });
    copy.due = new Date(c.due);
    if (c.last_review) copy.last_review = new Date(c.last_review);
    return copy;
  }
  function preview(id) { return scheduler.repeat(cardOf(id), new Date()); }
  function rate(id, rating) {
    var next = scheduler.next(cardOf(id), new Date(), rating).card;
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
    var now = Date.now(), scope = store.settings.scope, due = [], fresh = [];
    Object.keys(ITEMS).forEach(function (id) {
      var it = ITEMS[id];
      if (scope.indexOf(it.kind) < 0) return;
      var c = store.srs[id];
      if (c) { if (new Date(c.due).getTime() <= now) due.push(id); }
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
  function wrongIds() { return Object.keys(store.q).filter(function (id) { return !store.q[id].last; }); }
  function radar(stats) {
    var dims = Object.keys(DATA.dims), n = dims.length, cx = 230, cy = 150, R = 95;
    var svg = '<svg viewBox="0 0 460 300" role="img" aria-label="各维度最近一次答对率雷达图">';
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
        el("table", {}, [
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
  function picked(form, name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }

  function reviewPanel() {
    var rq = reviewQueue(), n = rq.due.length + rq.fresh.length, st = streak();
    var sel = el("select", { "aria-label": "每天新卡数", onchange: function () { store.settings.newPerDay = +sel.value; save(); home(); } },
      [5, 10, 20, 30, 50].map(function (v) { return el("option", { value: v, selected: v === store.settings.newPerDay, text: v }); }));
    var scope = el("span", {}, checks("scope", { q: "题库", c: "自测卡" }, store.settings.scope));
    scope.addEventListener("change", function () {
      var v = Array.prototype.map.call(scope.querySelectorAll("input:checked"), function (i) { return i.value; });
      if (!v.length) { home(); return; }
      store.settings.scope = v; save(); home();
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
      el("div", { class: "qz-row" }, [el("b", { text: "范围" }), scope, el("b", { text: "每天新卡" }), sel]),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-primary", disabled: !n, text: "开始复习", onclick: function () {
        session = { mode: "review", list: rq.due.concat(rq.fresh), i: 0, ok: 0, seen: 0 }; show();
      } })]),
      el("p", { class: "qz-hint", text: "复习时间由 FSRS 间隔重复算法安排：记得牢的隔得久，容易忘的很快再出现。每天花 10 分钟就够。" })
    ]);
  }

  function practicePanel() {
    var levels = {}; DATA.levels.forEach(function (l) { levels[l] = l; });
    var modes = { rand10: "随机 10 题", all: "全部（乱序）", fresh: "只做没做过的", wrong: "只做错题本" };
    var form = el("form", { class: "qz-panel" }, [
      el("h2", { text: "自选练习" }),
      el("div", { class: "qz-row" }, [el("b", { text: "维度" })].concat(checks("dim", DATA.dims))),
      el("div", { class: "qz-row" }, [el("b", { text: "难度" })].concat(checks("lvl", levels))),
      el("div", { class: "qz-row" }, [el("b", { text: "题型" })].concat(checks("type", DATA.types))),
      el("div", { class: "qz-row" }, [el("b", { text: "方式" })].concat(Object.keys(modes).map(function (k) {
        return el("label", {}, [el("input", { type: "radio", name: "mode", value: k, checked: k === "rand10" }), " " + modes[k]]);
      }))),
      el("p", { class: "qz-count" }),
      el("div", { class: "qz-actions" }, [el("button", { type: "submit", text: "开始练习" })])
    ]);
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
    setTimeout(update, 0);
    return form;
  }

  function dataPanel() {
    var file = el("input", { type: "file", accept: "application/json,.json", hidden: true, onchange: function () {
      var f = file.files[0]; if (!f) return;
      f.text().then(function (t) {
        var s = JSON.parse(t);
        if (!s || !s.q || !s.srs || !s.days) throw new Error("bad");
        if (window.confirm("用这个文件替换本浏览器里的记录？")) { store = s; store.settings = s.settings || blank().settings; save(); home(); }
      }).catch(function () { window.alert("这个文件不是本站导出的做题记录。"); });
    } });
    return el("div", { class: "qz-panel" }, [
      el("h2", { text: "我的记录" }),
      el("p", { text: "记录只存在这个浏览器里。换手机或电脑前，先导出，再到新设备上导入。" }),
      el("div", { class: "qz-actions" }, [
        el("button", { text: "导出记录", onclick: function () {
          var a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(store)], { type: "application/json" })),
            download: "npi-pm-handbook-progress-" + today() + ".json" });
          document.body.appendChild(a); a.click(); a.remove();
        } }),
        el("button", { text: "导入记录", onclick: function () { file.click(); } }),
        el("button", { text: "清空记录", onclick: function () {
          if (window.confirm("清空本浏览器里的全部做题和复习记录？此操作无法撤销。")) { store = blank(); save(); home(); }
        } }),
        file
      ])
    ]);
  }

  function home() {
    session = null;
    root.innerHTML = "";
    root.appendChild(reviewPanel());
    root.appendChild(dashboard());
    root.appendChild(practicePanel());
    root.appendChild(dataPanel());
  }

  /* ---------- 做题与翻卡 ---------- */
  function recordQ(id, ok) {
    var r = store.q[id] || { tries: 0, ok: 0 };
    r.tries++; if (ok) r.ok++; r.last = ok; r.at = Date.now();
    store.q[id] = r; save();
  }
  function explain(q, ok) {
    var box = el("div", { class: "qz-explain" });
    if (q.type !== "open") {
      box.appendChild(el("p", { class: "qz-verdict " + (ok ? "ok" : "bad"), text: (ok ? "答对了。" : "不对。") + "答案：" + q.answer.join("、") }));
      box.appendChild(el("p", {}, [el("b", { text: "要点：" }), q.explanation]));
    } else {
      box.appendChild(el("p", {}, [el("b", { text: "参考答案要点：" }), q.reference]));
    }
    box.appendChild(el("p", {}, [el("b", { text: "面试官追问：" }), q.followup]));
    if (q.standards) box.appendChild(el("p", {}, [el("b", { text: "相关标准：" }), q.standards.join("、") + " ",
      el("a", { href: "../hardware/reference/standards/", text: "（标准速查）" })]));
    var links = el("p", {}, [el("b", { text: "回去读：" })]);
    q.pages.forEach(function (p, i) {
      if (i) links.appendChild(document.createTextNode("；"));
      links.appendChild(el("a", { href: pageUrl(p), text: DATA.pages[p] || p }));
    });
    box.appendChild(links);
    return box;
  }
  // 复习模式下的打分按钮，按钮上写着下次什么时候再出现
  function ratingRow(id, ratings, after) {
    var pv = preview(id), now = Date.now();
    var row = el("div", { class: "qz-actions qz-rate" });
    ratings.forEach(function (g) {
      row.appendChild(el("button", { class: g === 3 ? "qz-primary" : null, onclick: function () { after(g); } },
        [RATING_LABEL[g], el("small", { text: span(pv[g].card.due.getTime() - now) })]));
    });
    return row;
  }
  function advance(id, rating) {
    if (session.mode === "review") {
      var next = rate(id, rating);
      // 学习阶段的卡（十几分钟内又到期）本轮末尾再出一次
      if (next.due.getTime() - Date.now() < 20 * 60000) session.list.push(id);
    } else if (rating) {
      rate(id, rating);
    }
    session.i++;
    if (session.i < session.list.length) show(); else finish();
  }
  function show() {
    var id = session.list[session.i], it = ITEMS[id], total = session.list.length, review = session.mode === "review";
    session.seen++;
    root.innerHTML = "";
    var tags = [el("span", { text: (session.i + 1) + " / " + total })];
    var card = el("div", { class: "qz-panel" });
    var actions = el("div", { class: "qz-actions" });
    var quit = el("button", { text: "结束", onclick: finish });

    if (it.kind === "c") {
      var c = it.data;
      tags.push(el("span", { class: "qz-tag", text: "自测卡 · " + DATA.decks[c.deck] }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(el("div", { class: "qz-stem", text: c.front }));
      var reveal = el("button", { class: "qz-primary", text: "显示答案", onclick: function () {
        reveal.remove();
        card.insertBefore(el("div", { class: "qz-back", text: c.back }), actions);
        card.insertBefore(el("p", { class: "qz-hint", text: "对照答案，你刚才答得怎么样？" }), actions);
        card.insertBefore(ratingRow(id, [1, 2, 3, 4], function (g) { if (g > 1) session.ok++; advance(id, g); }), actions);
      } });
      card.appendChild(el("p", { class: "qz-hint", text: "先在心里（最好出声）答一遍，再翻面。" }));
      actions.appendChild(reveal);
    } else {
      var q = it.data;
      tags.push(el("span", { class: "qz-tag", text: DATA.dims[q.dim] }), el("span", { class: "qz-tag", text: DATA.types[q.type] }),
        el("span", { class: "qz-tag", text: q.difficulty }));
      if (q.status === "待校验") tags.push(el("span", { class: "qz-tag qz-warn", title: "AI 出题，尚未经从业者逐题核对", text: "待校验" }));
      tags.push(el("span", { text: q.id }));
      card.appendChild(el("div", { class: "qz-meta" }, tags));
      card.appendChild(el("div", { class: "qz-stem", text: q.stem }));

      if (q.type === "open") {
        var show2 = el("button", { class: "qz-primary", text: "显示参考答案", onclick: function () {
          show2.remove();
          card.insertBefore(explain(q, null), actions);
          card.insertBefore(el("p", { class: "qz-hint", text: "对照参考答案，你能讲到这些要点吗？" }), actions);
          var row = review
            ? ratingRow(id, [1, 2, 3, 4], function (g) { recordQ(id, g > 1); if (g > 1) session.ok++; advance(id, g); })
            : el("div", { class: "qz-actions" }, [["能讲到", true], ["还讲不到", false]].map(function (b) {
              return el("button", { text: b[0], onclick: function () { recordQ(id, b[1]); if (b[1]) session.ok++; advance(id, b[1] ? 3 : 1); } });
            }));
          card.insertBefore(row, actions);
        } });
        card.appendChild(el("p", { class: "qz-hint", text: "先自己说一遍（最好出声），再看参考答案。" }));
        actions.appendChild(show2);
      } else {
        var chosen = [], btns = {}, done = false;
        var submit = el("button", { class: "qz-primary", text: "提交", disabled: true });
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
          card.insertBefore(explain(q, ok), actions);
          if (review && ok) {
            card.insertBefore(el("p", { class: "qz-hint", text: "答对了。这道题对你来说有多难？" }), actions);
            card.insertBefore(ratingRow(id, [2, 3, 4], function (g) { advance(id, g); }), actions);
          } else {
            var next = el("button", { class: "qz-primary", text: session.i + 1 < session.list.length ? "下一题" : "看结果",
              onclick: function () { advance(id, ok ? 3 : 1); } });
            actions.insertBefore(next, quit); next.focus();
          }
        };
        submit.addEventListener("click", grade);
        Object.keys(q.options).forEach(function (k) {
          var b = el("button", { class: "qz-opt", type: "button", text: k + ". " + q.options[k], onclick: function () {
            if (done) return;
            if (q.type === "single") { chosen = [k]; b.classList.add("qz-picked"); grade(); return; }
            var at = chosen.indexOf(k);
            if (at >= 0) { chosen.splice(at, 1); b.classList.remove("qz-picked"); } else { chosen.push(k); b.classList.add("qz-picked"); }
            if (chosen.length) submit.removeAttribute("disabled"); else submit.setAttribute("disabled", "");
          } });
          btns[k] = b; card.appendChild(b);
        });
        if (q.type === "multi") actions.appendChild(submit);
      }
    }
    actions.appendChild(quit);
    card.appendChild(actions);
    root.appendChild(el("div", { class: "qz-progress" }, [el("i", { style: "width:" + (100 * session.i / total) + "%" })]));
    root.appendChild(card);
    window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 80 });
  }
  function finish() {
    var s = session;
    root.innerHTML = "";
    root.appendChild(el("div", { class: "qz-panel" }, [
      el("h2", { text: s.mode === "review" ? "今天的复习先到这里" : "这一组做完了" }),
      el("p", { text: "看了 " + s.seen + " 次，答对或记得 " + s.ok + " 次。" +
        (s.mode === "review" ? "下次复习的时间已经排好，明天再来。" : "错的题进了错题本，也会出现在今日复习里。") }),
      el("div", { class: "qz-actions" }, [el("button", { class: "qz-primary", text: "回到首页", onclick: home })])
    ]));
  }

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
    root.appendChild(el("p", {}, ["加载失败。可以刷新重试，或去 ", el("a", { href: "all/", text: "全部题目" }), " 页直接看。"]));
  });
})();
