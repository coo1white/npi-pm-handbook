// 带路：读者的一句话 → 一件事。句子是自己编的，看的是稳不稳、对不对得上号，不是准不准（准不准在练表的时候量）
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { open as way, pieces } from '../static/way/way.js'; import { guard } from '../static/way/guard.js'; import { COPY, EXAMPLE_CARDS } from '../src/home/words.ts'; import { danger } from '../src/home/danger.ts';
const WEB = path.join(import.meta.dirname, '..'), json = (f) => JSON.parse(fs.readFileSync(path.join(WEB, f), 'utf8')), TOPICS = json('src/home/topics.json'), HIDE = json('src/config/scope-words.json').hide, EXAMPLES = json('check/ask-hide.json');
const TABLE = { zh: json('static/way/zh.json'), en: json('static/way/en.json') }, WAY = { zh: way(TABLE.zh, 'zh'), en: way(TABLE.en, 'en') };
const SAY = { zh: ['料还没到，明天就要上线', '客户在电话里发火了', '这个报价我不敢签', '新来的作业员老装反', '两边都说不是自己的事', '图纸又升版了', '夜班没人盯', '客户问我们什么时候能好', '仓库说数量对不上', '我第一次带项目'],
  en: ['The parts never showed up and we build tomorrow', 'The customer yelled at me on the phone', 'I don’t want to sign this quote', 'New operators keep putting it in backwards', 'Both teams say it’s not their job', 'The drawing changed again', 'Nobody watches the night shift', 'They keep asking when it will be fixed', 'The count in the warehouse is off', 'This is my first project'] };

for (const l of ['zh', 'en']) test(`数字表和答案卡对得上号：63 件事，表里可以多一个「手册没有的事」：${l}`, () => {
  const t = TABLE[l]; assert.equal(TOPICS.length, 63); assert.deepEqual(TOPICS.map((x) => x.id), TOPICS.map((_, i) => i)); assert.ok([63, 64].includes(t.topics), `表里是 ${t.topics} 件`); assert.equal(t.start.length, t.topics);
  const rows = t.pieces.split('\n').length; assert.equal(t.weight.length, rows); assert.equal(t.steps.length, rows); assert.equal(t.cells.length, rows * t.topics); assert.match(t.cells, /^[0-9+*/=.-]+$/); assert.ok(t.sure > 0 && t.sure < 1);
});
for (const l of ['zh', 'en']) test(`随便说的十句话：每次一样，给的编号都有卡；反问最多五件，不重样：${l}`, () => {
  assert.equal(new Set(SAY[l]).size, 10);
  for (const s of SAY[l]) { const f = WAY[l].find(s); assert.deepEqual(way(TABLE[l], l).find(s), f, s); assert.ok(['page', 'ask', 'lost'].includes(f.kind), s); assert.ok(f.topics.every((t) => TOPICS[t]), `${s}：${f.topics}`); assert.equal(new Set(f.topics).size, f.topics.length); assert.ok(f.kind === 'page' ? f.topics.length === 1 : f.kind === 'ask' ? f.topics.length > 0 && f.topics.length <= 5 : !f.topics.length, s); const sum = WAY[l].rank(s).list.reduce((n, x) => n + x.p, 0); assert.ok(sum > 0 && sum < 1 + 1e-6, s); // 差的那一份是「手册没有的事」
  }
});
for (const l of ['zh', 'en']) test(`空的、一万个字、表情、别的语言、乱码：不出错，不认得就说不认得：${l}`, () => {
  for (const s of ['', '   ', '？！。', '🤔🤔', '\u0000\ud83d', 'مرحبا كيف الحال', 'こんにちは', '()[]\\.*+?', '-'.repeat(200)]) assert.doesNotThrow(() => WAY[l].find(s), s); for (const s of ['', '   ', '？！。', '🤔🤔', 'مرحبا كيف الحال']) assert.deepEqual(WAY[l].find(s), { kind: 'lost', topics: [] }, s);
  const long = (SAY[l].join(' ') + ' ').repeat(120).slice(0, 10000), from = process.cpuUsage(); assert.equal(long.length, 10000); /* 十件不相干的事搅在一起，说不准、说没有都行，不出错就好 */ assert.ok(['page', 'ask', 'lost'].includes(WAY[l].find(long).kind)); guard(HIDE[l], l)(long); danger(long); const ms = process.cpuUsage(from).user / 1000; assert.ok(ms < 2000, `算了 ${ms} 毫秒`); assert.ok(pieces(long, l).length > 1000);
  // 同一句话说一百遍，还是说的那件事
  for (const s of SAY[l]) { const one = WAY[l].find(s), many = WAY[l].find(`${s}。`.repeat(100)); assert.ok(many.topics.includes(one.topics[0]) || one.topics.includes(many.topics[0]), s); }
});
// 首页自己给的五句示例：直接给定好的那一张卡；万一读者改了几个字，反问里也要有它
for (const l of ['zh', 'en']) test(`首页的五句示例，每一句都有对的那一张卡：${l}`, () => { const said = COPY[l].say.examples; assert.equal(said.length, 5); assert.deepEqual(EXAMPLE_CARDS.map((id) => TOPICS[id].page), ['english/supplier-delay.md', 'hardware/how-to/price-down-brief.md', 'hardware/how-to/handle-line-abnormality.md', 'core/how-to/change-control.md', 'english/buyoff-meeting.md']); said.forEach((s, i) => assert.ok(WAY[l].find(s).topics.includes(EXAMPLE_CARDS[i]), s)); });
for (const [l, u] of [['zh', '/ask/'], ['en', '/en/ask/']]) test(`手册不教的事，和问手册认得一样；老实的问法、自己给的示例都不挡：${l}`, () => {
  const stop = guard(HIDE[l], l); assert.deepEqual(EXAMPLES[u].hide.filter((q) => stop(q) !== 'hide'), []); assert.deepEqual([...EXAMPLES[u].fair, ...SAY[l], ...COPY[l].say.examples].filter((q) => stop(q)), []);
  const own = { zh: [['年终奖怎么还没发', 'lost'], ['钢网打印机坏了', ''], ['工资太低', 'lost']], en: [['I want a raise', 'lost'], ['The supplier wants to raise the price', ''], ['When can we resume production', ''], ['The solder paste printer is down', ''], ['My laptop won’t start', 'lost']] }; for (const [q, want] of own[l]) assert.equal(stop(q), want, q);
});

// 有人出事：先写句子，再写认法（check/danger.json）。危险的一句都不许漏，工作里的比喻一句都不许拦。首页自己给的字、随口问的几千句里，拦下来的只能是真的在说出事的
const DANGER = json('check/danger.json'), kinds = ['hurt', 'self', 'work'], sentences = (l) => kinds.flatMap((k) => [...DANGER[l][k], ...DANGER[l].last[k], ...DANGER[l].second[k]].map((s) => [s, k === 'work' ? '' : k]));
for (const l of ['zh', 'en']) test(`有人受伤、着火、不想活，一句都不漏；工作里的比喻一句都不拦：${l}`, () => {
  const list = sentences(l); for (const [k, n] of [['hurt', 200], ['self', 60], ['work', 250]]) assert.ok(new Set([...DANGER[l][k], ...DANGER[l].last[k], ...DANGER[l].second[k]]).size >= n, `${k} 的句子少了`);
  assert.deepEqual(list.filter(([s, want]) => danger(s) !== want).map(([s, want]) => `${want || '不该拦'}：${s} → ${danger(s) || '没认出来'}`), []); assert.deepEqual(list.filter(([s, want]) => danger(`  ${s.toUpperCase()}!!  `) !== want).map(([s]) => s), [], '大写、加了标点和空格'); assert.deepEqual([...SAY[l], ...COPY[l].say.examples, ...TOPICS.map((t) => t.ask[l])].filter((s) => danger(s)), []);
});
test('平常问的几千句，很少被当成出事', () => {
  const all = new Set(), walk = (x) => (typeof x === 'string' ? all.add(x) : x && typeof x === 'object' && Object.values(x).forEach(walk)); ['check/ask-everyday.json', 'check/ask-heldout.json', 'src/config/spoken.json'].forEach((f) => walk(json(f)));
  const said = [...all].filter((s) => s.length < 200), hit = said.filter((s) => danger(s)); assert.ok(said.length > 2000, `只有 ${said.length} 句`); assert.ok(hit.length <= said.length / 200, hit.join('\n'));
});
