// 检查做好的网站守不守 RULES.md：存好的每一页，和打开以后才由脚本画出来的画面（design/drawn.mjs）。用法：node design/check.mjs dist目录；有一条不过就退出码 1，约 20 秒。
import fs from 'node:fs'; import path from 'node:path'; import { load } from 'cheerio'; import { rules, css as tokenCss, pen as tokenPen, SITE, TALL } from './tokens.mjs'; import { byClass, checkCut, checkSystemCss, checkSystemPage, checkValues, isSystemPage, parse, ratio, sheets } from './system-check.mjs';
// 两套设计：<body class="page"> 的页（首页）用新的，那几条在 system-check.mjs；别的页和它们的样式还守 RULES.md，一条不少。
const R = rules();
export const bad = [];
const fail = (rule, where, what) => bad.push({ rule, where, what });

// 1. 颜色表自己先过：深浅两套的对比度
const col = (n, k) => R.colors.find((c) => c.name === n)[k];
const TEXT = [['ink', ['bg', 'card', 'tint', 'mark', 'key']], ['muted', ['bg', 'card', 'tint']], ['accent', ['bg', 'card', 'tint']], ['on-accent', ['accent', 'accent-hover', 'bad']], ['ok', ['bg', 'card', 'tint']], ['bad', ['bg', 'card', 'tint']]];
export const contrast = [];
for (const k of ['light', 'dark']) {
  for (const [f, bs] of TEXT) for (const b of bs) { const r = ratio(col(f, k), col(b, k)); contrast.push([k, f, b, r]); if (r < 4.5) fail('contrast', 'RULES.md', `${k}: ${f} on ${b} is ${r.toFixed(2)}, needs 4.5`); }
  // 图里蓝柱上的字：深色里柱子压淡了，要用压淡以后的颜色算
  const x = k === 'dark' ? +(SITE.match(/\[data-theme="dark"\] \.fig rect\.f-accent \{ opacity: ([\d.]+); \}/) || [])[1] : 1, mix = (a, b) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * x + parseInt(b.slice(i, i + 2), 16) * (1 - x)).toString(16).padStart(2, '0')).join('');
  { const v = ratio(col('on-accent', k), mix(col('accent', k), col('bg', k))); contrast.push([k, 'on-accent', 'accent', v]); if (!(v >= 4.5)) fail('contrast', 'RULES.md', `${k}: a word on a blue bar at ${x} is ${v.toFixed(2)}, needs 4.5`); if (k === 'dark' && !R.text.includes(`drawn at ${x * 100}%`)) fail('one source', 'site.css', `RULES.md section 8 does not say that a blue bar is drawn at ${x * 100}%`); }
  const r = ratio(col('control', k), col('bg', k)); if (r < 3) fail('contrast', 'RULES.md', `${k}: control on bg is ${r.toFixed(2)}, needs 3`);
}

// 1b. 标题一级比一级大得够多，最小的也比正文大
const size = (n, k) => parseFloat(R.type.find((t) => t.name === n)[k]);
for (const k of ['computer', 'phone']) { const [a, b, c, d] = ['title', 'section', 'heading', 'body'].map((n) => size(n, k)); if (!(a / b >= 1.2 && b / c >= 1.2 && c / d >= 1.1)) fail('heading steps', 'RULES.md', `${k}: ${a}, ${b}, ${c}, ${d}`); }

// 间距只用 RULES.md 第 4 节那几档。左右另外准这几个：字要让开前面的号、标签、色块、按钮，让出的宽是那几样加起来（右边写着怎么加）；1px、2px 是压住边、挪正一点
const STEPS = new Set([0, 1, 2, ...R.text.match(/Use these steps: ([\d, ]+)\./)[1].split(', ').map(Number)]), ASIDE = { 28: '8 + 20', 52: '20 + 20 + 12', 56: '20 + 24 + 12', 100: '92 + 8', 112: '92 + 20', 160: 'the copy button' };
const sides = (v) => { const out = ['']; let d = 0; for (const c of v) { d += c === '(' ? 1 : c === ')' ? -1 : 0; if (c === ' ' && !d) out.push(''); else out[out.length - 1] += c; } return out; };
/** 一条间距里不在档上的数。居中用的 calc(50% - …) 不算 */
export const offGrid = (p, v) => { const l = sides(v.replace(/\s*!important/, '')), beside = (i) => /-(left|right)$/.test(p) || (/^(padding|margin)$/.test(p) && l.length > 1 && i % 2 === 1); return l.flatMap((x, i) => (/50%/.test(x) ? [] : [...x.matchAll(/(\d*\.?\d+)px/g)].map((m) => +m[1]).filter((n) => !STEPS.has(n) && !(beside(i) && ASIDE[n])))); };

// 2. 样式表：只用表里的颜色、字号、字重、圆角
export function checkCss(text, where) {
  const t = text.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of t.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1].trim(), root = /^:root/.test(sel);
    for (const d of m[2].split(';')) {
      const i = d.indexOf(':'); if (i < 0) continue;
      const p = d.slice(0, i).trim(), v = d.slice(i + 1).trim(), at = `${where} ${sel.slice(0, 60)}`;
      if (!root && /#[0-9a-f]{3,8}\b|\b(rgb|hsl|oklch|lab)a?\(/i.test(v.replace(/#0000\b/g, ''))) fail('colour', at, `${p}: ${v}`);
      if (!root && /\b(white|black|red|blue|green|gray|grey|yellow|orange)\b/.test(v) && !/font/.test(p)) fail('colour', at, `${p}: ${v}`);
      // 正文的标题只能用那两档，谁也不能单独改小
      if (/(\.doc h[23]|\.scene h2)(,|$)/.test(sel) && /^font(-size)?$/.test(p) && !/var\(--size-(section|heading)\)|inherit/.test(v)) fail('heading steps', at, `${p}: ${v}`);
      if (/^(padding|margin|gap|row-gap|column-gap)(-\w+)?$/.test(p) && offGrid(p, v).length) fail('4px steps', at, `${p}: ${v}`);
      if (/\.admonition/.test(sel) && !/\.danger/.test(sel) && /--bad\b/.test(v)) fail('only a real danger is red', at, `${p}: ${v}`);
      if (/gradient\(/.test(v)) fail('no gradients', at, v.slice(0, 60));
      if (p === 'box-shadow' && !/^(none|var\(--shadow-(tab|float|lift)\)|inset 0 0 0 1px var\()/.test(v)) fail('shadow', at, v);
      if (/^font(-size)?$/.test(p) && !root && /\d(px|r?em)\b/.test(v.replace(/\/\s*[\d.]+px/, ''))) fail('type size by name', at, `${p}: ${v}`);
      const w = p === 'font-weight' ? v : p === 'font' ? (v.match(/^\s*(\d00)\b/) || [])[1] : null;
      if (w && !['inherit', 'normal', ...R.weights].includes(w.replace(' !important', '').replace('!important', ''))) fail('type weight', at, `${p}: ${v}`);
      if (/^font(-family)?$/.test(p) && /(?<!sans-)\bserif\b/.test(v)) fail('no serif', at, v);
      if (/radius/.test(p) && !/^(0|4px|50%|var\(--corner-(control|track|card|full)\))$/.test(v)) fail('corner by name', at, v);
      if (/^border(-(top|right|bottom|left))?(-width)?$/.test(p)) for (const s of v.match(/\d*\.?\d+px/g) || []) if (!['0px', ...R.lines].includes(s)) fail('line thickness', at, v);
      if (p === 'text-overflow' || /line-clamp/.test(p)) fail('text cut off', at, `${p}: ${v}`);
      if (p === 'text-transform' && v !== 'none') fail('no all-capitals', at, v);
      if (/url\(/.test(v) && !/^@font-face/.test(sel)) fail('no outside files, fonts or pictures', at, v.slice(0, 80));
    }
  }
  for (const m of t.matchAll(/@font-face\s*\{([^}]*)\}/g)) if (!/font-family:\s*"?IBM Plex (Sans|Mono)/.test(m[1]) || !/^url\("?\/fonts\/ibm-plex-(sans|mono)-[456]00\.woff2"?\)/.test((m[1].match(/src:\s*(.*)/) || [])[1] || '')) fail('our two fonts only', where, m[1].slice(0, 80));
  // 用到的每个名字都要有定义：写错一个名字，浏览器不报错，那一条就悄悄没了（焦点框就这样丢过）
  if (/:root\s*\{/.test(t)) for (const n of new Set([...t.matchAll(/var\(--([\w-]+)\s*\)/g)].map((m) => m[1]))) if (n !== 'least' && !new RegExp(`--${n}\\s*:`).test(t)) fail('every name is defined', where, `--${n}`);
  if (/@import/.test(t)) fail('no outside files, fonts or pictures', where, '@import');
}

/** 小记号的类名：样式里一个类名单独写死了 40px 以内的宽，比如圆圈里的号 */
export const smallMarks = (css) => new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , b]) => /(^|;)\s*width:\s*([1-3]?\d|40)px/.test(b)).flatMap(([, sel]) => sel.split(',').map((x) => (x.trim().match(/^\.([\w-]+)$/) || [])[1]).filter(Boolean)));

// 3. 每一页：结构、审核标记、没有写死的样子、没有外站文件。url 是网址去掉开头的 /
// 首页用新设计系统。别的页面只有两种（RULES.md 第 5 节）：「落地页」就是下面这几个网址，剩下的都是「读的页」，要有左边菜单、审核标记和复制整页
const HOME = /^((en|zh)\/)?(index\.html)?$/, LAND = /^(en\/)?(ask|chapters|projects|toolbox|quiz|terms)\/(index\.html)?$/;
/** 页头只有三个去处。每个落地页亮着的是哪一个（术语索引不属于哪一个） */
const PLACE = { toolbox: 'toolbox', chapters: 'chapters', ask: 'chapters', quiz: 'chapters', projects: 'projects' };
/** 每种图最多几个箭头。没写在这里的种类，一个都不许有 */
export const ARROWS = { flowchart: Infinity, 'five-whys': Infinity, loop: Infinity, swimlane: Infinity, 'network-diagram': Infinity, fishbone: 1 };
/** 表里没有的记号：几何图形、实心星、对勾框、别的箭头。「→」只当「然后」，不写在两个数中间 */
const ODD = /[\u25a0-\u25ff\u2605\u2606\u203b\u2b24\u2611\u2190\u2191\u2193\u2194\u21d0-\u21d4]/gu, CHANGE = /\d[\d.,]*\s?(?:%|\p{L}{1,4})?\s*→\s*[≈~+−-]?\d[\d.,-]*/u;
const words = (html) => html.replace(/<(script|style|pre|code|textarea|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<\/(td|th|p|li|h\d|figcaption|summary|dt|dd|div)>/g, '\n').replace(/<[^>]+>/g, '');
/** 一页报告和正文对得上：它的几步就是正文最前面的几个二级标题，也是右边目录最前面的几行；中间最多三小段话。标题用正式名称、和报告里的短名字不一样时，要用同一个代号开头（D0） */
export const LEAD = { paragraphs: 3, zh: 400, en: 700 };
function checkReport(h, where) {
  const $ = load(h), one = $('article .path').first(); if (!one.length) return; const zh = $('html').attr('lang') === 'zh', bare = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), no = (what) => fail('the report is the structure of the page', where, what);
  const steps = one.find('.name').toArray().map((e) => ({ id: ($(e).attr('href') || '').slice(1), code: $(e).closest('.row').find('.code').text().trim(), t: $(e).clone().find('.unseen').remove().end().text() })), heads = one.nextAll('h2').toArray(), rows = $('.rail [data-toc] > ul > li > a').toArray().map((e) => $(e).attr('href').slice(1));
  if (!steps.length) return;
  steps.forEach((s, i) => { const t = heads[i] ? $(heads[i]).clone().find('.hl').remove().end().text().trim() : ''; if (!(bare(t).includes(bare(s.t)) || (/^\p{L}/u.test(s.code) && t.startsWith(s.code))) || (s.id && s.id !== heads[i].attribs.id)) no(`step ${i + 1} is "${s.t}", heading ${i + 1} is "${t}"`); else if (rows.length && rows[i] !== heads[i].attribs.id) no(`row ${i + 1} of the contents list is not "${s.t}"`); });
  const between = one.nextUntil('h2').not('details, .path-note, .anc').toArray(), long = between.reduce((n, e) => n + $(e).text().trim().length, 0), other = between.find((e) => e.name !== 'p'); if (other) no(`a ${other.name} stands between the report and the first step: fold it, or move it into a step`);
  if (between.length > LEAD.paragraphs || long > LEAD[zh ? 'zh' : 'en']) no(`${between.length} paragraphs with ${long} characters between the report and the first step, at most ${LEAD.paragraphs} with ${LEAD[zh ? 'zh' : 'en']}`);
}
/** marks 是旧样式里的小记号，system 是新样式；页面用哪一套，看 <body> 的类名 */
export function checkPage(h, where, url = where, marks = new Set(), system = '') {
  if (/http-equiv="refresh"/.test(h.slice(0, 700))) return false;
  const main = (h.match(/<main[\s\S]*<\/main>/) || [''])[0], body = main.replace(/<script[\s\S]*?<\/script>/g, '');
  if (!/<html lang="(zh|en)"/.test(h)) fail('language', where, 'no lang');
  if (!/<title>[^<]+<\/title>/.test(h)) fail('one title', where, 'no <title>');
  if (!/name="viewport"/.test(h)) fail('phone', where, 'no viewport');
  const h1 = (body.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) fail('one title', where, `${h1} h1`);
  let last = 1; for (const m of body.matchAll(/<h([1-6])[\s>]/g)) { const n = +m[1]; if (n > last + 1) { fail('heading order', where, `h${last} to h${n}`); break; } last = n; }
  if (!isSystemPage(h)) for (const m of h.matchAll(/\sstyle="([^"]*)"/g)) if (/#[0-9a-f]{3}|color|font|background|border|px/i.test(m[1])) fail('no colours or sizes inside a page', where, m[1].slice(0, 80)); // 新页面上这一条更严，见 system-check.mjs
  if (/<style[\s>]/.test(h)) fail('no colours or sizes inside a page', where, '<style>');
  for (const m of h.matchAll(/<(?:script|img|iframe|source|video|audio)[^>]*\ssrc="((?:https?:)?\/\/[^"]+)"|<link[^>]*rel="(?:stylesheet|preload|icon)"[^>]*href="((?:https?:)?\/\/[^"]+)"/g)) fail('no outside files, fonts or pictures', where, m[1] || m[2]);
  if (!isSystemPage(h)) for (const m of body.matchAll(/<img[^>]*>/g)) fail('no decorative pictures', where, m[0].slice(0, 80)); // 首页那一张照片，规矩在 system-check.mjs 的 one photo
  // 图只有两种宽：电脑上 704，手机上和放在文字旁边的 342（RULES.md 第 8 节），别的宽度会被缩放，字就不是表里的字号了
  for (const [fig] of body.matchAll(/<figure class="fig[\s\S]*?<\/figure>/g)) for (const m of fig.matchAll(/<svg[^>]*\sviewBox="([\d.-]+) ([\d.-]+) ([\d.]+) /g)) if (![704, 342].includes(+m[3])) fail('two widths for a diagram', where, `${(fig.match(/id="([^"]+)"/) || [])[1]} is ${m[3]} wide`);
  // 打开就看得到的图：电脑上、手机上各最高多少（第 8 节）。折起来的不管
  for (const [fig] of body.matchAll(/<figure class="fig[^>]*id="fig-[\s\S]*?<\/figure>/g)) for (const m of fig.matchAll(/<svg[^>]*\sviewBox="0 0 (704|342) ([\d.]+)"/g)) if (+m[2] > (m[1] === '704' ? TALL.computer : TALL.phone)) fail('a figure fits on the screen', where, `${(fig.match(/data-kind="([^"]+)"/) || [])[1]} at ${m[1]} is ${Math.round(m[2])} high, at most ${m[1] === '704' ? TALL.computer : TALL.phone}`);
  { const t = words(body), odd = [...new Set(t.match(ODD) || [])]; if (odd.length) fail('only signs from the table', where, odd.join(' ')); const c = t.match(CHANGE); if (c) fail('a change is written in words', where, c[0].replace(/\s+/g, ' ')); }
  if (/<div class="path[ "]/.test(body)) checkReport(h, where);
  // 折起来的里面不再折一层：读者按一次就看到
  { let deep = 0; for (const m of body.replace(/<td class="rest"[\s\S]*?<\/td>/g, '').matchAll(/<(\/?)details[\s>]/g)) { deep += m[1] ? -1 : 1; if (deep > 1) { fail('one fold only', where, 'a folded part inside a folded part'); break; } } }
  // 记号都要说得清（RULES.md 第 6 节）。机器只查得准四样：箭头只在写了「下一步」的几种图里，鱼骨图只有脊上一个；号只有一种样子；虚线的意思写在图下面；主图在第二个二级标题之前。
  // 查不出的（颜色有没有说清、箭头说的是不是「下一步」）要人看
  for (const [fig] of body.matchAll(/<figure class="fig[\s\S]*?<\/figure>/g)) { const kind = (fig.match(/data-kind="([^"]+)"/) || [])[1], most = Object.hasOwn(ARROWS, kind) ? ARROWS[kind] : 0;
    for (const [svg] of fig.matchAll(/<svg[\s\S]*?<\/svg>/g)) { const n = (svg.match(/class="[^"]*\barrow\b[^"]*"/g) || []).length; if (n > most) fail('an arrow means "comes next"', where, `${kind || 'a figure without a kind'}: ${n} arrows, at most ${most}`); }
    if (kind === 'timeline' && !/比例|to scale/i.test((fig.match(/<figcaption>[\s\S]*<\/figcaption>/) || [''])[0])) fail('a timeline says that it is not to scale', where, 'the caption does not say it');
    if (/stroke-dasharray/.test(fig) && !/虚线|dashed/i.test((fig.match(/<figcaption>[\s\S]*<\/figcaption>/) || [''])[0])) fail('a dashed line says what it means', where, `${kind}: the caption does not say it`); }
  for (const m of body.matchAll(/<b class="(no [^"]+)"/g)) { fail('numbers have one look', where, `class="${m[1]}"`); break; }
  const main1 = body.search(/<figure class="fig[ "]|<div class="path[ "]/); if (main1 >= 0 && (body.slice(0, main1).match(/<h2[\s>]/g) || []).length > 1) fail('one main structure', where, 'the first figure comes after the second heading');
  // 彩色小图：正文里的也要换成自己画的记号（enhance.ts）。代码块是给人整段复制的，不算
  const emo = body.replace(/<(pre|textarea)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '').match(/\p{Extended_Pictographic}/gu)?.filter((e) => !/[©®™✓✗✔✖↔↕▶◀☑ℹ↩↪➡⬅⬆⬇]/u.test(e)); if (emo?.length) fail('no colour emoji', where, emo.join(''));
  // 红黄绿的灯：颜色的名字一定写出来，而且看得到，不只给读屏念。写了图形、没写 data-ring 的也抓
  { const N = { ok: /^(绿|green)/i, ink: /^(黄|yellow)/i, bad: /^(红|red)/i }; for (const [, svg, rest] of body.matchAll(/<span class="mk"[^>]*>(<svg[\s\S]*?<\/svg>)([\s\S]{0,200})/g)) { const c = (svg.match(/class="s-(ok|ink|bad)" d="M12 3\.500a/) || [])[1]; if (c && !N[c].test(rest.replace(/<span class="unseen"[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').trim())) { fail('a ring has its colour word', where, rest.replace(/<[^>]*>?/g, '').trim().slice(0, 40)); break; } } }
  // 表格不能被压成一条：表格和它外面那层的类名，不能和小记号的类名撞上
  for (const m of body.matchAll(/<(?:table|div)[^>]*class="([^"]*)"/g)) if (m[0].startsWith('<table') || /\btb\b/.test(m[1])) for (const c of m[1].split(/\s+/)) if (marks.has(c)) fail('a table is never squeezed', where, `.${c} is also a small mark`);
  if (!isSystemPage(h) && !/data-search/.test(h)) fail('search on every page', where, 'missing'); // 首页没有搜索框：那一屏只问一句话（维护者 2026-12-29 定）
  if (!/href="[^"]*(\/|\/index\.html)?ask\/(index\.html)?"/.test(h)) fail('question box from every page', where, 'missing');
  if (isSystemPage(h) !== HOME.test(url)) fail('two kinds of page', where, isSystemPage(h) ? 'only the home page uses the new system' : 'the home page uses the new system');
  if (isSystemPage(h)) { if (!byClass(parse(h), 'home-first').length) fail('two kinds of page', where, 'a home page without its first screen'); bad.push(...checkSystemPage(h, where, system)); return true; }
  const land = /<body class="land"/.test(h); if (land !== LAND.test(url)) fail('two kinds of page', where, land ? 'only the landing pages in RULES.md may drop the menu, the review mark and "copy page"' : 'a landing page with the frame of a page to read');
  // 只看页头里的去处：语言菜单里也有一个亮着的
  const top = (h.match(/<header class="top">[\s\S]*?<\/header>/) || [''])[0], lit = [...(top.match(/<nav[\s\S]*?<\/nav>/) || [''])[0].matchAll(/<a [^>]*aria-current="true"[^>]*>/g)].map((m) => (m[0].match(/href="([^"]*)"/) || [])[1]), place = PLACE[url.split('/').at(-2)];
  if (land && place && !(lit.length === 1 && lit[0].endsWith(`/${place}/`))) fail('where you are', where, `the header marks ${lit.join(', ') || 'nothing'}, this page belongs to ${place}`);
  const doc = !land && /<article[^>]*class="[^"]*\bdoc\b/.test(body), scene = /<div class="scene"/.test(body);
  if ((doc || scene) && !/class="goal arch"/.test(body) && !/<article data-list/.test(body) && !/data-rv="[0123]"/.test(body)) fail('review mark', where, 'missing');
  // 你在哪：左边菜单恰好一行标着「就是这一页」；右边目录至少列出两节
  const side = (h.match(/<aside class="side">[\s\S]*?<\/aside>/) || [''])[0], here = (side.match(/aria-current="page"/g) || []).length;
  const listed = (doc || scene) && !/class="goal arch"|<article data-list/.test(body) && !/noindex/.test(h);
  if (listed && here !== 1) fail('where you are', where, `${here} rows marked in the menu`);
  // 写好的页那一行是链接；修订中的那一行不能点，名字在 span 里，后面的「修订中」是状态，不是标题
  if (listed) { const $ = load(side), e = $('[aria-current="page"]').first(), bare = (x) => x.replace(/\s+/g, ' ').trim(), row = bare(e.is('li') ? e.children('span').text() : e.text()), title = bare(load(body)('h1').first().text()); if (e.length && title && row !== title) fail('the title is the menu row', where, `"${title}" and "${row}"`); }
  if (doc && (body.match(/<h2[\s>]/g) || []).length > 1 && !/<nav data-toc/.test(body)) fail('where you are', where, 'no contents list');
  // 结论先行：有「结果 / 目标」那一句，就在第一段
  const art = (body.match(/<article[^>]*>([\s\S]*)/) || [])[1] || '', g = art.indexOf('class="goal"'); if (doc && g > 0 && !/class="goal arch"/.test(art) && /<(p|h2|ul|table|figure|pre)[\s>]|<div class="path[ "]/.test(art.slice(0, art.lastIndexOf('<', g)))) fail('result first', where, 'the result line is not at the top');
  if (doc && !/data-copy-page/.test(body)) fail('copy page', where, 'missing');
  for (const m of body.matchAll(/<th(?![a-z])([^>]*)>/g)) if (!/scope="col"/.test(m[1])) { fail('a heading names its column', where, m[0]); break; }
  for (const m of body.matchAll(/<table/g)) { const before = body.slice(Math.max(0, m.index - 160), m.index); if (!/class="tb [^"]*\b(fit|dense|cards|form-t)\b[^"]*"[^>]*>\s*$/.test(before)) { fail('one table style', where, 'a table outside the shared layouts'); break; } }
  return true;
}

// 4. 旧名字：读者和 AI 看得到的文件里不能再有。只放过两处：把旧设置搬过来的那一小段脚本（照 Base.astro 的原文，一个字不同就不放过），和更新记录这类写历史的页
const WEB = path.join(import.meta.dirname, '..'), src = (f) => fs.readFileSync(path.join(WEB, f), 'utf8');
export const CARRY = (src('src/layouts/Base.astro').match(/<script is:inline>(try\{var o='loopbook:'[\s\S]*?)<\/script>/) || [])[1];
export function checkName(text, where) {
  if (/(^|\/)(changelog|history|decisions)(\/|\.|$)/i.test(where)) return;
  const t = CARRY ? text.replace(`<script>${CARRY}</script>`, '') : text, m = /loopbook|循环手册/i.exec(t); if (m) fail('old name', where, t.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' '));
}

// 5. 脚本画出来的画面：上面第 3 条照查，再加下面几条。css 是做好的样式表，全站只有一份
const parts = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(([, sel, body]) => sel.split(/,(?![^(]*\))/).map((x) => [x.trim(), body]));
export const classesIn = (css) => new Set(parts(css).flatMap(([sel]) => [...sel.matchAll(/\.([a-z_][\w-]*)/gi)].map((m) => m[1])));
/** 脚本里写到的类名：给元素加的，不算只拿来找元素的 */
export const classesOf = (js) => {
  const out = new Set(), add = (s) => s.split(/\s+/).forEach((c) => /^[a-z][\w-]*$/i.test(c) && out.add(c));
  for (const [, x] of js.matchAll(/\bclass: ([^\n]*?)(?=, [\w"-]+: |\s*\}|\n)/g)) for (const [, c] of x.matchAll(/["']([^"']*)["']/g)) add(c);
  for (const m of js.matchAll(/\bclass="([\w -]+)"|\bclassName = '([\w -]+)'|\bclassList\.(?:add|toggle)\(["']([\w-]+)["']|\bel\('\w+', '([\w -]+)'/g)) add(m[1] || m[2] || m[3] || m[4]);
  return out;
};
const EVERY = (d, sel) => { try { return [...d.querySelectorAll(sel)]; } catch { return []; } };
const hidden = (e) => !!e.closest('[hidden], dialog:not([open])') || (!!e.closest('details:not([open])') && !e.closest('summary'));
/** d：画好的画面；built：同一页存好的 HTML；css：样式表 */
export function checkScreen(d, where, css, built = '') {
  const P = parts(css), has = classesIn(css), screen = d.querySelector('dialog[open]') || d; // 开着的窗口盖住整页，只看它
  // 主按钮就是填了蓝底的按钮。从样式表里找，不靠名字：换个类名也躲不过
  const blue = [...new Set(P.filter(([s, b]) => /background(-color)?:\s*var\(--accent\)/.test(b) && !/:(hover|before|after|:)/.test(s)).flatMap(([s]) => EVERY(screen, s)))].filter((e) => /^(BUTTON|A)$/.test(e.tagName) && !hidden(e));
  if (blue.length > 1) fail('one main button', where, blue.map((e) => (e.textContent.trim() || e.getAttribute('aria-label') || e.tagName).slice(0, 30)).join(' | '));
  // 鼠标停在主按钮上要换成 accent-hover。正在录音的那个变红，不算
  for (const e of blue) if (!P.some(([s, b]) => /:hover/.test(s) && /background(-color)?:\s*var\(--accent-hover\)/.test(b) && EVERY(screen, s.replace(/:hover|:not\(:disabled\)/g, '')).includes(e))) fail('the main button changes under the mouse', where, (e.textContent.trim() || e.className).slice(0, 30));
  // 核对标记：圆点和字说的是同一件事。脚本画的也要带 data-rv
  for (const e of d.querySelectorAll('.rv')) if (!hidden(e) && (e.dataset.rv === '2') !== /AI 对照公开资料核对过|Checked by AI/.test(e.textContent) || !/^[02]$/.test(e.dataset.rv || '')) fail('review mark', where, `data-rv="${e.dataset.rv ?? ''}" says "${e.textContent.slice(0, 40)}"`);
  // 勾选框、单选、下拉：样式表里要有专门写它的一条，不能是浏览器自带的样子
  const styled = new Set(P.filter(([s]) => /(^|[\s>])(input|select)(\[[^\]]*\])*$/.test(s) && !/^(input|select)$/.test(s)).flatMap(([s]) => EVERY(d, s)));
  for (const e of d.querySelectorAll('input[type="checkbox"], input[type="radio"], select')) if (!hidden(e) && !styled.has(e) && ![...e.classList].some((c) => has.has(c))) fail('no bare browser controls', where, `${e.type} "${(e.closest('label') || e.parentElement).textContent.trim().slice(0, 30)}"`);
  // 写在元素上的样子：只许按比例的宽度。流程图里面是 mermaid 画的，另有一条测试看它用没用表里的颜色
  for (const e of d.querySelectorAll('[style]')) if (!e.closest('.mm svg') && !/^\s*width:\s*(100|\d{1,2})(\.\d+)?%;?\s*$/.test(e.getAttribute('style'))) fail('no colours or sizes inside a page', where, `${e.tagName.toLowerCase()}.${e.className} ${e.getAttribute('style').slice(0, 60)}`);
  // 这一页原来没有、脚本画出来才有的类名，样式表里都要有
  const old = new Set([...built.matchAll(/\bclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
  for (const c of new Set([...d.querySelectorAll('[class]')].filter((e) => !e.closest('.mm svg')).flatMap((e) => [...e.classList]))) if (!old.has(c) && !has.has(c)) fail('class without a style', where, '.' + c);
}

// 知道、但要在别处改的几处：照样印出来，不算不过。改好以后会提醒把这一行删掉。[规则, 哪里, 是什么, 为什么还在]
const LATER = 'not in the first version of the handbook: the content owner writes it in words when the page is made again';
const pages = (rule, why, list) => list.map((p) => [rule, new RegExp(`^${p.startsWith('en/') ? '' : '(en/)?'}${p}/index\\.html$`), /./, why, p]);
export const KNOWN = [
  ...pages('only signs from the table', LATER, ['core/how-to/build-schedule', 'core/reference/templates/skill-matrix', 'hardware/heron/control-plan', 'hardware/heron/ppap', 'hardware/reference/smt-inspection', 'hardware/reference/templates/buyoff-report', 'hardware/reference/templates/sop', 'software/how-to/prepare-repo', 'software/reference/product-definition-template', 'software/tutorial/01-define']),
  ...pages('only signs from the table', LATER + ' (the sign is in the English name of the term list, "PM terms ↔ software terms", and in links to it)', ['en/core', 'en/core/how-to', 'en/core/how-to/change-control', 'en/core/how-to/run-mil', 'en/core/explanation/closed-loop', 'en/core/explanation/humans-and-agents', 'en/core/explanation/root-cause-thinking', 'en/core/explanation/stage-gates', 'en/core/reference/crosswalk', 'en/hardware', 'en/hardware/reference', 'en/software', 'en/software/reference', 'en/software/tutorial/05-alpha-beta', 'core/reference']),
  ...pages('a change is written in words', LATER, ['core/how-to/take-over-project', 'core/reference/templates/schedule', 'core/reference/templates/skill-matrix', 'english/say-numbers-and-terms', 'hardware/heron/bom', 'hardware/heron/ecn', 'hardware/heron/mil', 'hardware/heron/pfmea', 'hardware/how-to/plan-spare-parts']),
  ...pages('a figure fits on the screen', 'the maintainer has approved this page with these drawings. Five whys goes down box by box and is read like text', ['core/how-to/run-8d']),
  ...pages('one fold only', 'a software page that is no longer updated', ['software/reference/product-definition-template']),
];

/** 这一处是不是已经知道的 */
export const isKnown = (b) => KNOWN.some((k) => b.rule === k[0] && k[1].test(b.where) && k[2].test(b.what));

if (process.argv[1] === import.meta.filename) {
  const root = path.resolve(process.argv[2] || 'dist'); let n = 0, c = 0; const { old, system } = sheets(root), marks = smallMarks(old.css);
  const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (!/^(assets|stt|pagefind|fonts)$/.test(f.name)) walk(p); } else if (f.name === 'index.html' && checkPage(fs.readFileSync(p, 'utf8'), path.relative(root, p), undefined, marks, system.css)) n++; } };
  walk(root); for (const f of old.files) { checkCss(f.text, f.name); c++; } for (const f of system.files) { bad.push(...checkSystemCss(f.text, f.name, system.css)); c++; }
  if (!system.files.length) fail('two kinds of page', 'dist/_astro', 'no style sheet of the new system');
  // 新样式的原文也查：打包以后注释、写法会变，数值表只在原文里认得出
  { const own = fs.readdirSync(path.join(WEB, 'src/styles/system')).filter((f) => f.endsWith('.css')).map((f) => [f, src('src/styles/system/' + f)]), all = own.map(([, t]) => t).join('\n'); for (const [f, t] of own) bad.push(...checkSystemCss(t, f, all)); bad.push(...checkValues(src('src/styles/system/values.css')), ...checkCut(src('src/styles/system/cut.css'))); }
  for (const f of fs.readdirSync(root, { recursive: true })) if (/\.(html|md|txt|js|mjs|json|xml|svg)$/.test(f)) checkName(fs.readFileSync(path.join(root, f), 'utf8'), f);
  if (!CARRY) fail('old name', 'Base.astro', 'the script that carries over the old settings is gone, or it changed: update CARRY');
  if (src('src/styles/tokens.css') !== tokenCss()) fail('one source', 'tokens.css', 'does not match RULES.md; run node design/tokens.mjs');
  if (src('src/figures/pen.json') !== tokenPen()) fail('one source', 'pen.json', 'does not match RULES.md; run node design/tokens.mjs');

  process.env.SITE_DIR = root; // drawn.mjs 读的是同一份网站
  const { STATES, draw } = await import('./drawn.mjs'), { JSDOM } = await import('jsdom'), { read } = await import('../check/site.mjs');
  const ran = new Set();
  for (const s of STATES) {
    const r = await draw(s).catch((e) => ({ error: e })); if (r.error) { fail('screen drawn by a script', s.name, r.error.message); continue; }
    for (const e of r.errors) fail('screen drawn by a script', s.name, String(e.message || e)); r.scripts.forEach((x) => ran.add(x));
    const d = new JSDOM(r.html).window.document; if (!isSystemPage(r.html)) checkScreen(d, s.name, old.css, read(s.url)); d.querySelectorAll('.mm > svg').forEach((e) => e.remove());
    const h = '<!DOCTYPE html>' + d.documentElement.outerHTML; checkPage(h, s.name, s.url.slice(1).split('#')[0], undefined, system.css); checkName(h, s.name);
  }
  // 每个页面脚本都要有画面：新加一个脚本，就得在 drawn.mjs 里加它画的画面；脚本里写到的类名，样式表里都要有。
  // behaviour.js、cut.js 只在首页上跑，看新样式；别的看旧样式
  const scripts = [...fs.readdirSync(path.join(WEB, 'static')).filter((f) => f.endsWith('.js')).map((f) => '/' + f), '/assets/quiz.js'], has = classesIn(old.css), fresh = classesIn(system.css);
  for (const f of scripts) { if (!ran.has(f)) fail('every script has a screen', f, 'no state in design/drawn.mjs opens it'); for (const k of classesOf(src(f === '/assets/quiz.js' ? '../docs' + f : 'static' + f))) if (!(['/behaviour.js', '/cut.js'].includes(f) ? fresh : has).has(k)) fail('class without a style', f, '.' + k); }

  const known = KNOWN.map((k) => [k, bad.filter((b) => b.rule === k[0] && k[1].test(b.where) && k[2].test(b.what))]), real = bad.filter((b) => !known.some(([, l]) => l.includes(b)));
  const by = {}; for (const b of real) (by[b.rule] ||= []).push(b);
  for (const [r, l] of Object.entries(by)) { console.log(`✗ ${r}: ${l.length}`); for (const b of l.slice(0, 6)) console.log(`    ${b.where}: ${b.what}`); }
  for (const [k, l] of known) if (!l.length) console.log(`fixed, remove it from KNOWN in design/check.mjs: ${k[0]} ${k[4] || k[1]}`);
  for (const [t, l] of Object.entries(Object.groupBy(known.filter(([, x]) => x.length), ([k]) => `${k[0]}\n    ${k[3]}`))) console.log(`known, not fixed yet: ${t}\n    ${l.map(([k, x]) => `${k[4] || k[1]} (${[...new Set(x.map((b) => b.what))].slice(0, 2).join('; ')})`).join('\n    ')}`);
  console.log(`${n} pages, ${c} style sheets, ${STATES.length} screens drawn by ${scripts.length} scripts, ${real.length} breaks, ${bad.length - real.length} known`); process.exit(real.length ? 1 : 0);
}
