// 正文 HTML 的统一加工：只加结构和类名，不改一个字。旧锚点全部保留。
import * as cheerio from 'cheerio';
import type { Lang } from './data'; import { drawn, isPage, kindOf } from '../figures';
/** 文字里的彩色小图，页里换成自己画的细线记号（RULES.md 第 8 节）；意思用字写在旁边，读屏念得到。页的原文和 Markdown 版不动 */
export const MARKS = ['⭐', '✅', '❌', '🟢', '🟡', '🔴', '⚠'];
const RING = 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z', LIGHT = /[🟢🟡🔴]/u, ANY = new RegExp(`(${MARKS.join('|')})\\ufe0f?`, 'gu'), ONE = new RegExp(MARKS.join('|'), 'u');
const DRAW: Record<string, string> = {
  '⭐': '<path class="s-accent" d="M12 4l2.500 5.100 5.600.8-4 4 .9 5.600-5-2.700-5 2.700.9-5.600-4-4 5.600-.8z"/>', '✅': '<path class="s-ok" d="M5 12.500l4.500 4.500L19 7.500"/>', '❌': '<path class="s-bad" d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>', '⚠': '<path class="s-bad" d="M12 4l9 16H3zM12 10v4.500M12 17v.3"/>',
  '🟢': `<path class="s-ok" d="${RING}M8 12.300l2.800 2.800L16 9.500"/>`, '🟡': `<path class="s-ink" d="${RING}"/><path class="f-ink" stroke="none" d="M12 3.500a8.500 8.500 0 0 1 0 17z"/>`, '🔴': `<path class="s-bad" d="${RING}M9 9l6 6M15 9l-6 6"/>`,
};
const SAY: Record<string, [string, string]> = { '⭐': ['星标', 'Starred'], '✅': ['推荐', 'Good'], '❌': ['不推荐', 'Avoid'], '⚠': ['注意', 'Caution'], '🟢': ['绿', 'Green'], '🟡': ['黄', 'Yellow'], '🔴': ['红', 'Red'] };
const word = (m: string, lang: Lang, cell = false) => (m === '✅' && cell ? ['完成', 'Done'] : SAY[m])[lang === 'zh' ? 0 : 1];
/** 灯旁边一定看得到颜色的名字（RULES.md 第 6 节「记号」）：原文已经写了就不重复；没写就补上，和后面的字隔开。next 是灯后面的字 */
const lamp = (m: string, next: string, lang: Lang) => { const w = word(m, lang), n = next.trimStart(); return n.toLowerCase().startsWith(w.toLowerCase()) ? '' : w + (!/^[\p{L}\p{N}]/u.test(n) ? '' : lang === 'en' ? ', ' : /^[\u2e80-\u9fff]/.test(n) ? '，' : ' '); };
/** 只能放文字的地方（目录、搜索、问手册）：灯换成字，后面已经写了意思的和别的记号去掉 */
export const plain = (s: string, lang: Lang) => s.replace(new RegExp(`\\s*(${MARKS.join('|')})\\ufe0f?\\s*(?=(.?))`, 'gu'), (_, m, next, at) => ((LIGHT.test(m) ? !/[\p{L}\p{N}]/u.test(next) : at && next) ? ` ${word(m, lang)} ` : next ? ' ' : '')).trim();
/** 估一段字有多宽（15px）：汉字一格，数字、大小写字母、窄字母各算各的 */
const px = (s: string) => [...s.replace(/\ufe0f/g, '')].reduce((a, c) => a + (MARKS.includes(c) ? 22 : c > '\u2e80' ? 15 : /[0-9]/.test(c) ? 9 : /[mwMW—]/.test(c) ? 13 : /[A-Z]/.test(c) ? 9.8 : /[iljtfr.,:;'()|\s]/.test(c) ? 5 : 8.4), 0);
/** 一句中文里能换行的地方：词和词之间，标点跟着前面的词 */
const segmenter = new Intl.Segmenter('zh', { granularity: 'word' });
const words = (s: string) => [...segmenter.segment(s)].reduce<string[]>((a, x) => { if (a.length && (!x.isWordLike || /[（(「]$/.test(a.at(-1)!))) a[a.length - 1] += x.segment; else a.push(x.segment); return a; }, []);
/** 手机上的表，一列至少放得下四个字；比四个字短的不拆行，不会出现一行一个字的窄条 */
const FOUR = 64;
/** 最窄的手机（320 宽）正文只有 288，去掉外框 286。那里格子左右各留 4px（site.css），每列最长的词还排不进去，就不排成表，一行变一块 */
const NARROW = 286;
/** 表外面还套着框或缩进，里面就更窄：红框左右各 20 加边线 1，引用 22，例子、清单 24（site.css） */
const roomFor = (t: any) => NARROW - 42 * t.parents('.admonition.danger').length - 22 * t.parents('blockquote').length - 24 * t.parents('details.example, li').length;
/** 手机上（正文 342px）排成表时，一格最多几行。按浏览器分列宽的办法估：先给每列最长的词，剩下的按需要分 */
const phoneLines = (cols: string[][][], least: number[], pad = 25, room = 340) => {
  const min = least.map((x) => x + pad), max = cols.map((c, i) => Math.max(min[i], ...c.flat().map((x) => px(x) + pad))), low = min.reduce((a, b) => a + b, 0), more = max.reduce((a, b) => a + b, 0) - low;
  if (low > room) return Infinity;
  return Math.max(...cols.map((c, i) => { const w = more <= room - low ? max[i] : min[i] + ((room - low) * (max[i] - min[i])) / more; return Math.max(0, ...c.map((cell) => cell.reduce((a, x) => a + Math.max(1, Math.ceil((px(x) * (px(x) > w - pad ? 1.05 : 1)) / (w - pad + 1))), 0))); }));
};
/** 一格里哪里能换行。数字中间的连字符、逗号、斜线不能断：2026-05-08、1,500、3/15 都是一整块 */
const CUT = /(?:[\s，、。；：()（）\u2e80-\u9fff]|(?<!\d)[\/,-]|[\/,-](?!\d))+/;
/** 有一个小写的英文词就算英文：FAT、W18、run-8d.md 不算 */
const ENGLISH = /(^|[\s("'])[A-Z]?[a-z]{2,}(?=$|[\s,.;:?!)"'])/;
/** 三种排法，从宽到窄。同一张表，中文页和英文页用同一种：谁更放不下，就听谁的（view.ts 把两边的结果合起来，再传进来） */
export const LAYOUTS = ['fit', 'dense', 'cards'];
/** 手机上一行最多先看几格：超过 9 列的表，后面的收在加号里 */
const MANY = 9, FIRST = 4;
/** 「谁能定什么」那种表：三列以上，每个表头都是「谁 + 能做什么决定」。每一列是一张清单，同一行的几格没有关系，也没有行名。所以把一列的几格合成一格里的一张清单：电脑上三张清单并排，手机上一列一块，读屏也一列一列念。
    只认这一种说法，别的表照旧；表头换了说法，check/pages.test.mjs 会说 */
const DECIDES = /^(你|我|别人|客户|领导|对方).{0,3}(定|决定|建议|批准|拍板)$|^(You|Someone else|Others|The customer|(Your )?[Mm]anagement) (can )?(decide|recommend|suggest|propose|approve)s?$/;
export const sideBySide = (head: string[]) => head.length > 2 && head.every((h) => DECIDES.test(h));
/** 时间线都是示意，长短不照比例画。图下面那句话没说，就替它补上 */
const SCALE = /比例|to scale/i;
export type Out = { html: string; lead: string; steps: { id: string; t: string }[]; judge: null | { opts: string[]; pick: number }; modes: { own: string; head: string }[] };
export function enhance(html: string, lang: Lang, isCase: boolean, agreed: string[] = []): Out {
  const modes: Out['modes'] = [];
  const $ = cheerio.load(html, null, false);
  const h1 = $('h1').first();
  const h1id = h1.attr('id');
  h1.remove();
  // 没写标题的提示框，排版工具会自己填英文 Note，中文页换成中文
  if (lang === 'zh') $('.admonition-title').each((_, e) => { if ($(e).text().trim() === 'Note') $(e).text('说明'); });
  // 写进报告的那一段：小标签一行，英文标题一行。逗号留在页里，只是看不见，复制和读屏时字不会连在一起
  $('.admonition-title').each((_, e) => { const t = e.children[0] as any, m = t?.type === 'text' && t.data.match(/^\s*(写进报告|In the report)([，,]\s*)/); if (!m) return; t.data = t.data.slice(m[0].length); $(e).prepend(`<span class="tag">${m[1]}<span class="unseen">${m[2]}</span></span>`).parent().addClass('excerpt'); });
  // 段落开头反复出现的小标签（公开资料：、手册建议：）：字轻一点、颜色浅一点，只让标题和重点句跳出来
  { const label = (p: any) => { const b = $(p).contents().first(), n = b[0]?.next as any; if (!b.is('strong') || $(p).closest('blockquote, .admonition, .form, li, td').length) return; const inside = /[：:]\s*$/.test(b.text()), m = !inside && n?.type === 'text' && n.data.match(/^[：:]/); return inside || m ? { b, n, m, t: b.text().replace(/[：:]\s*$/, '') } : undefined; };
    const all = $('p').toArray().map(label).filter(Boolean) as any[], times = new Map<string, number>(); all.forEach((x) => times.set(x.t, (times.get(x.t) || 0) + 1));
    for (const { b, n, m, t } of all) if (/^(公开资料|手册建议|核对情况|Published sources|Handbook advice|Review status|Checked)$/.test(t) || (times.get(t)! > 3 && t.length < 32 && !/^(结果|目标|Result|Goal|Outcome)$/.test(t))) { if (m) { n.data = n.data.slice(1); b.append(m[0]); } b.addClass('run'); if (b.parent().text().trim() === b.text().trim()) b.parent().addClass('alone'); } }
  // 回到正文：写成字（样式表画 data-word），不用一个弯箭头让人猜。箭头留着，只是看不见，一条被引用几次时原文才对得上
  $('.footnote-backref').attr('title', lang === 'zh' ? '回到正文里引用它的地方' : 'Back to where it is used').removeAttr('aria-label').each((_, e) => { $(e).attr('data-word', lang === 'zh' ? '回正文' : 'Back').html(`<span class="unseen">${$(e).html()}</span>`); });
  // 同一条脚注被引用好几次时，几个返回箭头之间留空格，窄屏才能换行
  $('.footnote-backref + .footnote-backref').before(' ');
  // 脚注的号不能单独掉到下一行：和前面一个字拴在一起
  $('sup').each((_, e) => { const b = e.prev as any, m = b?.type === 'text' && b.data.match(/([\w-]+|[^\w\s])$/); if (m) { b.data = b.data.slice(0, m.index); $(e).replaceWith(`<span class="keep">${m[1].replace(/&/g, '&amp;').replace(/</g, '&lt;')}${$.html(e)}</span>`); } });
  // 折起来那一行：字包成一段，和右边的加号分开，不会被拉散
  $('summary').each((_, e) => { $(e).html(`<span>${$(e).html()}</span>`); });
  // 图：按名字画出来，按先后编号；带四行用法的，画在左边，用法在右边
  // 一页报告不编图号：它是页里的字。链到的那一节不在，就停下来，不留一条点了没反应的链接
  $('[data-figure]').filter((_, e) => isPage($(e).attr('data-figure')!)).each((_, e) => { const name = $(e).attr('data-figure')!, note = ($(e).children('p').first().html() ?? $(e).html() ?? '').trim(), h = drawn(lang, name); for (const [, id] of h.matchAll(/href="#([^"]+)"/g)) if (!$('[id]').toArray().some((x: any) => x.attribs.id === id)) throw new Error(`${name}（${lang}）链到 #${id}，这一页没有这一节`); $(e).replaceWith(h + (note ? `<p class="path-note">${note}</p>` : '')); });
  let count = 0; // 折起来的（通用画法、流程图）不编号，正文里看得到的图才排 1、2、3
  $('[data-figure]').each((_, e) => { const i = $(e).closest('details').length ? 0 : ++count, name = $(e).attr('data-figure')!, how = $(e).children('ul').first().addClass('how'), note = $(e).children('p').first().html() ?? $(e).html()!.trim(), cap = kindOf(name) === 'timeline' && !SCALE.test(note) ? note + (lang === 'zh' ? '长短不按比例。' : ' Not to scale.') : note; how.children('li').each((_, li) => { const b = $(li).children('strong').first(), after = b[0]?.next as any; const c = after?.type === 'text' && after.data.match(/^[：:]\s*/); if (c) { after.data = after.data.slice(c[0].length); b.append(`<span class="unseen">${c[0]}</span>`); } });
    $(e).replaceWith(`<figure class="fig${how.length ? ' method' : ''}" ${i ? `id="fig-${i}" ` : ''} data-kind="${kindOf(name)}">${how.length ? `<div class="pair">${drawn(lang, name)}${$.html(how)}</div>` : drawn(lang, name)}<figcaption>${i ? `<b>${lang === 'zh' ? '图' : 'Figure'} ${i}</b>` : ''}${cap}</figcaption></figure>`); });
  // 第一张图（或流程图）在第一节之前，又没有一页报告，就是这一页的主图：放在「结果」那一句下面，不放在它上面
  const lead = $.root().children('.path').length ? $([] as any[]) : $.root().children('.fig, pre.mermaid').first();
  // 每一步开头那一行：从上一步接过什么，交给下一步什么
  $('p').each((_, p) => { if (/^(接自|From )/.test($(p).children('strong').first().text())) { const [a, b] = $(p).html()!.split(/\s*→\s*/); if (b) $(p).addClass('handoff').html(`<span>${a}</span><i class="unseen" aria-hidden="true"> → </i><span>${b}</span>`); } });
  // 表头是哪一列的头，读屏要知道；中文页上整格都是英文的，标成英文，读屏才念得对。单位、编号、代码不算
  $('thead th').attr('scope', 'col');
  if (lang === 'zh') $('td, th').each((_, e) => { const k = $(e).clone(); k.find('code, sup, svg').remove(); const t = k.text(); if (!/[\u2e80-\u9fff]/.test(t) && !$(e).attr('lang') && ENGLISH.test(t.replace(/[\d.,]+\s*[A-Za-zμ°Ω%\/·]+/g, ' '))) $(e).attr('lang', 'en'); });
  // 表格：记下列数；第一列全是 A、B、C 的当成分级；手机上每格带上自己的表头
  $('table').each((_, el) => {
    const t = $(el), head = t.find('thead th').map((_, h) => { const k = $(h).clone(); k.find('sup').remove(); return k.text().trim(); }).get(), lists = sideBySide(head) && !t.closest('.form').length;
    if (lists) { const [top, ...rest] = t.find('tbody tr').toArray(); if (rest.length) { $(top).children().each((c, td) => { const all = [td, ...rest.map((r) => $(r).children().get(c)!)].filter((x) => $(x).text().trim()); $(td).html(`<ul>${all.map((x) => `<li>${$(x).html()}</li>`).join('')}</ul>`); }); $(rest as any).remove(); } }
    const rows = t.find('tbody tr');
    const n = head.length || rows.first().children().length;
    const first = rows.map((_, r) => $(r).children().first().text().trim()).get();
    const level = first.length > 1 && first.every((x) => /^[A-D]$/.test(x)) && new Set(first).size === first.length;
    rows.each((_, r) => { $(r).children().each((i, c) => { if (head[i]) { const l = plain(head[i], lang); $(c).attr('data-l', px(l) > 104 ? words(l).join('\u200b') : l); }; if (level && i === 0) $(c).attr('data-lv', first[$(r).index()]); }); });
    // 一种表格，三种排法，都不横着滑：放得下就排成表；每格只有一两个字的（排期表）缩紧；放不下就一行变一张卡，每格带自己的表头
    const text = (c: any) => { const k = $(c).clone(); k.find('br').replaceWith('\n'); k.find('p, li').append('\n'); return k.text().replace(/([🟢🟡🔴])\ufe0f?[^\S\n]*/gu, (a: string, m: string, at: number, all: string) => m + lamp(m, all.slice(at + a.length).split('\n')[0], lang)).split('\n').map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean); };
    const cells = Array.from({ length: n }, (_, c) => rows.map((_, r) => $(r).children().eq(c)[0]).get()), body = cells.map((l) => l.map(text)), one = body.map((l) => l.map((x) => x.join(' ')));
    // 第一列只放号（D0、1、①）：收成窄窄一列。号是 1、2、3 排下来的，手机上放在第一句话旁边
    const mark = rows.length > 0 && rows.toArray().every((r) => $(r).children().first().children('.no').length), code = n > 1 && rows.length > 1 && one[0].every((x) => /^([A-Z]{1,3}[- ]?)?\d{1,3}$/.test(x)), order = code && one[0].every((x, i) => +x === i + +one[0][0]) && +one[0][0] < 2, thin = (c: number) => !c && (mark || code || level);
    const cols = cells.map((_, c) => { const v = [head[c] || '', ...one[c]], long = Math.max(...v.map(px)), word = Math.max(1.05 * Math.max(0, ...words(head[c] || '').flatMap((w) => w.split(CUT)).map(px)), ...one[c].map((x) => Math.max(0, ...x.split(CUT).map(px)))); return { long, word, need: thin(c) ? Math.max(56, word + 17) : Math.max(word, Math.min(long, c ? 92 : 110)) + 33, tiny: Math.max(0, ...one[c].map(px)) <= 34 }; });
    const need = cols.reduce((a, c) => a + c.need, 0), small = cols.map((c) => Math.max(15, c.word, Math.min(FOUR, c.long * 1.05))), slim = !lists && rows.length > 0 && small.reduce((a, w) => a + w + 9, 0) <= roomFor(t) && phoneLines(cells.map((_, c) => [[head[c] || ''], ...body[c]]), small) <= 3;
    // 缩紧（13px 的字，左右少留一点）：格子都是一两个字的排期表；或者六列以上、多半的格子是短词，缩紧以后一格不超过 4 行，像要竖着看的技能矩阵
    const S = 15 / 13, tight = cols.filter((c) => c.tiny).length >= n - 3 && n > 7 && cols.every((c, i) => !i || c.word <= (528 / (n - 1) - 9) * S), all = one.slice(1).flat().filter(Boolean), short = n > 5 && all.filter((x) => px(x) <= 110).length >= all.length * 0.6 && phoneLines(cells.map((_, c) => [[head[c] || ''], ...body[c]]), cols.map((c, i) => Math.max(thin(i) ? 40 * S : 0, c.word * 1.03)), 17 * S, 702 * S) <= 4;
    const own = lists || need <= 704 ? 'fit' : tight || short ? 'dense' : 'cards', layout = LAYOUTS[Math.max(LAYOUTS.indexOf(own), LAYOUTS.indexOf(agreed[modes.length]))];
    if (!t.closest('.form').length) modes.push({ own, head: head.join('|') });
    const mode = layout + (tight && layout === 'dense' ? ' tight' : '') + (slim && layout !== 'cards' ? ' slim' : '');
    if (!t.closest('.form').length) {
      if (slim) cells.forEach((l, c) => { const wide = cols[c].long > FOUR; [t.find('thead th').get(c), ...l].forEach((e, i) => { if (!e) return; const w = i ? px(one[c][i - 1]) : px(head[c] || ''); if (w <= FOUR) $(e).addClass('whole'); else if (wide) $(e).addClass('roomy'); }); });
      // 数量靠右，个位对个位；只有一横的格子记一下，手机上不占一行
      const num = /^[~≈≤≥<>+−±-]?\d[\d,]*(\.\d+)?\s?(%|[a-zA-Zμ°℃]{1,4}|[件个天片次台秒元人])?$/, dash = /^[—–-]$/;
      cells.forEach((l, c) => { l.forEach((e, i) => { if (dash.test(one[c][i])) $(e).addClass('nil'); }); if (c && l.length > 1 && one[c].some((x) => num.test(x)) && one[c].every((x) => num.test(x) || dash.test(x))) $([...l, ...t.find('thead th').eq(c).get()]).addClass('q'); });
      // 手机上表头在左、字在右（208px）。字多的那一列，表头放到上面、字占满一行（308px），反而更短
      cells.forEach((l, c) => { if (!c && rows.length > 1) return; const w = body[c].map((x) => x.map(px)), tall = (room: number, more: number) => w.reduce((a, x) => a + (x.length ? more + x.reduce((b, y) => b + Math.ceil(y / room), 0) : 0), 0); if (tall(308, 0.85) < tall(208, 0) * 0.85) $(l).addClass('long'); });
      // 表头和短的格子不换行。一列一列地加，先加短的；字多的那几列先留出 120 到 170px
      if (layout !== 'cards' && !/tight/.test(mode)) { const K = layout === 'dense' ? 13 / 15 : 1, P = layout === 'dense' ? 17 : 33, heads = t.find('thead th').toArray(), now = cols.map((c, i) => Math.max(K < 1 ? (thin(i) ? 40 : c.word * K + P) : c.need, thin(i) ? 0 : Math.min(c.long * K, Math.max(120, Math.min(170, c.long / 2.5)) * K) + P)), put = (l: any[], w: number, c: number) => { const next = Math.max(now[c], w * K + (thin(c) ? 17 : P)); if (now.reduce((a, b) => a + b, 0) - now[c] + next > 704) return; now[c] = next; l.forEach((e) => $(e).addClass('nw')); };
        for (const top of [94, 128, 152]) cells.forEach((l, c) => { const short = l.filter((_, i) => body[c][i].length === 1 && px(one[c][i]) <= top); put(short, Math.max(0, ...short.map((e) => px(one[c][l.indexOf(e)]))), c); if (heads[c] && px(head[c]) <= top) put([heads[c]], px(head[c]) * 1.05, c); }); }
      if (layout === 'dense') cells.forEach((l, c) => { if (c && cols[c].tiny && !$(l[0]).hasClass('q')) $([...l, ...t.find('thead th').eq(c).get()]).addClass('mid'); });
      // 列太多的：手机上一行先看前 4 格，别的收在一个加号里（不用脚本，样式表看它开着没有）。电脑上照样整行都在
      if (n > MANY) rows.each((_, r) => { const full = $(r).children().toArray().filter((e) => text(e).length && !$(e).hasClass('nil')), rest = full.slice(FIRST); if (rest.length < 2) return; $(rest).addClass('more'); $(full[FIRST - 1]).after(`<td class="rest" data-pagefind-ignore><details><summary><span>${lang === 'zh' ? `其余 ${rest.length} 格` : `${rest.length} more`}</span></summary></details></td>`); });
      // 表头只在词和词之间换行
      t.find('thead th').find('*').addBack().contents().each((_, x: any) => { if (x.type === 'text' && /[\u2e80-\u9fff]{3}/.test(x.data)) { const w = words(x.data); if (w.length > 1) $(x).replaceWith(w.map((y) => y.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('<wbr>')); } });
    }
    const len = t.text().replace(/\s/g, '').length;
    if (t.closest('.form').length) { const pairs = n % 2 === 0 && n > 2 && rows.length > 0 && rows.toArray().every((r) => [0, 2].every((c) => $(r).children().eq(c).text().trim())) && rows.toArray().some((r) => !$(r).children().eq(1).text().trim()); if (pairs && head.length) { t.find('thead th').each((_, h) => { (h as any).tagName = 'td'; }); t.find('tbody').prepend(t.find('thead tr')); t.find('thead').remove(); head.length = 0; t.find('[data-l]').removeAttr('data-l'); } if (head[0] === '#' || /^#$/.test(rows.first().children().first().text().trim())) t.addClass('numbered'); // 空表里最长的词放不进平分的一格时：各列按字分宽窄；还放不下（十几列的登记表），一行变成一块一块带名字的空格
      const least = cols.map((c, i) => Math.max(c.word, ...words(head[i] || '').map((w) => Math.max(...w.split(/\s+/).map(px)))) * 1.06 + 25), fits = least.every((w) => w <= 638 / n) ? '' : least.reduce((a, b) => a + b, 0) <= 638 ? ' own' : ' fields';
      t.wrap(`<div class="tb form-t${head.length ? fits : ' kv'}"></div>`); return; }
    t.wrap(`<div class="tb c${n}${level ? ' lv' : ''}${mark || order ? ' num' : code ? ' code' : ''}${n === 2 && rows.length > 2 ? ' two' : ''}${lists ? ' lists' : rows.length === 1 ? ' one' : ''} ${mode}${n >= 4 || len / Math.max(1, rows.length) > 90 ? ' out' : ''}"></div>`);
  });
  // 案例：五步，每一步包起来，前面一个号。最后的「下一步」是写给读者的，不是案例里的第六步，不编号
  const steps: Out['steps'] = [];
  let judge: Out['judge'] = null;
  if (isCase) {
    const hs = $('h2').toArray().filter((h) => !/^\s*(下一步|Next step)/i.test($(h).text()));
    hs.forEach((h) => {
      const id = $(h).attr('id') || '', text = $(h).text();
      const sec = $('<section class="step"></section>');
      const rest = $(h).nextUntil('h2');
      $(h).before(sec); sec.append(h as any).append(rest as any);
      steps.push({ id, t: text });
      const ol = sec.find('ol').first(), body = sec.text(); // 先选错后来又改的，以最后一次为准；中英文的答案要一样，check/pages.test.mjs 会比
      const m = [...body.matchAll(/选了?\s*([1-4])。/g)].at(-1) || [...body.matchAll(/(?:chose|picked|went with|selected|choose|choice[^.]{0,20})\s*(?:option\s*)?([1-4])\b/gi)].at(-1) || body.match(/\bOption ([1-4])\b[^.]*\bchosen/i);
      if (!judge && /^(判断|Judg|Decision|The call|Options)/i.test(text) && ol.length && m && ol.children('li').length >= 2 && ol.children('li').length <= 4) {
        const opts = ol.children('li').map((_, li) => $(li).text().trim()).get();
        judge = { opts, pick: +m[1] };
        // 选之前不剧透：去掉粗体，后面的理由先收起来，没有 JS 时照常全部显示
        ol.addClass('opts').attr('data-pick', m[1]);
        ol.find('strong').each((_, s) => { $(s).addClass('ans'); });
        const why = ol.nextAll();
        ol.after('<div class="why"></div>'); sec.find('.why').append(why as any);
      }
    });
  }
  // 案例开头那行「标签」是资料，不是谁说的话
  $('blockquote').first().each((_, b) => { if (/^\s*(标签|Tags)[：:]/.test($(b).text())) $(b).replaceWith($('<div class="tags"></div>').append($(b).contents())); });
  // 示范对话：一人一句，左边对方，右边你
  $('blockquote').each((_, b) => {
    const ps = $(b).children('p').toArray(); if (ps.length < 3) return;
    const who = ps.map((p) => ($(p).children('strong').first().text().match(/^([A-Z][\w .]{0,24}):$/) || [])[1]);
    if (who.filter(Boolean).length < ps.length || new Set(who).size < 2) return;
    $(b).addClass('talk'); ps.forEach((p, i) => { $(p).children('strong').first().remove(); const me = who[i] === 'PM'; $(p).wrap(`<div class="tn${me ? ' i' : ''}"></div>`); $(p).parent().prepend($('<b></b>').text(me ? (lang === 'zh' ? '你' : 'You') : who[i]!)); });
  });
  // 很长的公式：在逗号、& 后面可以换行，不会伸出去，复制出来的字不变
  $('pre code').each((_, c) => { if (/\S{30,}/.test($(c).text())) $(c).find('*').addBack().contents().each((_, t: any) => { if (t.type === 'text') $(t).replaceWith(t.data.split(/(?<=[,&(，、])/).map((x: string) => x.replace(/[&<>]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' } as any)[m])).join('<wbr>')); }); });
  // 自测
  $('h2').each((_, h) => { if (/^(自测|Self-check|Check yourself|Quick check|Test yourself)/i.test($(h).text())) $(h).nextAll('ol,ul').first().addClass('selftest'); });
  // 每页开头「结果 / 目标」那一句：提到最前面，读者先看到结论。只挪位置，字不变
  $('p').slice(0, 5).each((_, p) => { if (/^(结果|目标|Result|Goal|Outcome)[：:]?$/.test($(p).children('strong').first().text().trim()) && $(p).contents().first().is('strong')) $(p).addClass('goal'); });
  const goal = $.root().children('.goal').first(); if (goal.length) $.root().prepend(goal);
  // 主结构（一页报告，或者主图）：结果那一句下面就是它，第一屏看完整件事。一页报告下面那句话跟着它走
  { const path = $.root().children('.path').first(), main = path.length ? path : lead; if (main.length && !main.prevAll('h2').length) { const all = [...main.get(), ...main.next('.path-note').get()]; if (goal.length) goal.after(all as any); else $.root().prepend(all as any); } }
  // 案例：「结果」那一节的第一句抄到最前面，先知道最后怎样，再看怎么走到那一步。标签挪到最后
  if (isCase && steps.length) { const s = steps.find((x) => /^(结果|Result|Outcome)/.test(x.t)), one = s && $('#' + s.id).nextAll('ul, ol, p').first(), first = one && (one.is('p') ? one : one.children('li').first()); if (first?.length) { const g = $('<p class="goal"></p>').append($('<strong></strong>').text(s!.t), lang === 'zh' ? '：' : ': ', first.clone().contents(), ' ', $(`<a href="#${s!.id}"></a>`).text(lang === 'zh' ? '看完整结果' : 'Full result')); g.find('[id]').removeAttr('id'); g.find('sup, br').remove(); $.root().prepend(g); } $.root().append($('.tags').first()); }
  // 重点句：正文里整句加粗的，加一层浅蓝底，每节最多一句，扫一眼就能看到。要从一句的开头加粗到一句的结尾；半句、标签、术语都不加
  const END = /[。！？!?.…][”」』"'’）)\]]*$/, before = (s: any) => { let t = ''; for (let x = s.prev; x; x = x.prev) t = $(x).is('sup') ? t : (x.type === 'text' ? x.data : $(x).text()) + t; return t.trim(); }, following = (s: any) => { let x = s.next; while (x && ($(x).is('sup') || (x.type === 'text' && !x.data.trim()))) x = x.next; return x ? (x.type === 'text' ? x.data : $(x).text()).trim() : ''; };
  const whole = (s: any) => { const b = before(s); return (!b || END.test(b)) && (END.test($(s).text().trim()) || /^[。！？!?.]/.test(following(s))); };
  const kpIn = new Set<string | undefined>(); const goalFirst = $('.goal').length > 0;
  $('p > strong, li > strong, td > strong').each((_, s) => { const t = $(s).text().trim(), n = [...t].reduce((a, c) => a + (c > '\u2e80' ? 2 : 1), 0); if (n >= (lang === 'zh' ? 24 : 36) && whole(s) && !$(s).closest('.goal, .opts, .selftest, .admonition-title, .talk, .form, td:first-child').length) {
    // 一节最多一句；列表开头的那几个字是标签，不算；开头已经有「结果」那一条，第一节之前就不再加
    if ($(s).parent().is('li') && !(s as any).prev?.data?.trim() || $(s).parents('li').length && !$(s).parent().contents().toArray().slice(0, $(s).index() + 1).some((x: any) => x !== s && $(x).text().trim())) return;
    let top: any = s; while (top.parent && top.parent.type !== 'root' && top.parent.name !== 'section') top = top.parent; let h: any = top; while (h && h.name !== 'h2') h = h.prev;
    const where = h ? $(h).attr('id') : top.parent?.name === 'section' ? $(top.parent).find('h2').attr('id') : ''; if (!where && goalFirst || kpIn.has(where)) return; kpIn.add(where); $(s).addClass('kp'); } });
  // 彩色小图最后换：前面量列宽、认标签时还要看原来的字。代码块是给人整段复制的，不动
  $('*').contents().each((_, x: any) => { if (x.type !== 'text' || !ONE.test(x.data) || $(x).closest('pre, script, style, svg').length) return;
    const box = $(x).closest('td, th, li, p, summary, h2, h3, h4, dt, dd'), all = box.text(), cell = box.is('td'); let html = '', at = 0; const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    for (const m of x.data.matchAll(ANY)) { const rest = x.data.slice(m.index! + m[0].length), light = LIGHT.test(m[1]), w = word(m[1], lang, cell), alone = !rest.trim() && all.trimEnd().endsWith(m[0]) && (light || (cell && m[1] === '✅'));
      const said = light ? lamp(m[1], rest.trim() ? rest : alone ? '' : $(x.next).text(), lang) : '', name = said.match(/^[\p{L}]*/u)![0], other = said && $(x).closest('[lang]').attr('lang');
      html += esc(x.data.slice(at, m.index)) + `<span class="mk"${light ? ' data-ring' : ''}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DRAW[m[1]]}</svg>${light ? (other && other !== lang ? `<span lang="${lang}">${name}</span>` : name) : rest.trimStart().startsWith(w) ? '' : alone ? w : `<span class="unseen" data-pagefind-ignore>${w} </span>`}</span>${said.slice(name.length)}`; at = m.index! + m[0].length; if (!alone && (!light || !name || said !== name) && /^\s/.test(x.data.slice(at))) at++; }
    $(x).replaceWith(html + esc(x.data.slice(at))); });
  $('td[scope]').removeAttr('scope');
  if (h1id) $.root().prepend(`<span id="${h1id}" class="anc"></span>`);
  return { html: $.html(), lead: '', steps, judge, modes };
}
