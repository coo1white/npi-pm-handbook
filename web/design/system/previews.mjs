// 每个组件的预览：从做好的网站（dist/）里剪下真的那一块，不另写一份。网站上那一块不见了，就报错，不悄悄画成空的。
// 每一项：名字 → { w: 按多宽排版（不写就跟着框走）, h: 大约多高, html, js }
import os from 'node:os'; import path from 'node:path'; import fs from 'node:fs'; import { createServer } from 'vite'; import { load } from 'cheerio'; import { read } from '../../check/site.mjs'; import { STATES, draw } from '../drawn.mjs'; import { signs } from './words.mjs';
const P8D = '/core/how-to/run-8d/', CASE = '/hardware/cases/yield-stuck-at-92/';
const cache = new Map(), page = (url) => { if (!cache.has(url)) cache.set(url, load(read(url))); return cache.get(url); };
/** 剪一块；first 是第几个，edit 在剪下来的那份上改 */
const cut = ($, sel, first = 0, edit) => { const e = $(sel).eq(first); if (!e.length) throw new Error(`网站里找不到 ${sel}（第 ${first + 1} 个），预览要跟着改`); const c = load(`<body>${$.html(e)}</body>`, null, false); if (edit) edit(c); return c.html().replace(/^<body>|<\/body>$/g, ''); };
const from = (url, sel, first, edit) => cut(page(url), sel, first, edit);
/** 脚本画的画面：做题、搜索、答复。随机数定死，每次抽到同一道题 */
const drawn = async (name) => { const s = STATES.find((x) => x.name === name); if (!s) throw new Error(`design/drawn.mjs 里没有「${name}」`); return load((await draw({ ...s, before: (w) => { w.Math.random = () => 0.7; if (s.before) s.before(w); } })).html); };
/** 正文里第一段直接带着 sel 的话 */
const para = (url, sel) => { const $ = page(url), e = $('.doc p').filter((_, x) => $(x).children(sel).length > 0).first(); if (!e.length) throw new Error(`${url} 正文里没有带 ${sel} 的一段，预览要跟着改`); return $.html(e); };
const doc = (h) => `<article class="doc">${h}</article>`, pad = (h) => `<div class="ds-pad">${h}</div>`, phone = (h) => `<div class="ds-pad"><div class="at-phone ds-phone">${h}</div></div>`;
const state = (t, h) => `<div><p class="ds-say">${t}</p>${h}</div>`;
const WIDE = 800; // 比 768 宽，正文栏 704 放得下

/** 图：按种类从 8D 页上剪。每种方法先是通用的样子，再是例子 */
const fig = (kind, small) => { const $ = page(P8D), all = $('figure.fig'), of = $(`figure.fig[data-kind="${kind}"]`).toArray().map((e) => all.index(e)); if (!of.length) throw new Error(`8D 页上没有 ${kind} 这种图了，预览要跟着改`); return of.map((i) => from(P8D, 'figure.fig', i, ($) => { $(small ? '.on-wide' : '.on-phone').remove(); $('sup').remove(); })).join(''); };

/** 一页报告（有一份哪一页都没用），和单独的线、箭头、记号：用网站自己的程序现画，不另写一份 */
const WEB = path.join(import.meta.dirname, '../..'), json = (f) => JSON.parse(fs.readFileSync(path.join(WEB, f), 'utf8'));
const own = async () => {
  const vite = await createServer({ configFile: false, root: WEB, cacheDir: path.join(os.tmpdir(), 'handbook-vite-system'), logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
  try { const [{ KINDS }, { arrow, line, svg }, { enhance }] = await Promise.all(['/src/figures/index.ts', '/src/figures/draw.ts', '/src/lib/enhance.ts'].map((f) => vite.ssrLoadModule(f))), sheet = (f) => KINDS.path(json(f)).wide('zh'), mark = (s) => load(enhance(`<p>${s} 字</p>`, 'zh', false).html)('.mk').toArray().map((e) => load(e).html()).join('').replace(/<\/?(html|head|body)>/g, '').replace(/(<\/svg>)[^<]*/g, '$1');
    const row = { 'Number in a circle': '<b class="no">1</b> <b class="no">2</b> <b class="no">3</b>', 'Light blue ground (tint)': '<i class="ds-tint">结果</i>', 'Blue word': '<i class="ds-blue">已确认</i>', 'Blue line under words': '<a href="#">写一份 FACA 报告</a>', 'Plus, minus': '+ 　 −', 'Small angle': ['prev', 'next'].map((r) => from('/hardware/cases/yield-drop-after-transfer/', `.turn-page a[rel="${r}"] svg`)).join(' '), 'Green dot, empty circle': '<i class="rv" data-rv="2">AI 对照公开资料核对过</i><br><i class="rv" data-rv="0">还没核对</i>', 'Plain line': svg(72, 16, line([[0, 8], [72, 8]])), Arrow: svg(72, 16, arrow([[0, 8], [72, 8]])), 'Lighter arrow': svg(72, 16, arrow([[72, 8], [0, 8]], 'quiet')) + ' 否', 'Blue arrow back, in a loop': svg(72, 16, arrow([[72, 8], [0, 8]], 'accent')) + ' 原因', 'Green tick, red cross': mark('✅ ❌'), 'Ring with a tick, half ring, ring with a cross': mark('🟢 🟡 🔴'), Star: mark('⭐'), 'Triangle with "!"': mark('⚠'), 'Red box': '<i class="ds-red">有错，不要照抄</i>' };
    return { sheets: [sheet('src/content/figures/8d-path.json'), sheet('check/figures/change-control-path.json')], signs: `<div class="tb ds-signs fit"><table><thead><tr><th scope="col">记号</th><th scope="col">什么意思</th><th scope="col">字写在哪</th></tr></thead><tbody>${Object.entries(signs).map(([k, [name, means, where]]) => { if (!row[k]) throw new Error(`记号「${k}」还没有画，加在 previews.mjs`); return `<tr><td><span>${row[k]}</span><b>${name}</b></td><td>${means}</td><td>${where}</td></tr>`; }).join('')}</tbody></table></div>` };
  } finally { await vite.close(); }
};

export const previews = async () => {
  const { sheets, signs: SIGNS } = await own();
  const [search, asked, first, wrong, open] = [await drawn('search-found-zh'), await drawn('ask-sure-zh'), await drawn('quiz-first-day-zh'), await drawn('quiz-wrong-zh'), await drawn('quiz-question-zh')];
  const top = (url, edit) => from(url, 'header.top', 0, edit), rail = (on) => from(P8D, '.rail', 0, ($) => { $('.use-with').remove(); $('[data-toc] > ul > li').eq(on).addClass('on').children('a').attr('aria-current', 'true'); });
  // 菜单很长：只留你在的那一组，到你在的那一行为止
  const menu = ($) => { $('.group').each((_, g) => { if ($(g).next('ul').find('[aria-current="page"]').length) return; $(g).next('ul').remove(); $(g).remove(); }); const here = $('[aria-current="page"]').closest('ul'); here.nextAll('.sub, ul').remove(); here.closest('li').nextAll().remove(); };
  const button = (cls, t, more = '') => `<button type="button" class="${cls}${more}">${t}</button>`;
  const opts = { js: "document.querySelectorAll('.filter p').forEach(function(p){p.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;p.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))})})})" };
  return {
    PageFrame: { w: 1360, h: 1140, html: `<div class="read">${top(P8D)}${from(P8D, 'aside.side', 0, menu)}<main><div class="cols"><div class="mid">${from(P8D, 'header.hd')}${doc(from(P8D, 'p.goal') + sheets[0])}</div>${rail(0)}</div></main></div>` },
    Header: { w: 1120, h: 170, html: `<div class="ds-stack">${top('/ask/')}<div class="at-phone ds-phone ds-bare">${top('/ask/')}</div><p></p></div>` },
    Hero: { h: 390, html: `<section class="band first">${from('/ask/', '.hero')}</section>` },
    PageHead: { w: WIDE, h: 230, html: pad(from(P8D, 'header.hd')) },
    MenuAndToc: { h: 1086, html: pad(`<div class="ds-two">${from(P8D, 'aside.side', 0, menu)}${rail(2)}</div>`) },
    PrevNext: { w: WIDE, h: 164, html: pad(from('/hardware/cases/yield-drop-after-transfer/', '.turn-page')) },
    Footer: { w: 1120, h: 162, html: from('/ask/', '.foot') },
    Button: { h: 300, html: pad(`<div class="ds-stack"><div class="ds-row">${state('主按钮', button('btn main', '开始今天的 10 题'))}${state('鼠标停住', button('btn main', '开始今天的 10 题', ' is-hover'))}${state('键盘选中', button('btn main', '开始今天的 10 题', ' is-focus'))}</div><div class="ds-row">${state('次按钮', button('btn', '复制问题和这几段，交给我的 AI'))}${state('鼠标停住', button('btn', '复制问题和这几段，交给我的 AI', ' is-hover'))}</div><div class="ds-row">${state('小按钮', from(P8D, '.rail .copy'))}</div></div>`) },
    TextLink: { h: 150, html: pad(doc('<p>报告里围堵、样本量、数据怎么写才站得住，见<a href="#">写一份 FACA 报告</a>；交上去被退回，见案例<a href="#" class="is-hover">8D 被退了两次</a>。</p><figcaption>图下面的链接，线细一点：<a href="#">鱼骨图</a></figcaption>')) },
    QuestionBox: { w: WIDE, h: 514, html: pad(`<div class="ds-stack">${from('/ask/', 'form.ask')}<div data-ans>${cut(asked, '[data-ans]', 0, ($) => { const all = $('.hits > li').toArray().sort((a, b) => $(a).text().length - $(b).text().length); all.slice(1).forEach((e) => $(e).remove()); $('.btn, .mut').remove(); }).replace(/^<div[^>]*>|<\/div>$/g, '')}</div></div>`) },
    SearchWindow: { w: WIDE, h: 542, html: pad(cut(search, 'dialog.search', 0, ($) => { $('.results > :nth-child(n+9)').remove(); })) },
    Filter: { w: WIDE, h: 350, html: pad(from('/toolbox/', '.filter')), ...opts },
    Track: { w: WIDE, h: 438, html: pad(doc(from('/core/reference/templates/change-request/', '.tabbed-set', 0, ($) => { $('.tabbed-labels label').eq(0).addClass('on'); $('.tabbed-block').eq(0).addClass('on'); $('.tabbed-block').each((_, b) => { $(b).children().slice(2).remove(); $(b).find('tbody tr').slice(4).remove(); }); }))), js: "var t=document.querySelector('.tabbed-set'),l=t.querySelectorAll('.tabbed-labels label'),b=t.querySelectorAll('.tabbed-block');l.forEach(function(x,i){x.addEventListener('click',function(){l.forEach(function(y,k){y.classList.toggle('on',k===i);b[k].classList.toggle('on',k===i)})})})" },
    Card: { w: 1040, h: 180, html: pad(`<ul class="cards">${[0, 1, 2].map((i) => `<li>${from('/toolbox/', '.cards .card', i, ($) => { if (i === 1) $('a').addClass('is-hover'); })}</li>`).join('')}</ul>`) },
    Result: { h: 140, html: pad(doc(from(CASE, 'p.goal'))) },
    OnePage: { w: WIDE, h: 970, html: pad(doc(sheets[0]) + '<div class="ds-gap"></div>' + doc(sheets[1])) }, OnePagePhone: { h: 1106, html: phone(doc(sheets[0])) },
    Signs: { w: WIDE, h: 1456, html: pad(doc(SIGNS)) },
    HandOver: { h: 162, html: pad(doc(from(P8D, '#d3', 0, ($) => { $('.hl').remove(); }) + from(P8D, '.handoff', 3))) },
    Table: { w: WIDE, h: 498, html: pad(doc(from(P8D, '.tb.num', 0))) },
    TablePhone: { h: 814, html: phone(doc(from(P8D, '.tb.num', 0))) },
    Excerpt: { h: 200, html: pad(doc(from(P8D, 'details.example', 1, ($) => { $('details').attr('open', ''); }))) },
    Note: { h: 480, html: pad(doc(from('/hardware/tutorial/03-build-fat/', '.admonition.note') + from('/core/explanation/stage-gates/', '.admonition.warning') + from('/hardware/reference/machine-safety/', '.admonition.danger', 0, ($) => { $('.admonition > *').slice(2).remove(); }))) },
    Folded: { w: WIDE, h: 510, html: pad(doc(from(P8D, 'details.note', 0, ($) => { $('.tb').slice(1).remove(); $('details').attr('open', ''); }) + from('/core/reference/templates/meeting-minutes/', 'details.raw', 0, ($) => { $('.highlight').remove(); $('details').append('<p>原来的 Markdown 文字，可以整段复制。</p>'); }))) },
    Footnote: { h: 156, html: pad(doc(from(P8D, '.footnote', 0, ($) => { $('hr').remove(); $('li').slice(2).remove(); }))) },
    TextMarks: { h: 414, html: pad(doc(para(P8D, '.kp') + para(P8D, '.run') + from('/core/how-to/change-control/', '.doc blockquote', 0, ($) => { $('.kp').removeClass('kp'); }) + para('/software/cases/injected-text-in-attachment/', 'code') + from('/hardware/heron/dvt-report/', '.doc pre'))) },
    Term: { w: WIDE, h: 304, html: pad(`<dl class="terms">${from('/terms/', '#five_whys')}${from('/terms/', '#five_s')}</dl>`) },
    CaseStep: { h: 544, html: pad(`<article class="doc case">${from(CASE, '.step', 0)}${from(CASE, '.step', 1, ($) => { $('.why').remove(); })}</article>`), js: "var o=document.querySelector('.opts'),l=o.querySelectorAll('li');l.forEach(function(x,i){x.addEventListener('click',function(){if(o.classList.contains('done'))return;var r=+o.dataset.pick-1;o.classList.add('done');l[r].classList.add('right');l[r].insertAdjacentHTML('beforeend',' <b class=\"vd\">✓ 这样更好</b>');if(i!==r){x.classList.add('mine');x.insertAdjacentHTML('beforeend',' <b class=\"vd\">✗ 你选的</b>')}})})", also: 'done right mine vd' },
    Form: { w: WIDE, h: 626, html: pad(doc(from('/core/reference/templates/meeting-minutes/', '.form', 0, ($) => { const all = $('.form').children().toArray(), at = all.findIndex((e) => /等书面批准/.test($(e).text())), to = all.findIndex((e) => /讨论要点/.test($(e).text())); if (at < 0 || to < 0) throw new Error('会议纪要模板改了，预览要跟着改'); all.forEach((e, i) => { if (i > 1 && (i < at || i >= to)) $(e).remove(); }); $('.form > ul').remove(); }) + from('/core/reference/templates/meeting-minutes/', 'details.raw', 0, ($) => { $('.highlight').remove(); }))) },
    Flowchart: { w: WIDE, h: 672, html: pad(doc(fig('flowchart'))) }, FlowchartPhone: { h: 1440, html: phone(doc(fig('flowchart', true))) },
    Fishbone: { w: WIDE, h: 824, html: pad(doc(fig('fishbone'))) }, FishbonePhone: { h: 1584, html: phone(doc(fig('fishbone', true))) },
    FiveWhys: { w: WIDE, h: 1132, html: pad(doc(fig('five-whys'))) }, FiveWhysPhone: { h: 1906, html: phone(doc(fig('five-whys', true))) },
    Stratification: { w: WIDE, h: 704, html: pad(doc(fig('stratification'))) }, StratificationPhone: { h: 1342, html: phone(doc(fig('stratification', true))) },
    PracticeStart: { w: 1200, h: 826, html: `<div id="quiz-app">${cut(first, '.qz-doors')}</div>` },
    Choice: { w: WIDE, h: 1180, html: `<div id="quiz-app">${cut(open, '.qz-bar')}${cut(open, '.qz-run')}<p class="ds-say ds-mid">选完以后</p>${cut(wrong, '.qz-run')}</div>` },
  };
};
