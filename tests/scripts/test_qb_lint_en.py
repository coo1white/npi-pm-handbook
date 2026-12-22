"""scripts/qb/lint.py --lang en 的自测：用假题目，看英文译文的每种问题抓不抓得出来。中文部分的自测在 tests/scripts/test_qb_lint.py。

在仓库根目录跑：python -m unittest discover -s tests/scripts
"""
import contextlib
import io
import pathlib
import sys
import tempfile
import unittest

import yaml

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts" / "qb"))
import lint  # noqa: E402

SAME = {"A": "Stop the line first", "B": "Look at the data", "C": "Ask the customer", "D": "Change the reel"}


class EnglishLint(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.zh, self.en = pathlib.Path(tmp.name, "zh"), pathlib.Path(tmp.name, "en")
        self.zh.mkdir()
        self.en.mkdir()

    def add(self, qid, answer="B", options=None, explanation="A is too early, C is too late, D does nothing.",
            stem="What do you do?", zh_stem="怎么做？"):
        kind = "multi" if len(answer) > 1 else "single"
        # 中文选项全一样长、解析全点名：报出来的问题只能来自英文
        self.write(self.zh, qid, {"type": kind, "stem": zh_stem, "answer": list(answer),
                                  "options": {k: "一样长" for k in "ABCD"}, "explanation": "A、B、C、D"})
        self.write(self.en, qid, {"id": qid, "source_answer": list(answer), "stem": stem,
                                  "options": options or SAME, "explanation": explanation})

    def write(self, folder, qid, q):
        (folder / f"{qid}.yml").write_text(yaml.safe_dump(q, allow_unicode=True), encoding="utf-8")

    def run_lint(self, *argv, lang="en"):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = lint.main(["--lang", lang, *argv], self.zh, self.en)
        return code, out.getvalue()

    def words(self, text):
        return [tip for pat, tip in lint.EN_WORDS if pat.search(text)]

    def test_good_question_passes(self):
        self.add("q001")
        self.add("q002", "AB", stem="Which two? (choose 2)", explanation="C is too late. D does nothing.")
        code, out = self.run_lint("--strict")
        self.assertEqual(code, 0, out)

    def test_reads_translation_and_only_warns(self):
        self.add("q001", options={**SAME, "B": "Look at the data from the last three builds first"}, explanation="B is right.")
        code, out = self.run_lint()
        self.assertEqual(code, 0)
        self.assertIn("1.3 倍：1 题\n  q001（2.58 倍）", out)
        self.assertIn("解析没点名错误选项：1 题\n  q001（A C D）", out)
        self.assertEqual(self.run_lint("--strict")[0], 1)
        self.assertEqual(self.run_lint("--strict", lang="zh")[0], 0)  # 中文没问题

    def test_position(self):
        for i in range(12):
            self.add(f"q{i:03}")
        self.assertIn("【不达标】正确答案位置：A 0（0%），B 12（100%）", self.run_lint()[1])

    def test_option_a_or_article(self):
        for text in ("A shuts the gate.", "B is right. A is wrong because", "In A, the subject", "A: too early", "A and C are materials",
                     "Even if A is true", "the same as A.", "(A) is late", "The sign-off in A is needed", "A only\nhelps once"):
            self.assertTrue(lint.named_en("A", text), text)
        for text in ("A delay of 2 weeks", "A process that is too heavy", "A serious defect", "IPC-A-610", "all class A issues",
                     "Customer A is waiting", "Look at a unit", "QA is late"):
            self.assertFalse(lint.named_en("A", text), text)
        self.assertTrue(lint.named_en("D", "B, C and D are all late"))
        self.assertTrue(lint.named_en("E", "D is late. E only finds the cause."))
        self.assertFalse(lint.named_en("E", "Use type E fixtures"))
        for text in ("an 8D report", "D=2", "Supplier D is late"):
            self.assertFalse(lint.named_en("D", text), text)

    def test_choose_n(self):
        self.add("q001", "AB", stem="Which are right?", zh_stem="哪些对？（选 2 个）", explanation="C and D")
        self.add("q002", "AB", stem="Which are right? (choose three)", explanation="C and D")
        self.add("q003", "AB", stem="Which are right?", zh_stem="（多选）哪些对？", explanation="C and D")
        self.add("q004", "AB", stem="Which are right? (Choose two)", explanation="C and D")
        _, out = self.run_lint()
        self.assertIn("choose N：3 题", out)
        self.assertIn("q001：没写；应为 choose 2", out)
        self.assertIn("q002：写的是 3；应为 choose 2", out)
        self.assertIn("q003：中文题干也没写", out)

    def test_words(self):
        for bad in ("the action，then", "“quoted”", "wait —— then", "the behaviour", "an organisation", "analysed", "was cancelled", "to fulfil it",
                    "50 millimetres", "CPK of 1.33", "done criteria", "the reviewer agent", "a canary release", "the line manager",
                    "GRR is 12%", "commit hash", "3600 seconds", "12000 units"):
            self.assertEqual(len(self.words(bad)), 1, bad)
        for good in ("Cpk of 1.33", "completion criteria", "the production line manager", "analyses", "fulfilled", "characteristic", "four hours",
                     "12,000 units", "in 2026", "ISO 13849", "IPC-7711/7721", "GR&R", "5 − 3 ≈ 2", "emphasis", "size", "raised"):
            self.assertEqual(self.words(good), [], good)

    def test_words_cover_open_questions_and_line_breaks(self):
        self.write(self.zh, "q001", {"type": "open", "stem": "讲一次"})
        (self.en / "q001.yml").write_text("id: q001\nsource_sha: 012345678901\nstem: Tell me.\nreference: >-\n  Say what the done\n  criteria are.\n",
                                          encoding="utf-8")
        _, out = self.run_lint()
        self.assertIn("用词要改：1 处\n  q001：done criteria → completion criteria", out)

    def test_bad_input(self):
        self.add("q001")
        self.assertEqual(self.run_lint("q999")[0], 2)
        self.assertEqual(self.run_lint(lang="fr")[0], 2)
        (self.en / "q002.yml").write_text("id: q002\nstem: No source\n", encoding="utf-8")
        self.assertIn("没体检：q002", self.run_lint()[1])


if __name__ == "__main__":
    unittest.main()
