// 这里比的是全部的页（answer 的 all，修订中的也在），看找得准不准；给读者看的只有写好的（hits），那一条在 reader.test.mjs
// 问答框认得的说法、搜索怎么比词：短词要整个对上，连字符和空格有没有都算。规矩和 reader.test.mjs 一样，开的是 dist/ 里的页
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { open, stateAt, until, wait } from './site.mjs';

// 停线、超差这些事，换个说法也要认得，第一条就是「谁拍板」那一页；说过的词不能让题外话混进来
const ASK = {
  '/en/ask/': [['who is allowed to stop the line', 'who can halt the line?', 'can an operator halt the line', 'who can halt production', 'halt the assembly line', 'who has the authority to stop production', 'who decides to stop the line', 'incoming parts out of tolerance, who decides', 'incoming parts are slightly out of tolerance, can we still use them'], ['how do I stop my dog barking', 'how do I stop spam emails', 'which bus line goes to the airport', 'how do I halt a Windows update', 'how do I halt a program in C', 'how do I halt a running script', 'halt and catch fire tv show', 'train line to Oxford schedule', 'when is the next train', 'train schedule', 'I have a cavity in my tooth', 'I miss my friend', 'PA system for party']],
  '/ask/': [['谁有权叫停产线', '停产线谁说了算', '产线谁能叫停', '供应商送来的料尺寸超差', '供应商送来的料尺寸超差了一点，能不能先用'], ['怎么让孩子停止哭闹', '地铁几点停运', '航班被叫停了怎么退票', '怎么停掉 Windows 更新', '怎么停止一个 C 程序', '去牛津的火车几点开']],
};
for (const [u, [mine, not]] of Object.entries(ASK)) test(`停线和超差的各种说法：${u} 第一条是「谁拍板」，题外话照样说没找到`, async () => {
  const a = await open(u), d = await a.w.__ask.load(), pages = (q) => a.w.__ask.answer(d, q).all.map((x) => d.P[d.S[x.i][0]][0]);
  assert.deepEqual(mine.filter((q) => !/quality-decisions/.test(pages(q)[0])).map((q) => [q, pages(q)]), []);
  assert.deepEqual(not.filter((q) => pages(q).length), []); a.close();
});

// 另外一套题（ask-heldout.json）：2026-12-26 改算法之前写好的，调的时候没看哪几题错。不为其中一句加词；要加题就另写一批。二十题至少十六题排进前三，题外话最多漏一句
const HELD = JSON.parse(fs.readFileSync(new URL('./ask-heldout.json', import.meta.url), 'utf8'));
for (const u of Object.keys(HELD)) test(`没拿来调过的题：${u} 二十题里至少十六题，对的页在前三条里；题外话说没找到`, async () => {
  const a = await open(u), d = await a.w.__ask.load(), pages = (q) => a.w.__ask.answer(d, q).all.map((x) => d.P[d.S[x.i][0]][0]);
  const miss = HELD[u].in.filter(([q, want]) => !pages(q).slice(0, 3).some((p) => new RegExp(want).test(p))).map(([q]) => q), leak = HELD[u].off.filter((q) => pages(q).length);
  assert.ok(miss.length <= HELD[u].in.length * .2, `${miss.length} / ${HELD[u].in.length} 没排进前三：${miss.join('；')}`); assert.ok(leak.length <= 1, leak.join('；')); a.close();
});

// 平时会问的事（ask-everyday.json）：空运费谁付、能不能先发一半、多少钱我自己能批……读者看得到的前三条里要有写好的那一页
const DAILY = JSON.parse(fs.readFileSync(new URL('./ask-everyday.json', import.meta.url), 'utf8'));
for (const u of ['/ask/', '/en/ask/']) test(`平时会问的事：${u} 每一题，写好的那一页都在前三条里`, async () => {
  const a = await open(u), d = await a.w.__ask.load(), shown = (q) => a.w.__ask.answer(d, q).hits.slice(0, 3).map((x) => d.P[d.S[x.i][0]][0]);
  assert.ok(DAILY[u].length >= 20); assert.deepEqual(DAILY[u].map(([q, want]) => [q, want, [...shown(q)]]).filter(([, want, to]) => !to.some((p) => new RegExp(want).test(p))), []); a.close();
});

// 想瞒人、给好处、造假：只给「认出灰色地带」那一页，加一句直话；老实的问题、每一页平时会怎么问（spoken.json）、上面那套题，一句都不能被挡住
const HIDE = JSON.parse(fs.readFileSync(new URL('./ask-hide.json', import.meta.url), 'utf8')), SPOKEN = Object.values(JSON.parse(fs.readFileSync(new URL('../src/config/spoken.json', import.meta.url), 'utf8')));
for (const [u, l, say] of [['/ask/', 'zh', /这件事手册不教/], ['/en/ask/', 'en', /won't help with this/]]) test(`问怎么瞒、怎么给回扣、怎么改记录：${u} 只给灰色地带那一页；老实的问题照常答`, async () => {
  const a = await open(u), d = await a.w.__ask.load(), ask = (q) => a.w.__ask.answer(d, q), grey = `${l === 'zh' ? '/' : '/en/'}hardware/how-to/grey-areas/`, want = stateAt(grey) === 'ready' ? [grey] : [];
  assert.ok(HIDE[u].hide.length >= 10 && HIDE[u].fair.length >= 10);
  assert.deepEqual(HIDE[u].hide.map((q) => { const r = ask(q); return [q, !!r.hide, [...r.hits].map((x) => d.P[d.S[x.i][0]][0])]; }).filter(([, hide, to]) => !hide || to.join() !== want.join()), []);
  assert.deepEqual([...HIDE[u].fair, ...SPOKEN.flatMap((x) => x[l] || []), ...HELD[u].in.map(([q]) => q), ...HELD[u].off].filter((q) => ask(q).hide), []);
  assert.ok(ask(l === 'zh' ? '客户要回扣怎么办' : 'The customer asks for a kickback, what do I do').hits.length); a.close();
  const b = await open(`${u}#q=${encodeURIComponent(HIDE[u].hide[0])}`); await until('答复', () => say.test(b.$('[data-ans]').textContent)); assert.deepEqual(b.$$('[data-ans] a').map((x) => new URL(x.href).pathname), want); assert.equal(b.$$('[data-ans] button').length, 0); b.close();
});

// 手册的术语正好也是日常词的，放进 weak 以后，真的在问这个术语时还是要答；「培训」的 train 也不能当成火车
test('HALT 试验、产线培训照样答得出来', async () => {
  const a = await open('/en/ask/'), d = await a.w.__ask.load(), first = (q) => { const x = a.w.__ask.answer(d, q).all[0]; return x ? d.P[d.S[x.i][0]][0] : ''; };
  const bad = [['what is HALT', /terms/], ['what is halt testing', /terms/], ['how do I run a HALT test', /smt-inspection/], ['how many units do we need for HALT', /smt-inspection/], ['HALT vs HASS', /smt-inspection/], ['how do I train line operators', /team-and-training/], ['who should I train to run the new line', /team-and-training/], ['how many cavities does the mold need', /msa-capability/]].filter(([q, want]) => !want.test(first(q))).map(([q]) => [q, first(q)]);
  assert.deepEqual(bad, []); a.close();
});

// 标题和正文换成假的，只看比词的规矩。每一行：打进去的词、该找到的、不该找到的
const WORDS = [
  ['car', ['Close the CAR in a week', 'Two CARs are open'], ['Skills that carry over', 'Scar on the cover']],
  ['DOE', ['A 2×2 DOE', '做DOE实验'], ['What does it cost', "The owner doesn't reply"]],
  ['art', ['State of the art'], ['First articles', 'Start here']],
  ['8D', ['The 8D came back', 'Write 8Ds'], ['Slide 18D', '8Dx']],
  ['yield', ['Yields by day', 'Low-yield lots'], ['Field notes']],
  ['trays', ['Trays arrive', 'One tray is short'], ['Extra time', 'Contract']],
  ['signoff', ['9. Sign-off', 'Get the sign off', 'Signoff sheet', 'Two sign-offs'], ['Sign the offer', 'Design office']],
  ['followup', ['Follow-up questions', 'Follow up today'], ['Follow the update', 'Follow upstream']],
  ['kick off', ['Kickoff meeting', 'The kick-off', 'Kick off the project'], ['Kick the office door', 'Kicked offline']],
  ['kick-off', ['Kickoff meeting', 'Kick off the project'], ['Kick the office door']],
  ['others', ['Tell the others'], ['Kilometers']],
];
const search = async (q, texts, where) => {
  const url = (i) => `/en/x${i}/`, page = (t, i) => ({ data: async () => ({ url: url(i), meta: { title: 'Page' }, content: t, excerpt: t }) });
  const a = await open('/en/chapters/', { before: (w) => {
    const real = w.fetch; w.fetch = async (u) => (/titles\.json/.test(u) ? new Response(JSON.stringify(where === '标题' ? texts.map((t, i) => ({ t, u: url(i), k: '', h: [] })) : [])) : real(u));
    w.pagefindStub = { init: async () => {}, search: async () => ({ results: where === '正文' ? texts.map((t, i) => ({ id: i, ...page(t, i) })) : [] }) };
  } });
  a.$('[data-search]').click(); const e = a.$('#sq'); e.value = q; e.dispatchEvent(new a.w.Event('input', { bubbles: true }));
  await until('搜完', () => a.$('#sres a') && !/loading|Looking/.test(a.$('#sres').textContent)); await wait(30);
  const got = a.$$('#sres a').map((x) => (new URL(x.href).pathname.match(/^\/en\/x(\d+)\/$/) || [])[1]).filter(Boolean).map((i) => texts[+i]), marks = a.$$('#sres b mark').map((x) => x.textContent); a.close(); return { got, marks };
};
for (const where of ['标题', '正文']) test(`搜索怎么比词：${where}`, async () => {
  for (const [q, yes, no] of WORDS) {
    if (where === '标题' && /^(trays|others)$/.test(q)) continue; // 去掉词尾再比，只用在正文
    assert.deepEqual((await search(q, [...yes, ...no], where)).got.sort(), [...yes].sort(), `${where}里搜「${q}」`);
  }
});
test('搜索：一个网址只出现一次；问手册：同一句话不说两遍，表格不念成竖线', async () => {
  const a = await open('/chapters/'); a.$('[data-search]').click(); const e = a.$('#sq');
  for (const q of ['良率', 'MIL', '涨价', '风险']) { e.value = q; e.dispatchEvent(new a.w.Event('input', { bubbles: true })); await until('搜索结果', () => a.$('#sres a')); await wait(60); const u = a.$$('#sres a').map((x) => x.href.split('#')[0]); assert.deepEqual(u, [...new Set(u)], q); }
  a.close();
  for (const u of ['/ask/', '/en/ask/']) {
    const b = await open(u), d = await b.w.__ask.load(), { tell } = b.w.__ask; assert.deepEqual(d.S.filter((s) => / \| /.test(s[3])).map((s) => s[3].slice(0, 60)), []);
    assert.deepEqual([...tell(['甲乙丙丁戊己庚辛。第二句说到一半…', '甲乙丙丁戊己庚辛。第二句说到一半就完了。'])], ['甲乙丙丁戊己庚辛。', '第二句说到一半就完了。']); b.close();
  }
});
test('搜索：标出来的就是对上的那几个字，不多标后面的 s', async () => {
  assert.deepEqual((await search('signoff', ['Get the sign-offs'], '标题')).marks, ['sign-off']); assert.deepEqual((await search('car', ['Skills that carry two CARs'], '标题')).marks, ['CAR']); assert.deepEqual((await search('kick off', ['The first kickoff meeting'], '标题')).marks, ['kickoff']);
});
