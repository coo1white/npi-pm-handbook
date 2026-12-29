// 来回转换的测试。 node test.js  (needs jsdom, LibreOffice, Python with openpyxl, and the git history for files of the first version; only the maintainer runs it)
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const { JSDOM } = require(process.env.JSDOM || 'jsdom'), { makeBook } = require('./book.js'), { makeView } = require('./view.js');
const W = path.join(__dirname, '.build'), OUT = path.join(__dirname, '..', 'downloads'), J = (f) => JSON.parse(fs.readFileSync(path.join(W, f), 'utf8')), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'book-'));
const model = J('model.json'), layout = J('layout.json'), blank = { zh: new Uint8Array(fs.readFileSync(path.join(W, 'blank-zh.xlsx'))), en: new Uint8Array(fs.readFileSync(path.join(W, 'blank-en.xlsx'))) };
const B = makeBook(model, layout, blank, { DOMParser: new JSDOM('').window.DOMParser }), V = makeView(B), enc = new TextEncoder();
const SITE = process.env.PROJECT_BOOK_SITE || fs.readFileSync(path.join(__dirname, '../../mkdocs.yml'), 'utf8').match(/^site_url:\s*['"]?(https:\/\/[^'"\s]+)/m)[1];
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
/** a page running in jsdom, with the zip, file and scroll parts of a real browser that jsdom lacks */
const openPage = async (html, hash = '') => { const d = new JSDOM(html, { runScripts: 'dangerously', url: 'https://example.invalid/' + hash, hash, beforeParse(w) { w.Element.prototype.scrollIntoView ??= () => {}; Object.assign(w, { TextDecoder, TextEncoder, CompressionStream, DecompressionStream, Response, Blob, Uint8Array, ArrayBuffer, DataView, Uint32Array }); } }); await new Promise((r) => setTimeout(r, 50)); if (!d.window.projectBook) throw new Error('the page did not start'); return d; };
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
p=sys.argv[1]; wb=openpyxl.load_workbook(p); s=wb['费用 Costs']; h=[c.value for c in s[1]]; at=lambda n: next(i for i,x in enumerate(h) if x.endswith(n))+1
r=11; s.cell(r,at('Type')).value='发票 Invoice'; s.cell(r,at('Item')).value='手填的一行'; s.cell(r,at('Quantity')).value='1,200'; s.cell(r,at('Unit price')).value=9.5; s.cell(r,at('Currency')).value='USD'; s.cell(r,at('Due date')).value='2027/3/20'; s.cell(r,at('Owner')).value='新同事'; s.cell(r,at('Status')).value='进行中 Open'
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
put('费用 Costs',3,Type='成本',Quantity=9000); put('费用 Costs',5,Currency=None); put('费用 Costs',7,Who_pays='待确认'); put('费用 Costs',10,Status='已关闭')
put('合同条款 Contract terms',3,Written='没有',Status='已关闭'); put('交付 Delivery',3,Type='订单',Status='已关闭'); put('客户 Customer',4,Type='满意度评分'); put('变更 Changes',3,Decision='暂缓'); put('联系人 Contacts',8,Type='我方')
wb.save(p)`, paste]);
  await agree('values pasted from another sheet: formulas', paste, null, false);
  const q = await B.read([file('p.xlsx', new Uint8Array(fs.readFileSync(paste)))]), qc = B.compute(q).figures, qp = V.problemsOf(q).map((z) => `${z.where}：${z.text}`);
  ok('values pasted from another sheet: count as they should', qc.cost_quantity_gap === 600 && qc.no_currency === 1 && qc.receivables === 22800 && qc.not_in_writing === 1, JSON.stringify(qc));
  ok('a missing currency and a short closed order are reported', qp.some((z) => z.includes('币种')) && qp.some((z) => z.includes('没有发完')), qp.join(' / '));
  // 7. files of the first version (names such as 钱 Money, no next step, no department) still open. Its own page writes them, in all four forms
  for (const lang of ['zh', 'en']) {
    const end = lang === 'en' ? '-en' : '', first = (f) => execFileSync('git', ['show', `d4e9756:docs/assets/downloads/${f}`], { cwd: __dirname, maxBuffer: 1e8 }), P = (await openPage(first(`project-book${end}.html`).toString('utf8'))).window.projectBook;
    const was = JSON.parse(JSON.stringify(P.book)); for (const t of B.TABLES) for (const r of was.tables[t]) for (const [k, f] of Object.entries(B.fields(t))) if (!f.calc) r[k] ??= '';
    const old = { 'downloaded Excel': file('b.xlsx', new Uint8Array(first(`project-book-example${end}.xlsx`))), 'web page': file('b.html', new Uint8Array(first(`project-book${end}.html`))) };
    for (const [kind, ext] of [['xlsx', 'xlsx'], ['csv', 'zip'], ['md', 'md'], ['html', 'html']]) { const d = await P.make(kind); old['saved as ' + kind] = file('b.' + ext, typeof d === 'string' ? d : new Uint8Array(d)); }
    for (const [name, f] of Object.entries(old)) { const b = await B.read([f]); same(`${lang} first version, ${name}: opens`, was, b); if (name === 'downloaded Excel') { ok(`${lang} first version: nothing to complete, same numbers`, !V.problemsOf(b).length && B.compute(b).figures.receivables === 326400, V.problemsOf(b).map((x) => x.text).join(' / ')); same(`${lang} first version, saved with today's names and opened again`, was, await B.read([file('b.xlsx', await B.writeXlsx(b))])); } }
    const blank1 = await B.read([file('b.xlsx', new Uint8Array(first(`project-book${end}.xlsx`)))]); ok(`${lang} first version: the blank Excel opens`, B.TABLES.every((t) => !blank1.tables[t].length) && !blank1.warnings.length);
  }
  { const b = await B.read([file('b.csv', '编号,类别,内容,数量,单价,币种,金额,谁出钱,付款到期日,负责人,下一个日期,晚了几天,状态,依据\nM-001,额外费用,加车,1,2000,USD,2000,还没说定,,Jo,2027-03-05,,等答复,邮件\n')]), r = b.tables.money[0]; ok('Chinese names of the first version alone are understood', r && r.payer === 'not_agreed' && r.type === 'extra_cost' && r.item === '加车' && r.due_date === '2027-03-05' && r.status === 'waiting', JSON.stringify(r)); }
  // 8. what the home page shows is what this page shows: rows, order, words and counts (handbook-look/system/sample-lamp.md)
  const LAMP = {
    en: { rows: [['D-002', 'March lot 1: 200 units short, waiting on parts', 'Next: Get the parts date from Ken, then give the customer a new ship date', 'Ken', 'Planning', 'Mar 2', '2 days overdue'], ['M-004', 'January lot 4 invoice: no goods receipt from the customer', 'Next: Ask Omar to get the customer’s warehouse to post the receipt', 'Omar', 'Customer service', 'Mar 5', 'Tomorrow'], ['M-006', 'Second truck for the split shipment: who pays is still open', 'Next: Get Robin’s written approval for the cost', 'Robin', 'Customer', 'Mar 5', 'Tomorrow'], ['A-006', 'Split shipment, 1,600 on Mar 29 and 800 on Apr 5', 'Verbal onlyNext: Get Robin to confirm by email, and Lee to update the order with both dates', 'Robin', 'Customer', 'Mar 5', 'Tomorrow'], ['C-002', 'January lot 3: 12 lamps flicker, rest of the lot on hold', 'Next: Get the 8D update from Ana, then send it to the customer', 'Ana', 'Quality', 'Mar 8', 'In 4 days'], ['C-005', 'Weekly update on parts and shipments, agreed at the QBR', 'Next: Send Monday’s update', 'Jo', 'PM', 'Mar 8', 'In 4 days']], menu: [['Needs action', 6], ['Overdue', 1], ['Costs', 8], ['Contract terms', 6], ['Delivery', 7], ['Customer', 4], ['Changes', 1]], bar: 'Project trackerSample project. All data is fictional.', next: 'Next step' },
    zh: { rows: [['D-002', '3 月第 1 批：欠交 200 台，等补料', '下一步：跟 Ken 要到料日期，再答复客户补货交期', 'Ken', '计划', '3 月 2 日', '逾期 2 天'], ['M-004', '1 月第 4 批发票：客户系统里没有收货记录', '下一步：请 Omar 让客户仓库补录收货', 'Omar', '客服', '3 月 5 日', '明天'], ['M-006', '分批交货的加车运费：谁出还没定', '下一步：请 Robin 书面确认承担运费', 'Robin', '客户', '3 月 5 日', '明天'], ['A-006', '分批交货：3 月 29 日 1,600 台，4 月 5 日 800 台', '只有口头下一步：请 Robin 回邮件确认，请 Lee 更新订单，写明两个日期', 'Robin', '客户', '3 月 5 日', '明天'], ['C-002', '1 月第 3 批：12 台会闪，同批库存已隔离', '下一步：跟 Ana 要 8D 进展，再发给客户', 'Ana', '品质', '3 月 8 日', '还有 4 天'], ['C-005', '每周的料况和出货更新，QBR 上说好的', '下一步：周一发这一期', 'Jo', 'PM', '3 月 8 日', '还有 4 天']], menu: [['近期待办', 6], ['逾期', 1], ['费用', 8], ['合同条款', 6], ['交付', 7], ['客户', 4], ['变更', 1]], bar: '项目台账示例项目，数据都是虚构的', next: '下一步' } };
  for (const lang of ['zh', 'en']) {
    const end = lang === 'en' ? '-en' : '', html = fs.readFileSync(path.join(OUT, `project-book${end}.html`), 'utf8'), want = LAMP[lang], doc = new JSDOM(html).window.document, all = (s, n = doc) => [...n.querySelectorAll(s)], txt = (s, n) => n.querySelector(s)?.textContent ?? '';
    const rowsOf = (d) => all('#needs-action .work-row', d).map((r) => [txt('.work-id', r), txt('.work-item', r), txt('.work-next', r), r.querySelector('.work-who').childNodes[0].textContent, txt('.dept', r), txt('time', r), txt('.work-due small', r)]), got = rowsOf(doc);
    ok(`${lang} page, before any script: the six rows of the home page, in its order`, JSON.stringify(got) === JSON.stringify(want.rows), JSON.stringify(got) === JSON.stringify(want.rows) ? '' : JSON.stringify(got.filter((r, i) => JSON.stringify(r) !== JSON.stringify(want.rows[i]))));
    ok(`${lang} page: one leading row, the overdue one`, all('#needs-action .work-lead').length === 1 && txt('.work-id', doc.querySelector('.work-lead')) === 'D-002' && all('#overdue .work-row').length === 1);
    const menu = all('.side-menu .nav-row').map((n) => [txt('.nav-word', n), +(txt('.side-number', n) || txt('.side-late', n))]); ok(`${lang} page: menu and counts as on the home page`, JSON.stringify(menu) === JSON.stringify(want.menu) && doc.querySelector('.window-bar').textContent === want.bar, JSON.stringify(menu));
    const ids = all('[id]').map((n) => n.id), lost = all('a').map((n) => n.getAttribute('href')).filter((x) => x.startsWith('#') && !ids.includes(x.slice(1))); ok(`${lang} page: every link on the page leads somewhere, no ID twice`, !lost.length && new Set(ids).size === ids.length, [...lost, ...ids.filter((x, i) => ids.indexOf(x) !== i)].join(' '));
    ok(`${lang} page: the next step stands in each of the four tables`, ['money', 'agreements', 'delivery', 'customer'].every((t) => all(`table[data-table="${t}"] thead th`)[1].textContent === want.next && all(`table[data-table="${t}"] tbody [data-field="next_step"]`).some((n) => n.textContent.length > 5)));
    const seen = doc.querySelector('#book').textContent, a = J(`book-${lang}.json`), m = Object.fromEntries(B.compute(a).tables.money.map((r) => [r.id, r])), cash = (v) => (lang === 'zh' ? `${v.toLocaleString('en-US')} 美元` : `$${v.toLocaleString('en-US')}`); ok(`${lang} page: dollars only, and the words agree with the columns`, !/CNY|RMB|人民币|¥/.test(seen) && ['M-005', 'M-007', 'M-008'].every((x) => m[x].item.includes(cash(m[x].amount))) && m['M-003'].item.includes(cash(Math.round(m['M-001'].amount - m['M-003'].amount))) && m['M-003'].unit_price === 9.215 && a.tables.changes[0].money.includes(cash(m['M-006'].amount)));
    // the page at work: an address opens its line, All fields opens and closes, a wrong file changes nothing, Undo goes back
    const page = await openPage(html, '#D-002'), d = page.window.document, row = d.getElementById('D-002'), button = row.querySelector('.row-open'), rest = d.getElementById(button.getAttribute('aria-controls'));
    ok(`${lang} page: #D-002 marks its line and opens its fields`, row.getAttribute('aria-current') === 'true' && !rest.hidden); button.click(); await new Promise((r) => setTimeout(r, 5)); ok(`${lang} page: the button closes them again`, rest.hidden && button.getAttribute('aria-expanded') === 'false');
    const Q = page.window.projectBook, mine = B.empty(lang); mine.project.as_of = '2027-03-04'; const line = (o) => Object.fromEntries(Object.keys(B.fields('delivery')).map((k) => [k, o[k] ?? ''])); mine.tables.people.push({ ...Object.fromEntries(Object.keys(B.fields('people')).map((k) => [k, ''])), id: 'P-001', type: 'our_company', name: 'Kim', covers: 'x' });
    mine.tables.delivery.push(line({ id: 'D-001', type: 'forecast', item: 'no date', owner: 'Kim', status: 'open' }), line({ id: 'D-002', type: 'forecast', item: 'no owner', due_date: '2027-03-04', status: 'open' }), line({ id: 'D-003', type: 'forecast', item: 'no next step', owner: 'Kim', due_date: '2027-03-11', status: 'open' }), line({ id: 'D-004', type: 'forecast', item: 'later', owner: 'Kim', due_date: '2027-03-12', status: 'open' }), line({ id: 'D-005', type: 'forecast', item: 'in force', owner: 'Kim', status: 'in_force' }));
    mine.tables.changes.push({ ...Object.fromEntries(Object.keys(B.fields('changes')).map((k) => [k, ''])), id: 'X-001', change_date: '2027-03-01', record_id: 'D-001', item: 'a change', old_value: '1', new_value: '2', money: 'x', agreements: 'x', delivery: 'x', customer: 'x', owner: 'Kim', due_date: '2027-03-03', decision: 'pending' });
    await Q.open([{ name: 'mine.md', bytes: enc.encode(B.writeMarkdown(mine)) }]); const T = V.T[lang], mineRows = rowsOf(d).map((r) => [r[0], r[2]]), area = B.short(model.tables.people, lang);
    ok(`${lang} your own file: order, and a next step for every line`, JSON.stringify(mineRows) === JSON.stringify([['X-001', T.next + T.checkNext(area)], ['D-002', T.next + T.noOwnerNext], ['D-003', T.next + T.nextOf('Kim')], ['D-001', T.next + T.dateOf('Kim')]]), JSON.stringify(mineRows)); ok(`${lang} your own file: its name stands in the window, not the sample line`, d.querySelector('.window-bar small').textContent === 'mine.md' && d.querySelector('#say').textContent.includes('mine.md'));
    const saved = await Q.make('html'); ok(`${lang} your own file: the saved page keeps the name and drops the link to the other language`, saved.includes('data-name="mine.md"') && !/href="project-book/.test(saved.replace(/<script[\s\S]*/, ''))); d.querySelector('#back').click(); await new Promise((r) => setTimeout(r, 5)); same(`${lang} page: Undo brings the sample back`, a, Q.book);
    let wrong = ''; try { await Q.open([{ name: 'x.html', bytes: enc.encode('<html></html>') }]); } catch (e) { wrong = e.message; } ok(`${lang} page: a wrong file leaves everything as it was`, wrong === 'not_book' && rowsOf(d).length === 6);
  }
  // 9. rules for Notion and for no internet
  ok('no list value has a comma', Object.values(model.lists).every((l) => Object.values(l).every((v) => !/[,，]/.test((v.zh || '') + v.en))));
  for (const f of ['project-book.html', 'project-book-en.html']) { const t = fs.readFileSync(path.join(OUT, f), 'utf8'), sibling = f.includes('-en') ? 'project-book.html' : 'project-book-en.html', links = t.split(`href="${sibling}"`).length - 1, home = `<a class="word-mark" href="${SITE}${f.includes('-en') ? '' : 'zh/'}">Yokoten</a>`, hits = t.replace(`href="${sibling}"`, '').replace(home, '').match(/(?:src|href)="(?!#)[^"]*"|@import|url\(|fetch\(|XMLHttpRequest|WebSocket|sendBeacon/g); ok(`${f}: asks for nothing from the internet`, !hits && t.includes("default-src 'none'"), hits ? hits.slice(0, 3).join(' ') : ''); ok(`${f}: two links out, the home page and the other language beside it; under 700 KB`, t.split(home).length === 2 && links === 1 && fs.statSync(path.join(OUT, f)).size < 7e5); }
  const blankBook = await B.read([file('b.xlsx', new Uint8Array(fs.readFileSync(path.join(OUT, 'project-book.xlsx'))))]); ok('the blank Excel is empty and complete', B.TABLES.every((t) => !blankBook.tables[t].length) && !blankBook.warnings.length);
  for (const [name, data] of [['x.xlsx', 'hello'], ['x.md', '# hello'], ['x.html', '<html></html>']]) { let e = ''; try { await B.read([file(name, data)]); } catch (x) { e = x.message; } ok(`a wrong file (${name}) is refused`, ['nothing', 'not_zip', 'not_book'].includes(e), e); }
  }
  console.log(`\n${n - bad} of ${n} passed`); fs.writeFileSync(path.join(__dirname, '..', `test-result${ONLY ? '-' + ONLY : ''}.txt`), report.join('\n') + `\n\n${n - bad} of ${n} passed\n`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
