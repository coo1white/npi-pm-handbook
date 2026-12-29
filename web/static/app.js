/* 全站脚本：深浅色、搜索、先选再看、标签页、目录高亮、整页复制。没有框架，不连外部网站。 */
(() => {
  const R = document.documentElement, zh = R.lang.startsWith('zh'), $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const ROOT = R.dataset.root || '/', BASE = R.dataset.base || '/', FILE = R.dataset.file || '';
  const abs = (u) => { const [p, h] = u.split('#'); return ROOT + p.replace(/^\//, '') + (FILE && p.endsWith('/') ? FILE : '') + (h ? '#' + h : ''); }; // data-root 平时就是 /；data-file 只有打包成离线预览时才有
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // 深浅色：默认跟系统，点过就记住
  $$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
    const t = R.dataset.theme === 'dark' ? 'light' : 'dark'; R.dataset.theme = t;
    try { localStorage.setItem('yokoten:theme', t); } catch {}
    document.dispatchEvent(new CustomEvent('themechange'));
  }));
  // 点左上角回首页：记住现在用的语言，不会被带去另一种
  $$('[data-home]').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('yokoten:lang', a.dataset.home); } catch {} }));
  // 语言：网址里的语言永远算数，不自动跳走；浏览器是另一种语言时，页顶提一句，点过或关过就不再提
  const LK = 'yokoten:lang', lb = $('[data-lb]'); let lang0; try { lang0 = localStorage.getItem(LK); } catch {}
  const keep = (v) => { try { localStorage.setItem(LK, v); } catch {} };
  $$('[data-lang-to]').forEach((a) => a.addEventListener('click', () => keep(a.dataset.langTo)));
  if (lb && !lang0 && (navigator.language || '').toLowerCase().startsWith('zh') !== zh) lb.hidden = false;
  if (lb) $('[data-lb-x]').addEventListener('click', () => { lb.hidden = true; keep(zh ? 'zh' : 'en'); });
  // 旧版面的语言菜单：按 Esc、点别处就收起来。新版面的由 behaviour.js 管
  if (!$('.site-head')) { const shut = (keep) => $$('details.lang-menu[open]').forEach((d) => { if (d !== keep) d.open = false; }); document.addEventListener('click', (e) => shut(e.target.closest('details.lang-menu'))); addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const m = e.target.closest && e.target.closest('details.lang-menu[open]'); shut(); if (m) m.querySelector('summary').focus(); }); }
  // 手机菜单
  const menu = $('#menu');
  $$('[data-menu]').forEach((b) => b.addEventListener('click', () => menu && menu.showModal()));
  if (menu) menu.addEventListener('click', (e) => { if (e.target === menu || e.target.closest('[data-close]')) menu.close(); });
  // 用拼音这类输入法选字时按的 Enter 不算提交；旧版 Safari 只能靠 229 认出来
  const typing = (e) => e.isComposing || e.keyCode === 229;
  // 首页的问答框：带着问题去问答页
  $$('[data-ask]').forEach((f) => { const t = f.elements.q; t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !typing(e)) { e.preventDefault(); f.requestSubmit ? f.requestSubmit() : f.querySelector('button').click(); } }); if (!$('[data-ans]')) f.addEventListener('submit', (e) => { e.preventDefault(); if (t.value.trim()) location.href = abs(f.dataset.to) + '#q=' + encodeURIComponent(t.value.trim()); else t.focus(); }); });
  // 搜索：先在标题和小标题里找（整词匹配，中文不用分词），再用全文索引补
  const dlg = $('#sr'), q = $('#sq'), res = $('#sres'), fresh = dlg && dlg.matches('.search-window'); // fresh：新版面的搜索框（home/parts.ts），上下键和选中由 behaviour.js 管
  let idx, full, bad, lost, turn = 0;
  // 全角的字母和标点当普通的比；一个字换一个字，标出来的位置才对得上
  const fold = (s) => [...s].map((c) => { const n = c.normalize('NFKC').toLowerCase().replace(/[‘’]/, "'"); return n.length === c.length ? n : c; }).join('');
  const open = async (v) => {
    // 先关菜单，再开搜索，关掉搜索时光标才回得去
    if (fresh && $('dialog.drawer[open]')) $('dialog.drawer[open]').close(); if (!dlg.open) dlg.showModal(); if (typeof v === 'string') q.value = v; q.focus();
    bad = lost = false; run();
    if (!idx) { try { idx = await fetch(BASE + 'titles.json?v=' + (R.dataset.v || '')).then((r) => { if (!r.ok) throw r.status; return r.json(); }); } catch { bad = true; } run(); }
    if (full === undefined) { full = null; try { full = await import(new URL(ROOT + 'pagefind/pagefind.js', location.href)); await full.init(); } catch { full = undefined; lost = true; } run(); }
  };
  // 每个词都要有；命中的词标出来。连字符、空格有没有都算：打 kick-off 找得到 kickoff 和 kick off，打 signoff 也找得到 sign-off 和 sign off
  // 三个字母以内的英文词要整个对上（只多一个 s 也算），CAR 不会找到 carry，DOE 不会找到 does（所以 DOEs 也不算）；六个字母以上才去认拆成两半的写法，每一半至少两个字母，不然短词会碰巧拼出来
  const rx = new Map(), alnum = /[a-z0-9]/;
  const parts = (w) => { if (!rx.has(w)) { const e = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); rx.set(w, [w.split('-').filter(Boolean).map(e).join('[- ]?') || '-', /^[a-z]{6,}$/.test(w) && [...w].slice(3).map((_, i) => w.slice(0, i + 2) + '[- ]' + w.slice(i + 2)).join('|')].map((x) => x && new RegExp(x, 'g'))); } return rx.get(w); };
  const find = (low, w, at = 0, edge = w.replace(/[^a-z0-9]/g, '').length < 4 ? 2 : 0) => { // edge：0 哪里都行，1 从词头起，2 整个词
    if (!/^[a-z0-9&+./-]+$/.test(w)) { const i = low.indexOf(w, at); return i < 0 ? null : [i, w.length]; }
    const first = (m, k) => { if (!m) return null; m.lastIndex = at; for (let r; (r = m.exec(low)); ) { const end = r.index + r[0].length, tail = low.slice(end, end + 2); if (!k || !(r.index && alnum.test(low[r.index - 1])) && (k < 2 || !alnum.test(tail[0] || ' ') || tail[0] === 's' && !alnum.test(tail[1] || ' ') && r[0] !== 'doe')) return [r.index, r[0].length]; } return null; };
    const [one, two] = parts(w), x = first(one, edge), y = first(two, 2); return x && y ? (y[0] < x[0] ? y : x) : x || y;
  };
  // 一句话有几种读法：照打的那样，或者挨着的两个词当成一个（打 kick off 也找得到 Kickoff）。合起来六个字母以上才算，理由同上；五个词以上是在问一句话，不拼
  const ways = (W) => [W, ...(W.length > 4 ? [] : W.slice(1)).map((b, i) => [W[i], b, i]).filter(([a, b]) => /^[a-z]{2,}$/.test(a) && /^[a-z]{2,}$/.test(b) && (a + b).length > 5).map(([a, b, i]) => [...W.slice(0, i), a + b, ...W.slice(i + 2)])];
  const way = (s, Y) => { const low = fold(s); return Y.find((W) => W.every((w) => find(low, w))); };
  const hit = (s, Y) => { const low = fold(s), W = way(s, Y) || Y[0]; let out = '', at = 0; for (;;) { let i = -1, n = 0; for (const w of W) { const k = find(low, w, at); if (k && (i < 0 || k[0] < i)) [i, n] = k; } if (i < 0) return out + esc(s.slice(at)); out += esc(s.slice(at, i)) + '<mark>' + esc(s.slice(i, i + n)) + '</mark>'; at = i + n; } };
  const has = (s, Y) => !!way(s, Y);
  // 新版面里一组结果是一个 group，小标题是它的名字；没有结果时是一句话
  const starts = fresh ? res.innerHTML : ''; // 还没打字时的四个去处
  const show = (html) => { let n = 0; const at = fresh && $('[aria-selected=true]', res), keep = at && at.getAttribute('href'); res.innerHTML = !fresh ? html : !html ? starts : html.split(/(?=<h3>)/).map((part) => { const [, t = '', body = part] = part.match(/^<h3>([^]*?)<\/h3>([^]*)$/) || []; return !body ? `<div class="search-say"><p class="search-title">${t}</p></div>` : `<div role="group" aria-labelledby="sg${n}"><div class="search-group" id="sg${n++}">${t}</div>${body.replace(/<a /g, '<a class="hit" role="option" tabindex="-1" ')}</div>`; }).join(''); const same = keep && $$('.hit', res).find((a) => a.getAttribute('href') === keep); if (same) same.setAttribute('aria-selected', 'true'); };
  const msg = (s, b = '') => show(`<h3>${s}</h3>${b}`);
  const askLink = (v) => `<a href="${esc(abs(zh ? '/ask/' : '/en/ask/'))}#q=${encodeURIComponent(v)}"><b>${zh ? '拿这句话去问手册' : 'Ask the handbook this question'}</b></a>`;
  const row = (u, t, k, w, sub) => `<a href="${esc(abs(u))}"><b>${hit(t, w)}</b><i>${esc(k)}</i>${sub ? `<span>${sub}</span>` : ''}</a>`;
  // 首页的那几句话还有别的说法（s）：打的字里有它就算，从词头比起，late 不会找到 template；= 开头的要一字不差；有 n 里的词（供应商）就不是客户说的那一句
  const run = async () => {
    const v = fold(q.value).trim(), w = ways(v.split(/\s+/)), me = ++turn;
    if (!v) { show(''); return; }
    if (!idx) { msg(bad ? (zh ? '搜索没加载出来。检查一下网络，关掉再打开就会重试。' : "Search couldn't load. Check your connection, then close this and open it again.") : (zh ? '搜索正在加载……' : 'Search is loading…')); return; }
    const A = [], B = [], S = [], G = [], E = [], key = v.replace(/[\s-]+/g, ''), seen = new Set(), once = (u) => !seen.has(u) && seen.add(u); // 一个网址只出现一次，留最前面、最对得上的那一条
    // 打的正好是一个术语：给它在术语表里的那一条。标题里就有这个词、又是讲它的页排在术语前面；只是用到它的（模板、英语情境）排在后面，虚构项目和案例（r 是 2）再后面，单独一栏
    // 中文只打了前几个字（首件 → 首件检验）也给，放在标题和小标题后面
    const book = idx.find((p) => p.g), exact = book && book.w.find((x) => x.includes(key, 2) || (/[a-z]s$/.test(key) && x.includes(key.slice(0, -1), 2)));
    const term = exact || (book && /^[\u4e00-\u9fff]{2,}$/.test(key) && book.w.filter((x) => x.slice(2).some((n) => n.startsWith(key))).sort((x, y) => x[1].length - y[1].length)[0]);
    // 首页的情况最先给。例外：打的正好是一个术语，那个情况又通到虚构项目（项目经理 → Falcon 线的教程），就放到最后的例子里，先看讲它的页
    const tale = new Set(idx.filter((p) => p.r > 1).map((p) => p.u));
    for (const p of idx.filter((p) => p.a)) if (has(p.t, w) || v.includes(fold(p.t)) || !(p.n || []).some((x) => v.includes(x)) && (p.s || []).some((x) => (x[0] === '=' ? v === fold(x.slice(1)) : find(v, fold(x), 0, 1)))) { const to = exact && tale.has(p.u) ? E : S; if (to.length < 5 && once(p.u)) to.push(row(p.u, p.t, p.k, w, esc(p.p))); }
    for (const p of idx.filter((p) => !p.a && !p.g && !seen.has(p.u))) {
      if (has(p.t, w)) { const to = p.r > 1 ? E : A; if (to.length < 8 && once(p.u)) to.push(row(p.u, p.t, p.k, w)); if (to === A && !p.r) A.told = 1; }
      else { const h = p.h.find((x) => has(p.t + ' ' + x[1], w)), to = p.r > 1 ? E : B; if (h && to.length < 8 && once(p.u)) to.push(row(p.u + '#' + h[0], h[1], p.k, w, esc(p.t))); }
    }
    if (term && once(book.g)) G.push(row(book.g + '#' + term[0], term[1], '', w, esc(book.p)));
    let html = '';
    const told = G.length ? `<h3>${zh ? '术语表里有' : 'In the glossary'}</h3>` + G.join('') : '';
    if (S.length) html += `<h3>${zh ? '你是不是卡在这' : 'Is this where you are stuck'}</h3>` + S.join('');
    if (exact && !A.told) html += told;
    if (A.length) html += `<h3>${zh ? '标题里有' : 'In the title'}</h3>` + A.join('');
    if (exact && A.told) html += told;
    if (B.length) html += `<h3>${zh ? '小标题里有' : 'In a heading'}</h3>` + B.join('');
    if (!exact) html += told;
    const made = () => (E.length ? `<h3>${zh ? '例子和案例里有' : 'In the examples and cases'}</h3>` + E.join('') : ''); // 放在正文后面：先看讲它的页
    show(html + made());
    let more = 0;
    if (full) {
      const asks = [...new Set(w.flatMap((y) => ['-', ' ', ''].map((x) => y.join(' ').replace(/(\w)-(?=\w)/g, '$1' + x))))], got = new Map(); // 每种读法都找；带连字符的词，三种写法都找一遍
      for (const x of asks) for (const y of (await full.search(x)).results.slice(0, 16)) if (!got.has(y.id)) got.set(y.id, y);
      const top = await Promise.all([...got.values()].slice(0, 24).map((x) => x.data()));
      if (me !== turn) return;
      // 索引找不到整个词时会一直缩短到有东西为止（pasta 会变成 pa），所以英文结果要真的有打进去的那个词。中文会被切成词，词散在各处的页也算搜到；原样出现过这几个字的页排前面
      const whole = top.filter((d) => has((d.meta.title || '') + ' ' + (d.content || ''), w)), c = (/[\u4e00-\u9fff]/.test(v) ? (whole.length ? whole : top.slice(0, 5)) : top.filter((d) => { const t = fold((d.meta.title || '') + ' ' + (d.content || '')); return w.some((W) => W.every((x) => find(t, x) || ((y) => y !== x && find(t, y, 0, y.length < 4 ? 1 : 0))(x.replace(/(ies|ing|ed|es|s|y)$/, (e, _, i) => (i > 2 ? '' : e))))); })).filter((d) => !seen.has(d.url)), example = (d) => (idx.find((p) => p.u === d.url) || {}).r > 1, line = (d) => row(d.url, d.meta.title || '', '', w, d.excerpt), said = c.filter((d) => !example(d)).slice(0, 8);
      E.push(...c.filter(example).slice(0, Math.max(0, 8 - said.length)).map(line)); more = c.length;
      if (more) show(html + (said.length ? `<h3>${zh ? '正文里有' : 'In the text'}</h3>` + said.map(line).join('') : '') + made());
    }
    if (!html && !E.length && !more) { if (full === null) msg(zh ? '标题里没有，正在找正文……' : 'Not in the titles. Looking through the text…'); else if (lost) msg(zh ? '标题里没有。正文搜索没加载出来，检查一下网络，关掉再打开就会重试。' : "Not in the titles. The text search couldn't load. Check your connection, then close this and open it again.", askLink(v)); else msg(zh ? '没找到「' + esc(v) + '」。换个短一点的词试试，比如把「良率掉了怎么办」改成「良率」。' : 'Nothing found for "' + esc(v) + '". Try a shorter word.', askLink(v)); }
  };
  if (dlg) {
    q.addEventListener('input', run);
    // 有的浏览器按第一下 Esc 只清空搜索框，这里一下就关
    q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !typing(e) && !e.defaultPrevented) { e.preventDefault(); dlg.close(); } });
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !typing(e)) { e.preventDefault(); const a = $('[aria-selected=true]', res) || $('a', res); if (a) a.click(); } });
    dlg.addEventListener('click', (e) => { if (e.target === dlg && !fresh) dlg.close(); if (e.target.closest('a')) dlg.close(); });
    $$('[data-search]').forEach((b) => b.addEventListener('click', () => open(b.dataset.search || undefined)));
    // Safari 关上搜索后，光标还留在看不见的搜索框里：那不算正在打字，再按 / 照样打开，按 Enter 也不会跳走
    dlg.addEventListener('close', () => { if (dlg.contains(document.activeElement)) document.activeElement.blur(); });
    const writing = () => { const at = document.activeElement; return /INPUT|SELECT|TEXTAREA/.test(at.tagName) && !at.closest('dialog:not([open])'); };
    addEventListener('keydown', (e) => { if ((e.key === '/' && !writing()) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); open(); } });
  }
  // 先选再看
  $$('.opts').forEach((o) => {
    const pick = +o.dataset.pick, li = [...o.children].filter((x) => x.tagName === 'LI');
    if (o.dataset.ask) o.insertAdjacentHTML('beforebegin', `<p class="askline">${esc(o.dataset.ask)}</p>`);
    li.forEach((x, i) => { x.tabIndex = 0; x.setAttribute('role', 'button');
      const go = () => { if (o.classList.contains('done')) return; o.classList.add('done'); x.classList.add('mine'); li[pick - 1].classList.add('right'); const tag = (y, s) => y.insertAdjacentHTML('beforeend', ` <b class="vd">${s}</b>`); tag(li[pick - 1], i + 1 === pick ? (zh ? '✓ 选对了' : '✓ Right') : (zh ? '✓ 这样更好' : '✓ The better choice')); if (i + 1 !== pick) tag(x, zh ? '✗ 你选的' : '✗ Your choice'); li.forEach((y) => { y.removeAttribute('role'); y.tabIndex = -1; });
        document.dispatchEvent(new CustomEvent('judged', { detail: { box: o, i: i + 1, right: i + 1 === pick } })); };
      x.addEventListener('click', go); x.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
  });
  // 标签页：同名的一起换
  const tab = (name) => $$('.tabbed-set').forEach((s) => {
    const L = $$(':scope > .tabbed-labels > label', s), P = $$(':scope > .tabbed-content > .tabbed-block', s); let i = L.findIndex((l) => l.textContent.trim() === name);
    if (i < 0) { if (name !== null) return; i = 0; }
    L.forEach((l, n) => { l.classList.toggle('on', n === i); l.setAttribute('role', 'tab'); l.setAttribute('aria-selected', n === i); l.parentNode.setAttribute('role', 'tablist'); }); P.forEach((p, n) => p.classList.toggle('on', n === i));
  });
  tab(null);
  $$('.tabbed-labels > label').forEach((l) => { l.tabIndex = 0; const f = (e) => { if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const y = l.getBoundingClientRect().top; tab(l.textContent.trim()); scrollBy({ top: l.getBoundingClientRect().top - y, behavior: 'instant' }); } }; l.addEventListener('click', f); l.addEventListener('keydown', f); });
  // 左边菜单很长时，滚到你现在这一页，不用自己找
  { const side = $('aside.side'), at = side && $('[aria-current=page]', side); if (at && at.offsetTop > side.clientHeight - 80) side.scrollTop = at.offsetTop - side.clientHeight / 2; }
  // 目录：读到哪亮到哪
  const toc = $$('[data-toc] a');
  if (toc.length && 'IntersectionObserver' in window) {
    const map = new Map(toc.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const heads = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const upd = () => { let cur = heads[0]; for (const h of heads) if (h.getBoundingClientRect().top < 140) cur = h; toc.forEach((a) => a.removeAttribute('aria-current')); $$('[data-toc] .on').forEach((x) => x.classList.remove('on')); const a = cur && map.get(cur.id); if (a) { a.setAttribute('aria-current', 'true'); a.closest('[data-toc] > ul > li').classList.add('on'); } };
    new IntersectionObserver(upd, { rootMargin: '-130px 0px -60% 0px' }).observe(document.body); addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd();
  }
  // 列表筛选（工具箱、术语索引）
  $$('[data-filter-root]').forEach((r) => {
    const sel = {}; const apply = () => { let n = 0; $$('[data-row]', r).forEach((x) => { const ok = Object.entries(sel).every(([k, v]) => !v || (x.dataset[k] || '').split('|').includes(v)); x.hidden = !ok; n += ok; }); $$('[data-group]', r).forEach((g) => { g.hidden = !$('[data-row]:not([hidden])', g); }); const c = $('[data-count]', r); if (c) c.textContent = n; };
    $$('[data-set]', r).forEach((b) => b.addEventListener('click', () => { const [k, v] = b.dataset.set.split('='); sel[k] = v; $$(`[data-set^="${k}="]`, r).forEach((x) => x.setAttribute('aria-pressed', x === b)); r.dataset[k] = v; apply(); }));
    $$('[data-set][aria-pressed=true]', r).forEach((b) => { const [k, v] = b.dataset.set.split('='); sel[k] = v; }); apply();
  });
  // 整页复制：标题、列表、表格都变成纯文字格式，末尾带上网址
  const line = (e) => { const c = e.cloneNode(true); c.querySelectorAll('br').forEach((b) => b.replaceWith(' / ')); return c.textContent.replace(/\s+/g, ' ').trim(); };
  const md = (e) => [...e.children].map((n) => {
    if (n.matches('.rv, .anc, script, style, button')) return '';
    if (/^H[2-4]$/.test(n.tagName)) return '#'.repeat(+n.tagName[1]) + ' ' + [...n.childNodes].filter((x) => x.nodeName !== 'BUTTON').map((x) => x.textContent).join('').trim();
    if (n.matches('ul, ol')) return [...n.children].map((li, i) => (n.tagName === 'OL' ? i + 1 + '. ' : '- ') + line(li)).join('\n');
    if (n.matches('.tb')) { const rows = $$('tr', n).map((r) => '| ' + [...r.children].map((c) => (c.dataset.lv || line(c)).replace(/\|/g, '/')).join(' | ') + ' |'); if ($('thead', n)) rows.splice(1, 0, '|' + ' --- |'.repeat($('thead tr', n).children.length)); return rows.join('\n'); }
    if (n.matches('pre, .highlight')) return '```\n' + n.textContent.trim() + '\n```';
    if (n.matches('section, div, details, blockquote')) return md(n);
    return line(n);
  }).filter(Boolean).join('\n\n');
  // 模板：一次复制两种，贴进 Word、Excel 是表格，贴进文字编辑器是 Markdown
  $$('[data-copy-form]').forEach((b) => { const was = b.textContent; b.addEventListener('click', async () => {
    const form = b.closest('.form'), raw = form.nextElementSibling.querySelector('pre').textContent.trim(), copy = form.cloneNode(true); copy.querySelector('.fbar').remove(); copy.querySelectorAll('table').forEach((t) => { t.setAttribute('border', '1'); t.style.borderCollapse = 'collapse'; });
    try { if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ 'text/plain': new Blob([raw], { type: 'text/plain' }), 'text/html': new Blob([copy.innerHTML], { type: 'text/html' }) })]); else await navigator.clipboard.writeText(raw); b.textContent = b.dataset.ok; } catch { b.textContent = b.dataset.no; form.nextElementSibling.open = true; }
    setTimeout(() => { b.textContent = was; }, 4000); }); });
  $$('[data-copy-page]').forEach((b) => b.addEventListener('click', async () => {
    const h = $('h1'), say = $('span', b), was = say.textContent, text = '# ' + line(h) + '\n\n' + md($('.doc')) + '\n\n' + location.href.split('#')[0] + '\nCC BY-SA 4.0\n';
    try { await navigator.clipboard.writeText(text); say.textContent = b.dataset.ok; } catch { say.textContent = b.dataset.no; }
    setTimeout(() => { say.textContent = was; }, 2500);
  }));
  // 标题旁的链接：按一下复制这一节的网址
  if ($('[data-copy-page]')) $$('.doc h2[id], .doc h3[id]').forEach((h) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hl'; b.textContent = '#'; b.setAttribute('aria-label', zh ? '复制这一节的网址' : 'Copy link to this section'); b.addEventListener('click', () => { location.hash = h.id; navigator.clipboard && navigator.clipboard.writeText(location.href).catch(() => {}); }); h.append(b); });
})();
