// Called by build.py: fills the example, writes every download with the same code the web page runs.
const fs = require('fs'), path = require('path');
const { makeBook } = require('./book.js'), { makeView } = require('./view.js');
const W = path.join(__dirname, '.build'), OUT = path.join(__dirname, '..', 'downloads'), ROOT = path.join(__dirname, '..', '..'), json = (f) => JSON.parse(fs.readFileSync(path.join(W, f), 'utf8'));
const model = json('model.json'), layout = json('layout.json'), example = json('example.json');
const blank = Object.fromEntries(['zh', 'en'].map((l) => [l, new Uint8Array(fs.readFileSync(path.join(W, `blank-${l}.xlsx`)))]));
// The word at the top leads to the home page of the site: English at its address, Chinese under zh/
const HOME = { en: process.env.PROJECT_BOOK_SITE, zh: process.env.PROJECT_BOOK_SITE + 'zh/' };
const MADE = { zh: '通用模板，来自 Yokoten 手册。AI 写的，另一个 AI 核对过。', en: 'A general template from the Yokoten handbook. Written by AI, checked by another AI.' };
const TEXT = {
  zh: { lang: 'zh-Hans', skip: '跳到正文', title: '项目台账', lead: '费用、合同条款、交付、客户的事都在一张表里，每件写明下一步和日期。', open: '打开我的文件', save_xlsx: '下载 Excel', save_as: '也可以存成', save_csv: 'CSV（给 Notion）', save_md: 'Markdown', save_html: '网页', local: '文件只在你这台设备上打开，不上传。', made: MADE.zh,
    say: { file: '项目台账', opened: '已打开 {name}：未关闭 {open} 项，逾期 {late} 项。', back: '撤销', more: '还有 {n} 条',
      errors: { nothing: '没读到内容。请打开这套模板存出来的 Excel、CSV、Markdown 或网页。', not_book: '这个文件不是这套模板的。请选从项目台账存出来的文件。', not_zip: '这个 Excel 打不开。如果加了密码，或是旧的 .xls，请先另存为没有密码的 .xlsx。', too_many: '有一类超过 200 行，这份 Excel 模板放不下。先把已关闭的旧行挪走。', too_big: '文件太大，没有打开。', other: '没成功，你的文件没有改动。请换成最新的 Chrome、Edge 或 Safari 再试。' } } },
  en: { lang: 'en', skip: 'Skip to content', title: 'Project tracker', lead: 'Costs, contract terms, deliveries, and customer issues in one list, each with a next step and a date.', open: 'Open my file', save_xlsx: 'Download Excel', save_as: 'Or save as', save_csv: 'CSV for Notion', save_md: 'Markdown', save_html: 'Web page', local: 'Files open on this device only. Nothing is uploaded.', made: MADE.en,
    say: { file: 'project-tracker', opened: '{name} is open: {open} open items, {late} overdue.', back: 'Undo', more: 'And {n} more',
      errors: { nothing: 'Nothing to read here. Open an Excel, CSV, Markdown, or web page file saved from this template.', not_book: 'This file is not from this template. Choose one saved from the project tracker.', not_zip: 'This Excel file does not open. If it has a password or is an old .xls, save it as .xlsx without a password first.', too_many: 'One area has more than 200 lines, and the Excel template has no room for that. Move old closed lines out first.', too_big: 'The file is too large and was not opened.', other: 'That did not work, and your file is unchanged. Try the latest Chrome, Edge, or Safari.' } } } };
// 32 signs, 5 bits each: see unpack in app.js
const SIGNS = '0123456789abcdef!#$,./:;?@^_{|}~';
const pack = (u) => { let out = '', hold = 0, bits = 0; for (const x of u) { hold = (hold << 8) | x; bits += 8; while (bits >= 5) { bits -= 5; out += SIGNS[(hold >> bits) & 31]; hold &= (1 << bits) - 1; } } return bits ? out + SIGNS[(hold << (5 - bits)) & 31] : out; };
// Chinese pages use no weight 500 (see values.css), so theirs is left out
const FONTS = path.join(ROOT, 'web/static/fonts'), fonts = Object.fromEntries(['400', '500', '600'].map((w) => [w, path.join(FONTS, `ibm-plex-sans-${w}.woff2`)]).filter(([, f]) => fs.existsSync(f)).map(([w, f]) => [w, pack(fs.readFileSync(f))]));
// the web page needs the names and kinds of the columns, not the help texts that stand in Excel
const slim = JSON.parse(JSON.stringify(model), (k, v) => (['who', 'width', 'zh_more', 'term', 'page', 'due', 'shared'].includes(k) ? undefined : v));
for (const defs of [...Object.values(slim.lists), slim.project.fields, ...Object.values(slim.tables).map((t) => t.fields)]) for (const d of Object.values(defs)) delete d.note;
(async () => {
  const B = makeBook(model, layout, blank, {}), V = makeView(B), read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
  const js = ['book.js', 'view.js'].map((f) => read(f).replace(/if \(typeof module[^\n]*\n?$/, '')).join('\n'), app = read('app.js'), shell = read('page.html');
  for (const lang of ['zh', 'en']) {
    const say = (v) => (v && typeof v === 'object' ? v[lang] : v ?? ''), end = lang === 'en' ? '-en' : '', b = B.empty(lang);
    for (const k of Object.keys(b.project)) b.project[k] = say(example.project[k]);
    for (const t of B.TABLES) b.tables[t] = example[t].map((r) => Object.fromEntries(Object.entries(B.fields(t)).filter(([, f]) => !f.calc).map(([k]) => [k, say(r[k])])));
    b.warnings = []; fs.writeFileSync(path.join(W, `book-${lang}.json`), JSON.stringify(b));
    const none = B.empty(lang), put = (n, d) => fs.writeFileSync(path.join(OUT, n), d);
    none.project.currency = lang === 'zh' ? 'CNY' : 'USD'; put(`project-book${end}.xlsx`, await B.writeXlsx(none)); put(`project-book-example${end}.xlsx`, await B.writeXlsx(b));
    put(`project-book${end}.md`, B.writeMarkdown(none)); put(`project-book-example${end}.md`, B.writeMarkdown(b));
    const dir = path.join(OUT, `project-book-example-csv${end}`); fs.mkdirSync(dir, { recursive: true }); for (const [n, d] of Object.entries(B.writeCsv(b))) fs.writeFileSync(path.join(dir, n), d);
    const X = TEXT[lang], data = `const DATA = ${JSON.stringify({ model: slim, layout, signs: SIGNS, blank: { zh: pack(blank.zh), en: pack(blank.en) }, fonts: lang === 'zh' ? { 400: fonts[400], 600: fonts[600] } : fonts, say: X.say }).replace(/</g, '\\u003c')};`;
    const other = lang === 'en' ? ['project-book.html', 'zh-Hans', '简体中文'] : ['project-book-en.html', 'en', 'English'], globe = V.icon('M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17');
    const parts = { ...X, home: HOME[lang], values: read('values.css').trim(), other: `<a class="head-item" href="${other[0]}" hreflang="${other[1]}" lang="${other[1]}">${globe}${other[2]}</a>`, warning: model.warning[lang], book: V.render(b), script: `${data}\n${js}\n${app}`.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--') };
    put(`project-book${end}.html`, shell.replace(/\{\{(\w+)\}\}/g, (_, k) => parts[k]));
  }
  // what readers download: Excel and the web page, in both languages
  const PUBLIC = path.join(ROOT, 'docs/assets/downloads');
  for (const f of fs.readdirSync(OUT)) { console.log(f, fs.statSync(path.join(OUT, f)).size); if (/\.(xlsx|html)$/.test(f) && fs.existsSync(PUBLIC)) fs.copyFileSync(path.join(OUT, f), path.join(PUBLIC, f)); }
})();
