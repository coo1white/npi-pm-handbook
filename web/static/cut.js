/* 首页：示例一句句换；读者说一句卡在哪，带路的程序在这台设备上找出是哪一件，答案就在原地出来。打的字不发出去，也不进网址。没有框架。 */
(() => {
  const R = document.documentElement, $ = (s, e = document) => e.querySelector(s), first = $('.home-first'); if (!first) return;
  const lang = R.lang.startsWith('zh') ? 'zh' : 'en', W = JSON.parse($('#home-words').textContent), still = matchMedia('(prefers-reduced-motion: reduce)');
  const form = $('.home-ask'), input = $('#home-q'), field = $('.home-field'), eg = $('.home-eg'), note = $('#home-note'), out = $('.home-answer'), heard = $('.home-heard'), below = $('.home-below'), status = $('[role=status]', first);
  // 记住读者选的语言，和别的页（app.js）记在同一个地方
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-lang-to], [data-home]'); if (a) try { localStorage.setItem('yokoten:lang', a.dataset.langTo || a.dataset.home); } catch {} });

  /* ---- 带路要的几个文件：打开时不下载，读者点进来、开始打字，或者空闲两秒以后才去拿 ---- */
  let kit, late, tries = 0;
  const load = async () => {
    // 上一次没拿到的，网址换一个：有的浏览器会记住那次失败
    const more = tries++ ? `&try=${tries}` : '', f = form.dataset, get = (u) => fetch(u + more).then((r) => { if (!r.ok) throw new Error(u); return r.json(); });
    if (document.fonts && document.fonts.load) document.fonts.load(lang === 'zh' ? '600 40px Song' : '500 40px "Read Answers"', lang === 'zh' ? '手册' : 'a').catch(() => {});
    const [way, guard, table, data] = await Promise.all([import(f.way + more), import(f.guard + more), get(f.table), get(`/way/cards-${lang}.json?v=${R.dataset.v}`)]), check = guard.guard(data.hide, lang), { find } = way.open(table, lang);
    /** 一句话 → 要画的那一屏 */
    return { cards: data.cards, look: (text) => { const same = W.examples.indexOf(text), stop = check(text); if (same >= 0) return { kind: 'page', card: W.cards[same] }; if (stop) return { kind: stop }; const { kind, topics } = find(text), list = topics.filter((t) => data.cards[t]); return kind === 'page' && list.length ? { kind, card: list[0] } : kind === 'ask' && list.length ? { kind, list } : { kind: 'lost' }; } };
  };
  const ready = () => (kit ||= (late ? Promise.any([late, load()]) : load()).catch((e) => { kit = null; throw e; })), early = () => { ready().catch(() => {}); };
  input.addEventListener('focus', early); input.addEventListener('input', early);
  addEventListener('load', () => setTimeout(() => { if (navigator.connection && navigator.connection.saveData) return; (window.requestIdleCallback || setTimeout)(early); }, 2000));

  /* ---- 看不见的时候都停：换到别的标签页、往下滚过了第一屏、已经有答案、读者要少动 ---- */
  let seen = true, turn, at = 0, frame = 0, left = 2 * W.examples.length, calm = false, rest; const answered = () => first.classList.contains('is-answered'), awake = () => seen && !document.hidden && !answered() && !still.matches;
  /** 静下来：火花不再溅新的，光停在亮的那一头。五秒以后，或者读者点进输入框；静了就不再动 */
  const settle = () => { calm = true; clearTimeout(rest); first.classList.add('is-calm'); };
  /** 示例几秒换一句，最多换两轮，停在第一句。读者点进来就停，走开又没留字才接着换 */
  const examples = () => { clearTimeout(turn); if (!left || !awake() || input.value || document.activeElement === input) return; turn = setTimeout(() => { left--; at = (at + 1) % W.examples.length; eg.lastChild.textContent = W.examples[at]; if (eg.animate) eg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: 'ease-out' }); examples(); }, 4800); };
  /** 火花：从切口往下、往两边溅，几颗就够。画布只有火花边上那一块，一秒最多画六十次 */
  const canvas = $('.home-sparks'), pen = canvas.getContext && canvas.getContext('2d'), sparks = []; let wide, high, dots, last = 0;
  const size = () => { const b = getComputedStyle(canvas); dots = Math.min(2, window.devicePixelRatio || 1); wide = parseFloat(b.width) || 560; high = parseFloat(b.height) || 400; canvas.width = wide * dots; canvas.height = high * dots; };
  const draw = (now) => {
    frame = 0; if (!awake() || !pen) return; if (calm && !sparks.length) { pen.clearRect(0, 0, canvas.width, canvas.height); return; } frame = requestAnimationFrame(draw); if (now - last < 15) return; last = now;
    if (!calm && Math.random() < .3) { const a = Math.PI * (.28 + Math.random() * .5), v = 1.6 + Math.random() * 4.4; sparks.push({ x: wide / 2, y: 20, vx: Math.cos(a) * v * (Math.random() < .35 ? -1 : 1), vy: Math.sin(a) * v * .7, t: 0, n: 26 + Math.random() * 34 }); }
    pen.setTransform(dots, 0, 0, dots, 0, 0); pen.clearRect(0, 0, wide, high);
    for (let i = sparks.length; i--;) { const p = sparks[i], { x, y } = p; p.t++; p.vy += .05; p.x += p.vx; p.y += p.vy; const k = 1 - p.t / p.n; if (k <= 0) { sparks.splice(i, 1); continue; } pen.strokeStyle = `rgba(255,${120 + 70 * k | 0},${40 + 50 * k | 0},${k * .8})`; pen.lineWidth = .5 + .6 * k; pen.beginPath(); pen.moveTo(x - p.vx * .8, y - p.vy * .8); pen.lineTo(p.x, p.y); pen.stroke(); }
  };
  const wake = () => { examples(); if (awake() && !calm) rest ||= setTimeout(settle, 5000); if (awake() && pen && !frame && !(calm && !sparks.length)) { size(); frame = requestAnimationFrame(draw); } };
  document.addEventListener('visibilitychange', wake); if (still.addEventListener) still.addEventListener('change', wake);
  if (window.IntersectionObserver) new IntersectionObserver((l) => { seen = l[l.length - 1].isIntersecting; wake(); }).observe(first);
  const typed = () => field.classList.toggle('has-text', !!input.value); input.addEventListener('input', typed);
  input.addEventListener('focus', () => { clearTimeout(turn); settle(); }); input.addEventListener('blur', examples); typed(); wake();

  /* ---- 画答案。读者打的字只用 textContent 放进来 ---- */
  const el = (tag, cls, text, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; e.append(...kids); return e; };
  const link = (cls, text, url) => { const a = el('a', cls, text); a.href = url; return a; }, press = (cls, text, go) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', go); return b; };
  // 中文大字只在标点后面换行，不把一个词拆开
  const title = (text) => { const h = el('h2', '', '', ...(lang === 'zh' ? text.match(/[^，。；：？]+[，。；：？]?/g).map((x) => el('span', '', x)) : [text])); h.tabIndex = -1; return h; };
  // 卡上写的是 10%，读者说的可能是别的数，也可能没说。英文那一格在中文页上也只用英文
  const number = (text, said, word = W.number) => { const own = said.match(/(\d+(?:\.\d+)?)\s*[%％]/); return own ? text.replace('10%', `${own[1]}%`) : text.replace(/这 10% ?|10%/, word); };
  // 自己写的句子里的电话和网址，做成按得下去的链接
  const linked = (text) => text.split(/(findahelpline\.com|\b(?:911|988|12356|120|119)\b)/).map((x, i) => { if (i % 2 === 0) return x; const a = link('', x, /^\d/.test(x) ? `tel:${x}` : `https://${x}`); a.rel = 'noreferrer'; return a; });
  const again = () => press('home-again', W.again, leave), open = () => el('div', 'home-row', '', link('home-go', W.open, W.book), again());
  const VIEWS = {
    page: ({ card }, kit, said) => { const c = kit.cards[card], cells = ['who', 'tool', 'say'].filter((k) => c[k]).map((k) => { const say = k === 'say', b = el('b', '', say ? `“${number(c[k][0], said, 'number')}”` : `${c[k][0]} →`), a = link('', '', c[k][1]); if (say) b.lang = 'en'; a.append(el('small', '', W[say ? 'words' : k]), b); return a; });
      return [title(number(c.first, said)), el('p', 'home-then', number(c.then, said)), ...(c.url ? [el('div', 'home-row', '', link('home-go', `${W.see} →`, c.url), again())] : [el('p', 'home-later', W.later), open()]), ...(cells.length ? [el('div', 'home-cells', '', ...cells)] : [])]; },
    // 反问一次：点了哪一件就给哪一张卡，不再问
    ask: ({ list }, kit) => [title(W.ask), el('div', 'home-choices', '', ...list.map((t) => press('', kit.cards[t].ask, () => go({ kind: 'page', card: t }))), press('', W.none, () => go({ kind: 'lost' }))), el('div', 'home-row', '', again())],
    // 有人出事：没有卡，不反问。不想活的那一屏只有找人的路，不放手册
    hurt: () => [title(W.hurt[0]), el('p', 'home-then', '', ...linked(W.hurt[1])), el('div', 'home-row', '', link('home-go', `${W.safety} →`, W.line), again())],
    self: () => [title(W.self[0]), el('p', 'home-then', '', ...linked(W.self[1])), el('div', 'home-row', '', again())],
    ...Object.fromEntries(['lost', 'hide', 'off'].map((k) => [k, () => [title(W[k][0]), el('p', 'home-then', W[k][1]), open()]])),
  };
  const measure = () => { if (answered()) first.style.setProperty('--below', `${below.offsetHeight}px`); };
  let quiet; const move = (yes) => { first.classList.add('is-moving'); clearTimeout(quiet); quiet = setTimeout(() => first.classList.remove('is-moving'), 1500); first.classList.toggle('is-answered', yes); out.hidden = !yes; wake(); };
  const show = ({ view, kit, said }) => { heard.replaceChildren(W.heard, el('bdi', '', said)); heard.hidden = view.kind === 'self'; /* 那句话不再摆到他眼前 */ below.replaceChildren(...VIEWS[view.kind](view, kit, said)); first.classList.toggle('is-plain', view.kind === 'self' || view.kind === 'hurt'); /* 有人出事，不放那张切割的照片，也不放那条光 */ move(true); measure(); scrollTo(0, 0); status.textContent = ''; if (view.kind === 'page') status.textContent = W.done; /* 别的屏，焦点到了标题上，读屏自己会念 */ $('h2', below).focus({ preventScroll: true }); };
  const ask = () => { if (!answered()) return; if (heard.hidden) { input.value = ''; typed(); } /* 不想活的那一句，回来时也不再摆出来 */ first.classList.remove('is-plain'); move(false); status.textContent = ''; scrollTo(0, 0); input.focus({ preventScroll: true }); input.select(); };

  /* ---- 前进后退：每出一屏记一步，网址只加 #answer，读者打的字不写进去 ---- */
  let views = [null], step = 0, said = '', now;
  const go = (view) => { step++; views = [...views.slice(0, step), { view, kit: now, said }]; history.pushState({ home: step }, '', '#answer'); show(views[step]); };
  // 连按两下「换一件事」或 Esc，只退一次，不然会退出这个网站
  let leaving = false; const leave = () => { if (leaving || !step) return; leaving = true; history.go(-step); };
  addEventListener('popstate', () => { leaving = false; const n = (history.state && history.state.home) || 0; step = views[n] ? n : 0; if (step) show(views[step]); else { if (n) history.replaceState(null, '', location.pathname); ask(); } });
  if (location.hash === '#answer') history.replaceState(null, '', location.pathname); // 刷新以后答案不在了，从头问
  // 答案开着时按「跳到正文」：正文就是答案，只移焦点；真的跳过去会多一步历史，答案就关了
  $('.skip').addEventListener('click', (e) => { if (answered()) { e.preventDefault(); $('h2', below).focus(); } });
  /** 有人出事没有：规则随页面来，不下载、断网也认得。和 src/home/danger.ts 的最后一行一样 */
  const trouble = (text) => { const s = text.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[\s.,!?~…。，！？～]+$/, ''), both = W.danger.map((r, i) => (i ? s.replace(/\s+/g, '') : s).replace(new RegExp(r.work, 'g'), '#')); return ['self', 'hurt'].find((k) => W.danger.some((r, i) => new RegExp(r[k]).test(both[i]))); };
  // 十秒还没下载好就先说没连上。那一次不丢，再按时和新的一次比，谁先到用谁
  const soon = () => new Promise((yes, no) => { const t = setTimeout(() => { late = kit; kit = null; no(new Error('太慢')); }, 10000); ready().then(yes, no).finally(() => clearTimeout(t)); });
  const NOTE = note.textContent; let busy, asked = 0;
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const kind = trouble(input.value); if (busy && !kind) return; if (!input.value.trim()) { input.value = W.examples[at]; typed(); }
    const mine = ++asked, text = input.value.trim(); let view = kind && { kind }, got = null, slow; busy = !kind; note.textContent = NOTE;
    if (!view) { slow = setTimeout(() => { if (mine === asked) note.textContent = status.textContent = W.wait; }, 400); try { got = await soon(); view = got.look(text); } catch { view = { kind: 'off' }; } clearTimeout(slow); }
    if (mine !== asked) return; // 等的时候又说了一句有人出事，那一句先答
    note.textContent = NOTE; busy = false; said = text; now = got; step = 0; views = [null]; go(view);
  });
  // 用输入法选字时按的 Enter、Esc 不算；语言菜单开着时，Esc 先关菜单（behaviour.js）
  const choosing = (e) => e.isComposing || e.keyCode === 229;
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && choosing(e)) e.preventDefault(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && answered() && !choosing(e) && !$('details[open]')) leave(); }, true);
  addEventListener('resize', measure); if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', measure);
})();
