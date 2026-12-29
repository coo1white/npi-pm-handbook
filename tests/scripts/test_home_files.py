"""首页的数从 Excel 里读：读得对不对，改了一处查不查得出来。运行：python -m unittest discover -s tests/scripts"""
import json
import pathlib
import subprocess
import sys
import tempfile
import unittest
import zipfile
from datetime import datetime

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from xlsx_reader import is_date_format, read_book  # noqa: E402

FILES = ROOT / "web/src/home/files.json"
NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
BOOK = {
    "xl/workbook.xml": f'<workbook {NS}><sheets><sheet name="甲" sheetId="1" r:id="rId9"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels": '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="x" Target="worksheets/sheet7.xml"/></Relationships>',
    "xl/sharedStrings.xml": f"<sst {NS}><si><t>一</t></si><si><r><t>两</t></r><r><t xml:space=\"preserve\"> 段</t></r><rPh sb=\"0\" eb=\"1\"><t>注音</t></rPh></si></sst>",
    "xl/styles.xml": f'<styleSheet {NS}><numFmts><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/><numFmt numFmtId="165" formatCode="0&quot; days&quot;"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="164"/><xf numFmtId="10"/><xf numFmtId="165"/></cellXfs></styleSheet>',
    "xl/worksheets/sheet7.xml": f'<worksheet {NS}><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row>'
                                '<row r="2"><c r="A2" s="1"><v>46450</v></c><c r="B2" s="2"><v>0.986</v></c><c r="C2" s="3"><v>3</v></c><c r="D2" t="str"><f>1</f><v>算出来的字</v></c></row>'
                                '<row r="4"><c r="AA4" s="1"/></row></sheetData></worksheet>',
}


class Reader(unittest.TestCase):
    def book(self, **changed):
        with tempfile.TemporaryDirectory() as folder:
            path = pathlib.Path(folder) / "a.xlsx"
            with zipfile.ZipFile(path, "w") as package:
                for name, text in {**BOOK, **changed}.items():
                    package.writestr(name, text)
            return read_book(path)

    def test_values(self):
        sheet, = self.book()
        self.assertEqual(sheet.title, "甲")
        self.assertEqual([sheet[place].value for place in ("A1", "B1", "A2", "B2", "C2", "D2", "Z9")],
                         ["一", "两 段", datetime(2027, 3, 4), .986, 3, "算出来的字", None])
        self.assertIn("%", sheet["B2"].number_format)
        self.assertEqual((sheet.max_row, sheet.max_column), (4, 27))
        self.assertEqual([[cell.value for cell in row] for row in sheet["B1:C2"]], [["两 段", None], [.986, 3]])
        self.assertEqual(len(next(sheet.iter_rows(min_row=3, values_only=True))), 27)

    def test_date_formats(self):
        for text in ("yyyy-mm-dd", "m/d", "h:mm", '"到"d'):
            self.assertTrue(is_date_format(text), text)
        for text in ("General", "0.0%", '0" days"', "[Red]0.0", r"0\d"):
            self.assertFalse(is_date_format(text), text)

    def test_other_calendar_stops(self):
        with self.assertRaisesRegex(ValueError, "1904"):
            self.book(**{"xl/workbook.xml": BOOK["xl/workbook.xml"].replace("<sheets>", '<workbookPr date1904="1"/><sheets>')})


class Check(unittest.TestCase):
    def run_check(self, change=lambda data: None):
        data = json.loads(FILES.read_text(encoding="utf-8"))
        change(data)
        with tempfile.TemporaryDirectory() as folder:
            path = pathlib.Path(folder) / "files.json"
            path.write_text(json.dumps(data), encoding="utf-8")
            done = subprocess.run([sys.executable, str(ROOT / "scripts/home_files.py"), "--check", str(path)], capture_output=True, text=True, encoding="utf-8")
        return done.returncode, done.stdout

    def test_same_as_excel(self):
        self.assertEqual(self.run_check()[0], 0)

    def test_a_changed_figure_is_found(self):
        def change(data):
            data["zh"]["line"]["rows"][0]["value"] = "999"
            data["en"]["tracker"]["rows"].pop()
        code, out = self.run_check(change)
        self.assertEqual(code, 1)
        self.assertIn("zh.line.rows[0].value：文件里是 '999'", out)
        self.assertIn("en.tracker.rows", out)


if __name__ == "__main__":
    unittest.main()
