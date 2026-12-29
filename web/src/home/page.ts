// 首页的第一屏：一句大字，一个问题，一行写字的地方；答案就在原地出来（static/cut.js）。样子在 src/styles/system/cut.css，字在 words.ts
import { COPY, EXAMPLE_CARDS } from './words.ts'; import { DANGER } from './danger.ts'; import { escape as e, icon, languageMenu, places, type Lang } from './parts.ts';
/** 照片：手机只要中间一段，电脑要整张。大小由 scripts/home_picture.py 定，出处见 static/pictures/spark.txt。sizes 里的数是 cut.css 里 --cut-wide 的宽（手机那一段是它的一半） */
const picture = () => { const set = (name: string, kind: string, widths: number[]) => widths.map((w) => `/pictures/${name}-${w}.${kind} ${w}w`).join(', '), source = (kind: string, phone: boolean) => `<source type="image/${kind}"${phone ? ' media="(max-width:767px)"' : ''} srcset="${phone ? set('spark-phone', kind, [900, 1400]) : set('spark', kind, [1600, 2400])}" sizes="${phone ? 'max(86vh, 122vw)' : 'max(126vw, 240vh)'}">`;
  return `<picture class="home-pic">${source('avif', true)}${source('webp', true)}${source('avif', false)}${source('webp', false)}<img src="/pictures/spark.jpg" alt="" width="1600" height="841" fetchpriority="high" decoding="async"></picture>`; };
/** 首页的正文。files 是脚本要取的几个文件的网址，带内容指纹，由 Home.astro 给 */
// 表单的去处只在脚本没来的时候用：按箭头就去整本手册。写字的框没有名字，所以打的字不会跟着进网址
export const homePage = (lang: Lang, files: Record<'way' | 'guard' | 'table', string>) => { const c = COPY[lang], u = places(lang);
  return `<section class="home-first on-black"><div class="home-scene" aria-hidden="true">${picture()}<i class="home-shade"></i><i class="home-shade is-later"></i><i class="home-hot"></i><canvas class="home-sparks"></canvas><i class="home-line"></i></div>
<div class="home-top"><a class="home-name" href="${u.home}" data-home="${lang}">Yokoten</a>${languageMenu(lang)}</div>
<div class="home-say"><p class="home-who">${c.who}</p><h1>${c.h1.map((x) => `<span>${x}</span>`).join(lang === 'zh' ? '' : ' ')}</h1></div>
<form class="home-ask" action="${u.handbook}" autocomplete="off" data-way="${files.way}" data-guard="${files.guard}" data-table="${files.table}"><label for="home-q">${c.ask}</label><div class="home-field"><input id="home-q" type="text" maxlength="140" dir="auto" spellcheck="false" enterkeyhint="go" aria-describedby="home-eg home-note"><span class="home-ghost" aria-hidden="true"><i class="home-caret"></i><span class="home-eg" id="home-eg"><span>${c.say.eg}</span>${e(c.say.examples[0])}</span></span><button type="submit" aria-label="${c.go}">${icon('arrow', 20)}</button></div></form>
<noscript><a class="home-open" href="${u.handbook}">${c.open} →</a></noscript>
<p class="home-more"><a href="${u.handbook}">${c.book} →</a><span id="home-note">${c.note}</span></p>
<div class="home-answer" hidden><p class="home-heard" translate="no"></p><div class="home-below"></div></div>
<p class="visually-hidden" role="status"></p>
<script type="application/json" id="home-words">${JSON.stringify({ ...c.say, cards: EXAMPLE_CARDS, book: u.handbook, danger: DANGER, line: u.line }).replace(/</g, '\\u003c')}</script></section>`; };
