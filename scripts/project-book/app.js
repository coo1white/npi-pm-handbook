// 网页的按钮。空白 Excel 写成十六进制，不用 base64：随机字母会凑出脱敏词表里的短词。所有事都在这台电脑上做，不联网：上面的 Content-Security-Policy 不准这一页连任何网址。
(() => {
  const SOURCE = '<!doctype html>\n' + document.documentElement.outerHTML; // kept before anything changes, for "save as web page"
  const B = makeBook(DATA.model, DATA.layout, Object.fromEntries(Object.entries(DATA.blank).map(([k, v]) => [k, Uint8Array.from(v.match(/../g), (x) => parseInt(x, 16))])), { DOMParser });
  const V = makeView(B), $ = (s) => document.querySelector(s), S = DATA.say;
  let book = B.readHtml(SOURCE), name = document.body.dataset.name || '';
  const show = () => {
    $('#book').innerHTML = V.render(book); $('#name').textContent = name || V.T[book.lang].example;
    const P = V.problemsOf(book); $('#fix').innerHTML = P.length ? `<b>${V.T[book.lang].fix} (${P.length})</b><ul>${P.slice(0, 30).map((p) => `<li>${B.htmlEsc(p.where)}${p.where ? (book.lang === 'zh' ? '：' : ': ') : ''}${B.htmlEsc(p.text)}</li>`).join('')}${P.length > 30 ? '<li>…</li>' : ''}</ul>` : '';
  };
  const fail = (e) => { const k = String(e.message).split(':')[0]; $('#fix').innerHTML = `<b>${B.htmlEsc(S.errors[k] || S.errors.other)}</b>`; if (!S.errors[k]) console.error(e); };
  const pageOf = () => SOURCE.replace(/<!--book-->[\s\S]*?<!--\/book-->/, () => `<!--book-->\n${V.render(book)}\n<!--/book-->`).replace(/<b id="name">[^<]*<\/b>/, () => `<b id="name">${B.htmlEsc(name || V.T[book.lang].example)}</b>`).replace(/<body[^>]*>/, () => `<body data-name="${B.htmlEsc(name)}">`).replace(/<div id="fix">[\s\S]*?<\/div>/, '<div id="fix"></div>');
  const make = async (kind) => ({ xlsx: () => B.writeXlsx(book), csv: () => B.zip(B.writeCsv(book)), md: () => B.writeMarkdown(book), html: pageOf })[kind]();
  const open = async (files) => { book = await B.read(files); name = files.length > 1 ? `${files[0].name} +${files.length - 1}` : files[0].name; show(); return book; };
  $('#file').addEventListener('change', async (e) => { const files = [...e.target.files]; if (!files.length) return; try { await open(await Promise.all(files.map(async (f) => ({ name: f.name, bytes: new Uint8Array(await f.arrayBuffer()) })))); } catch (err) { fail(err); } e.target.value = ''; });
  document.querySelectorAll('[data-save]').forEach((b) => b.addEventListener('click', async () => {
    try { const kind = b.dataset.save, data = await make(kind), a = document.createElement('a'), day = B.compute(book).asOf; a.href = URL.createObjectURL(new Blob([data])); a.download = `${S.file}-${(book.project.project_name || 'book').replace(/[\\/:*?"<>|\s]+/g, '-')}-${day}${kind === 'csv' ? '-csv.zip' : '.' + kind}`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); } catch (err) { fail(err); }
  }));
  show();
  window.projectBook = { open, make, get book() { return book; } }; // the test uses the same buttons' code through this
})();
