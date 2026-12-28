"""读 Excel 里存着的值，只用标准库。

CI 里没有 openpyxl（constraints.txt 锁住了全部依赖），首页的数又一定要和 Excel 一致，所以自己读：
.xlsx 就是一包 XML，这里只取每一格的值和数字格式。公式不算，读 Excel 上次存下的结果。
写法和 openpyxl 一样（sheet["B4"].value、sheet["A2:A60"]、sheet.iter_rows），少的功能不补。
"""
import re
import zipfile
from datetime import datetime, timedelta
from pathlib import PurePosixPath
from xml.etree import ElementTree

MAIN = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
LINK = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
DAY_ZERO = datetime(1899, 12, 30)
# Excel 自带的格式只存编号，不存写法。这里只要分得出日期和百分比
BUILT_IN = {0: "General", 9: "0%", 10: "0.00%", 14: "mm-dd-yy", 15: "d-mmm-yy", 16: "d-mmm", 17: "mmm-yy", 18: "h:mm AM/PM",
            19: "h:mm:ss AM/PM", 20: "h:mm", 21: "h:mm:ss", 22: "m/d/yy h:mm", 45: "mm:ss", 46: "[h]:mm:ss", 47: "mmss.0"}


def is_date_format(number_format):
    """引号、方括号里的字不算：[Red]0.0、0"days" 都不是日期"""
    return bool(re.search(r"[dmyhs]", re.sub(r'"[^"]*"|\\.|\[[^\]]*\]', "", number_format), re.I))


def column_number(letters):
    number = 0
    for letter in letters:
        number = number * 26 + ord(letter) - 64
    return number


class Cell:
    def __init__(self, value=None, number_format="General"):
        self.value, self.number_format = value, number_format


EMPTY = Cell()


class Sheet:
    def __init__(self, title, cells):
        self.title, self._cells = title, cells
        self.max_row = max((row for row, _ in cells), default=0)
        self.max_column = max((column for _, column in cells), default=0)

    def _row(self, row, first=1, last=None):
        return tuple(self._cells.get((row, column), EMPTY) for column in range(first, (last or self.max_column) + 1))

    def __getitem__(self, place):
        """1 是第 1 行，"B4" 是一格，"A2:C9" 是一块"""
        if isinstance(place, int):
            return self._row(place)
        ends = [re.fullmatch(r"([A-Z]+)(\d+)", part) for part in place.split(":")]
        (left, top), (right, bottom) = [(column_number(end[1]), int(end[2])) for end in (ends[0], ends[-1])]
        block = tuple(self._row(row, left, right) for row in range(top, bottom + 1))
        return block if ":" in place else block[0][0]

    def iter_rows(self, min_row=1, values_only=False):
        for row in range(min_row, self.max_row + 1):
            cells = self._row(row)
            yield tuple(cell.value for cell in cells) if values_only else cells


def words_of(element):
    """一格字可能分成几段；rPh 是注音，不是正文"""
    parts = [element.find(f"{MAIN}t"), *(run.find(f"{MAIN}t") for run in element.findall(f"{MAIN}r"))]
    return "".join(part.text or "" for part in parts if part is not None)


def read_cell(element, shared, formats):
    number_format = formats[int(element.get("s", 0))] if formats else "General"
    kind, stored = element.get("t", "n"), element.find(f"{MAIN}v")
    if kind == "inlineStr":
        inline = element.find(f"{MAIN}is")
        return Cell(words_of(inline) if inline is not None else None, number_format)
    if stored is None or stored.text is None:
        return Cell(None, number_format)
    text = stored.text
    if kind == "s":
        return Cell(shared[int(text)], number_format)
    if kind == "b":
        return Cell(text == "1", number_format)
    if kind != "n":
        return Cell(text, number_format)
    number = float(text) if re.search(r"[.eE]", text) else int(text)
    if is_date_format(number_format):
        return Cell(DAY_ZERO + timedelta(days=number), number_format)
    return Cell(number, number_format)


def read_book(path):
    """一份 .xlsx 的全部工作表，按先后"""
    with zipfile.ZipFile(path) as package:
        def part(name):
            return ElementTree.fromstring(package.read(name))

        names = set(package.namelist())
        workbook = part("xl/workbook.xml")
        if (settings := workbook.find(f"{MAIN}workbookPr")) is not None and settings.get("date1904") in ("1", "true"):
            raise ValueError(f"{path}：日期从 1904 年算起，这里不认")
        shared = [words_of(item) for item in part("xl/sharedStrings.xml")] if "xl/sharedStrings.xml" in names else []
        formats = []
        if "xl/styles.xml" in names:
            styles = part("xl/styles.xml")
            own = {int(item.get("numFmtId")): item.get("formatCode") for item in styles.iter(f"{MAIN}numFmt")}
            used = styles.find(f"{MAIN}cellXfs")
            formats = [own.get(number) or BUILT_IN.get(number, "General") for number in (int(item.get("numFmtId", 0)) for item in used)]
        files = {item.get("Id"): item.get("Target") for item in part("xl/_rels/workbook.xml.rels")}
        sheets = []
        for item in workbook.find(f"{MAIN}sheets"):
            target = files[item.get(LINK)]
            root = part(target.lstrip("/") if target.startswith("/") else str(PurePosixPath("xl") / target))
            cells = {}
            for element in root.iter(f"{MAIN}c"):
                letters, row = re.fullmatch(r"([A-Z]+)(\d+)", element.get("r")).groups()
                cells[int(row), column_number(letters)] = read_cell(element, shared, formats)
            sheets.append(Sheet(item.get("name"), cells))
        return sheets
