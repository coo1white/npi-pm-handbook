"""给看不见图、看不清表的读者留的东西，漏了构建不会失败，所以在这里查源文件：流程图有名字和说明，表头没有空格子。

用法：python -m unittest discover -s tests/scripts
"""
import pathlib
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[2]
PAGES = [p for d in ("docs", "i18n/en") for p in sorted((ROOT / d).rglob("*.md"))]
FENCE = re.compile(r"^( *)(`{3,}|~{3,})([^\n]*)\n(.*?)^\1\2[ \t]*$", re.M | re.S)


class Accessible(unittest.TestCase):
    def test_every_diagram_has_a_name_and_a_description(self):
        """accTitle、accDescr 是 mermaid 的写法，会画成图的名字和说明。这几个符号会让 mermaid 提前截断或画不出图。"""
        seen = 0
        for page in PAGES:
            for m in FENCE.finditer(page.read_text(encoding="utf-8")):
                if "mermaid" not in m[3]:
                    continue
                seen += 1
                for key in ("accTitle", "accDescr"):
                    with self.subTest(page=str(page.relative_to(ROOT)), key=key):
                        self.assertRegex(m[4], rf"(?m)^\s*{key}: [^;#{{}}\n]+$")
        self.assertGreater(seen, 0)

    def test_no_empty_table_header(self):
        for page in PAGES:
            text = FENCE.sub("", page.read_text(encoding="utf-8"))
            for m in re.finditer(r"^ *\|(.+)\|[ \t]*\n *\|[ :|-]+\|[ \t]*$", text, re.M):
                with self.subTest(page=str(page.relative_to(ROOT)), header=m[1]):
                    self.assertTrue(all(cell.strip() for cell in m[1].split("|")))


if __name__ == "__main__":
    unittest.main()
