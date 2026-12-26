/* 流程图、状态图、甘特图：用本站自带的 mermaid 11.17.2（MIT，vendor/mermaid/），不连 unpkg。
   只有旧网站带图的页引用本文件（见 overrides/main.html）；线上的网站用 web/static/mermaid-diagrams.js。
   Material 主题发现全局已有 mermaid 就不再去 unpkg 下载，所以这里先放一个同名的薄壳：
   主题要画图时才加载真正的 mermaid，并且只加载这一种图用到的文件，不拖慢页面其他功能。
   加载失败或没有 JS 时，页面上保留图的文字源码。 */
(function () {
  "use strict";
  // 甘特图画在条外面的文字，mermaid 默认是深色，主题没有管，深色模式下看不清；改用主题的图文字色。
  // 类名写两遍是为了压过 mermaid 给 done 任务写的 .doneText0.taskTextOutsideLeft{…!important}
  var ganttCSS = ".titleText,.sectionTitle,.grid .tick text," +
    ".taskTextOutsideLeft.taskTextOutsideLeft,.taskTextOutsideRight.taskTextOutsideRight" +
    "{fill:var(--md-mermaid-label-fg-color)!important}";
  /* 甘特图的宽度，mermaid 默认取打开页面时的窗口宽，再整张缩进正文：窗口越宽字越小，1440px 的窗口上只剩 5px。
     这里定成电脑上正文的宽度，字和流程图一样 16px；手机上由下面的 scrollIfWide 处理，最多缩到 75%。
     左边留 100px 写阶段名，约 5 个汉字或 10 个字母。日期每月一格，适合两到六个月的计划；
     更短或更长的，在图里自己写一行 tickInterval（如 1week、3month），不然日期太少或叠在一起 */
  var gantt = { useWidth: 688, leftPadding: 100, rightPadding: 50, barHeight: 26, fontSize: 16, sectionFontSize: 16, tickInterval: "1month" };
  ganttCSS += ".grid .tick text{font-size:16px}"; // 日期的字号在 mermaid 里写死 10，没有配置项
  /* 图里写了 excludes weekends，mermaid 给每个周末画一条竖条，颜色写死浅灰，深色模式下条外的浅色字压在上面看不清。
     颜色在 theme.css 里，深浅各一个：深色模式要更淡，各种阶段底色上的字才都够 4.5:1 */
  ganttCSS += ".exclude-range{fill:var(--hb-weekend)}";
  /* 条上的字是白色，mermaid 默认的红底、紫底太亮：对比度只有 4.0 和 3.0。换成同色系深一点的，5.0 和 5.0（要求 4.5） */
  ganttCSS += ".crit0,.crit1,.crit2,.crit3{fill:#d32f2f}.task0,.task1,.task2,.task3{fill:#5f66c5}";
  var config, ready;

  function load() {
    ready = ready || import("./vendor/mermaid/mermaid.esm.min.mjs").then(function (m) {
      m.default.initialize(config);
      return m.default;
    });
    return ready;
  }

  /* 横向长图在手机上会被缩到字只有 4–7px。这种图最多缩到 75%（16px 的字剩 12px），放不下就在自己的框里左右滚。
     只管三个条件都满足的：图比它的高度宽；宽过 656px，即 360px 手机（正文 328px）上字不到 8px；屏幕窄于 720px，
     这个宽度以上正文不比电脑上窄。竖向图、放得下的图、电脑和打印都照原样。
     图画在主题的 closed shadow DOM 里，外面的样式表进不去，所以样式跟着图一起返回。 */
  function scrollIfWide(result) {
    var size = /\sviewBox="\S+ \S+ (\S+) (\S+)"/.exec(result.svg) || [], width = +size[1];
    if (!(width > 656 && width > +size[2])) return result;
    return Object.assign({}, result, {
      svg: "<style>@media screen and (max-width:44.984375em){.scroll{overflow-x:auto}.scroll>svg{min-width:" +
        Math.round(width * 0.75) + "px}}.scroll:focus-visible{outline:2px solid var(--md-accent-fg-color);outline-offset:2px}" +
        '</style><div class="scroll">' + result.svg + "</div>",
      // 主题把图放进页面后，会拿 shadow root 调用 fn。真的要滚时才让键盘能停在图上，并给读屏软件一个名字
      fn: function (root) {
        var box = root.querySelector(".scroll");
        var name = /^zh/.test(document.documentElement.lang) ? "图表，可以左右滚动" : "Diagram, scrolls sideways";
        var title = box.querySelector("title"); // 图里写的 accTitle
        if (title && title.textContent) name = title.textContent + (/^zh/.test(document.documentElement.lang) ? "。" : ". ") + name;
        new ResizeObserver(function () {
          var on = box.scrollWidth > box.clientWidth;
          [["tabindex", "0"], ["role", "region"], ["aria-label", name]].forEach(function (a) {
            if (on) box.setAttribute(a[0], a[1]); else box.removeAttribute(a[0]);
          });
        }).observe(box);
      }
    });
  }

  window.mermaid = {
    initialize: function (c) {
      config = Object.assign({}, c, { themeCSS: (c.themeCSS || "") + ganttCSS, gantt: gantt });
    },
    render: function (id, text) {
      return load().then(function (m) { return m.render(id, text); }).then(scrollIfWide);
    }
  };
})();
