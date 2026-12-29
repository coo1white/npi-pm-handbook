"""首页上台账窗口里的字和数，从 Excel 的例子里读出来，不手抄。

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


def open_book(name, lang):
    return read_book(DOWNLOADS / f"{name}{SUFFIX[lang]}.xlsx")


def day(value):
    if isinstance(value, datetime):
        value = value.date()
    return value.isoformat() if isinstance(value, date) else None


def as_date(value):
    return value.date() if isinstance(value, datetime) else value


TRACKER_ROWS = 4  # 窗口里看得到的行数，最后一行渐隐
WEEK = 7


def read_tracker(lang):
    """近期待办：逾期的、7 天内到期的、没写日期的，和台账网页的算法一样"""
    book = open_book("project-book-example", lang)
    today = as_date(book[0]["C12"].value)  # 「总览」里的「今天按哪天算」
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
                todo.append({"id": row[0], "item": row[2], "next": row[find("Next step")], "who": who, "dept": people[who], "due": day(due), "days": (due - today).days if due else None})
        areas.append([title.split(" ")[0] if lang == "zh" else title, opened])
    todo.sort(key=lambda item: item["due"] or "9999")
    return {"needs_action": len(todo), "overdue": sum((item["days"] or 0) < 0 for item in todo),
            "areas": areas, "rows": todo[:TRACKER_ROWS]}


def read_all():
    return {lang: {"tracker": read_tracker(lang)}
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
    parser = argparse.ArgumentParser(description="首页台账窗口里的数，从 Excel 例子里读")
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
