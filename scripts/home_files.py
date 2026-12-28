"""首页第一屏的台账和四张模板卡片，都从 Excel 的例子里读出来，不手抄。

    python scripts/home_files.py                    打印 JSON
    python scripts/home_files.py --write FILE       写进文件
    python scripts/home_files.py --check FILE       文件和 Excel 不一致就报错

读的是单元格里存着的结果。改了模板，先在 Excel 里打开、存一次，公式的结果才会更新。
只用标准库（xlsx_reader.py），所以 CI 每次都查：web/check/home.test.mjs。
"""
import argparse
import json
import re
import sys
from datetime import date, datetime
from pathlib import Path

from xlsx_reader import read_book

DOWNLOADS = Path(__file__).resolve().parent.parent / "docs" / "assets" / "downloads"
SUFFIX = {"en": "-en", "zh": ""}

# 卡片只放一部分任务，按编号挑；其余的行在 Excel 里
PLAN_ROWS = ["A", "C", "F", "I", "K", "L"]
BUFFER_ROW = "K"
# 不合格的放最前，其余按这个次序
CHECK_ROWS = ["P5", "P2", "P3", "P4", "S", "P6", "D"]
CHECK_COLUMNS = {"en": "ABFGHI", "zh": "ABHIJK"}
RESULT_WORDS = {"过 Pass": "合格", "没过 Fail": "不合格", "没测 Not tested": "没测"}
# 卡片上的指标名、第几张工作表、哪一格、怎么写
LINE_ROWS = [
    ("UPH now", "现在每小时良品", 1, "C14", "count"),
    ("UPH target", "目标", 1, "C5", "count"),
    ("Cycle time now", "现在的节拍（CT）", 1, "C9", "seconds"),
    ("Max cycle time to hit target", "目标节拍", 1, "C13", "seconds"),
    ("To cut", "还要缩短", 1, "C16", "seconds"),
    ("OEE", "OEE", 1, "C19", "percent"),
    ("Rolled yield (RTY)", "直通率（RTY）", 2, "G17", "percent"),
]


def open_book(name, lang):
    return read_book(DOWNLOADS / f"{name}{SUFFIX[lang]}.xlsx")


def day(value):
    if isinstance(value, datetime):
        value = value.date()
    return value.isoformat() if isinstance(value, date) else None


def as_date(value):
    return value.date() if isinstance(value, datetime) else value


def read_plan(lang):
    book = open_book("schedule-template", lang)
    sheet, days_off = book[1], {as_date(row[0].value) for row in book[3]["A2:A60"] if row[0].value}
    today, start = as_date(sheet["B4"].value), as_date(sheet["B1"].value)

    def working_day(number):
        """第几个工作日是哪天，和表里的 WORKDAY 一样算；0 是开工日"""
        current = start.toordinal()
        while True:
            current_day = date.fromordinal(current)
            if current_day.weekday() < 5 and current_day not in days_off:
                if number == 0:
                    return current_day
                number -= 1
            current += 1

    tasks = {}
    for row in sheet.iter_rows(min_row=7, values_only=True):
        if row[0]:
            tasks[row[0]] = row
    rows = []
    for key in PLAN_ROWS:
        _, _, task, owner, before, duration, begin, _, _, slack, baseline, forecast, actual, _, _, _ = tasks[key]
        who, dept = re.split(r"[,，]\s*", owner, maxsplit=1)
        due = as_date(baseline)
        is_overdue = actual is None and due < today
        buffer = None
        if key == BUFFER_ROW:
            used = tasks[before][13]  # 前一项比基线晚几天，就是用掉几天缓冲
            buffer = {"left": duration, "of": duration + used}
        rows.append({
            "id": key, "task": task, "who": who, "dept": dept,
            "start": day(working_day(begin)), "end": day(forecast), "due": day(baseline),
            "float": slack, "buffer": buffer, "late_days": (today - due).days if is_overdue else 0,
        })
    return {"today": day(today), "ships": day(sheet["B2"].value), "rows": rows}


def short_issue(text):
    """卡片只写第一句，括号里的明细留在 Excel"""
    text = re.sub(r"\s*[（(][^（()）]*[)）]", "", text)
    return re.split(r"\. |。", text)[0].strip()


def read_issues(lang):
    sheet = open_book("mil-template", lang)[1]
    today = as_date(sheet["C1"].value)
    rows = []
    for row in sheet.iter_rows(min_row=8, values_only=True):
        if not row[0]:
            continue
        due, closed = as_date(row[11] or row[10]), as_date(row[18])
        is_open = row[13] not in ("Closed", "Won't Fix")
        rows.append({
            "id": row[0], "issue": short_issue(row[3]), "station": row[2], "owner": row[9],
            "due": day(due), "status": row[13], "closed": None if is_open else day(closed),
            "late_days": max(0, (today - due).days) if is_open else 0,
        })
    rows.sort(key=lambda item: (item["closed"] is not None, item["due"]))
    return {"today": day(today), "rows": rows}


def written(value, number_format):
    if isinstance(value, str):
        return value
    return f"{value:.1%}" if "%" in number_format else f"{value:g}"


def read_checks(lang):
    sheet = open_book("buyoff-checklist", lang)[1]
    number, check, rule, target, actual, result = CHECK_COLUMNS[lang]
    rows = {}
    for line in range(7, 14):
        def cell(column):
            return sheet[f"{column}{line}"]
        is_measured = cell(rule).value != "OK"
        rows[cell(number).value] = {
            "id": cell(number).value, "check": cell(check).value, "rule": cell(rule).value,
            "target": written(cell(target).value, cell(target).number_format) if is_measured else "",
            "actual": written(cell(actual).value, cell(actual).number_format),
            "result": RESULT_WORDS.get(cell(result).value, cell(result).value),
        }
    return {"rows": [rows[key] for key in CHECK_ROWS]}


def read_line(lang):
    book = open_book("line-metrics-calculator", lang)
    seconds = {"en": "s", "zh": "秒"}[lang]
    rows = []
    for english, chinese, sheet, cell, kind in LINE_ROWS:
        value = book[sheet][cell].value
        if kind == "percent":
            text = f"{value * 100:.1f}".removesuffix(".0") + "%"
        else:
            text = f"{value:.1f} {seconds}" if kind == "seconds" else f"{value:g}"
        rows.append({"metric": english if lang == "en" else chinese, "value": text})
    return {"rows": rows}


TRACKER_ROWS = 4  # 第一屏看得到的行数，最后一行渐隐
WEEK = 7


def read_tracker(lang):
    """近期待办：逾期的、7 天内到期的、没写日期的，和台账网页的算法一样"""
    book = open_book("project-book-example", lang)
    today = date(2027, 3, 4)
    tables = []
    for sheet in book[1:7]:
        names = [str(cell.value).split("\n")[0] for cell in sheet[1]]

        def find(name, names=names):
            return next((i for i, text in enumerate(names) if text == name or text.endswith(" " + name)), None)

        tables.append((sheet.title, find, [row for row in sheet.iter_rows(min_row=2, values_only=True) if row[2]]))
    people = {}
    _, find, rows = tables[4]
    for row in rows:
        department = str(row[find("Department")])
        people[row[find("Name")]] = department.split(" ")[0] if lang == "zh" else department
    areas, todo = [], []
    for title, find, rows in [tables[0], tables[1], tables[2], tables[3], tables[5]]:
        opened = 0
        for row in rows:
            state = row[find("Status")] if find("Status") is not None else row[find("Decision")]
            is_open = not re.search(r"(Closed|Approved|Rejected)$", str(state))
            opened += is_open
            due = as_date(row[find("Due date")])
            if find("Next step") is not None and is_open and not str(state).endswith("In force") and (due is None or (due - today).days <= WEEK):
                who = row[find("Who to ask")] or row[find("Owner")]
                todo.append({"id": row[0], "item": row[2], "next": row[find("Next step")], "who": who, "dept": people[who], "due": day(due), "days": (due - today).days})
        areas.append([title.split(" ")[0] if lang == "zh" else title, opened])
    todo.sort(key=lambda item: item["due"])
    return {"today": day(today), "needs_action": len(todo), "overdue": sum(item["days"] < 0 for item in todo),
            "areas": areas, "rows": todo[:TRACKER_ROWS], "ids": [item["id"] for item in todo]}


def read_all():
    return {lang: {"tracker": read_tracker(lang), "plan": read_plan(lang), "mil": read_issues(lang), "fat": read_checks(lang), "line": read_line(lang)}
            for lang in ("en", "zh")}


def differences(old, new, place=""):
    if isinstance(old, dict) and isinstance(new, dict):
        for key in sorted(old.keys() | new.keys()):
            yield from differences(old.get(key), new.get(key), f"{place}.{key}".lstrip("."))
    elif isinstance(old, list) and isinstance(new, list) and len(old) == len(new):
        for index, (left, right) in enumerate(zip(old, new)):
            yield from differences(left, right, f"{place}[{index}]")
    elif old != new:
        yield f"{place}：文件里是 {old!r}，Excel 里是 {new!r}"


def main():
    parser = argparse.ArgumentParser(description="首页四张模板卡片的数，从 Excel 例子里读")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--write", metavar="FILE")
    group.add_argument("--check", metavar="FILE")
    options = parser.parse_args()
    data = read_all()
    if options.check:
        found = list(differences(json.loads(Path(options.check).read_text(encoding="utf-8")), data))
        for line in found:
            print(line)
        print(f"{len(found)} 处不一致" if found else "和 Excel 一致")
        return 1 if found else 0
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if options.write:
        Path(options.write).write_text(text, encoding="utf-8")
    else:
        sys.stdout.write(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
