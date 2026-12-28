// 网页的样子：把一本账画成 HTML。做示例页和打开你自己的文件，用的都是这一份。
function makeView(B) {
  const { MODEL, TABLES, PARTS, WEEK, label, short, fields, print, figureText, isNumber, compute, check, htmlEsc: h, isDate, daysBetween } = B;
  const T = {
    zh: { example: '示例：虚构项目，数字都是编的', overview: '总览', week: '这一周', part: '栏', figures: '要看的数字', dates: '接下来的日期', late: (n) => `晚了 ${n} 天`, today: '今天', inDays: (n) => `还有 ${n} 天`, noDates: '没有没关闭的日期。', asof: '按这一天算：', changes: '变更：一处改了，查五栏', missing: '还没查', done: '五栏都查过了', from: '原来', to: '改成', asked: '谁提的', decided: '谁拍板', decision: '结论', lines: (n) => `${n} 行`, none: '还没有内容。', fix: '要改的地方', currency: '金额单位', nobody: '没写' },
    en: { example: 'Example: a made-up project, every number is invented', overview: 'Overview', week: 'This week', part: 'Part', figures: 'Figures to look at', dates: 'Next dates', late: (n) => `${n} ${n === 1 ? 'day' : 'days'} late`, today: 'today', inDays: (n) => `in ${n} ${n === 1 ? 'day' : 'days'}`, noDates: 'No open dates.', asof: 'Worked out for', changes: 'Changes: one part moved, check all five', missing: 'Still to check', done: 'All five parts checked', from: 'Before', to: 'After', asked: 'Requested by', decided: 'Decided by', decision: 'Decision', lines: (n) => `${n} ${n === 1 ? 'line' : 'lines'}`, none: 'Nothing here yet.', fix: 'To correct', currency: 'Amounts in', nobody: 'nobody yet' } };
  const PROBLEM = {
    zh: { no_id: () => '没有编号', twice: () => '编号用了两次', person: (p) => `「${p.text}」还没写进「人」`, empty: () => '没填', short: () => '已关闭，但没有发完', line: (p) => `找不到 ${p.text} 这一行`, date: (p) => `看不懂这个日期：${p.text}`, number: (p) => `不是数字：${p.text}`, list: (p) => `不在下拉里：${p.text}`, column: (p) => `多出来的一列「${p.text}」，没有带过来`, table: () => '没有「编号 ID」这一列，这一栏没读到', missing: () => '文件里没有这一栏', file: (p) => `认不出这个文件：${p.text}` },
    en: { no_id: () => 'has no ID', twice: () => 'ID is used twice', person: (p) => `"${p.text}" is not under People`, empty: () => 'is empty', short: () => 'is closed, but not everything was shipped', line: (p) => `there is no line ${p.text}`, date: (p) => `not a date: ${p.text}`, number: (p) => `not a number: ${p.text}`, list: (p) => `not in the list: ${p.text}`, column: (p) => `extra column "${p.text}" was left out`, table: () => 'has no ID column, so this part was not read', missing: () => 'is not in the file', file: (p) => `don't know this file: ${p.text}` } };
  const money = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  const problemsOf = (b) => { const say = PROBLEM[b.lang]; return [...(b.warnings || []), ...check(b)].map((p) => { const t = p.table === 'project' ? MODEL.project : MODEL.tables[p.table], f = p.table && p.column && fields(p.table)[p.column]; return { id: p.id, where: [t && short(t, b.lang), p.id, f && short(f, b.lang)].filter(Boolean).join(' · '), text: say[p.kind](p) }; }); };
  const render = (b, day) => {
    const L = b.lang, S = T[L], c = compute(b, day), ids = new Set(TABLES.flatMap((t) => b.tables[t].map((r) => r.id)).filter(Boolean));
    const linked = (s) => h(s).replace(/\b[A-Z]-\d{3}\b/g, (x) => (ids.has(x) ? `<a href="#${x}">${x}</a>` : x));
    const show = (f, v) => { if (v === '' || v == null) return ''; if (typeof v === 'number') return f.kind === 'percent' ? figureText(f, v) : f.kind === 'number' || f.kind === 'count' || f.kind === 'days' ? v.toLocaleString('en-US', { maximumFractionDigits: 6 }) : money(v); if (f.kind === 'id') return h(v); if (f.kind === 'list') { const o = MODEL.lists[f.list]?.[v]; return o ? h(short(o, L)) : h(v); } return linked(v); };
    // The value itself goes into data-value when what you see is written another way
    const cell = (tag, k, f, v, cls = '') => { const raw = v === '' || v == null ? '' : print(f, v, L), seen = show(f, v), plain = seen === h(raw) || /^<a |<a href/.test(seen); return `<${tag} data-field="${k}"${cls ? ` class="${cls}"` : ''}${plain ? '' : ` data-value="${h(raw)}"`}>${seen}</${tag}>`; };
    const o = [];
    o.push(`<div data-book="${L}">`);
    o.push(`<section id="overview"><h2>${S.overview}</h2><div class="two"><div class="card"><h3>${h(short(MODEL.project, L))}</h3><dl data-table="project">`);
    for (const [k, f] of Object.entries(fields('project'))) o.push(`<div><dt>${h(short(f, L))}</dt>${cell('dd', k, f, b.project[k])}</div>`);
    o.push(`</dl>${b.project.as_of ? '' : `<p class="note">${S.asof} ${c.asOf}</p>`}</div>`);
    o.push(`<div class="card"><h3>${S.week}</h3><table class="week"><thead><tr><th>${S.part}</th>${Object.values(MODEL.week).map((w) => `<th>${h(short(w, L))}</th>`).join('')}</tr></thead><tbody>${WEEK.map((p) => `<tr><th><a href="#${p}">${h(short(MODEL.tables[p], L))}</a></th>${Object.keys(MODEL.week).map((k) => { const n = c.week[p][k]; return `<td${n && ['overdue_lines', 'no_owner', 'no_date'].includes(k) ? ' class="bad"' : ''}>${n}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`);
    const next = WEEK.flatMap((p) => c.tables[p].filter((r) => r.status !== 'closed' && !['approved', 'rejected'].includes(r.decision) && isDate(r.due_date)).map((r) => ({ ...r, p }))).sort((x, y) => (x.due_date < y.due_date ? -1 : x.due_date > y.due_date ? 1 : 0)).slice(0, 10);
    o.push(`<div class="two"><div class="card"><h3>${S.dates}</h3>${next.length ? `<ol class="dates">${next.map((r) => { const n = daysBetween(c.asOf, r.due_date); return `<li><a href="#${h(r.id)}">${h(r.id)}</a><span>${h(r.item)}</span><span class="who">${h(r.owner) || S.nobody}</span><span class="when${n < 0 ? ' bad' : ''}">${r.due_date.slice(5)}<small>${n < 0 ? S.late(-n) : n === 0 ? S.today : S.inDays(n)}</small></span></li>`; }).join('')}</ol>` : `<p class="note">${S.noDates}</p>`}</div>`);
    o.push(`<div class="card"><h3>${S.figures}</h3><table class="figures"><tbody>${Object.entries(MODEL.figures).map(([k, f], i, all) => { const v = c.figures[k]; return `<tr${i && all[i - 1][1].part !== f.part ? ' class="first"' : ''} title="${h(f.note[L])}"><th>${h(short(f, L))}</th><td${f.alert && v !== '' && v !== 0 ? ' class="bad"' : ''}>${show(f, v)}</td></tr>`; }).join('')}</tbody></table><p class="note">${S.currency} ${h(b.project.currency)}</p></div></div></section>`);
    // changes: five boxes for each
    const CF = fields('changes');
    o.push(`<section id="changes"><h2>${S.changes}</h2><div data-table="changes">`); if (!b.tables.changes.length) o.push(`<p class="note">${S.none}</p>`);
    for (const r of c.tables.changes) {
      const f = (k, tag = 'span', cls) => cell(tag, k, CF[k], r[k], cls);
      o.push(`<article class="card change" data-row id="${h(r.id)}"><header>${f('id', 'b')} ${f('item', 'h3')} ${f('change_date', 'span', 'muted')}</header><p class="move">${S.from} ${f('old_value', 'b')}<i aria-hidden="true">→</i><span class="sr">${S.to}</span> ${f('new_value', 'b')} <span class="muted">${f('record_id')}</span></p><div class="five">`);
      for (const p of PARTS) o.push(`<div class="${r[p] === '' ? 'todo' : ''}"><h4>${h(short(MODEL.tables[p], L))}</h4>${f(p, 'p')}${r[p] === '' ? `<em>${S.missing}：</em><small>${h(MODEL.tables[p].question[L])}</small>`.replace('：', L === 'zh' ? '：' : ': ') : ''}</div>`);
      o.push(`</div><p class="end"><span>${S.asked} ${f('requested_by', 'b')}</span><span>${h(short(CF.owner, L))} ${f('owner', 'b')}</span><span>${h(short(CF.due_date, L))} ${f('due_date', 'b')}</span><span>${S.decided} ${f('decided_by', 'b')} ${f('decided_date')}</span><span>${S.decision} ${f('decision', 'b', r.decision === 'pending' ? 'bad' : '')}</span></p></article>`);
    }
    o.push('</div></section>');
    for (const t of PARTS) {
      const F = Object.entries(fields(t)), R = c.tables[t];
      o.push(`<section id="${t}"><h2>${h(short(MODEL.tables[t], L))} <small>${S.lines(R.length)}</small></h2>`);
      if (R.length) { o.push(`<div class="scroll" tabindex="0"><table data-table="${t}"><thead><tr>${F.map(([, f]) => `<th${isNumber(f) ? ' class="n"' : ''}>${h(short(f, L))}</th>`).join('')}</tr></thead><tbody>`);
        for (const r of R) o.push(`<tr data-row id="${h(r.id)}"${r.status === 'closed' ? ' class="closed"' : ''}>${F.map(([k, f]) => { const v = r[k], bad = r.status !== 'closed' && ((k === 'days_overdue' && v > 0) || (k === 'payer' && v === 'not_agreed') || (k === 'written' && v === 'no') || (k === 'score' && typeof v === 'number' && typeof r.target_score === 'number' && v < r.target_score)); return cell('td', k, f, v, [isNumber(f) ? 'n' : '', f.kind === 'long' ? 'long' : '', f.kind === 'date' ? 'd' : '', bad ? 'bad' : ''].filter(Boolean).join(' ')); }).join('')}</tr>`);
        o.push('</tbody></table></div>'); } else o.push(`<p class="note" data-table="${t}">${S.none}</p>`);
      o.push('</section>');
    }
    o.push('</div>'); return o.join('\n');
  };
  return { render, problemsOf, T };
}
if (typeof module !== 'undefined') module.exports = { makeView };
