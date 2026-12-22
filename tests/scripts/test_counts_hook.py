"""scripts/counts_hook.py 的测试：数得对；数不准的几种情况都要报错，不能悄悄填一个数。

用法：python -m unittest discover -s tests/scripts     # 要装 requirements.txt，不需要先建站
"""
import pathlib
import re
import sys
import tempfile
import unittest
from types import SimpleNamespace as Obj
from unittest import mock

from mkdocs.exceptions import PluginError

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
import counts_hook as hook  # noqa: E402

SITE = ["index.md", "hardware/tutorial/index.md", "hardware/tutorial/01-a.md", "hardware/tutorial/02-b.md",
        "software/tutorial/01-a.md", "core/how-to/index.md", "core/how-to/a.md", "hardware/how-to/b.md",
        "software/how-to/c.md", "software/how-to/index.md", "software/reference/d.md"]


class Counts(unittest.TestCase):
    def fill(self, text, site=SITE, nav=None, docs="docs"):
        page = lambda uri: Obj(file=Obj(src_uri=uri))  # noqa: E731
        files = Obj(documentation_pages=lambda: [Obj(src_uri=u) for u in site])
        hook.on_nav(Obj(pages=[page(u) for u in (site if nav is None else nav)]), None, files)
        return hook.on_page_markdown(text, page("index.md"), Obj(docs_dir=str(ROOT / docs)), files)

    def bad(self, text, expect, **kw):
        with self.assertRaisesRegex(PluginError, expect):
            self.fill(text, **kw)

    def test_pages(self):
        self.assertEqual(self.fill("{{ count.hardware_steps }} {{count.software_steps}} {{ count.how_to }}"), "2 1 3")

    def test_other_braces_are_left_alone(self):
        self.assertEqual(self.fill("`${{ secrets.X }}` {{ x }}"), "`${{ secrets.X }}` {{ x }}")

    def test_refuses_to_guess(self):
        self.bad("{{ count.howto }}", "没有这个名字")
        self.bad("{{ count.how_to }}", "数出来是 0", site=["index.md"])
        self.bad("{{ count.hardware_steps }}", "不是从 01 连续", site=["hardware/tutorial/01-a.md", "hardware/tutorial/03-c.md"])
        self.bad("{{ count.how_to }}", "core/how-to/a.md", nav=[u for u in SITE if u != "core/how-to/a.md"])

    def test_questions_and_cards(self):
        # 换一种数法核对：题目数文件，卡片数卡组里不是注释的行
        lines = [line for deck in (ROOT / "docs/practice/decks").glob("*.tsv") if deck.stem != "question-bank"
                 for line in deck.read_text(encoding="utf-8").splitlines() if line.strip() and not line.startswith("#")]
        self.assertEqual(self.fill("{{ count.questions }} {{ count.cards }}"),
                         f"{len(list((ROOT / 'questions').glob('*.yml')))} {len(lines)}")

    def test_english_site_counts_only_what_is_translated(self):
        lines = [line for deck in (ROOT / "i18n/en/practice/decks").glob("*.tsv")
                 for line in deck.read_text(encoding="utf-8").splitlines() if line.strip() and not line.startswith("#")]
        shown, total = self.fill("{{ count.questions }} {{ count.cards }}", docs="i18n/en").split()
        self.assertEqual(int(total), len(lines))
        # 原文大改、译文还没跟上的题会先撤下，所以可以比译文文件少
        self.assertTrue(0 < int(shown) <= len(list((ROOT / "i18n/en/questions").glob("*.yml"))))

    def test_broken_questions(self):
        with mock.patch.object(hook.build, "load", return_value=([{}], ["q001: 错"])):
            self.bad("{{ count.questions }}", "题库有错")

    def test_unregistered_deck(self):
        with tempfile.TemporaryDirectory() as tmp:
            decks = pathlib.Path(tmp) / "practice" / "decks"
            decks.mkdir(parents=True)
            for name in [*hook.build.DECKS, "question-bank", "new"]:
                (decks / f"{name}.tsv").write_text("正\t反\t标签\n", encoding="utf-8")
            with mock.patch.object(hook.build, "DOCS", pathlib.Path(tmp)):
                self.bad("{{ count.cards }}", "对不上：new")
                (decks / "new.tsv").unlink()
                self.assertEqual(self.fill("{{ count.cards }}"), str(len(hook.build.DECKS)))

    def test_home_has_no_handwritten_numbers(self):
        # 合并旧分支时最容易把手写的数字带回来
        stats = re.findall(r"<div><b>(.*?)</b><span>", (ROOT / "docs/index.md").read_text(encoding="utf-8"))
        self.assertTrue(stats)
        for number in stats:
            self.assertRegex(number, r"^\{\{ count\.\w+ \}\}$")


if __name__ == "__main__":
    unittest.main()
