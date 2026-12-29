// 首页和页脚用的小零件。每个函数收字和网址，还一段 HTML，和 src/figures/ 一样；不装任何包也能在 Node 里画出来
import { NOTICE } from '../lib/site.ts';
export type Lang = 'zh' | 'en';
export const escape = (text: string | number) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const PATHS = {
  down: 'M7 10l5 5 5-5', check: 'M5 12.5l4.5 4.5L19 7.5', arrow: 'M5 12h14M13 6l6 6-6 6',
  globe: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17',
};
export const icon = (name: keyof typeof PATHS, size: 16 | 20) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;
const hidden = (text: string) => `<span class="visually-hidden">${text}</span>`;

/** 语言菜单、页脚的字。英文是底稿 */
export const WORDS = {
  en: { skip: 'Skip to content', language: 'Language',
    foot: ['Tools', 'Handbook', 'Examples', 'About'], links: { project: 'Project tracker', templates: 'Templates', checklists: 'Checklists', metrics: 'Line metrics calculator', chapters: 'All nine chapters', ask: 'Ask the handbook', terms: 'Glossary', english: 'Talking to customers', practice: 'Practice', samples: 'Sample projects', cases: 'Cases', about: 'About Yokoten', mistake: 'Report a mistake', sources: 'Sources and credits', agents: 'For AI agents', github: 'GitHub' },
    name: 'Yokoten is a Japanese factory word: what one line learns, every line uses.', license: 'Text CC BY-SA 4.0. Scripts MIT.' },
  zh: { skip: '跳到正文', language: '语言',
    foot: ['工具', '手册', '示例', '关于'], links: { project: '项目台账', templates: '模板', checklists: '检查表', metrics: '产线指标计算表', chapters: '全部九章', ask: '问手册', terms: '术语表', english: '工作英语', practice: '练习', samples: '示例项目', cases: '案例', about: '关于 Yokoten', mistake: '报告错误', sources: '参考与致谢', agents: '给 AI 用', github: 'GitHub' },
    name: 'Yokoten 就是横展：一条线学到的，让每条线都用上。', license: '内容 CC BY-SA 4.0，脚本 MIT。' },
};
const REPO = 'https://github.com/coo1white/yokoten';
/** 页脚、首页要去的地方，都是网站上已经有的网址 */
export const places = (lang: Lang) => { const base = lang === 'zh' ? '/' : '/en/', x = lang === 'zh' ? '' : '-en', files = '/assets/downloads/';
  return { home: lang === 'zh' ? '/zh/' : '/', handbook: base + 'chapters/', tracker: `${files}project-book${x}.html`, trackerExcel: `${files}project-book${x}.xlsx`,
    project: base + 'hardware/how-to/project-book/', templates: base + 'toolbox/#templates', checklists: base + 'toolbox/#checklists', metrics: base + 'hardware/reference/metrics/', line: base + 'hardware/how-to/handle-line-abnormality/', ask: base + 'ask/', terms: base + 'terms/', english: base + 'english/', practice: base + 'quiz/', samples: base + 'projects/', cases: base + 'toolbox/#cases', about: base + 'about/', sources: base + 'references/',
    agents: '/llms.txt', github: REPO, mistake: REPO + '/issues/new?template=content.md' }; };

const LANGUAGES = [['en', 'en', 'English'], ['zh', 'zh-Hans', '简体中文']] as const;
const languages = (lang: Lang) => LANGUAGES.map(([key, code, name]) => { const isNow = key === lang; return `<li><a class="nav-row" href="${places(key).home}" lang="${code}" hreflang="${code}" data-lang-to="${key}"${isNow ? ' aria-current="true"' : ''}><span class="nav-word">${name}</span>${isNow ? `<span class="nav-tick">${icon('check', 20)}</span>` : ''}</a></li>`; }).join('');
export const languageMenu = (lang: Lang, up = '') => `<details class="lang-menu${up}"><summary class="head-item">${hidden(WORDS[lang].language + (lang === 'zh' ? '：' : ': '))}${icon('globe', 20)}${LANGUAGES.find(([k]) => k === lang)![2]}<span class="down">${icon('down', 16)}</span></summary><ul>${languages(lang)}</ul></details>`;

/** 旧首页各段的名字（/#tracker 这些），以前发出去的网址里有：现在落在页脚里那一段去的地方 */
const OLD: Record<string, string> = { project: 'tracker', templates: 'files', chapters: 'book', agents: 'ai' };
export const footer = (lang: Lang) => { const w = WORDS[lang], u = places(lang) as Record<string, string>, groups: (keyof typeof w.links)[][] = [['project', 'templates', 'checklists', 'metrics'], ['chapters', 'ask', 'terms', 'english', 'practice'], ['samples', 'cases'], ['about', 'sources', 'mistake', 'agents', 'github']];
  return `<footer class="site-foot"><div class="wrap"><div class="foot-columns">${groups.map((keys, i) => `<nav aria-label="${w.foot[i]}"><h2>${w.foot[i]}</h2><ul>${keys.map((k) => `<li${OLD[k] ? ` id="${OLD[k]}"` : ''}><a href="${k === 'chapters' ? u.handbook : u[k]}">${w.links[k]}</a></li>`).join('')}</ul></nav>`).join('')}</div><div class="foot-end"><div><p class="foot-name">${w.name}</p><p>${NOTICE[lang]}</p><p>${w.license}</p></div>${languageMenu(lang, ' up')}</div></div></footer>`; };
