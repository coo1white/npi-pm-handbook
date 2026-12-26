/* 流程图、状态图、甘特图：用本站自带的 mermaid（assets/vendor/mermaid/），只有带图的页引用本文件。
   颜色取自 RULES.md 的那张表，换深浅色时重画。加载失败或没有 JS 时，页面上保留图的文字。 */
(() => {
  const R = document.documentElement, zh = R.lang.startsWith('zh'), V = (k) => getComputedStyle(R).getPropertyValue('--' + k).trim();
  const pics = [...document.querySelectorAll('pre.mermaid')].map((box) => ({ box, text: box.textContent }));
  if (!pics.length) return;
  for (const { box } of pics) box.dataset.wait = zh ? '图正在加载……' : 'Loading the diagram…';
  // 没画出来：说一声，再把图的文字给人看
  const fail = (pic) => { if (!pic.box.isConnected || pic.box.tagName !== 'PRE' || pic.box.classList.contains('fail')) return; pic.box.classList.add('fail'); const p = document.createElement('p'); p.textContent = zh ? '图没画出来，下面是图里的文字。' : "The diagram didn't load. This is the text it is drawn from."; pic.box.before(p); };
  // 甘特图：宽度定成正文宽，字才不会随窗口缩小；日期每月一格，更短或更长的计划在图里自己写 tickInterval
  const gantt = { useWidth: 688, leftPadding: 100, rightPadding: 50, barHeight: 26, fontSize: 16, sectionFontSize: 16, tickInterval: '1month' };
  // 流程图、状态图画紧一点：框里的字到 150 就换行，框和框靠近些。图窄了，缩进正文以后字才够大
  const flowchart = { nodeSpacing: 24, rankSpacing: 36, padding: 12, wrappingWidth: 150 };
  // mermaid 写死的几处：条外文字的颜色、日期字号、周末竖条的浅灰、任务条的底色。都改用表里的颜色，深浅色下字都看得清
  const css = '.titleText,.sectionTitle,.grid .tick text,.taskTextOutsideLeft.taskTextOutsideLeft,.taskTextOutsideRight.taskTextOutsideRight{fill:var(--ink)!important}'
    + '.grid .tick text{font-size:16px}.exclude-range{fill:var(--tint)}'
    + '.task0,.task1,.task2,.task3{fill:var(--accent);stroke:var(--accent)}.crit0,.crit1,.crit2,.crit3{fill:var(--bad);stroke:var(--bad)}'
    + '.taskText.taskText,.taskText0,.taskText1,.taskText2,.taskText3{fill:var(--on-accent)!important}';
  const setup = () => ({ startOnLoad: false, theme: 'base', darkMode: R.dataset.theme === 'dark', fontFamily: getComputedStyle(document.body).fontFamily, gantt, flowchart, themeCSS: css,
    themeVariables: { background: V('bg'), primaryColor: V('tint'), primaryTextColor: V('ink'), primaryBorderColor: V('accent'), secondaryColor: V('tint'), tertiaryColor: V('tint'), lineColor: V('muted'), textColor: V('ink'), edgeLabelBackground: V('bg'), clusterBkg: V('card'), clusterBorder: V('line') } });
  // 图里的字是 15px。手机上图最多缩到 75%（字剩 11px），高比宽大的缩到 70%（剩 10.5px）。再小就看不清了，所以放不下时在自己的框里左右滚；真的要滚时键盘才停在图上
  const place = (pic, svg) => {
    const div = document.createElement('div'); div.className = 'mm'; div.innerHTML = svg;
    const [, w, h] = /\sviewBox="\S+ \S+ (\S+) (\S+)"/.exec(svg) || [];
    const least = Math.round(w * (+w > +h ? 0.75 : 0.7));
    if (least > 328) {
      div.classList.add('wide'); div.style.setProperty('--least', least + 'px');
      const title = div.querySelector('title'), name = (title && title.textContent ? title.textContent + (zh ? '。' : '. ') : '') + (zh ? '图表，可以左右滚动' : 'Diagram, scrolls sideways');
      if ('ResizeObserver' in window) new ResizeObserver(() => { const on = div.scrollWidth > div.clientWidth; for (const [k, v] of [['tabindex', '0'], ['role', 'region'], ['aria-label', name]]) on ? div.setAttribute(k, v) : div.removeAttribute(k); }).observe(div);
    }
    pic.box.replaceWith(div); pic.box = div;
  };
  let mermaid, turn = 0;
  const draw = async () => {
    const me = ++turn; mermaid.initialize(setup());
    for (const [i, pic] of pics.entries()) { try { const { svg } = await mermaid.render('mm' + me + '-' + i, pic.text); if (me !== turn) return; place(pic, svg); } catch (e) { fail(pic); console.warn('[mermaid]', e); } }
  };
  const root = R.dataset.assets || R.dataset.root || '/';
  import(new URL(root + 'assets/vendor/mermaid/mermaid.esm.min.mjs', location.href)).then(({ default: m }) => { mermaid = m; return draw(); }).catch((e) => { pics.forEach(fail); console.warn('[mermaid]', e); });
  document.addEventListener('themechange', () => mermaid && draw());
})();
