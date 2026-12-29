// 项目台账：读和写四种格式。网页里跑的就是这一份，测试也跑这一份。
// Project tracker: reads and writes the four forms. The web page runs this file, and so does the test.
// No library. MODEL and LAYOUT come from build.py; the blank workbooks come in as bytes.
function makeBook(MODEL, LAYOUT, BLANK, env) {
  const { DOMParser } = env;
  const enc = new TextEncoder(), dec = new TextDecoder('utf-8');
  const TABLES = Object.keys(MODEL.tables), PARTS = MODEL.parts, LANGS = ['zh', 'en'], WEEK = ['money', 'agreements', 'delivery', 'customer', 'changes'];

  /* ---------- names ---------- */
  const shown = (d) => d.show || d.en; // en never changes, because the ID comes from it; show is the word people see
  const label = (d, lang) => (lang === 'zh' && d.zh ? d.zh + ' ' + shown(d) : shown(d));
  const short = (d, lang) => (lang === 'zh' && d.zh) || shown(d);
  // A name is recognised by its English end, so both languages and any spacing work
  const key = (s) => String(s ?? '').replace(/[^\x20-\x7e]+/g, ' ').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const fields = (t) => (t === 'project' ? MODEL.project.fields : MODEL.tables[t].fields);
  /** which of these names is meant: the whole name in either language, the Chinese alone, the English end, or a name from an earlier version (en, was) */
  const find = (defs, raw) => { const s = String(raw ?? '').replace(/\s+/g, ' ').trim(), k = key(s), all = Object.keys(defs); return all.find((x) => defs[x].zh && (s === label(defs[x], 'zh') || s === defs[x].zh)) ?? all.find((x) => x.toLowerCase() === k || (k && defs[x].show && key(defs[x].show) === k)) ?? all.find((x) => defs[x].was?.some((w) => s === w || s === w + ' ' + defs[x].en || s === w + ' ' + shown(defs[x]))); };
  const listOf = (f) => (f.list ? MODEL.lists[f.list] : null);
  const fromList = (f, raw) => (listOf(f) && find(listOf(f), raw)) ?? raw;
  const isNumber = (f) => ['number', 'price', 'amount', 'days', 'count', 'percent'].includes(f.kind);

  /* ---------- values ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const isDate = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s); if (!m) return false; const d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3])); return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[3]; };
  const serialToDate = (n, d1904) => { const d = new Date(Math.round((Math.floor(n) - 25569 + (d1904 ? 1462 : 0)) * 864e5)); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };
  const dateToSerial = (s) => Math.round(Date.parse(s + 'T00:00:00Z') / 864e5) + 25569;
  const daysBetween = (a, b) => dateToSerial(b) - dateToSerial(a);
  const clean = (s) => String(s ?? '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ').trim();
  /** text from a file, or a number out of a cell, to a value of this kind */
  const parse = (f, raw, where, warn) => {
    if (typeof raw === 'number') { if (f.kind === 'date') return serialToDate(raw, where.d1904); return isNumber(f) ? raw : String(raw); }
    const s = clean(raw); if (s === '') return '';
    if (f.kind === 'date') {
      const m = /^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?:[ T]\d\d:.*)?$/.exec(s), iso = m && `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
      if (iso && isDate(iso)) return iso; warn('date', where, s); return s;
    }
    if (isNumber(f)) { const t = s.replace(/,(?=\d{3}(\D|$))/g, '').replace(/^\((.*)\)$/, '-$1').replace('−', '-'); if (/^-?\d*\.?\d+(e-?\d+)?$/i.test(t)) return +t; warn('number', where, s); return s; }
    if (f.kind === 'list') { const v = fromList(f, s); if (listOf(f) && !listOf(f)[v] && !f.open) warn('list', where, s); return v; }
    return s;
  };
  const print = (f, v, lang) => { if (v === '' || v == null) return ''; if (f.kind === 'list') { const o = listOf(f)?.[v]; return o ? label(o, lang) : String(v); } return typeof v === 'number' ? String(v) : v; };

  /* ---------- the book ---------- */
  const empty = (lang = 'en') => ({ lang, project: Object.fromEntries(Object.keys(fields('project')).map((k) => [k, ''])), tables: Object.fromEntries(TABLES.map((t) => [t, []])), warnings: [], found: new Set() });
  const reader = (lang) => { const b = empty(lang); b.warn = (kind, where, text) => b.warnings.push({ kind, table: where.table, id: where.id, column: where.column, text: String(text) }); return b; };
  /** one table given as a header and rows of raw values */
  const take = (b, table, head, rows, more = {}) => {
    const F = fields(table), cols = head.map((h) => find(F, h));
    head.forEach((h, i) => { if (!cols[i] && clean(h) && rows.some((r) => clean(r[i]) !== '')) b.warn('column', { table }, clean(h)); });
    if (!cols.includes('id')) { b.warn('table', { table }, 'ID'); return; }
    b.found.add(table);
    if (head.some((h) => /[\u4e00-\u9fff]/.test(h))) b.lang = 'zh';
    for (const r of rows) {
      const id = clean(r[cols.indexOf('id')]), o = {}; let some = false;
      for (const k of Object.keys(F)) { const i = cols.indexOf(k), f = F[k]; if (f.calc) continue; o[k] = i < 0 ? '' : parse(f, r[i] ?? '', { table, id, column: k, ...more }, b.warn); if (k !== 'id' && o[k] !== '') some = true; }
      if (some) b.tables[table].push(o); // a line with only its number is an unused line
    }
  };
  const takeProject = (b, pairs, more = {}) => { b.found.add('project'); for (const [n, v] of pairs) { const k = find(fields('project'), n), f = fields('project')[k]; if (f) { b.project[k] = parse(f, v ?? '', { table: 'project', column: k, ...more }, b.warn); if (/[\u4e00-\u9fff]/.test(n)) b.lang = 'zh'; } } };
  const done = (b) => { if (!b.found.size) throw new Error('nothing'); for (const t of TABLES) if (!b.found.has(t)) b.warn('missing', { table: t }, ''); delete b.warn; b.found = [...b.found]; return b; };

  /* ---------- calculated columns and the overview ---------- */
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const round2 = (n) => { const r = Math.round((Math.abs(n) + Number.EPSILON) * 100 + 1e-7) / 100; return n < 0 ? -r : r; };
  const num = (v) => typeof v === 'number';
  const compute = (b, day) => {
    const asOf = isDate(b.project.as_of) ? b.project.as_of : day || today(), T = {};
    for (const t of TABLES) T[t] = b.tables[t].map((r) => {
      const o = { ...r };
      if ('status' in o) o.days_overdue = o.status !== 'closed' && isDate(o.due_date) && o.due_date < asOf ? daysBetween(o.due_date, asOf) : '';
      if (t === 'money') o.amount = num(o.quantity) && num(o.unit_price) ? round2(o.quantity * o.unit_price) : '';
      if (t === 'delivery') o.open_quantity = o.type === 'purchase_order' && o.status !== 'closed' && num(o.quantity) ? o.quantity - (num(o.shipped_quantity) ? o.shipped_quantity : 0) : '';
      if (t === 'changes') o.still_to_check = PARTS.filter((p) => o[p] === '').map((p) => short(MODEL.tables[p], b.lang)).join(' ');
      return o;
    });
    const live = (t) => T[t].filter((r) => r.item !== '' && r.status !== 'closed'), cur = b.project.currency;
    const sum = (t, k, ok) => round2(T[t].filter((r) => r.status !== 'closed' && num(r[k]) && ok(r)).reduce((a, r) => a + r[k], 0));
    const mine = (ok) => sum('money', 'amount', (r) => r.currency === cur && ok(r)), within = (d, n) => isDate(d) && d >= asOf && daysBetween(asOf, d) <= n;
    const count = (type) => sum('money', 'quantity', (r) => r.type === type && r.currency === cur);
    const rev = mine((r) => r.type === 'quotation'), margin = round2(rev - mine((r) => r.type === 'cost'));
    const figures = {
      quoted_revenue: rev, quoted_margin: margin, margin_rate: rev ? margin / rev : '', cost_quantity_gap: count('quotation') - count('cost'), no_currency: live('money').filter((r) => r.amount !== '' && r.currency === '').length,
      receivables: mine((r) => r.type === 'invoice'), receivables_overdue: mine((r) => r.type === 'invoice' && isDate(r.payment_due) && r.payment_due < asOf), payer_not_agreed: mine((r) => r.payer === 'not_agreed'),
      other_currency_lines: live('money').filter((r) => r.currency !== '' && r.currency !== cur).length,
      not_in_writing: live('agreements').filter((r) => r.written === 'no').length, ending_in_30_days: live('agreements').filter((r) => within(r.valid_until, 30)).length,
      quantity_to_ship: sum('delivery', 'open_quantity', () => true), later_than_wanted: live('delivery').filter((r) => r.type === 'purchase_order' && isDate(r.due_date) && isDate(r.customer_date) && r.due_date > r.customer_date).length,
      open_complaints: live('customer').filter((r) => r.type === 'complaint').length, scores_below_target: live('customer').filter((r) => r.type === 'satisfaction_score' && num(r.score) && num(r.target_score) && r.score < r.target_score).length,
      people_without_backup: T.people.filter((r) => r.type === 'our_company' && r.name !== '' && r.backup === '').length,
      changes_pending: T.changes.filter((r) => r.item !== '' && r.decision === 'pending').length, changes_to_check: T.changes.filter((r) => r.item !== '' && r.still_to_check !== '').length,
    };
    const week = {}, waits = (r) => ['', 'pending', 'on_hold'].includes(r.decision), openOf = (t) => (t === 'changes' ? T.changes.filter((r) => r.item !== '' && waits(r)) : live(t));
    for (const t of WEEK) { const L = openOf(t); week[t] = { open_lines: L.length, overdue_lines: L.filter((r) => isDate(r.due_date) && r.due_date < asOf).length, next_7_days: L.filter((r) => within(r.due_date, 7)).length, no_owner: L.filter((r) => r.owner === '').length, no_date: L.filter((r) => r.due_date === '' && r.status !== 'in_force').length }; }
    // Needs action: overdue first, most days first, then what is due in the next 7 days, then lines without a date. Lines of one day keep the order of the areas
    const action = WEEK.flatMap((t) => openOf(t).filter((r) => (isDate(r.due_date) ? daysBetween(asOf, r.due_date) <= 7 : r.status !== 'in_force')).map((r) => ({ ...r, table: t }))).sort((x, y) => { const a = isDate(x.due_date) ? x.due_date : '9', b = isDate(y.due_date) ? y.due_date : '9'; return a < b ? -1 : a > b ? 1 : 0; });
    return { asOf, tables: T, figures, week, action };
  };

  /** what a person should look at: numbers used twice, names and lines that don't exist, lines without what they need */
  const check = (b) => {
    const out = [], ids = new Set(), names = new Set(b.tables.people.map((p) => p.name)), add = (kind, table, id, column, text = '') => out.push({ kind, table, id, column, text });
    for (const t of TABLES) for (const r of b.tables[t]) { if (r.id === '') add('no_id', t, '', 'id', r.item || r.name || ''); else if (ids.has(r.id)) add('twice', t, r.id, 'id'); ids.add(r.id); }
    for (const t of TABLES) for (const r of b.tables[t]) for (const [k, f] of Object.entries(fields(t))) {
      if (f.kind === 'person' && r[k] && !names.has(r[k])) add('person', t, r.id, k, r[k]);
      if (f.required && k !== 'id' && r[k] === '') add('empty', t, r.id, k);
    }
    for (const r of b.tables.delivery) if (r.type === 'purchase_order' && r.status === 'closed' && num(r.quantity) && (num(r.shipped_quantity) ? r.shipped_quantity : 0) < r.quantity) add('short', 'delivery', r.id, 'shipped_quantity');
    for (const r of b.tables.money) if (num(r.quantity) && num(r.unit_price) && r.currency === '') add('empty', 'money', r.id, 'currency');
    for (const r of b.tables.changes) for (const x of String(r.record_id).split(/[\s,，、]+/).filter(Boolean)) if (!ids.has(x)) add('line', 'changes', r.id, 'record_id', x);
    return out;
  };

  /** field by field; calculated columns are left out, because every form works them out again */
  const compare = (a, b) => {
    const diff = []; let cells = 0;
    for (const k of Object.keys(fields('project'))) { cells++; if ((a.project[k] ?? '') !== (b.project[k] ?? '')) diff.push(['project', '', k, a.project[k], b.project[k]]); }
    for (const t of TABLES) { const A = a.tables[t], B = b.tables[t]; if (A.length !== B.length) diff.push([t, '', 'lines', A.length, B.length]);
      A.forEach((r, i) => { for (const [k, f] of Object.entries(fields(t))) { if (f.calc) continue; cells++; const v = B[i]?.[k]; if (r[k] !== v) diff.push([t, r.id, k, r[k], v]); } }); }
    return { cells, diff };
  };

  /* ---------- Markdown ---------- */
  const mdCell = (s) => String(s).replace(/&(?=(amp|lt);)/g, '&amp;').replace(/<(?=br>)/gi, '&lt;').replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\n/g, '<br>');
  const mdBack = (s) => s.trim().replace(/<br\s*\/?>/gi, '\n').replace(/\\([\\|])/g, '$1').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  const mdRow = (cells) => '| ' + cells.join(' | ') + ' |';
  const mdSplit = (l) => { const out = []; let c = ''; for (let i = 0; i < l.length; i++) { if (l[i] === '\\' && i + 1 < l.length) { c += l[i] + l[++i]; } else if (l[i] === '|') { out.push(c); c = ''; } else c += l[i]; } out.push(c); if (out[0].trim() === '') out.shift(); if (out.length && out[out.length - 1].trim() === '') out.pop(); return out.map(mdBack); };
  const SAY = {
    zh: { field: '项 Field', value: '值 Value', calc: '自动算的列（不用填，也不用改）：', id: '每一行的编号不改，也不重用。日期写成 2027-03-04。', lists: '下拉里能选的 Lists', column: '列 Column', values: '可以填的值 Values', overview: '总览 Overview', asof: '今天按', open: '，也可以写别的', file: '项目台账' },
    en: { field: 'Field', value: 'Value', calc: 'Calculated columns (don\'t fill in or edit): ', id: 'The ID of a line never changes and is never reused. Write dates as 2027-03-04.', lists: 'Lists', column: 'Column', values: 'Values', overview: 'Overview', asof: 'Today is', open: ', or any other', file: 'project-tracker' },
  };
  const figureText = (f, v) => (v === '' ? '' : f.kind === 'percent' ? (v * 100).toFixed(1) + '%' : String(v));
  const writeMarkdown = (b, day) => {
    const L = b.lang, S = SAY[L], c = compute(b, day), o = [], calc = [];
    for (const t of TABLES) for (const [k, f] of Object.entries(fields(t))) if (f.calc) calc.push(`${short(MODEL.tables[t], L)} / ${short(f, L)}`);
    o.push('# ' + label(MODEL.title, L), '', '> ' + MODEL.rule[L], '>', '> ' + MODEL.warning[L], '>', '> ' + MODEL.overdue[L], '', `- ${S.id}`, `- ${S.calc}${calc.join(L === 'zh' ? '、' : ', ')}`, '');
    o.push('## ' + label(MODEL.project, L), '', mdRow([S.field, S.value]), mdRow(['---', '---']));
    for (const [k, f] of Object.entries(fields('project'))) o.push(mdRow([label(f, L), mdCell(print(f, b.project[k], L))]));
    for (const t of TABLES) { const F = Object.entries(fields(t)); o.push('', '## ' + label(MODEL.tables[t], L), '', mdRow(F.map(([, f]) => label(f, L))), mdRow(F.map(([, f]) => (isNumber(f) ? '---:' : '---')))); for (const r of c.tables[t]) o.push(mdRow(F.map(([k, f]) => mdCell(print(f, r[k], L))))); }
    o.push('', `## ${S.overview}`, '', `${S.asof} ${c.asOf}`, '', mdRow([S.field, S.value]), mdRow(['---', '---:']));
    for (const [k, f] of Object.entries(MODEL.figures)) o.push(mdRow([label(f, L), figureText(f, c.figures[k])]));
    o.push('', `## ${S.lists}`, '', mdRow([S.column, S.values]), mdRow(['---', '---'])); const seen = new Set();
    for (const t of TABLES) for (const [k, f] of Object.entries(fields(t))) if (f.list && !seen.has(f.list)) { seen.add(f.list); o.push(mdRow([(k === 'type' ? short(MODEL.tables[t], L) + ' / ' : '') + label(f, L), Object.values(listOf(f)).map((v) => label(v, L)).join(' · ') + (f.open ? S.open : '')])); }
    return o.join('\n') + '\n';
  };
  const readMarkdown = (text) => {
    const b = reader('en'), lines = text.replace(/^\ufeff/, '').replace(/\r\n?/g, '\n').split('\n'); let at = null, rows = [];
    const flush = () => { if (at && rows.length > 1) { const [h, , ...r] = rows; at === 'project' ? takeProject(b, r) : take(b, at, h, r); } rows = []; };
    for (const l of lines) { const m = /^#{1,6}\s+(.*)$/.exec(l); if (m) { flush(); at = find({ project: MODEL.project, ...MODEL.tables }, m[1]) ?? null; } else if (at && l.trim().startsWith('|')) rows.push(mdSplit(l.trim())); }
    flush(); return done(b);
  };

  /* ---------- CSV: one file for each table ---------- */
  const csvCell = (s) => (/[",\n\r]|^\s|\s$/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s);
  const csv = (rows) => '\ufeff' + rows.map((r) => r.map((c) => csvCell(String(c))).join(',')).join('\r\n') + '\r\n';
  const readRows = (text) => { const out = []; let row = [], c = '', q = false; const s = text.replace(/^\ufeff/, ''), first = s.split('\n')[0], sep = first.includes('\t') && !first.includes(',') ? '\t' : first.includes(';') && !first.includes(',') ? ';' : ',';
    for (let i = 0; i < s.length; i++) { const x = s[i]; if (q) { if (x === '"') { if (s[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"' && c === '') q = true; else if (x === sep) { row.push(c); c = ''; } else if (x === '\n' || x === '\r') { if (x === '\r' && s[i + 1] === '\n') i++; row.push(c); out.push(row); row = []; c = ''; } else c += x; }
    if (c !== '' || row.length) { row.push(c); out.push(row); } return out.filter((r) => r.some((v) => v !== '')); };
  const writeCsv = (b, day) => {
    const L = b.lang, S = SAY[L], c = compute(b, day), out = {};
    out['0-project.csv'] = csv([[S.field, S.value], ...Object.entries(fields('project')).map(([k, f]) => [label(f, L), print(f, b.project[k], L)])]);
    TABLES.forEach((t, i) => { const F = Object.entries(fields(t)); out[`${i + 1}-${t}.csv`] = csv([F.map(([, f]) => label(f, L)), ...c.tables[t].map((r) => F.map(([k, f]) => print(f, r[k], L)))]); });
    return out;
  };
  /** files: {name: text}. The table is found by the file name, or else by its columns */
  const readCsv = (files) => {
    const b = reader('en');
    for (const [name, text] of Object.entries(files)) {
      const rows = readRows(text); if (!rows.length) continue; const heads = rows[0], base = name.toLowerCase().replace(/^.*[\\/]/, '');
      const byColumns = TABLES.map((t) => [t, Object.keys(fields(t)).filter((k) => heads.some((h) => find(fields(t), h) === k)).length / Object.keys(fields(t)).length]).sort((x, y) => y[1] - x[1])[0];
      const isProject = rows.slice(1).filter((r) => find(fields('project'), r[0])).length >= 3;
      const t = isProject ? 'project' : (byColumns[1] > 0.6 && byColumns[0]) || TABLES.find((x) => base.includes(x));
      if (t === 'project') takeProject(b, rows.slice(1)); else if (t) take(b, t, rows[0], rows.slice(1)); else b.warn('file', {}, name);
    }
    return done(b);
  };

  /* ---------- zip ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
  const crc = (u) => { let c = 0xffffffff; for (const x of u) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const through = async (u, stream) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(stream)).arrayBuffer());
  const zip = async (files) => {
    const parts = [], dir = []; let at = 0;
    for (const [name, data] of Object.entries(files)) {
      const raw = typeof data === 'string' ? enc.encode(data) : data, u = await through(raw, new CompressionStream('deflate-raw')), n = enc.encode(name), h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46)), sum = crc(raw);
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint16(8, 8, true); h.setUint16(12, 0x21, true); h.setUint32(14, sum, true); h.setUint32(18, u.length, true); h.setUint32(22, raw.length, true); h.setUint16(26, n.length, true);
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x800, true); c.setUint16(10, 8, true); c.setUint16(14, 0x21, true); c.setUint32(16, sum, true); c.setUint32(20, u.length, true); c.setUint32(24, raw.length, true); c.setUint16(28, n.length, true); c.setUint32(42, at, true);
      parts.push(new Uint8Array(h.buffer), n, u); dir.push(new Uint8Array(c.buffer), n); at += 30 + n.length + u.length;
    }
    const size = dir.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22)), k = dir.length / 2;
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, k, true); e.setUint16(10, k, true); e.setUint32(12, size, true); e.setUint32(16, at, true);
    const all = [...parts, ...dir, new Uint8Array(e.buffer)], out = new Uint8Array(at + size + 22); let p = 0; for (const x of all) { out.set(x, p); p += x.length; } return out;
  };
  const unzip = async (u) => {
    const v = new DataView(u.buffer, u.byteOffset, u.byteLength), out = {}; let e = u.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('not_zip');
    let p = v.getUint32(e + 16, true), total = 0;
    for (let i = v.getUint16(e + 10, true); i > 0; i--) {
      const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), full = v.getUint32(p + 24, true), n = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), name = dec.decode(u.subarray(p + 46, p + 46 + n)); total += full; if (total > 2e8) throw new Error('too_big');
      const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), d = u.subarray(s, s + size); if (!name.endsWith('/')) out[name] = how === 8 ? await through(d, new DecompressionStream('deflate-raw')) : d.slice();
      p += 46 + n + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return out;
  };

  /* ---------- Excel ---------- */
  const xml = (u) => new DOMParser().parseFromString(dec.decode(u), 'application/xml');
  const tags = (n, name) => [...n.getElementsByTagNameNS('*', name)];
  const colNumber = (ref) => [.../^[A-Z]+/.exec(ref)[0]].reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1;
  const colName = (i) => (i > 25 ? colName(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + (i % 26));
  const textOf = (n) => tags(n, 't').filter((t) => t.parentNode.localName !== 'rPh').map((t) => t.textContent).join('');
  const readXlsx = async (u) => {
    const z = await unzip(u); if (!z['xl/workbook.xml']) throw new Error('not_book');
    const b = reader('en'), wb = xml(z['xl/workbook.xml']), rel = Object.fromEntries(tags(xml(z['xl/_rels/workbook.xml.rels']), 'Relationship').map((r) => [r.getAttribute('Id'), r.getAttribute('Target')]));
    const d1904 = ['1', 'true'].includes(tags(wb, 'workbookPr')[0]?.getAttribute('date1904')), shared = z['xl/sharedStrings.xml'] ? tags(xml(z['xl/sharedStrings.xml']), 'si').map(textOf) : [];
    for (const s of tags(wb, 'sheet')) {
      const name = s.getAttribute('name'), k = find(MODEL.tables, name) ?? (/overview$|^总览/i.test(name.trim()) ? 'overview' : ''), target = rel[s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || s.getAttribute('r:id')]; if (!k) continue;
      const rows = tags(xml(z[target.startsWith('/') ? target.slice(1) : 'xl/' + target]), 'row').map((r) => { const o = []; for (const c of tags(r, 'c')) { const t = c.getAttribute('t'), v = tags(c, 'v')[0]?.textContent, i = colNumber(c.getAttribute('r')); o[i] = t === 's' ? shared[+v] ?? '' : t === 'inlineStr' ? textOf(c) : t === 'str' ? v ?? '' : t === 'b' ? (v === '1' ? 'TRUE' : 'FALSE') : t === 'e' ? '' : v == null || v === '' ? '' : +v; } return Array.from(o, (x) => x ?? ''); });
      if (k === 'overview') { takeProject(b, rows.filter((r) => find(fields('project'), r[LAYOUT.projectColumn])).map((r) => [r[LAYOUT.projectColumn], r[LAYOUT.projectColumn + 1]]), { d1904 }); continue; }
      const h = rows.findIndex((r) => r.some((c) => find(fields(k), c) === 'id')); if (h < 0) { b.warn('table', { table: k }, 'ID'); b.found.add(k); continue; }
      take(b, k, rows[h].map(String), rows.slice(h + 1), { d1904 });
    }
    return done(b);
  };
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '');
  const cellXml = (ref, style, v, f) => { const a = `<c r="${ref}"${style}`; if (v === '' || v == null) return f ? `${a} t="str">${f}<v></v></c>` : a + '/>'; if (typeof v === 'number') return `${a}>${f ?? ''}<v>${v}</v></c>`; return f ? `${a} t="str">${f}<v>${esc(v)}</v></c>` : `${a} t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`; };
  /** puts the values into the blank workbook; its looks, lists and formulas stay as they are */
  const writeXlsx = async (b, day) => {
    const z = await unzip(BLANK[b.lang]), c = compute(b, day), L = b.lang, X = LAYOUT.sheets;
    const fill = (path, get) => { z[path] = enc.encode(dec.decode(z[path]).replace(/<c r="([A-Z]+)(\d+)"((?: s="\d+")?)(?: t="\w+")?(?:\/>|>(.*?)<\/c>)/g, (all, col, row, style, body) => { const v = get(col, +row); if (v === undefined) return all; const f = /<f>.*?<\/f>/.exec(body ?? '')?.[0]; return cellXml(col + row, style, v, f); })); };
    const forCell = (f, v) => (f.kind === 'date' && isDate(v) ? dateToSerial(v) : f.kind === 'list' ? print(f, v, L) : v);
    for (const t of TABLES) {
      const F = Object.entries(fields(t)), R = c.tables[t]; if (R.length > MODEL.rows) throw new Error('too_many:' + t);
      const used = new Set(R.map((r) => r.id)), spare = []; for (let n = 1; spare.length < MODEL.rows - R.length; n++) { const id = `${MODEL.tables[t].prefix}-${String(n).padStart(3, '0')}`; if (!used.has(id)) spare.push(id); }
      fill(X[t], (col, row) => { if (row < 2 || row > MODEL.rows + 1) return undefined; const i = colNumber(col); if (!F[i]) return undefined; const [k, f] = F[i], r = R[row - 2]; return r ? forCell(f, r[k]) : k === 'id' ? spare[row - 2 - R.length] : f.calc ? '' : undefined; });
    }
    const O = {}; for (const [k, ref] of Object.entries(LAYOUT.project)) O[ref] = forCell(fields('project')[k], b.project[k]);
    O[LAYOUT.asOf] = dateToSerial(c.asOf); for (const [k, ref] of Object.entries(LAYOUT.figures)) O[ref] = c.figures[k]; for (const [t, w] of Object.entries(LAYOUT.week)) for (const [k, ref] of Object.entries(w)) O[ref] = c.week[t][k];
    fill(X.overview, (col, row) => O[col + row]);
    return zip(z);
  };

  /* ---------- web page ---------- */
  const htmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const readHtml = (text) => {
    const b = reader('en'), d = new DOMParser().parseFromString(text, 'text/html'), root = d.querySelector('[data-book]'); if (!root) throw new Error('not_book');
    b.lang = root.getAttribute('data-book');
    const get = (n) => (n ? n.getAttribute('data-value') ?? n.textContent : '');
    takeProject(b, Object.keys(fields('project')).map((k) => [k, get(root.querySelector(`[data-table="project"] [data-field="${k}"]`))])); b.lang = root.getAttribute('data-book');
    for (const t of TABLES) { const K = Object.keys(fields(t)), s = root.querySelector(`[data-table="${t}"]`); if (s) take(b, t, K, [...s.querySelectorAll('[data-row]')].map((r) => K.map((k) => get(r.querySelector(`[data-field="${k}"]`))))); }
    b.lang = root.getAttribute('data-book'); return done(b);
  };

  const kindOf = (u, name = '') => { const n = name.toLowerCase(); if (u[0] === 0x50 && u[1] === 0x4b) return 'zip'; if (/\.html?$/.test(n)) return 'html'; if (/\.(csv|tsv)$/.test(n)) return 'csv'; if (/\.(md|markdown|txt)$/.test(n)) return 'md'; return /<html|<!doctype html/i.test(dec.decode(u.subarray(0, 500))) ? 'html' : 'md'; };
  const toText = (u) => { try { return new TextDecoder('utf-8', { fatal: true }).decode(u); } catch { return new TextDecoder('gb18030').decode(u); } }; // Excel in China may save CSV as GBK
  /** files: [{name, bytes}], one or several, any of the four forms */
  const read = async (files) => {
    const texts = {};
    for (const f of files) { const k = kindOf(f.bytes, f.name); if (k === 'zip') { const z = await unzip(f.bytes); if (z['xl/workbook.xml']) return readXlsx(f.bytes); for (const [n, u] of Object.entries(z)) if (/\.csv$/i.test(n)) texts[n] = toText(u); } else if (k === 'html') return readHtml(toText(f.bytes)); else if (k === 'md') return readMarkdown(toText(f.bytes)); else texts[f.name] = toText(f.bytes); }
    return readCsv(texts);
  };
  return { MODEL, TABLES, PARTS, WEEK, LANGS, label, short, key, fields, print, figureText, isNumber, empty, compute, check, compare, read, readMarkdown, writeMarkdown, readCsv, writeCsv, readHtml, readXlsx, writeXlsx, zip, unzip, htmlEsc, isDate, daysBetween, SAY };
}
if (typeof module !== 'undefined') module.exports = { makeBook };
