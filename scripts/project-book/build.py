"""项目台账：从 project-book.yml 做出所有格式。 Project tracker: makes every form from project-book.yml.

python build.py            → ../downloads/  (Excel, web page, Markdown, CSV in Chinese and English);
                             the Excel files and web pages also go to docs/assets/downloads/ of the repository
Needs Python with PyYAML and XlsxWriter, and Node for book.js. Readers need none of these.
"""
import json, os, pathlib, re, subprocess, sys, zipfile
import yaml, xlsxwriter
from xlsxwriter.utility import xl_col_to_name as col, xl_rowcol_to_cell as ref

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / 'downloads'
WORK = HERE / '.build'
# The site's address is written once, in mkdocs.yml of the repository. PROJECT_BOOK_SITE is for a copy outside it
SITE = os.environ.get('PROJECT_BOOK_SITE') or next(re.search(r'^site_url:\s*[\'"]?(https://[^\'"\s]+)', f.read_text('utf-8'), re.M)[1] for d in HERE.parents if (f := d / 'mkdocs.yml').exists())
INK, MUTED, LINE, TINT, CALC, BLUE, BAD, PALE = '#111113', '#55555e', '#d9d9dd', '#edf2fd', '#f7f7f8', '#2456cf', '#c32f18', '#fdf3f1'  # the colors of the site


def load():
    m = yaml.safe_load((HERE / 'project-book.yml').read_text('utf-8'))
    for t in m['tables'].values():
        for k, f in t['fields'].items():
            if f == 'shared':
                t['fields'][k] = dict(m['shared'][k])
            elif f.get('shared'):
                t['fields'][k] = {**m['shared'][k], **{a: b for a, b in f.items() if a != 'shared'}}
            if k == 'status':
                t['fields'][k]['list'] = 'status'
    for where, defs in [('tables', m['tables']), ('project', m['project']['fields']), *m['lists'].items(), *((t, T['fields']) for t, T in m['tables'].items())]:
        seen = {}  # one name may mean one thing only, or a file of an earlier version is read wrongly
        for k, d in defs.items():
            for n in {k.lower(), re.sub(r'[^a-z0-9]+', '_', shown(d).lower()), *([d['zh']] if d.get('zh') else []), *d.get('was', [])}:
                assert seen.setdefault(n, k) == k, f'{where}: "{n}" means both {seen[n]} and {k}'
    return m


def shown(d):
    """the English name people see. en itself never changes, because the ID comes from it"""
    return d.get('show') or d['en']


def label(d, lang):
    return f"{d['zh']} {shown(d)}" if lang == 'zh' and d.get('zh') else shown(d)


def short(d, lang):
    return d.get('zh') if lang == 'zh' and d.get('zh') else shown(d)


SAY = {
    'zh': {
        'item': '项', 'fill': '填这里', 'week': '汇总', 'part': '类别', 'figures': '要看的数字', 'asof': '今天按哪天算', 'how': '每周过一次',
        'steps': ['先看「逾期」：到那一张表，在表头筛「逾期天数」，一条一条跟负责人确认，再写下一步和新的截止日期。',
                  '再看「还没查完的变更」：到「变更」，把淡红的空格补上。没有影响写「无」，还没问到就空着。',
                  '有变化：先改那一行的数字，再到「变更」加一行，五类都查一遍。',
                  '新的事项：到那一张表，接着最后一行往下填，编号已经编好。',
                  '做完先确认效果。解决了选「已关闭」，不删行；没解决，或又出现，改回「进行中」，写新的截止日期。',
                  '点一下表头，会说这一列填什么。要打印，先在「事项」那一列筛掉空白。'],
        'legend': '白格自己填。灰格自动算，不要改。淡红格还缺东西。',
        'types_title': '每种类型写什么', 'types': ['类别', '类型', '写什么', '「截止日期」是哪天', '谁提供', '手册哪一页'],
        'cols_title': '每一列是什么', 'cols': ['固定编号', '中文名', '英文名', '填什么', '谁填', '例子', '手册术语编号'],
        'types_sheet': '类型 Types', 'fields': '字段 Fields', 'lists': '下拉 Lists', 'overview': '总览 Overview', 'calc': '自动算', 'who': '谁填：', 'no_typing': '这一格自动算，不用填。', 'inside': '内部资料，里面有成本和利润，不要发给公司以外的人',
        'intro': '固定编号不变：Excel、Notion、Markdown、网页里用的是同一个编号。显示的名字以后可能会改，旧文件照样能打开。',
        'site': SITE, 'made': '通用模板，来自 Yokoten 手册。AI 写的，另一个 AI 核对过。',
        'bad_date': '写成日期，比如 2027-03-04', 'bad_number': '这里只能写数字', 'bad_list': '从下拉里选', 'bad_person': '这个名字还没写进「联系人」。先去那里加一行，下拉里就有了。', 'bad_currency': '一般写三个字母的代码，比如 USD、CNY。', 'bad_open': '下拉里没有这一个。确定就这么写的话，选「是」。'},
    'en': {
        'item': 'Item', 'fill': 'Fill in here', 'week': 'Summary', 'part': 'Area', 'figures': 'Figures to look at', 'asof': 'Date used as today', 'how': 'Once a week',
        'steps': ['Start with Overdue, top right. Open that sheet, filter Days overdue, and settle a next step and a new due date with each owner.',
                  'Then look at Changes to check. Open Changes and fill in the pale red cells. Write None if nothing changes; leave it empty until you have asked.',
                  'Something changed? Correct the line first. Then add a line under Changes and check all five areas.',
                  'Something new? Open its sheet and use the next empty line. The ID is already there.',
                  'Done? Check that it worked, then set Closed and keep the line. Not fixed, or back again? Set Open and write a new due date.',
                  'Click a column header to see what goes in. Before you print, filter out the blanks in Item.'],
        'legend': 'White cells: fill in. Gray cells: calculated, leave them. Pale red cells: something is missing.',
        'types_title': 'What to write for each type', 'types': ['Area', 'Type', 'What to write', 'What Due date means', 'Who gives it', 'Handbook page'],
        'cols_title': 'What each column is', 'cols': ['Permanent ID', 'Chinese name', 'English name', 'What to fill in', 'Who fills it in', 'Example', 'Handbook term ID'],
        'types_sheet': 'Types', 'fields': 'Fields', 'lists': 'Lists', 'overview': 'Overview', 'calc': 'Calculated', 'who': 'Filled in by: ', 'no_typing': 'This cell is calculated. Leave it as it is.', 'inside': 'Internal: holds costs and margins. Do not send outside the company',
        'intro': 'A permanent ID never changes: Excel, Notion, Markdown and the web page share it. The name you see may change later; older files still open.',
        'site': SITE + 'en/', 'made': 'A general template from the Yokoten handbook. Written by AI, checked by another AI.',
        'bad_date': 'Write a date, such as 2027-03-04', 'bad_number': 'Numbers only', 'bad_list': 'Pick from the list', 'bad_person': 'This name is not under Contacts yet. Add a line there first, and it will be in the list.', 'bad_currency': 'Usually a three-letter code, such as USD or CNY.', 'bad_open': 'This is not in the list. If you want to keep it, choose Yes.'}}


def page_url(page, lang):
    p = page.removesuffix('.md')
    return (SITE + 'en/' if lang == 'en' else SITE) + p + '/'


def workbook(m, lang, path, example):
    S, N = SAY[lang], m['rows']
    wb = xlsxwriter.Workbook(str(path), {'strings_to_formulas': False, 'strings_to_urls': False})
    wb.set_calc_mode('auto')
    base = {'font_name': 'Microsoft YaHei' if lang == 'zh' else 'Arial', 'font_size': 10, 'font_color': INK, 'valign': 'vcenter'}
    wb.formats[0].set_font_name(base['font_name']); wb.formats[0].set_font_size(10)
    cache = {}
    def fmt(**k):
        key = json.dumps(k, sort_keys=True)
        return cache.setdefault(key, None) or cache.__setitem__(key, wb.add_format({**base, **k})) or cache[key]
    names = {'overview': S['overview'], **{t: label(m['tables'][t], lang) for t in m['tables']}, 'types': S['types_sheet'], 'fields': S['fields'], 'lists': S['lists']}
    ws = {k: wb.add_worksheet(n) for k, n in names.items()}
    q = lambda k: "'" + names[k] + "'!"
    L = lambda lst, v: label(m['lists'][lst][v], lang)
    # A cell matches a list value when it starts with its Chinese name, so "已关闭" pasted from another sheet counts like "已关闭 Closed"
    val = lambda lst, v: short(m['lists'][lst][v], lang)
    crit = lambda lst, v: f'"{val(lst, v)}{"*" if lang == "zh" else ""}"'
    closed = f'"<>{crit("status", "closed")[1:]}'
    is_ = lambda cell, lst, v: f'(LEFT({cell},{len(val(lst, v))})="{val(lst, v)}")' if lang == 'zh' else f'({cell}="{val(lst, v)}")'
    where = {}   # table -> field -> column letter
    for t, T in m['tables'].items():
        where[t] = {k: col(i) for i, k in enumerate(T['fields'])}
    rng = lambda t, k: f"{q(t)}${where[t][k]}$2:${where[t][k]}${N + 1}"
    # lists
    lists = {}
    for i, (name, vals) in enumerate(m['lists'].items()):
        ws['lists'].write(0, i, name, fmt(bold=True)); ws['lists'].set_column(i, i, 24)
        for j, v in enumerate(vals.values()):
            ws['lists'].write_string(j + 1, i, label(v, lang), fmt())
        lists[name] = f"={q('lists')}${col(i)}$2:${col(i)}${len(vals) + 1}"
    ws['lists'].hide()
    people = f"=OFFSET({q('people')}${where['people']['name']}$2,0,0,MAX(1,COUNTA({rng('people', 'name')})),1)"
    layout = {'project': {}, 'figures': {}, 'week': {}, 'sheets': {k: f'xl/worksheets/sheet{i + 1}.xml' for i, k in enumerate(names)}}

    # ---------- the overview ----------
    o = ws['overview']; o.hide_gridlines(2); o.set_landscape(); o.set_paper(9); o.fit_to_pages(1, 1); o.set_margins(.4, .4, .5, .6); o.set_footer('&L&8' + S['inside'])
    for i, w in enumerate([2, 34, 22, 46, 3, 20, 14, 15, 15, 15, 13]): o.set_column(i, i, w)
    o.set_row(0, 30); o.write('B1', label(m['title'], lang), fmt(font_size=18, bold=True, valign='vcenter'))
    o.set_row(1, 18); o.write('B2', m['rule'][lang], fmt(font_color=INK)); o.write('B3', m['warning'][lang], fmt(font_color=BAD))
    head = fmt(font_size=12, bold=True, font_color=BLUE, valign='vcenter'); th = fmt(bold=True, bg_color=TINT, border=1, border_color=LINE, text_wrap=True, indent=1)
    r = 4; o.write(r, 1, label(m['project'], lang), head); o.set_row(r, 24); o.write(r + 1, 1, S['item'], th); o.write(r + 1, 2, S['fill'], th)
    num = {'amount': '#,##0.00;-#,##0.00;0', 'number': '#,##0;-#,##0;0', 'count': '0', 'percent': '0.0%', 'date': 'yyyy-mm-dd', 'price': '#,##0.00##', 'days': '0'}
    for i, (k, f) in enumerate(m['project']['fields'].items()):
        o.write(r + 2 + i, 1, label(f, lang), fmt(border=1, border_color=LINE, indent=1)); o.set_row(r + 2 + i, 18)
        o.write_blank(r + 2 + i, 2, None, fmt(border=1, border_color=LINE, align='left', indent=1, text_wrap=True, num_format=num.get(f['kind'], '@')))
        layout['project'][k] = ref(r + 2 + i, 2)
        if f.get('note'): o.write(r + 2 + i, 3, f['note'][lang], fmt(font_color=MUTED, indent=1))
    cur, asin = [f"$C${r + 3 + list(m['project']['fields']).index(k)}" for k in ('currency', 'as_of')]
    o.data_validation(cur, {'validate': 'list', 'source': lists['currency'], 'error_type': 'warning', 'error_message': S['bad_currency']})
    o.data_validation(asin, {'validate': 'date', 'criteria': '>=', 'value': __import__('datetime').date(2000, 1, 1), 'error_message': S['bad_date']})
    a = r + 2 + len(m['project']['fields']); o.write(a, 1, S['asof'], fmt(border=1, border_color=LINE, bg_color=CALC, indent=1))
    o.write_formula(a, 2, f'=IF({asin}="",TODAY(),{asin})', fmt(border=1, border_color=LINE, bg_color=CALC, align='left', indent=1, num_format='yyyy-mm-dd'))
    o.set_row(a, 18); layout['asOf'] = ref(a, 2); layout['projectColumn'] = 1
    wb.define_name('AsOf', f"={q('overview')}$C${a + 1}"); wb.define_name('BookCurrency', f"={q('overview')}{cur}")
    # this week
    o.write(r, 5, S['week'], head); o.set_row(r + 1, 30)
    for i, h in enumerate([S['part'], *[label(w, lang) for w in m['week'].values()]]): o.write(r + 1, 5 + i, h, th)
    red = fmt(font_color=BAD, bold=True)
    for i, t in enumerate([p for p in m['parts'] if p != 'people'] + ['changes']):
        row = r + 2 + i; o.write(row, 5, label(m['tables'][t], lang), fmt(border=1, border_color=LINE, indent=1))
        it, due = rng(t, 'item'), rng(t, 'due_date')
        live = f'({it}<>"")*(1-{is_(rng(t, "status"), "status", "closed")})' if t != 'changes' else f'({it}<>"")*((1-{is_(rng(t, "decision"), "decision", "approved")})*(1-{is_(rng(t, "decision"), "decision", "rejected")}))'
        force = f'*(1-{is_(rng(t, "status"), "status", "in_force")})' if t != 'changes' else ''
        fx = {'open_lines': f'=SUMPRODUCT({live})', 'overdue_lines': f'=SUMPRODUCT({live}*({due}<>"")*({due}<AsOf))', 'next_7_days': f'=SUMPRODUCT({live}*({due}<>"")*({due}>=AsOf)*({due}<=AsOf+7))',
              'no_owner': f'=SUMPRODUCT({live}*({rng(t, "owner")}=""))', 'no_date': f'=SUMPRODUCT({live}*({due}=""){force})'}
        layout['week'][t] = {}
        for j, k in enumerate(m['week']):
            o.write_formula(row, 6 + j, fx[k], fmt(border=1, border_color=LINE, bg_color=CALC, align='center')); layout['week'][t][k] = ref(row, 6 + j)
    last = r + 1 + 5
    for c in (7, 9, 10): o.conditional_format(r + 2, c, last, c, {'type': 'cell', 'criteria': '>', 'value': 0, 'format': red})
    # figures
    M = {k: rng('money', k) for k in ('type', 'amount', 'quantity', 'currency', 'status', 'payer', 'payment_due', 'item')}
    summ = lambda kind, extra='', what='amount': f'SUMIFS({M[what]},{M["type"]},{crit("money_type", kind)},{M["currency"]},BookCurrency,{M["status"]},{closed}{extra})'
    A, D, C, P, X = [lambda k, t=t: rng(t, k) for t in ('agreements', 'delivery', 'customer', 'people', 'changes')]
    fx = {
        'quoted_revenue': '=' + summ('quotation'), 'quoted_margin': f'=ROUND({summ("quotation")}-{summ("cost")},2)', 'margin_rate': '=IF({quoted_revenue}=0,"",{quoted_margin}/{quoted_revenue})',
        'cost_quantity_gap': f'={summ("quotation", what="quantity")}-{summ("cost", what="quantity")}', 'no_currency': f'=SUMPRODUCT(({M["item"]}<>"")*(1-{is_(M["status"], "status", "closed")})*({M["amount"]}<>"")*({M["currency"]}=""))',
        'receivables': '=' + summ('invoice'), 'receivables_overdue': '=' + summ('invoice', f',{M["payment_due"]},"<"&AsOf'),
        'payer_not_agreed': f'=SUMIFS({M["amount"]},{M["payer"]},{crit("payer", "not_agreed")},{M["currency"]},BookCurrency,{M["status"]},{closed})',
        'other_currency_lines': f'=SUMPRODUCT(({M["item"]}<>"")*({M["currency"]}<>"")*({M["currency"]}<>BookCurrency)*(1-{is_(M["status"], "status", "closed")}))',
        'not_in_writing': f'=COUNTIFS({A("written")},{crit("written", "no")},{A("status")},{closed},{A("item")},"<>")',
        'ending_in_30_days': f'=COUNTIFS({A("valid_until")},">="&AsOf,{A("valid_until")},"<="&AsOf+30,{A("status")},{closed},{A("item")},"<>")',
        'quantity_to_ship': f'=SUM({D("open_quantity")})',
        'later_than_wanted': f'=SUMPRODUCT(({D("item")}<>"")*{is_(D("type"), "delivery_type", "purchase_order")}*(1-{is_(D("status"), "status", "closed")})*({D("customer_date")}<>"")*({D("due_date")}>{D("customer_date")}))',
        'open_complaints': f'=COUNTIFS({C("type")},{crit("customer_type", "complaint")},{C("status")},{closed},{C("item")},"<>")',
        'scores_below_target': f'=SUMPRODUCT(({C("item")}<>"")*{is_(C("type"), "customer_type", "satisfaction_score")}*(1-{is_(C("status"), "status", "closed")})*({C("score")}<>"")*({C("target_score")}<>"")*({C("score")}<{C("target_score")}))',
        'people_without_backup': f'=SUMPRODUCT(({P("name")}<>"")*{is_(P("type"), "people_type", "our_company")}*({P("backup")}=""))',
        'changes_pending': f'=COUNTIFS({X("decision")},{crit("decision", "pending")},{X("item")},"<>")', 'changes_to_check': f'=COUNTIF({X("still_to_check")},"?*")'}
    r2 = a + 2; o.write(r2, 1, S['figures'], head); o.set_row(r2, 22); row = r2 + 1; part = None
    for k in m['figures']: layout['figures'][k] = ref(row + list(m['figures']).index(k), 2)
    for k, f in m['figures'].items():
        o.set_row(row, 18); o.write(row, 1, label(f, lang), fmt(border=1, border_color=LINE, indent=1, **({'top': 2, 'top_color': MUTED} if f['part'] != part else {}))); part_new = f['part'] != part; part = f['part']
        o.write_formula(row, 2, fx[k].format(**layout['figures']) if k == 'margin_rate' else fx[k], fmt(border=1, border_color=LINE, bg_color=CALC, align='right', indent=1, num_format=num[f['kind']], **({'top': 2, 'top_color': MUTED} if part_new else {})))
        o.write(row, 3, f['note'][lang], fmt(font_color=MUTED, indent=1))
        if f.get('alert'): o.conditional_format(row, 2, row, 2, {'type': 'formula', 'criteria': f'=AND(ISNUMBER($C${row + 1}),$C${row + 1}<>0)', 'format': red})
        row += 1
    o.write(r2, 5, S['how'], head)
    n = r2 + 1
    for i, s in enumerate(S['steps']):
        o.merge_range(n, 5, n + 1, 10, f'{i + 1}. {s}', fmt(text_wrap=True, valign='vcenter')); n += 2
    o.merge_range(n, 5, n, 10, m['overdue'][lang], fmt(valign='vcenter'))
    o.merge_range(n + 1, 5, n + 2, 10, S['legend'], fmt(text_wrap=True, font_color=MUTED, valign='vcenter'))
    o.merge_range(n + 3, 5, n + 3, 10, S['made'], fmt(font_color=MUTED))

    # ---------- the parts ----------
    for t, T in m['tables'].items():
        s, W, F = ws[t], where[t], T['fields']; s.hide_gridlines(2); s.freeze_panes(1, 3 if t == 'people' else 2); s.set_landscape(); s.set_paper(8 if t == 'changes' else 9); s.set_footer('&L&8' + S['inside'] + '&R&8&A  &P/&N'); s.fit_to_pages(1, 0); s.repeat_rows(0); s.set_margins(.4, .4, .5, .6)
        s.set_tab_color(BLUE if t in m['parts'] else BAD); s.set_row(0, 36); s.autofilter(0, 0, N, len(F) - 1)
        for i, (k, f) in enumerate(F.items()):
            s.set_column(i, i, f['width'] + (f.get('zh_more', 3) if lang == 'zh' else 2)); s.write(0, i, label(f, lang), fmt(bold=True, bg_color='#dfe8fd' if f.get('check') else TINT, border=1, border_color=LINE, text_wrap=True, indent=1, align='right' if f['kind'] in ('number', 'price', 'amount', 'days') else 'left', font_color=MUTED if f.get('calc') else INK))
            wrap = f['kind'] in ('long', 'text')
            cell = fmt(border=1, border_color=LINE, text_wrap=wrap, num_format=num.get(f['kind'], '@' if f['kind'] in ('id', 'text', 'long', 'person') else 'General'), **({'bg_color': CALC} if f.get('calc') else {}), **({'align': 'left', 'indent': 1} if not f['kind'] in ('number', 'price', 'amount', 'days') else {'align': 'right', 'indent': 1}))
            for j in range(N):
                R = j + 2; g = lambda x: f'{W[x]}{R}'
                if k == 'id': s.write_string(j + 1, i, f"{T['prefix']}-{j + 1:03d}", cell)
                elif k == 'amount': s.write_formula(j + 1, i, f'=IF(AND(ISNUMBER({g("quantity")}),ISNUMBER({g("unit_price")})),ROUND({g("quantity")}*{g("unit_price")},2),"")', cell, '')
                elif k == 'days_overdue': s.write_formula(j + 1, i, f'=IF(AND(ISNUMBER({g("due_date")}),NOT{is_(g("status"), "status", "closed")},{g("due_date")}<AsOf),AsOf-{g("due_date")},"")', cell, '')
                elif k == 'open_quantity': s.write_formula(j + 1, i, f'=IF(AND({is_(g("type"), "delivery_type", "purchase_order")},NOT{is_(g("status"), "status", "closed")},ISNUMBER({g("quantity")})),{g("quantity")}-N({g("shipped_quantity")}),"")', cell, '')
                elif k == 'still_to_check':
                    p = '&'.join(f'IF({g(x)}="","{short(m["tables"][x], lang)} ","")' for x in m['parts']); s.write_formula(j + 1, i, f'=IF({g("item")}&{g("record_id")}="","",TRIM({p}))', cell, '')
                else: s.write_blank(j + 1, i, None, cell)
            v = None
            if f['kind'] == 'list' or k == 'status': v = {'validate': 'list', 'source': lists[f['list']], **({'error_type': 'warning', 'error_message': S['bad_currency' if f['list'] == 'currency' else 'bad_open']} if f.get('open') else {'error_message': S['bad_list']})}
            elif f['kind'] == 'person': v = {'validate': 'list', 'source': people, 'error_type': 'warning', 'error_message': S['bad_person']}
            elif f['kind'] == 'date': v = {'validate': 'date', 'criteria': '>=', 'value': __import__('datetime').date(2000, 1, 1), 'error_message': S['bad_date']}
            elif f['kind'] in ('number', 'price') : v = {'validate': 'decimal', 'criteria': '>=', 'value': -1e12, 'error_message': S['bad_number']}
            tip = ' '.join(x for x in [f['note'][lang], f"{S['who']}{f['who'][lang]}"] if x)
            s.data_validation(0, i, 0, i, {'validate': 'any', 'input_title': label(f, lang)[:32], 'input_message': tip[:255]})
            if f.get('calc'): s.data_validation(1, i, N, i, {'validate': 'custom', 'value': '=FALSE', 'error_title': S['calc'], 'error_message': S['no_typing']})
            if v and not f.get('calc'): s.data_validation(1, i, N, i, v)
        main = 'name' if t == 'people' else 'item'; full = lambda *c: (1, 0, N, len(F) - 1)
        cf = lambda k, formula, **f: s.conditional_format(1, list(F).index(k), N, list(F).index(k), {'type': 'formula', 'criteria': formula, 'format': wb.add_format(f)})
        cf('id', f'=${W[main]}2=""', font_color='#a1a1aa'); cf('id', f'=AND(${W[main]}2<>"",COUNTIF(${W["id"]}$2:${W["id"]}${N + 1},${W["id"]}2)<>1)', bg_color=PALE, font_color=BAD)
        for k, f in F.items():
            if f.get('required') and k != 'id': cf(k, f'=AND(${W[main]}2<>"",{W[k]}2="")' if k != main else f'=AND(${W[main]}2="",${W["type"] if "type" in W else W["record_id"]}2<>"")', bg_color=PALE)
            if f.get('check'): cf(k, f'=AND(${W["item"]}2<>"",{W[k]}2="")', bg_color=PALE)
        if 'next_step' in F: cf('next_step', f'=AND(${W["item"]}2<>"",{W["next_step"]}2="",NOT{is_(W["status"] + "2", "status", "closed")},NOT{is_(W["status"] + "2", "status", "in_force")})', bg_color=PALE)
        if 'days_overdue' in F: cf('days_overdue', f'=AND(ISNUMBER({W["days_overdue"]}2),{W["days_overdue"]}2>0)', font_color=BAD, bold=True)
        if t == 'money': cf('payer', '=' + is_(f'{W["payer"]}2', 'payer', 'not_agreed'), font_color=BAD, bold=True)
        if t == 'agreements': cf('written', '=' + is_(f'{W["written"]}2', 'written', 'no'), font_color=BAD, bold=True)
        if t == 'customer': cf('score', f'=AND(ISNUMBER({W["score"]}2),ISNUMBER({W["target_score"]}2),{W["score"]}2<{W["target_score"]}2)', font_color=BAD, bold=True)
        if t == 'delivery': cf('due_date', f'=AND({is_(W["type"] + "2", "delivery_type", "purchase_order")},{W["customer_date"]}2<>"",{W["due_date"]}2>{W["customer_date"]}2,NOT{is_(W["status"] + "2", "status", "closed")})', font_color=BAD, bold=True)
        if t == 'delivery': cf('shipped_quantity', f'=AND({is_(W["type"] + "2", "delivery_type", "purchase_order")},{is_(W["status"] + "2", "status", "closed")},N({W["shipped_quantity"]}2)<N({W["quantity"]}2))', font_color=BAD, bold=True, bg_color=PALE)
        if t == 'money': cf('currency', f'=AND({W["amount"]}2<>"",{W["currency"]}2="")', bg_color=PALE); cf('payment_due', f'=AND(ISNUMBER({W["payment_due"]}2),{W["payment_due"]}2<AsOf,NOT{is_(W["status"] + "2", "status", "closed")})', font_color=BAD, bold=True)
        for k, f in F.items():
            if f['kind'] == 'list' and not f.get('open'): cf(k, f'=AND({W[k]}2<>"",COUNTIF({lists[f["list"]][1:]},{W[k]}2&"*")=0)', font_color=BAD, bg_color=PALE)
        if t == 'changes': cf('still_to_check', f'={W["still_to_check"]}2<>""', font_color=BAD, bold=True)
        if 'status' in F: s.conditional_format(1, 0, N, len(F) - 1, {'type': 'formula', 'criteria': '=' + is_(f'${W["status"]}2', 'status', 'closed'), 'format': wb.add_format({'font_color': '#8a8a93'})})

    # ---------- fields ----------
    for k in ('types', 'fields'):
        s = ws[k]; s.hide_gridlines(2); s.set_landscape(); s.set_paper(9); s.fit_to_pages(1, 0); s.set_margins(.4, .4, .5, .5)
        for i, w in enumerate([24, 24, 24, 48, 26, 34, 28]): s.set_column(i, i, w)
    s = ws['types']
    cell = fmt(border=1, border_color=LINE, text_wrap=True, indent=1)
    s.write(0, 0, S['types_title'], head); s.set_row(0, 22); r = 1
    H = S['types']; s.write(r, 0, H[0], th); s.write(r, 1, H[1], th); s.merge_range(r, 2, r, 3, H[2], th); s.write(r, 4, H[3], th); s.write(r, 5, H[4], th); s.write(r, 6, H[5], th); r += 1
    lines = lambda s_, w: max(1, -(-sum(2 if ord(c) > 255 else 1 for c in str(s_)) // int(w)))
    for t in m['parts'][:4]:
        for v in m['lists'][m['tables'][t]['fields']['type']['list']].values():
            s.write(r, 0, label(m['tables'][t], lang), cell); s.write(r, 1, label(v, lang), cell); s.merge_range(r, 2, r, 3, v['note'][lang], cell); s.write(r, 4, v['due'][lang], cell); s.write(r, 5, v['who'][lang], cell)
            s.write_url(r, 6, page_url(v['page'], lang), fmt(border=1, border_color=LINE, font_color=BLUE, underline=1), v['page'].split('/')[-1].removesuffix('.md'))
            s.set_row(r, 17 * max(lines(v['note'][lang], 74), lines(v['due'][lang], 26), lines(v['who'][lang], 34), lines(label(v, lang), 24))); r += 1
    s = ws['fields']; r = 0; s.write(r, 0, S['cols_title'], head); s.write(r + 1, 0, S['intro'], fmt(font_color=MUTED)); r += 2
    for i, h in enumerate(S['cols']): s.write(r, i, h, th)
    r += 1
    for t, T in [('project', m['project']), *m['tables'].items()]:
        for k, f in T['fields'].items():
            ex = example.get(t, {}).get(k, ''); who = f.get('who', {}).get(lang, 'PM' if t == 'project' else '')
            row = [f'{t}.{k}', f.get('zh', shown(f)), shown(f), (f.get('note') or {}).get(lang, ''), who, ex, f.get('term', '')]
            for i, v in enumerate(row): s.write_string(r, i, str(v), cell)
            s.set_row(r, 17 * max(lines(v, w) for v, w in zip(row, [24, 24, 24, 48, 26, 34, 28]))); r += 1
    wb.set_properties({'title': label(m['title'], lang), 'author': '', 'company': '', 'comments': '', 'created': __import__('datetime').datetime(2026, 12, 28)})
    o.activate(); wb.close()
    return layout


def pack_tight(path):
    """the same workbook, packed as small as it gets: both languages lie inside every web page"""
    with zipfile.ZipFile(path) as z: files = [(i, z.read(i)) for i in z.infolist()]
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for i, data in files: z.writestr(zipfile.ZipInfo(i.filename, (1980, 1, 1, 0, 0, 0)), data, zipfile.ZIP_DEFLATED, 9)


if __name__ == '__main__':
    m = load(); WORK.mkdir(exist_ok=True); OUT.mkdir(exist_ok=True)
    ex = yaml.safe_load((HERE / 'example.yml').read_text('utf-8'))
    for t, T in [('project', m['project']), *m['tables'].items()]:  # a comma without quotes cuts a text in YAML: 9,600 would become 9
        for r in [ex[t]] if t == 'project' else ex[t]:
            wrong = [k for k in r if k not in T['fields']] + [f'{k}: {v}' for k, v in r.items() if isinstance(v, dict) and set(v) != {'zh', 'en'}]
            assert not wrong, f"example.yml, {t} {r.get('id', '')}: {wrong}"
    (WORK / 'model.json').write_text(json.dumps(m, ensure_ascii=False), 'utf-8'); (WORK / 'example.json').write_text(json.dumps(ex, ensure_ascii=False, default=str), 'utf-8')
    def first(lang):
        """one example value for each column, from the filled-in project"""
        pick = lambda v: v.get(lang) if isinstance(v, dict) else v; out = {'project': {k: str(pick(v)) for k, v in ex['project'].items()}}
        for t, T in m['tables'].items():
            out[t] = {}
            for k, f in T['fields'].items():
                v = next((pick(r[k]) for r in ex[t] if r.get(k) not in (None, '')), '')
                if f.get('list') and v != '': v = label(m['lists'][f['list']].get(v, {'en': v}), lang)
                if f.get('calc'): v = SAY[lang]['calc']
                out[t][k] = str(v)
        return out
    layout = {}
    for lang in ('zh', 'en'):
        layout[lang] = workbook(m, lang, WORK / f'blank-{lang}.xlsx', first(lang)); pack_tight(WORK / f'blank-{lang}.xlsx')
    same = {k: v for k, v in layout['zh'].items()}; assert same == layout['en'], 'the two languages must have the same cells'
    (WORK / 'layout.json').write_text(json.dumps(same), 'utf-8')
    sys.exit(subprocess.run(['node', str(HERE / 'make.js')], env={**os.environ, 'PROJECT_BOOK_SITE': SITE}).returncode)
