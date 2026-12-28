// Called by build.py: fills the example, writes every download with the same code the web page runs.
const fs = require('fs'), path = require('path');
const { makeBook } = require('./book.js'), { makeView } = require('./view.js');
const W = path.join(__dirname, '.build'), OUT = path.join(__dirname, '..', 'downloads'), json = (f) => JSON.parse(fs.readFileSync(path.join(W, f), 'utf8'));
const model = json('model.json'), layout = json('layout.json'), example = json('example.json');
const blank = Object.fromEntries(['zh', 'en'].map((l) => [l, new Uint8Array(fs.readFileSync(path.join(W, `blank-${l}.xlsx`)))]));
const TEXT = {
  zh: { lang: 'zh-CN', open: '打开你的文件', save_xlsx: '存成 Excel', save_csv: '存成 CSV（给 Notion）', save_md: '存成 Markdown', save_html: '存成网页', local: '文件只在你这台设备上打开，不上传。', file: '一个项目一本账', made: '通用模板，来自 Yokoten 手册。AI 写的，另一个 AI 核对过。',
    errors: { nothing: '没读到内容。请打开这套模板存出来的 Excel、CSV、Markdown 或网页。', not_book: '这个文件不是这套模板的。', not_zip: '这个 Excel 打不开。如果加了密码，或是旧的 .xls，请先另存为没有密码的 .xlsx。', too_many: '有一栏超过 200 行，这份 Excel 模板放不下。先把已关闭的旧行挪走。', too_big: '文件太大，没有打开。', other: '没成功，文件没有改动。请换成最新的 Chrome、Edge 或 Safari 再试。' } },
  en: { lang: 'en', open: 'Open your file', save_xlsx: 'Save as Excel', save_csv: 'Save as CSV (for Notion)', save_md: 'Save as Markdown', save_html: 'Save as web page', local: 'Files open on this device only. Nothing is uploaded.', file: 'project-book', made: 'A general template from the Yokoten handbook. Written by AI, checked by another AI.',
    errors: { nothing: 'Nothing to read here. Open an Excel, CSV, Markdown or web page file saved from this template.', not_book: 'This file is not from this template.', not_zip: 'This Excel file does not open. If it has a password or is an old .xls, save it as .xlsx without a password first.', too_many: 'One part has more than 200 lines, and the Excel template has no room for that. Move old closed lines out first.', too_big: 'The file is too large and was not opened.', other: 'That did not work, and your file is unchanged. Try the latest Chrome, Edge or Safari.' } } };
(async () => {
  const B = makeBook(model, layout, blank, {}), V = makeView(B);
  const js = ['book.js', 'view.js'].map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/if \(typeof module[^\n]*\n?$/, '')).join('\n'), app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8'), shell = fs.readFileSync(path.join(__dirname, 'page.html'), 'utf8');
  for (const lang of ['zh', 'en']) {
    const say = (v) => (v && typeof v === 'object' ? v[lang] : v ?? ''), end = lang === 'en' ? '-en' : '', b = B.empty(lang);
    for (const k of Object.keys(b.project)) b.project[k] = say(example.project[k]);
    for (const t of B.TABLES) b.tables[t] = example[t].map((r) => Object.fromEntries(Object.entries(B.fields(t)).filter(([, f]) => !f.calc).map(([k]) => [k, say(r[k])])));
    b.warnings = []; fs.writeFileSync(path.join(W, `book-${lang}.json`), JSON.stringify(b));
    const none = B.empty(lang), put = (n, d) => fs.writeFileSync(path.join(OUT, n), d);
    none.project.currency = lang === 'zh' ? 'CNY' : 'USD'; put(`project-book${end}.xlsx`, await B.writeXlsx(none)); put(`project-book-example${end}.xlsx`, await B.writeXlsx(b));
    put(`project-book${end}.md`, B.writeMarkdown(none)); put(`project-book-example${end}.md`, B.writeMarkdown(b));
    const dir = path.join(OUT, `project-book-example-csv${end}`); fs.mkdirSync(dir, { recursive: true }); for (const [n, d] of Object.entries(B.writeCsv(b))) fs.writeFileSync(path.join(dir, n), d);
    const X = TEXT[lang], data = `const DATA = ${JSON.stringify({ model, layout, blank: { zh: Buffer.from(blank.zh).toString('hex'), en: Buffer.from(blank.en).toString('hex') }, say: { errors: X.errors, file: X.file } }).replace(/</g, '\\u003c')};`;
    const parts = { ...X, title: lang === 'zh' ? '一个项目一本账' : 'One project, one book', heading: lang === 'zh' ? '一个项目一本账' : 'One project, one book', rule: model.rule[lang], warning: model.warning[lang], example: V.T[lang].example, book: V.render(b), script: `${data}\n${js}\n${app}`.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--') };
    put(`project-book${end}.html`, shell.replace(/\{\{(\w+)\}\}/g, (_, k) => parts[k]));
  }
  for (const f of fs.readdirSync(OUT)) console.log(f, fs.statSync(path.join(OUT, f)).size);
})();
