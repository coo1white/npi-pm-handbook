// 来回转换的测试。 node test.js  (needs jsdom, LibreOffice, Python with openpyxl; only the maintainer runs it)
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { JSDOM } = require(process.env.JSDOM || 'jsdom'), { makeBook } = require('./book.js'), { makeView } = require('./view.js');
const W = path.join(__dirname, '.build'), OUT = path.join(__dirname, '..', 'downloads'), J = (f) => JSON.parse(fs.readFileSync(path.join(W, f), 'utf8')), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'book-'));
const model = J('model.json'), layout = J('layout.json'), blank = { zh: new Uint8Array(fs.readFileSync(path.join(W, 'blank-zh.xlsx'))), en: new Uint8Array(fs.readFileSync(path.join(W, 'blank-en.xlsx'))) };
const B = makeBook(model, layout, blank, { DOMParser: new JSDOM('').window.DOMParser }), V = makeView(B), enc = new TextEncoder();
let bad = 0, n = 0; const report = [];
const ok = (name, pass, more = '') => { n++; if (!pass) bad++; const l = `${pass ? 'ok  ' : 'FAIL'} ${name}${more ? '  ' + more : ''}`; report.push(l); console.log(l); };
const same = (name, a, b) => { const r = B.compare(a, b); ok(name, !r.diff.length && !b.warnings.length, `${r.cells - r.diff.length} of ${r.cells} fields the same` + (r.diff.length ? ' ' + JSON.stringify(r.diff.slice(0, 5)) : '') + (b.warnings.length ? ' ' + JSON.stringify(b.warnings.slice(0, 4)) : '')); return r.cells; };
const file = (name, data) => ({ name, bytes: typeof data === 'string' ? enc.encode(data) : data });
const pageHtml = (b) => `<!doctype html><html><body>${V.render(b)}</body></html>`;
const soffice = (from, to, dir) => execFileSync('soffice', [`-env:UserInstallation=file://${TMP}/office`, '--headless', '--convert-to', to, '--outdir', dir, from], { stdio: 'pipe' });
/** every calculated cell of a workbook, worked out again by LibreOffice, against the web page's own numbers */
const agree = async (name, f, book, stored = true) => {
  const dir = path.join(TMP, 're'), re = path.join(dir, path.basename(f)); fs.mkdirSync(dir, { recursive: true }); soffice(f, 'xlsx:Calc MS Excel 2007 XML', dir);
  const b = book || await B.read([file('b.xlsx', new Uint8Array(fs.readFileSync(f)))]), lang = b.lang, c = B.compute(b), want = {}, over = lang === 'zh' ? '总览 Overview' : 'Overview';
  for (const [k, r] of Object.entries(layout.figures)) want[`${over}!${r}`] = c.figures[k]; for (const [t, w] of Object.entries(layout.week)) for (const [k, r] of Object.entries(w)) want[`${over}!${r}`] = c.week[t][k];
  for (const t of B.TABLES) Object.entries(B.fields(t)).forEach(([k, x], i) => { if (x.calc) c.tables[t].forEach((r, j) => { want[`${B.label(model.tables[t], lang)}!${String.fromCharCode(65 + i)}${j + 2}`] = r[k]; }); });
  fs.writeFileSync(path.join(TMP, `${path.basename(f)}.json`), JSON.stringify({ want, files: stored ? [re, f] : [re] }));
  const py = execFileSync('python3', ['-I', '-c', `
import json,sys,openpyxl
d=json.load(open(sys.argv[1])); out=[]
for p in d['files']:
    wb=openpyxl.load_workbook(p,data_only=True); wf=openpyxl.load_workbook(p); bad=[]; forms=sum(1 for s in wf for r in s.iter_rows() for x in r if x.data_type=='f'); err=[f'{s.title}!{x.coordinate}' for s in wb for r in s.iter_rows() for x in r if x.data_type=='e']
    for k,v in d['want'].items():
        s,c=k.split('!'); g=wb[s][c].value; g='' if g is None else g
        if (abs(g-v)>1e-6 if isinstance(v,(int,float)) and isinstance(g,(int,float)) else g!=v): bad.append([k,v,g])
    out.append([len(d['want']),forms,err[:5],bad[:5]])
print(json.dumps(out))`, path.join(TMP, `${path.basename(f)}.json`)], { encoding: 'utf8' });
  const [r1, r2] = JSON.parse(py); ok(`${name} worked out again by LibreOffice`, !r1[3].length && !r1[2].length, `${r1[0]} values equal the web page's; ${r1[1]} formulas, ${r1[2].length} errors ${r1[3].length ? JSON.stringify(r1[3]) : ''}`); if (r2) ok(`${name}: values stored beside the formulas`, !r2[3].length && !r2[2].length, `${r2[0]} checked ${r2[3].length ? JSON.stringify(r2[3]) : ''}`);
  return re;
};
/** a page running in jsdom, with the zip and file parts of a real browser that jsdom lacks */
const openPage = async (html) => { const d = new JSDOM(html, { runScripts: 'dangerously', url: 'https://example.invalid/', beforeParse(w) { Object.assign(w, { TextDecoder, TextEncoder, CompressionStream, DecompressionStream, Response, Blob, Uint8Array, ArrayBuffer, DataView, Uint32Array }); } }); await new Promise((r) => setTimeout(r, 50)); if (!d.window.projectBook) throw new Error('the page did not start'); return d; };
(async () => {
  const ONLY = process.argv[2]; // zh, en or rest: run them side by side to save time
  for (const lang of ['zh', 'en'].filter((l) => !ONLY || l === ONLY)) {
    const a = J(`book-${lang}.json`), end = lang === 'en' ? '-en' : '';
    // 1. one form at a time
    same(`${lang} Excel`, a, await B.read([file('b.xlsx', await B.writeXlsx(a))]));
    same(`${lang} CSV`, a, await B.read(Object.entries(B.writeCsv(a)).map(([k, v]) => file(k, v))));
    same(`${lang} CSV in one zip`, a, await B.read([file('b.zip', await B.zip(B.writeCsv(a)))]));
    same(`${lang} Markdown`, a, await B.read([file('b.md', B.writeMarkdown(a))]));
    same(`${lang} web page`, a, await B.read([file('b.html', pageHtml(a))]));
    // 2. the whole way round, from the files people download
    let b = await B.read([file('x.xlsx', new Uint8Array(fs.readFileSync(path.join(OUT, `project-book-example${end}.xlsx`))))]); same(`${lang} downloaded Excel`, a, b);
    b = await B.read([file('b.zip', await B.zip(B.writeCsv(b)))]); b = await B.read([file('b.md', B.writeMarkdown(b))]); b = await B.read([file('b.html', pageHtml(b))]); b = await B.read([file('b.xlsx', await B.writeXlsx(b))]);
    same(`${lang} Excel > CSV > Markdown > web page > Excel`, a, b);
    same(`${lang} downloaded Markdown`, a, await B.read([file('b.md', fs.readFileSync(path.join(OUT, `project-book-example${end}.md`), 'utf8'))]));
    // 3. the page itself: its own code, its own buttons
    const page = await openPage(fs.readFileSync(path.join(OUT, `project-book${end}.html`), 'utf8')), P = page.window.projectBook; same(`${lang} page: shows the example`, a, P.book);
    ok(`${lang} page: nothing to correct in the example`, page.window.document.querySelector('#fix').textContent === '');
    for (const kind of ['xlsx', 'csv', 'md', 'html']) { const data = await P.make(kind), bytes = typeof data === 'string' ? enc.encode(data) : new Uint8Array(data); if (kind === 'html') { const again = await openPage(new TextDecoder().decode(bytes)); same(`${lang} page: the saved web page opens again by itself`, a, again.window.projectBook.book); } await P.open([{ name: 'my.' + (kind === 'csv' ? 'zip' : kind), bytes }]); same(`${lang} page: save as ${kind}, open again`, a, P.book); }
    // 4. LibreOffice works every formula out again; the web page must get the same numbers
    const f = path.join(TMP, `${lang}.xlsx`); fs.writeFileSync(f, await B.writeXlsx(a)); const re = await agree(`${lang} formulas`, f, a);
    same(`${lang} saved again by LibreOffice`, a, await B.read([file('b.xlsx', new Uint8Array(fs.readFileSync(re)))]));
    // 5. text that breaks simple converters
    const x = structuredClone(a), nasty = ['a | b \\| c', 'line 1\nline 2\n\nline 4', '<br> &lt;b&gt; & "quoted", \'single\'', '=1+1', '+3-5', '-3%', '3-5', '0012', '1,600', '2027-03-04', 'TRUE', '𝟙 😀 ñ ü ệ', '\\', '|', '# not a heading', '- [ ] x', '</script><!--x-->', 'M-001; M-002', '“中文引号”，顿号、分号；'];
    nasty.forEach((s, i) => { const r = structuredClone(x.tables.money[0]); r.id = `M-${100 + i}`; r.item = s; r.source = s; r.owner = 'Jo'; r.quantity = [0.1, -5, 0, 1e9, 3.14159][i % 5]; r.unit_price = [0.0004, 12345678.91, 0, 1, -2.5][i % 5]; x.tables.money.push(r); });
    x.tables.changes[1].customer = 'one\ntwo | three'; x.project.as_of = '';
    { const g = path.join(TMP, `${lang}-difficult.xlsx`); fs.writeFileSync(g, await B.writeXlsx(x)); await agree(`${lang} formulas with difficult text, today as the date`, g, x); }
    b = x; for (const [nm, go] of [['xlsx', (q) => B.writeXlsx(q)], ['md', (q) => B.writeMarkdown(q)], ['zip', (q) => B.zip(B.writeCsv(q))], ['html', pageHtml]]) { b = await B.read([file('b.' + nm, await go(b))]); same(`${lang} difficult text through ${nm}`, x, b); }
  }
  if (!ONLY || ONLY === 'rest') {
  // 6. a person at work in Excel: adds lines, sorts, adds a column, moves columns, types dates and numbers as text
  const hand = path.join(TMP, 'hand.xlsx'); fs.copyFileSync(path.join(OUT, 'project-book-example.xlsx'), hand);
  execFileSync('python3', ['-I', '-c', `
import sys,openpyxl,datetime
p=sys.argv[1]; wb=openpyxl.load_workbook(p); s=wb['钱 Money']; h=[c.value for c in s[1]]; at=lambda n: next(i for i,x in enumerate(h) if x.endswith(n))+1
r=11; s.cell(r,at('Type')).value='发票 Invoice'; s.cell(r,at('Item')).value='手填的一行'; s.cell(r,at('Quantity')).value='1,200'; s.cell(r,at('Unit price')).value=68; s.cell(r,at('Currency')).value='CNY'; s.cell(r,at('Due date')).value='2027/3/20'; s.cell(r,at('Owner')).value='新同事'; s.cell(r,at('Status')).value='进行中 Open'
s.insert_cols(5); s.cell(1,5).value='我的备注'; s.cell(2,5).value='自己加的'
d=wb['交付 Delivery']; rows=[[c.value for c in x] for x in d.iter_rows(min_row=2,max_row=9)]
for i,x in enumerate(reversed(rows)):
    for j,v in enumerate(x): d.cell(i+2,j+1).value=v
wb.save(p)`, hand]);
  const b = await B.read([file('hand.xlsx', new Uint8Array(fs.readFileSync(hand)))]), row = b.tables.money.find((r) => r.item === '手填的一行'), p = V.problemsOf(b).map((q) => `${q.where}：${q.text}`);
  ok('hand edits: the new line came along', row && row.id === 'M-010' && row.quantity === 1200 && row.due_date === '2027-03-20' && row.type === 'invoice', JSON.stringify(row));
  ok('hand edits: sorted lines keep their ID', b.tables.delivery[0].id === 'D-008' && b.tables.delivery.length === 8);
  ok('hand edits: an extra column and an unknown name are reported', p.some((s) => s.includes('我的备注')) && p.some((s) => s.includes('新同事')), p.join(' / '));
  // the values a person pastes: Chinese only, no currency, a closed order that is short, a changed quantity
  const paste = path.join(TMP, 'paste.xlsx'); fs.copyFileSync(path.join(OUT, 'project-book-example.xlsx'), paste);
  execFileSync('python3', ['-I', '-c', `
import sys,openpyxl
p=sys.argv[1]; wb=openpyxl.load_workbook(p)
def put(sheet,row,**v):
    s=wb[sheet]; h=[c.value for c in s[1]]
    for k,x in v.items(): s.cell(row,next(i for i,y in enumerate(h) if y.endswith(k.replace('_',' ')))+1).value=x
put('钱 Money',3,Type='成本',Quantity=9000); put('钱 Money',5,Currency=None); put('钱 Money',7,Payer='还没说定'); put('钱 Money',10,Status='已关闭')
put('约定 Agreements',3,Written='没有',Status='已关闭'); put('交付 Delivery',3,Type='订单',Status='已关闭'); put('客户 Customer',4,Type='满意度评分'); put('变更 Changes',3,Decision='暂缓'); put('人 People',8,Type='我方')
wb.save(p)`, paste]);
  await agree('values pasted from another sheet: formulas', paste, null, false);
  const q = await B.read([file('p.xlsx', new Uint8Array(fs.readFileSync(paste)))]), qc = B.compute(q).figures, qp = V.problemsOf(q).map((z) => `${z.where}：${z.text}`);
  ok('values pasted from another sheet: count as they should', qc.cost_quantity_gap === 600 && qc.no_currency === 1 && qc.receivables === 163200 && qc.not_in_writing === 1, JSON.stringify(qc));
  ok('a missing currency and a short closed order are reported', qp.some((z) => z.includes('币种')) && qp.some((z) => z.includes('没有发完')), qp.join(' / '));
  // 7. rules for Notion and for no internet
  ok('no list value has a comma', Object.values(model.lists).every((l) => Object.values(l).every((v) => !/[,，]/.test((v.zh || '') + v.en))));
  for (const f of ['project-book.html', 'project-book-en.html']) { const t = fs.readFileSync(path.join(OUT, f), 'utf8'), hits = t.match(/(?:src|href)="(?!#)[^"]*"|@import|url\(|fetch\(|XMLHttpRequest|WebSocket|sendBeacon/g); ok(`${f}: asks for nothing from the internet`, !hits && t.includes("default-src 'none'"), hits ? hits.slice(0, 3).join(' ') : ''); }
  const blankBook = await B.read([file('b.xlsx', new Uint8Array(fs.readFileSync(path.join(OUT, 'project-book.xlsx'))))]); ok('the blank Excel is empty and complete', B.TABLES.every((t) => !blankBook.tables[t].length) && !blankBook.warnings.length);
  for (const [name, data] of [['x.xlsx', 'hello'], ['x.md', '# hello'], ['x.html', '<html></html>']]) { let e = ''; try { await B.read([file(name, data)]); } catch (x) { e = x.message; } ok(`a wrong file (${name}) is refused`, ['nothing', 'not_zip', 'not_book'].includes(e), e); }
  }
  console.log(`\n${n - bad} of ${n} passed`); fs.writeFileSync(path.join(__dirname, '..', `test-result${ONLY ? '-' + ONLY : ''}.txt`), report.join('\n') + `\n\n${n - bad} of ${n} passed\n`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
