// 网页的按钮。所有事都在这台电脑上做，不联网：上面的 Content-Security-Policy 不准这一页连任何网址。
// What the buttons do. Everything happens on this device: the Content-Security-Policy above allows no address at all.
(() => {
  const SOURCE = '<!doctype html>\n' + document.documentElement.outerHTML; // kept before anything changes, for "save as web page"
  // Files inside the page are written with 32 signs, 5 bits each, and few letters: random letters of base64 would spell words that the privacy check looks for
  const unpack = (s) => { const out = new Uint8Array(Math.floor((s.length * 5) / 8)); let hold = 0, bits = 0, at = 0; for (let i = 0; i < s.length; i++) { hold = (hold << 5) | DATA.signs.indexOf(s[i]); bits += 5; if (bits >= 8) { bits -= 8; out[at++] = (hold >> bits) & 255; hold &= (1 << bits) - 1; } } return out; };
  const B = makeBook(DATA.model, DATA.layout, Object.fromEntries(Object.entries(DATA.blank).map(([k, v]) => [k, unpack(v)])), { DOMParser });
  const V = makeView(B), $ = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)], S = DATA.say;
  // IBM Plex Sans (c) IBM Corp., SIL Open Font License 1.1. Without it, or without a script, the page uses the font of the device
  if (window.FontFace) for (const [weight, data] of Object.entries(DATA.fonts || {})) try { const f = new FontFace('IBM Plex Sans', unpack(data), { weight }); document.fonts.add(f); f.load().catch(() => {}); } catch { /* the font of the device stays */ }
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  let book = B.readHtml(SOURCE), name = document.body.dataset.name || '', before;
  const place = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
  /** marks where the address points to, and opens the folded fields of that line */
  const mark = (go) => {
    const id = place(), target = id && document.getElementById(id);
    all('#book [aria-current]').forEach((n) => n.removeAttribute('aria-current')); (all('.nav-row').find((n) => n.hash === '#' + id) || $('.nav-row')).setAttribute('aria-current', 'page');
    if (!target || !target.hasAttribute('data-row')) { if (go && target) target.scrollIntoView(); return; }
    target.setAttribute('aria-current', 'true'); all('.work-item').forEach((n) => { if (n.hash === '#' + id) n.setAttribute('aria-current', 'true'); }); const b = target.querySelector('.row-open'); if (b) fold(b, true); if (go) target.scrollIntoView();
  };
  const fold = (b, open = b.getAttribute('aria-expanded') !== 'true') => { b.setAttribute('aria-expanded', open); document.getElementById(b.getAttribute('aria-controls')).hidden = !open; };
  const say = (html, wrong) => { const n = $('#say'); n.toggleAttribute('data-error', !!wrong); n.setAttribute('role', wrong ? 'alert' : 'status'); n.innerHTML = html; };
  const show = (still) => {
    if (!still) $('#book').innerHTML = V.render(book, undefined, name);
    const P = V.problemsOf(book), t = V.T[book.lang]; $('#fix').innerHTML = P.length ? `<b>${t.fix} (${P.length})</b><ul>${P.slice(0, 30).map((p) => `<li>${B.htmlEsc(p.where)}${p.where ? (book.lang === 'zh' ? '：' : ': ') : ''}${B.htmlEsc(p.text)}</li>`).join('')}${P.length > 30 ? `<li>${fill(S.more, { n: P.length - 30 })}</li>` : ''}</ul>` : '';
    mark(!still);
  };
  const fail = (e) => { const k = String(e.message).split(':')[0]; say(`${V.icon('M12 4 21 19.5H3zM12 10v4M12 16.8v.4')}<p class="status-text"><b class="status-bad">${B.htmlEsc(S.errors[k] || S.errors.other)}</b></p>`, true); if (!S.errors[k]) console.error(e); };
  const pageOf = () => SOURCE.replace(/<!--book-->[\s\S]*?<!--\/book-->/, () => `<!--book-->\n${V.render(book, undefined, name)}\n<!--/book-->`).replace(/<!--lang-->[\s\S]*?<!--\/lang-->/, () => '<!--lang--><!--/lang-->').replace(/<body[^>]*>/, () => `<body data-name="${B.htmlEsc(name)}">`);
  const make = async (kind) => ({ xlsx: () => B.writeXlsx(book), csv: () => B.zip(B.writeCsv(book)), md: () => B.writeMarkdown(book), html: pageOf })[kind]();
  const open = async (files) => { const next = await B.read(files); before = [book, name]; book = next; name = files.length > 1 ? `${files[0].name} +${files.length - 1}` : files[0].name; const n = V.sums(book); say(`${V.icon('M5 12.5l4.5 4.5L19 7.5')}<p class="status-text">${B.htmlEsc(fill(S.opened, { name, ...n }))}</p><button class="btn small quiet" type="button" id="back">${S.back}</button>`); show(); return book; };
  $('#file').addEventListener('change', async (e) => { const files = [...e.target.files]; if (!files.length) return; try { await open(await Promise.all(files.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) })))); } catch (err) { fail(err); } e.target.value = ''; });
  document.addEventListener('click', (e) => { const b = e.target.closest?.('.row-open, #back'); if (!b) return; if (b.id !== 'back') return fold(b); [book, name] = before; say(''); show(); $('#file').focus(); });
  addEventListener('hashchange', () => mark());
  all('[data-save]').forEach((b) => b.addEventListener('click', async () => {
    try { const kind = b.dataset.save, data = await make(kind), a = document.createElement('a'), day = B.compute(book).asOf; a.href = URL.createObjectURL(new Blob([data])); a.download = `${S.file}-${(book.project.project_name || 'project').replace(/[\\/:*?"<>|\s]+/g, '-')}-${day}${kind === 'csv' ? '-csv.zip' : '.' + kind}`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); } catch (err) { fail(err); }
  }));
  if (location.protocol === 'file:') { const n = $('.head-tools'); if (n) n.hidden = true; } // the other language lies beside this file on the site, not on the reader's device
  show(!!book.project.as_of); // the page already shows this book; it is drawn again only if today decides what is late
  window.projectBook = { open, make, get book() { return book; } }; // the test uses the same buttons' code through this
})();
