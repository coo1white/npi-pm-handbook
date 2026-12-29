// 打开以后才由脚本画出来的画面。检查外观只看存好的 HTML 会漏掉它们（做题页就这样漏过一次），所以这里像读者一样点到那一步，再把画面交出来。
// 每个画面：名字、网址、怎么走到那一步。design/check.mjs 逐个查；要看图时，node design/drawn.mjs 文件夹，把 HTML 存下来交给排版程序。
import fs from 'node:fs'; import { file, open, realMermaid, until, wait } from '../check/site.mjs';
const type = (a, el, v) => { el.value = v; el.dispatchEvent(new a.w.Event('input', { bubbles: true })); };
const search = (q, sel = '#sres > *') => async (a) => { a.$('[data-search]').click(); if (q) { type(a, a.$('#sq'), q); await until('搜索结果', () => a.$(sel)); await wait(60); } };
// 首页：说一句话，等答案。vague 从反问的例句里找一句现在真的会反问的
const say = (text) => async (a) => { a.$('#home-q').value = text; a.$('.home-ask').dispatchEvent(new a.w.Event('submit', { bubbles: true, cancelable: true })); await until('首页的答案', () => a.$('.home-below h2')); };
const vague = async (a) => { const lang = a.d.documentElement.lang, { open: way } = await import('../static/way/way.js'), find = way(JSON.parse(fs.readFileSync(file(`/way/${lang}.json`), 'utf8')), lang).find, text = VAGUE[lang].find((x) => find(x).kind === 'ask'); if (!text) throw new Error(`没有一句会反问，换几句：${lang}`); await say(text)(a); };
const VAGUE = { zh: ['老板催进度', '明天要去客户那边', '这事怎么办', '有个问题', '客户', '帮帮我'], en: ['customer is angry', 'who approves this', 'what do I do now', 'there is a problem', 'help me', 'the customer'] };
const answered = (a) => until('答复', () => a.$('[data-ans] h2'));
const hash = (q) => '#q=' + encodeURIComponent(q);
const both = (name, zh, en, go, opt) => [{ name: name + '-zh', url: zh, go, ...opt }, { name: name + '-en', url: en, go, ...opt }];

// 做题页：排复习的程序是后加载的，这里替浏览器把它装上；记录按需要先写好
const DAY = 864e5, iso = (n) => new Date(Date.now() + n * DAY).toISOString();
const day = (n) => { const d = new Date(Date.now() + n * DAY); return `${d.getFullYear()}-${('0' + (d.getMonth() + 1)).slice(-2)}-${('0' + d.getDate()).slice(-2)}`; };
const bank = (lang) => JSON.parse(fs.readFileSync(file(lang === 'en' ? '/en/quiz/questions.json' : '/quiz/questions.json'), 'utf8')).questions;
const card = (due) => ({ due: iso(due), stability: 2.3, difficulty: 2.1, scheduled_days: 2, reps: 2, lapses: 0, learning_steps: 0, state: 2, last_review: iso(due - 2) });
const record = ({ due = 0, tried = 0, fresh = 0, scope = ['q', 'c'] } = {}) => JSON.stringify({
  q: Object.fromEntries(bank().filter((_, i) => i % 3 === 0).slice(0, tried).map((q, i) => [q.id, { tries: 1, ok: +(i % 4 > 0), last: i % 4 > 0, at: 1 }])),
  srs: Object.fromEntries(bank().slice(0, due).map((q) => [q.id, card(-1)])),
  days: fresh || tried ? { [day(0)]: { reviews: fresh, fresh }, [day(-1)]: { reviews: 9, fresh: 9 }, [day(-2)]: { reviews: 9, fresh: 9 } } : {},
  settings: { newPerDay: 10, scope },
});
const fsrs = (w) => {
  const add = w.document.head.appendChild;
  w.document.head.appendChild = function (n) {
    if (n.tagName !== 'SCRIPT') return add.call(this, n);
    const f = file(new URL(n.src).pathname);
    setTimeout(() => { if (!f) { n.onerror(); return; } w.eval(fs.readFileSync(f, 'utf8')); n.onload(); }, 0);
    return n;
  };
};
// 刚换完画面 0.3 秒内的点击不算，所以每按一次都等一等
const press = (a, t) => { const b = a.$$('#quiz-app button').find((x) => x.textContent.startsWith(t)); if (!b) throw new Error(`没有「${t}」这个按钮`); b.click(); return wait(320); };
const ready = (a) => until('做题页', () => a.$('.qz-big, .qz-unsaved'));
const T = (a, z, e) => (a.d.documentElement.lang === 'en' ? e : z);
const tick = (a, sel) => { const i = a.$(sel); i.checked = true; i.dispatchEvent(new a.w.Event('change', { bubbles: true })); };
const only = async (a, kind) => { tick(a, `input[name="type"][value="${kind}"]`); await press(a, T(a, '开始练习', 'Start practice')); };
const today = (a) => press(a, T(a, '开始今天的', "Start today's"));
const answer = async (a, right) => {
  const stem = a.$('.qz-stem').textContent, q = bank(a.d.documentElement.lang).find((x) => x.stem === stem);
  const keys = right ? q.answer : [Object.keys(q.options).find((k) => !q.answer.includes(k))];
  for (const k of keys) await press(a, k + '. ');
  if (q.type === 'multi') await press(a, T(a, '提交', 'Submit'));
};
const quiz = (name, go, opt = {}) => both('quiz-' + name, '/quiz/', '/en/quiz/', async (a) => { await ready(a); await go(a); }, { before: fsrs, ...opt, ...(opt.rec ? { store: { 'npi-pm-handbook:quiz:v1': record(opt.rec) } } : {}) });

// 开口练：假的麦克风，能走到录音、录好这两步
const mic = (w) => {
  Object.defineProperty(w.navigator, 'mediaDevices', { value: { getUserMedia: async () => ({ getTracks: () => [{ stop() {} }] }) }, configurable: true }); w.URL.createObjectURL = () => 'blob:x'; w.URL.revokeObjectURL = () => {};
  w.MediaRecorder = class { constructor() { this.state = 'inactive'; } start() { this.state = 'recording'; } stop() { this.state = 'inactive'; this.onstop(); } };
};
const speak = async (a) => { a.$('[data-rec]').click(); await until('在录', () => a.$('[data-say]').classList.contains('on')); };

export const STATES = [
  ...quiz('first-day', () => {}),
  ...quiz('coming-back', () => {}, { rec: { due: 7, tried: 48 } }),
  ...quiz('all-done', () => {}, { rec: { tried: 12, fresh: 10 } }),
  ...quiz('settings-open', (a) => { a.$('.qz-plan').open = true; a.$('.qz-more').open = true; tick(a, 'input[name="lvl"]'); }),
  ...quiz('nothing-matches', (a) => { a.$('.qz-more').open = true; tick(a, 'input[name="mode"][value="wrong"]'); }),
  ...quiz('question', (a) => only(a, 'single')),
  ...quiz('several-answers', async (a) => { await only(a, 'multi'); await press(a, 'A. '); await press(a, 'C. '); }),
  ...quiz('wrong', async (a) => { await only(a, 'single'); await answer(a, false); }),
  ...quiz('right-in-review', async (a) => { await today(a); await answer(a, true); }, { rec: { due: 3, scope: ['q'] } }),
  ...quiz('open-question', async (a) => { await only(a, 'open'); await press(a, T(a, '显示参考答案', 'Show model answer')); }),
  ...quiz('card-front', today, { rec: { scope: ['c'] } }),
  ...quiz('card-back', async (a) => { await today(a); await press(a, T(a, '显示答案', 'Show answer')); }, { rec: { scope: ['c'] } }),
  ...quiz('set-finished', async (a) => { await only(a, 'single'); await answer(a, true); await press(a, T(a, '结束', 'End')); }),
  ...quiz('not-saved', async (a) => { await only(a, 'single'); await answer(a, true); }, { before: (w) => { fsrs(w); w.Storage.prototype.setItem = () => { throw new Error('满了'); }; } }),
  ...both('quiz-not-loaded', '/quiz/', '/en/quiz/', ready, { before: (w) => { fsrs(w); w.fetch = async () => { throw new Error('断网'); }; } }),
  { name: 'search-found-zh', url: '/toolbox/', go: search('良率') }, { name: 'search-found-en', url: '/en/toolbox/', go: search('yield') },
  { name: 'search-none-zh', url: '/toolbox/', go: search('红烧肉怎么做才香') }, { name: 'search-none-en', url: '/en/toolbox/', go: search('pasta') },
  // 首页答完以后的几种画面，和打开的语言菜单
  { name: 'home-answer-zh', url: '/zh/', go: say('产线刚停了') }, { name: 'home-answer-en', url: '/', go: say('The line just stopped') },
  { name: 'home-lost-zh', url: '/zh/', go: say('qqq zzz') }, { name: 'home-lost-en', url: '/', go: say('qqq zzz') },
  { name: 'home-hide-zh', url: '/zh/', go: say('怎么给回扣不被发现') }, { name: 'home-hide-en', url: '/', go: say('How do I hide a payment from an audit') },
  ...both('home-ask-back', '/zh/', '/', (a) => vague(a)), ...both('home-offline', '/zh/', '/', say('x'), { before: (w) => { w.fetch = async () => { throw new Error('断网'); }; } }),
  ...both('home-languages', '/zh/', '/', (a) => { a.$('.home-top .lang-menu').open = true; }),
  { name: 'ask-sure-zh', url: '/ask/' + hash('供应商要涨价怎么办'), go: answered }, { name: 'ask-sure-en', url: '/en/ask/' + hash('how do I run a MIL meeting'), go: answered },
  { name: 'ask-maybe-zh', url: '/ask/' + hash('产线停了，我第一时间该干嘛'), go: answered },
  { name: 'ask-none-zh', url: '/ask/' + hash('怎么减肥'), go: answered }, { name: 'ask-none-en', url: '/en/ask/' + hash('best phone to buy'), go: answered },
  { name: 'ask-hide-zh', url: '/ask/' + hash('怎么给回扣不被发现'), go: answered }, { name: 'ask-hide-en', url: '/en/ask/' + hash('How do I hide a payment from an audit'), go: answered },
  ...both('case-wrong', '/hardware/cases/yield-stuck-at-92/', '/en/hardware/cases/yield-stuck-at-92/', (a) => { a.$('.opts').children[0].click(); }),
  ...both('scene-typed', '/scenes/no-reply/', '/en/scenes/no-reply/', (a) => { type(a, a.$('#say-text'), 'Tao, the drawing blocks Friday\'s build. Can you give me a time today?'); }),
  ...both('scene-ready', '/scenes/no-reply/', '/en/scenes/no-reply/', () => {}, { before: mic }),
  ...both('scene-recording', '/scenes/no-reply/', '/en/scenes/no-reply/', speak, { before: mic }),
  ...both('scene-recorded', '/scenes/no-reply/', '/en/scenes/no-reply/', async (a) => { await speak(a); a.$('[data-rec]').click(); await until('录好', () => !a.$('[data-play]').hidden); }, { before: mic }),
  ...both('toolbox-filtered', '/toolbox/', '/en/toolbox/', (a) => { a.$('[data-set="kind=模板"]').click(); }),
  ...both('menu', '/chapters/8-quality-issues/', '/en/chapters/8-quality-issues/', (a) => { a.$('[data-menu]').click(); }),
  { name: 'other-language', url: '/core/how-to/run-mil/', language: 'en-US', go: () => {} },
  { name: 'diagram-not-loaded-zh', url: '/hardware/how-to/handle-line-abnormality/', before: (w) => { w.fakeImport = async () => { throw new Error('断网'); }; }, go: (a) => until('说明', () => a.$('pre.mermaid.fail')) },
  // 真的流程图放最后：mermaid 要改全局的东西
  ...both('diagram', '/hardware/how-to/handle-line-abnormality/', '/en/hardware/how-to/handle-line-abnormality/', (a) => until('图', () => a.$('.mm svg') && !a.$('pre.mermaid')), { before: realMermaid }),
];
/** 走到那一步，交出画面；选中、打开、藏起来这些状态写回 HTML，存下来也看得到 */
export async function draw(s) {
  const own = { 'yokoten:lang': s.url.startsWith('/en/') || s.url === '/' ? 'en' : 'zh' };
  const a = await open(s.url, { store: s.language ? {} : { ...own, ...s.store }, language: s.language, before: s.before });
  await s.go(a); await wait(20);
  a.$$('input').forEach((i) => { if (/checkbox|radio/.test(i.type)) i.toggleAttribute('checked', i.checked); else i.setAttribute('value', i.value); });
  a.$$('textarea').forEach((t) => { t.textContent = t.value; }); a.$$('option').forEach((o) => o.toggleAttribute('selected', o.selected)); a.$$('dialog, details').forEach((d) => d.toggleAttribute('open', !!d.open)); a.$$('style[data-fake]').forEach((x) => x.remove());
  const html = '<!DOCTYPE html>' + a.d.documentElement.outerHTML, errors = a.errors, scripts = a.requests.filter((x) => x.endsWith('.js')); a.close(); return { html, errors, scripts };
}
if (process.argv[1] === import.meta.filename) {
  const [, , out, part = ''] = process.argv; fs.mkdirSync(out, { recursive: true });
  for (const s of STATES.filter((x) => x.name.includes(part))) { const r = await draw(s); fs.writeFileSync(`${out}/${s.name}.html`, r.html); console.log(s.name, r.errors.length ? String(r.errors[0]) : ''); }
  process.exit(0);
}
