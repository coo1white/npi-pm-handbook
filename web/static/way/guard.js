// 带路之前先看两样，都不去猜页面：手册不教的事（瞒人、给好处、改记录），和手册不管的事（工资、请假、打印机）。
// words 是 src/config/scope-words.json 的 hide 那一段，写法在那里；认法和问手册（static/ask.js 的 hiding）一样，check/way.test.mjs 拿同一批例句看两边答得一不一样
// 一个词常有两个意思，只拦说的是自己的那一种：涨价（raise the price）、复工（resume）、锡膏印刷机都是手册的事
const OFF = {
  zh: /工资|社保|转行|跳槽|年终奖|加薪|涨薪|买房|请假|年假|年会|团建|报销|相亲|失眠|考.{0,3}pmp|面试.{0,4}穿|solidworks|outlook|excel.{0,6}(闪退|打不开)|打印机/i,
  en: /\b(noncompete|non-compete|(a|my|pay) raise(?! in| of)|pto|salary|vacation|recruiter|(my|a) resume|retirement gift|burned out|outlook|printer|(my|work) laptop|vpn|parking|commute|daycare|quit my job|take the job)\b/i,
};
const MACHINE = /(锡膏|钢网|标签|条码|3d)\s?打印机|\b(paste|solder|stencil|label|3d|screen) printers?\b/gi;
export function guard(words, lang) {
  const zh = lang === 'zh', GAP = `[^，。？！；,.?!;]{0,${zh ? 10 : 45}}?`, STOPS = /[，。？！；,.?!;]+/;
  const say = (list) => new RegExp(list.map((p) => p.split('…').map((s) => s.trim().split('+').map((w) => `(?:${w.split('/').map((x) => x && x + (zh ? '' : '\\b')).join('|')})`).join(zh ? '' : ' ?')).join(GAP)).map((x) => (zh ? x : `\\b${x}\\b`)).join('|') || '$^', 'g');
  const [ok, how, hide, fair, to, they] = ['ok', 'how', 'hide', 'fair', 'to', 'they'].map((k) => say(words[k])), has = (s, re) => s.search(re) >= 0;
  const bad = (s) => has(s, hide) && !has(s.replace(hide, ' '), fair) && !has(s.replace(to, ' '), they);
  /** hide 手册不教，lost 手册不管，都不是就还空的 */
  return (text) => { const low = text.toLowerCase().replace(/[’‘]/g, "'").replace(ok, ' '); return bad(low) || low.split(STOPS).some((s) => has(s, how) && bad(s)) ? 'hide' : OFF[lang].test(text.replace(MACHINE, ' ')) ? 'lost' : ''; };
}
