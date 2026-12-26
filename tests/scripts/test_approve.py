"""web/read/approve.py：「AI 核对过」的标记只给核对过的那种语言，路径不对、题库页、没写对照了什么的都不收。"""
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "web/read"))
from approve import approve  # noqa: E402
from read import fingerprint  # noqa: E402

PAGE = "core/how-to/run-mil.md"


class Approve(unittest.TestCase):
    def setUp(self):
        self.review = {"pages": {}}

    def test_only_the_language_that_was_read(self):
        self.assertEqual(approve(self.review, ["zh"], "PMI", [PAGE], "2026-01-02"), [])
        self.assertEqual(self.review["pages"], {PAGE: {"status": "checked", "against": "PMI", "zh": {"date": "2026-01-02", "mark": fingerprint(ROOT / "docs" / PAGE)}}})

    def test_second_language_keeps_the_first(self):
        approve(self.review, ["zh"], "PMI", [PAGE], "2026-01-02")
        approve(self.review, ["en"], "PMI", [PAGE], "2026-01-03")
        self.assertEqual({k: self.review["pages"][PAGE][k]["date"] for k in ("zh", "en")}, {"zh": "2026-01-02", "en": "2026-01-03"})

    def test_refused(self):
        for page in ("./" + PAGE, "core/../" + PAGE, "nope.md", "../README.md", "quiz/index.md", "core/how-to"):
            self.assertTrue(approve(self.review, ["zh"], "PMI", [page], "2026-01-02"), page)
        self.assertTrue(approve(self.review, ["zh"], " ", [PAGE], "2026-01-02"))
        self.assertTrue(approve(self.review, ["fr"], "PMI", [PAGE], "2026-01-02"))


if __name__ == "__main__":
    unittest.main()
