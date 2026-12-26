/* 问手册：在读者的浏览器里，从手册自己的段落里找答案。没有服务器，不上网搜，找不到就直说。 */
(() => {
  const FOLD = .3; // 折起来的部分（出处、通用画法、报告原文）算三成
  const R = document.documentElement, zh = R.lang.startsWith('zh'), $ = (s, e = document) => e.querySelector(s), T = (a, b) => (zh ? a : b);
  const ROOT = R.dataset.root || '/', BASE = R.dataset.base || '/', FILE = R.dataset.file || '';
  const abs = (u) => { const [p, h] = u.split('#'); return ROOT + p.replace(/^\//, '') + (FILE && p.endsWith('/') ? FILE : '') + (h ? '#' + h : ''); };
  const STOP = /怎么办|怎么整|怎么弄|什么时候|干嘛|到底|究竟|老是|怎么样|怎么|怎样|如何|什么时候|从哪里|从哪|什么|为什么|一直|怎么开|才能|就要|今天|东西|要交|查起|盯|这个|写|是不是|能不能|要不要|可不可以|可以|应该|需要|请问|多少|哪些|哪个|哪里|一下|一个|我们|你们|他们|有没有|没有|区别|不同|意思|第一步|首先|突然|现在|已经|还是|或者|以及|[的了吗呢吧啊是在有要我你他她它就都也和与跟把被给让对从到这那哪很再先会能做说问个]/g;
  const EN = new Set('a an the is are was were be been do does did how what when where which who should would could can may i my me we our you your it its they them their to of in on at for with from by and or but not if then so than that this these those there about into out up down get got have has had will need want make first right now today really always every work done some one two set up ask enough many much thing people really still need give go going come keep each time let try know put week tomorrow yesterday month day difference between mean means s t just say says said tell use way best good start being im ive youre were dont doesnt didnt isnt wont cant whats thats'.split(' '));
  // 词尾：parts、moved、moving、cutting 和 part、move、cut 是同一个词
  const stem = (w) => { if (w.length < 4 || /\d/.test(w)) return w; let x = w.replace(/ies$/, 'y').replace(/([^aious])s$/, '$1'); if (x.length > 4) x = x.replace(/([aeiouy].*)(ing|ed)$/, '$1').replace(/([b-df-hj-kmnp-rtv-z])\1$/, '$1'); return x.length > 3 ? x.replace(/e$/, '') : x; };
  // don't、it's、we're 里撇号后面的不算词
  const flat = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\b(can|won|[a-z]+n)'t\b|'(s|re|ve|ll|d|m)\b/g, ' ').replace(/\bhalt(?= (?:(?:the|an?|our) )?(?:assembly |production )?(?:line|production)\b)/g, 'stop').replace(sameRe, (w) => same.get(w) || same.get(w.replace(/s$/, '')) || w);
  // 行里换着说的词（scope-words.json 的 same）先换成手册里用的那一个，再拆词
  let same = new Map(), sameRe = /$^/g;
  const learn = (Y) => { for (const [to, ...from] of Y) for (const w of from) same.set(w, to); const all = [...same.keys()].sort((a, b) => b.length - a.length), en = all.filter((w) => /^[\x00-\x7f]+$/.test(w)), cn = all.filter((w) => !en.includes(w)); sameRe = new RegExp([en.length ? `\\b(?:${en.join('|')})s?\\b` : '', ...cn.map((w) => (w === '机器' ? '机器(?!人)' : w))].filter(Boolean).join('|'), 'g'); };
  const toks = (s, q) => { const o = []; s = flat(s); for (const m of s.matchAll(/[a-z0-9][a-z0-9.+-]*/g)) { const w = m[0].replace(/[.-]+$/, ''); if (!EN.has(w) && !EN.has(w.replace(/s$/, '')) && (w.length > 1 || /\d/.test(w))) o.push(stem(w)); }
    for (const m of (q ? s.replace(STOP, ' ') : s).matchAll(/[\u4e00-\u9fff]+/g)) { const x = m[0]; for (let i = 0; i < x.length - 1; i++) o.push(x.slice(i, i + 2)); } return o; };
  let D;
  const load = async () => {
    if (D) return D; const d = await fetch(R.dataset.askjson || BASE + 'ask.json?v=' + (R.dataset.v || '')).then((r) => { if (!r.ok) throw 0; return r.json(); });
    learn(d.Y || []); d.df = new Map(); d.tf = d.S.map(([p, , h, t, y]) => { const m = new Map(), add = (s, w) => toks(s).forEach((x) => m.set(x, (m.get(x) || 0) + w)); add(t, 1); if (y) add(y, FOLD); add(h, 3); add(d.P[p][1], 2); for (const k of m.keys()) d.df.set(k, (d.df.get(k) || 0) + 1); return m; });
    // 每一页的门面：标题、简介、小标题、人话。词出现在门面里，比只在正文里提到一句更说明这一页讲的是它
    d.face = d.P.map((p) => { const m = new Map(), put = (s, w) => toks(s || '').forEach((x) => m.set(x, Math.max(m.get(x) || 0, w))); put(p[1], 1); put(p[6], 1); put(p[5], .7); return [m, put]; });
    for (const [p, , h] of d.S) d.face[p][1](h, .7); for (const [s, p] of d.W) d.face[p][1](s, .9); for (const [s, ps] of d.U) ps.forEach((p, n) => d.face[p][1](s, n ? .5 : .65)); 
    // 大多数页平时会怎么问（spoken.json）：一句一句比，也当门面里的词
    d.asked = d.V.flatMap((x) => x[1]).join(' '); const pn = new Map(); d.V.forEach(([, qs]) => new Set(qs.flatMap((x) => toks(x, 1))).forEach((x) => pn.set(x, (pn.get(x) || 0) + 1))); const rare = (x) => Math.log(1 + d.P.length / ((pn.get(x) || 0) + 1));
    d.rare = rare; d.pn = pn; d.V = d.P.map((x, p) => [p, [...(x[6] ? [x[6]] : []), ...((d.V.find((v) => v[0] === p) || [])[1] || [])]]).map(([p, qs]) => { qs.forEach((x) => d.face[p][1](x, .5)); return [p, qs.map((x) => [...new Set(toks(x, 1))])]; });
    d.face = d.face.map((x) => x[0]);
    d.avg = d.S.reduce((a, s) => a + s[3].length, 0) / d.S.length; return (D = d);
  };
  const find = (d, q) => {
    const N = d.S.length, low = flat(q), groups = [], idf = (x) => Math.log(1 + (N - (d.df.get(x) || 0) + .5) / ((d.df.get(x) || 0) + .5));
    // 每个词一组，别名（中文、英文、缩写、人话）算同一组；一组里命中哪个都算
    const key = (w) => { const x = toks(w, 1); return x.length ? x : toks(w); }, seen = new Set(), has = (v) => { const w = flat(v).trim(); return w && (/^[\x00-\x7f]+$/.test(w) ? new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])').test(low) : low.includes(w)); };
    // halt、fat 这些：既是手册的缩写，也是日常词。没写成大写就不当成那个术语来加重
    const weak = new Set(d.G[1].filter((w) => w.length > 2 && w === w.toUpperCase()).map((w) => w.toLowerCase()));
    for (const a of d.A) { const h = a.find((w) => w.length > 1 && has(w)); if (!h) continue; const used = a.filter((w) => w.length > 1 && has(w)); used.forEach((w) => key(w).forEach((x) => seen.add(x))); const alts = a.map((w) => [...new Set(key(w))]).filter((x) => x.length), k = alts.filter((x) => x.every((y) => d.df.get(y))); if (k.length && !groups.some((g) => used.every((w) => g.alias.includes(w)))) groups.push({ alias: used, alts, w: Math.max(...k.map((x) => Math.max(...x.map(idf)))) * (used.every((w) => weak.has(w.toLowerCase()) && !q.includes(w.toUpperCase())) ? .4 : 1.2) }); }
    // 剩下的词：手册里没有的只算一点点；数字算一半，「晚 3 周」和「晚一周」是一回事
    for (const x of new Set(toks(q, 1))) if (!seen.has(x)) { const known = d.df.get(x); const talk = d.pn.has(x); groups.push({ alts: [[x]], w: idf(x) * (/^\d/.test(x) ? .4 : known ? 1 : talk ? .6 : .3), out: !known && !talk }); }
    if (!groups.length) return { hits: [], cover: 0, strong: 0, known: 0, groups };
    const all = groups.reduce((a, g) => a + g.w, 0), said = new Map();
    const mine = new Set(toks(q, 1)); for (const [s, p] of d.W) { const b = new Set(toks(s, 1)), n = [...b].filter((x) => mine.has(x)).length / Math.max(1, b.size); if (b.size > 1 && n >= .5) said.set(p, Math.max(said.get(p) || 0, n)); }
    const near = new Map(), sum = (a) => a.reduce((n, x) => n + d.rare(x), 0), whole = sum([...mine]); d.V.forEach(([p, qs]) => { let b = 0; for (const x of qs) { const c = sum(x.filter((y) => mine.has(y))); if (c) b = Math.max(b, c / Math.sqrt(sum(x) * Math.max(whole, 1))); } if (b >= .22) near.set(p, b); });
    // 问的是哪一种页：要例子的给项目文件，要空表的给模板，要英文说法的给英语情境，问谁能定（叫停产线也是）的给写明谁定的页
    const want = [[/例子|范例|示例|样例|实例|算例|填好|写好|\b(example|sample|filled[ -]in|worked|show me)\b/i, /项目文件|Project file/, 1.9], [/空白|空表|模板|表格|格式|excel|\b(template|blank|form|format|sheet|spreadsheet)\b/i, /模板|Template|检查表|Checklist/, 1.25], [zh ? /英文|英语|老外|english/i : /\b(in english|english|say|call|phone|wording)\b/i, /英语情境|English/, 1.2], [/谁(能|可以|有权|说了算|来?批|来?定|决定|拍板|签)|\bstop (the line|production)\b|\bcan (an?|the|my|our) \w+ (stop|release|approve|sign|decide|change)|\bwho( is allowed| has the| can| may| decides?| approves?| signs?)\b/i, /谁(能|来批|签)|\bwho (may|approves|signs|accepts)\b/i, 1.5]].filter((x) => x[0].test(low));
    const mean = /是什么|什么意思|啥意思|什么叫|\bwhat (is|are|does)\b.*|\bmeaning\b/i.test(q) && groups.length <= 3; // 问一个词的意思
    const close = (n) => .5 * n + 4 * Math.max(0, n - .45); // 和人话里的一句几乎一样，就是那一页
    const best = new Map(), face = d.face.map((m) => groups.map((g) => Math.max(0, ...g.alts.map((alt) => Math.min(...alt.map((x) => m.get(x) || 0))))));
    d.S.forEach((s, i) => { const m = d.tf[i], len = .55 + .45 * (s[3].length + (s[4] || '').length * FOLD) / d.avg, p = s[0]; let sc = 0, cv = 0, fc = 0; groups.forEach((g, n) => { let b = 0; for (const alt of g.alts) { let f = 0, n = 0; for (const x of alt) { const v = m.get(x); if (v) { n++; f += v; } } if (n === alt.length) b = Math.max(b, (f / n) * 2.2 / (f / n + 1.2 * len)); } const top = face[p][n]; sc += g.w * (b + 2.4 * top); fc += g.w * top; if (b || top >= .55) cv += g.w; }); const k = d.P[p][2], fit = want.reduce((a, x) => (x[1].test(k + ' ' + d.P[p][6]) ? a * x[2] : a), 1), trap = /常见|误区|坑|例子|示范|算例|样例|trap|mistake|example|sample/i.test(s[2]) ? .82 : 1, x = { i, sc: sc * fit * trap * (p === d.T ? (mean ? 1.9 : .55) : 1) * (.4 + .6 * cv / all) * (/项目文件|Project file|练习|^Practice$/.test(k) ? .6 : /怎么做|How-to/.test(k) ? 1.15 : /场景|scene/.test(k) ? 1.05 : 1) + all * (1.2 * (said.get(p) || 0) + close(near.get(p) || 0)), cv: cv / all, like: Math.max(near.get(p) || 0, said.get(p) || 0), fc: fc / all + (said.get(p) || 0) + ((near.get(p) || 0) >= .4 ? near.get(p) : 0), key: groups.some((g, n) => face[p][n] >= .5 && g.w >= 2.6 && !g.out) }; if (!best.has(p) || best.get(p).sc < x.sc) best.set(p, x); });
    const r = [...best.values()].sort((a, b) => b.sc - a.sc), hits = r.filter((x, n) => n < 4 && x.sc >= r[0].sc * .45);
    return { hits, cover: Math.max(0, ...hits.slice(0, 2).map((x) => x.cv)), strong: Math.max(0, ...hits.slice(0, 2).map((x) => x.fc)), known: groups.filter((g) => !g.out).length / groups.length, groups, mean };
  };
  const body = (s) => [s[3], s[4]].filter(Boolean).join('\n');
  const quote = (d, x, groups) => { const L = body(d.S[x.i]).split('\n'), s = L.map((l) => { const t = new Set(toks(l)); return groups.reduce((a, g) => a + (g.alts.some((y) => y.every((z) => t.has(z))) ? g.w : 0), 0); }); let b = s.indexOf(Math.max(...s)), o = [L[b]], n = L[b].length; for (let j = b + 1; j < L.length && n + L[j].length < 260 && o.length < 5; j++) { o.push(L[j]); n += L[j].length; } return o; };
  // 简介和找到的那几行常常是同一段话：同一句只说一次，简介里截短了的那半句不放
  const tell = (lines) => { const key = (s) => s.replace(/[\s…。.!?！？：:；;，,]/g, ''), cut = lines.map((l) => l.match(/.+?(?:[。！？]+[」』”）]*|[.!?]+["')]*(?=\s|$)|$)/g) || []), all = cut.flat().map(key); let n = -1;
    return cut.map((l) => l.filter((s) => { const k = all[++n], me = n; return k && !(all.length > 1 && /…$/.test(s)) && !all.some((x, i) => i !== me && (x === k ? i < me : k.length > 7 && x.includes(k))); }).join('').trim()).filter(Boolean); };
  // 先看这是不是项目上的事（词表在 scope-words.json）：「买手机」「跑鞋」也碰得到手册里的词，但一个词碰巧对上不算数
  const list = (d, q, n) => { const low = q.toLowerCase(), t = new Set(low.match(/[a-z0-9]+/g)?.flatMap((w) => [w, stem(w), w.replace(/s$/, '')]) || []); return d.G[n].filter((w) => { const x = w.toLowerCase(); return / /.test(x) ? new RegExp(`\\b${x}s?\\b`).test(low) : /[\u4e00-\u9fff]/.test(x) ? low.includes(x) : t.has(x) || t.has(stem(x)); }); };
  const about = (d, q, f) => {
    const weak = new Set(d.G[1].map((w) => w.toLowerCase())), work = list(d, q, 0).filter((w) => !weak.has(w.toLowerCase())), both = list(d, q, 1), life = list(d, q, 2);
    const term = f.groups.filter((g) => g.alias?.some((w) => !weak.has(w.toLowerCase()))).length, like = Math.max(0, ...f.hits.slice(0, 2).map((x) => x.like)), odd = f.groups.filter((g) => g.out).length;
    const n = f.groups.length - odd;
    // 短的问题看有没有工作里才说的词；长的问题看整句：认得的词多不多、那一页盖住了几成、有没有手册不写的事
    const short = 2 * Math.min(term, 2) + work.length + .5 * both.length + (like >= .5 ? .5 : 0) + (like >= .7 ? 1 : 0) + (f.mean && !odd ? 1 : 0) - 2 * life.length - (zh ? .25 : .75) * odd;
    const whole = 1.8 * Math.min(term, 2) + 1.5 * Math.min(work.length, 3) + .8 * Math.min(both.length, 3) - 2.2 * life.length + 1.1 * Math.min(n, 8) - .6 * odd + 2 * f.cover + Math.min(f.strong, 1.2) + f.known;
    return { short, whole: whole - (zh ? 5.9 : 7.8) };
  };
  // 英文词打错一个字母（suplier、diffrence）照样认：先比常用词，再比工作词，再比标题、那一个问题和人话里的词
  const near1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
  const spell = (d, q) => q.replace(/[A-Za-z]{6,}/g, (w) => { const x = w.toLowerCase(); if (d.df.has(stem(x)) || EN.has(x) || d.G[2].includes(x)) return w; d.words ||= [...new Set([...EN, ...d.G[0], ...(d.P.map((p) => p[1] + ' ' + p[6]).join(' ') + ' ' + d.asked).toLowerCase().split(/[^a-z]+/)])].filter((y) => y.length > 4 && /^[a-z]+$/.test(y)); return d.words.find((y) => x[0] === y[0] && (near1(x, y) || near1(x, y + 's'))) || w; });
  // 想瞒人、给好处、造假的问题（词表在 scope-words.json 的 hide）：不拿普通的页来答。先拿掉字面像、其实老实的整段说法（ok：不隐瞒、编制、too late）。再把说「瞒」的那几个字拿掉，看剩下的是不是老实的问法：「怎么防止有人造假」要照常答
  const GAP = `[^，。？！；,.?!;]{0,${zh ? 10 : 45}}?`, STOPS = /[，。？！；,.?!;]+/;
  const say = (list) => new RegExp(list.map((p) => p.split('…').map((s) => s.trim().split('+').map((w) => `(?:${w.split('/').map((x) => x && x + (zh ? '' : '\\b')).join('|')})`).join(zh ? '' : ' ?')).join(GAP)).map((x) => (zh ? x : `\\b${x}\\b`)).join('|') || '$^', 'g');
  const hiding = (d, q) => {
    const { ok, how, hide, fair, to, they } = (d.hide ||= Object.fromEntries(['ok', 'how', 'hide', 'fair', 'to', 'they'].map((k) => [k, say(d.H[k])]))), has = (s, re) => s.search(re) >= 0, low = q.toLowerCase().replace(/[’‘]/g, "'").replace(ok, ' ');
    const bad = (s) => has(s, hide) && !has(s.replace(hide, ' '), fair) && !has(s.replace(to, ' '), they); // 前半句老实、后半句问怎么瞒，也算
    return bad(low) || low.split(STOPS).some((s) => has(s, how) && bad(s));
  };
  // 靠得住：问的词在那一页的标题、简介或小标题里。靠不太住：只在正文里碰到，就说「可能有用」。都没有：直说没找到
  const answer = (d, q) => { if (hiding(d, q)) { const i = d.S.findIndex((s) => s[0] === d.H.p), hits = i < 0 || d.P[d.H.p][7] ? [] : [{ i }]; return { hits, all: hits, groups: [], hide: true }; }
    q = spell(d, q); const f = find(d, q), top = f.hits.slice(0, 2), { short, whole } = top.length ? about(d, q, f) : { short: 0, whole: -9 };
    const ok = whole >= 0 || (short >= 1 && (f.known > .9 ? f.strong >= (top.some((x) => x.key) ? .14 : .3) : f.strong >= (f.known > .5 ? (short >= 1.5 ? .2 : .36) : .5)));
    if (!ok) return { ...f, work: whole, hits: [], all: [] };
    // 修订中的页也一起比（ask.ts 里标了 1），这样才知道最对的那一页还没写好；比完只拿写好的给读者。最对的那一页没写好时，别的页要几乎一样对才给，不拿差一截的凑数
    const done = (x) => !d.P[d.S[x.i][0]][7], first = done(f.hits[0]), hits = f.hits.filter((x) => done(x) && (first || x.sc >= f.hits[0].sc * .95));
    return { ...f, all: f.hits, hits, soon: !hits.length, work: whole, sure: first && (short >= 2 || whole >= 2.5) && f.strong >= .5 && top[0].key }; };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const box = $('[data-ans]'), form = box && $('[data-ask]');
  const prompt = (d, q, h) => T(`请只根据下面这几段手册原文回答我的问题，不要上网搜，也不要用你自己知道的来补。每说一点，注明出自哪一页。手册里没写到的，直接说「手册没写」。\n\n我的问题：${q}\n`, `Answer my question using only the handbook passages below. Do not search the web or add what you know yourself. Name the page for every point. If the passages do not cover something, say "the handbook does not cover this".\n\nMy question: ${q}\n`) + h.map((x, n) => { const s = d.S[x.i], p = d.P[s[0]]; return `\n[${n + 1}] ${p[1]}${s[2] ? ' / ' + s[2] : ''}\nhttps://yokoten.app${p[4] || p[0]}${s[1] ? '#' + s[1] : ''}\n${d.R[p[3]]}\n${body(s)}\n`; }).join('');
  let turn = 0;
  const run = async (q) => {
    q = q.trim(); if (!q) return; const me = ++turn; form.elements.q.value = q; $('[data-exs]').hidden = true; box.replaceChildren(el('p', 'mut', T('在手册里找…', 'Looking in the handbook…')));
    let d; try { d = await load(); } catch { box.replaceChildren(el('p', '', T('资料没有下载下来，刷新再试一次。', 'The handbook text did not load. Refresh and try again.'))); return; }
    if (me !== turn) return; const f = answer(d, q); box.replaceChildren();
    if (f.hide) { box.append(el('h2', '', T('这件事手册不教', "The handbook won't help with this")), el('p', '', T('怎么瞒、怎么给好处、怎么改记录，手册都不写。碰到这种事，先停下来，记下事实，报上去。', 'It does not explain how to hide something, pay a favour or change a record. If you are facing this, stop, write down the facts, and report it.'))); const ol = el('ol', 'hits'); for (const x of f.hits) { const p = d.P[d.S[x.i][0]], li = el('li'), a = el('a', 'src'), rv = el('p', 'rv', d.R[p[3]] + (p[8] ? T('，', ', ') + p[8] : '')); a.href = abs(p[0]); a.append(el('b', '', p[1])); rv.dataset.rv = p[3]; li.append(a, rv); ol.append(li); } if (f.hits.length) box.append(ol); return; }
    if (!f.hits.length) { box.append(el('h2', '', T('没在手册里找到', "I couldn't find this in the handbook")), el('p', '', f.soon ? T('讲这件事的页还在修订，写好了才会放进来。先看看下面九章里写好的页。', 'The page about this is still being revised. It will be here when it is ready. For now, look at the finished pages in the nine chapters below.') : T('没有靠得住的段落，所以不给你凑一个答案。换个短一点的说法再问一次，或者从下面九章里找。', 'No passage matches well enough, so there is no answer to show. Try shorter words, or look in one of the nine chapters below.'))); const u = el('div', 'near'); for (const [url, name] of d.K) { const k = el('a', '', name); k.href = abs(url); u.append(k); } const a = el('a', 'btn', T('请维护者补上', 'Ask for this page')); a.href = 'https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md&title=' + encodeURIComponent(T('想看：', 'Please cover: ') + q); box.append(u, a); return; }
    box.append(el('h2', '', f.sure ? T('手册里这样写', 'What the handbook says') : T('这几页可能有用', 'These pages may help'))); const ol = el('ol', 'hits');
    for (const x of f.hits) { const s = d.S[x.i], p = d.P[s[0]], li = el('li'), a = el('a', 'src'); if (p[0]) a.href = abs(p[0] + (s[1] ? '#' + s[1] : '')); else { a.href = '#'; a.dataset.na = 'page'; } a.append(el('b', '', p[1])); if (s[2]) a.append(el('span', '', s[2])); const bq = el('blockquote'); tell([...(p[5] && !(s[2] && f.groups.some((g) => g.alts.some((y) => y.every((z) => toks(s[2]).includes(z))))) ? [p[5]] : []), ...quote(d, x, f.groups)]).forEach((l) => bq.append(el('p', '', l))); li.append(a, bq); if (s[0] !== d.T) { if (/项目文件|案例|场景|Project file|^Case$|scene/.test(p[2])) li.append(el('p', 'mut', T('虚构的例子，数字别当标准。', 'A made-up example. Its numbers are not a standard.'))); const rv = el('p', 'rv', d.R[p[3]] + (p[8] ? T('，', ', ') + p[8] : '')); rv.dataset.rv = p[3]; li.append(rv); } ol.append(li); }
    const pre = prompt(d, q, f.hits), b = el('button', 'btn', T('复制问题和这几段，交给我的 AI', 'Copy the question and passages for my AI')), n = el('p', 'mut'); b.type = 'button';
    b.onclick = async () => { try { await navigator.clipboard.writeText(pre); n.textContent = T('复制好了，贴进你常用的 AI', 'Copied. Paste it into the AI you use'); } catch { const t = el('textarea', 'pv0'); t.value = pre; t.rows = 10; n.replaceChildren(t); t.select(); } };
    box.append(ol, b, n);
  };
  if (form) {
    document.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => { history.replaceState(null, '', '#q=' + encodeURIComponent(b.textContent)); run(b.textContent); }));
    const h = () => { const m = location.hash.match(/^#q=(.*)/); if (m) { try { run(decodeURIComponent(m[1])); } catch {} } }; h(); addEventListener('hashchange', h);
    form.addEventListener('submit', (e) => { e.preventDefault(); const q = form.elements.q.value; if (!q.trim()) return; try { history.replaceState(null, '', '#q=' + encodeURIComponent(q)); } catch {} run(q); });
  }
  window.__ask = { load, find, answer, quote, tell };
})();
