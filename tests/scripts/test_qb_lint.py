"""lint.py 的自测：用假题目，看每种问题抓不抓得出来。只用标准库和 yaml。

用法：python -m unittest discover -s tests/scripts
"""
from __future__ import annotations

import contextlib
import io
import pathlib
import sys
import tempfile
import unittest

import yaml

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts" / "qb"))
import lint  # noqa: E402

SAME = {"A": "先停线再查", "B": "先查数据吧", "C": "先问客户吧", "D": "先换物料吧"}


class LintTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dir = pathlib.Path(tmp.name)

    def add(self, qid, answer="B", options=None, explanation="A 太早，C 太晚，D 没用。", type="single"):
        q = {"id": qid, "type": type, "options": options or SAME, "answer": list(answer), "explanation": explanation}
        (self.dir / f"{qid}.yml").write_text(yaml.safe_dump(q, allow_unicode=True), encoding="utf-8")

    def run_lint(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            code = lint.main(list(argv), self.dir)
        return code, out.getvalue() + err.getvalue()

    def good(self, i):
        """一道好题：答案轮流放，正确项比干扰项短一个字。"""
        k = "ABCD"[i % 4]
        self.add(f"q{i:03}", k, {**{x: "五个字选项" for x in "ABCD"}, k: "四个字的"},
                 "、".join(x for x in "ABCD" if x != k) + " 都不行。")

    def test_good_bank_passes(self):
        for i in range(12):
            self.good(i)
        code, out = self.run_lint("--strict")
        self.assertEqual(code, 0, out)
        self.assertIn("题库体检通过", out)

    def test_longest_share(self):
        for i in range(12):
            self.good(i)
        for i in range(12, 19):  # 7 / 19 > 三分之一，但都没到 1.3 倍
            k = "ABCD"[i % 4]
            self.add(f"q{i:03}", k, {**SAME, k: "先停线再查查"}, "A、B、C、D 都说了。")
        code, out = self.run_lint("--strict")
        self.assertEqual(code, 1)
        self.assertIn("正确项是最长选项：7 / 19 题", out)
        self.assertIn("体检失败：正确项最长。", out)

    def test_tie_counts_as_longest(self):
        self.add("q001", options=SAME)  # 四个选项一样长，也算「最长」
        self.add("q002", options={**SAME, "B": "先查数据"})
        _, out = self.run_lint()
        self.assertIn("正确项是最长选项：1 / 2 题", out)

    def test_ratio_boundary(self):
        ten = {k: "一" * 10 for k in "ACD"}
        self.add("q001", options={**ten, "B": "一" * 13})  # 正好 1.3 倍，不报
        self.add("q002", options={**ten, "B": "一" * 14})
        _, out = self.run_lint()
        self.assertIn("超过最长干扰项 1.3 倍：1 题\n  q002（1.4 倍）", out)

    def test_position(self):
        for i in range(12):
            self.add(f"q{i:03}", "B", {**SAME, "B": "先查数据"})
        code, out = self.run_lint("--strict")
        self.assertEqual(code, 1)
        self.assertIn("【不达标】正确答案位置：A 0（0%），B 12（100%）", out)

    def test_position_boundary(self):
        for i, k in enumerate("BBBBBBAAACCCDDD"):  # B 是 6 / 15，正好 40%，不报
            self.add(f"q{i:03}", k, {**SAME, k: "先查数据"}, "A、B、C、D 都说了。")
        self.assertIn("\n正确答案位置：A 3（20%），B 6（40%）", self.run_lint()[1])
        self.add("q015", "B", {**SAME, "B": "先查数据"})  # 7 / 16，超过 40%
        self.assertIn("【不达标】正确答案位置：A 3（19%），B 7（44%）", self.run_lint()[1])

    def test_position_not_judged_when_few(self):
        for i in range(11):
            self.add(f"q{i:03}", "B", {**SAME, "B": "先查数据"})
        code, out = self.run_lint("--strict")
        self.assertEqual(code, 0, out)

    def test_unnamed_single_and_multi(self):
        self.add("q001", explanation="A 太早，C 太晚。")
        self.add("q002", "AB", explanation="A、B 对，C 太晚。", type="multi")
        _, out = self.run_lint()
        self.assertIn("解析没点名错误选项：2 题\n  q001（D）、q002（D）", out)

    def test_letters_that_are_not_options(self):
        for text in ("A 客户催得急", "A 类问题", "IPC-A-610", "FMEA", "Plan A1"):
            self.assertFalse(lint.named("A", text), text)
        for text in ("写 8D 报告", "D=2", "D5 对策", "3D 打印"):
            self.assertFalse(lint.named("D", text), text)
        for text in ("A 太早", "A、C 都不行", "选A的人", "（A）", "A 类似 B", "A 客户催得急，A 太早"):
            self.assertTrue(lint.named("A", text), text)

    def test_default_only_warns(self):
        self.add("q001", options={**SAME, "B": "一" * 50}, explanation="B 对。")
        self.assertEqual(self.run_lint()[0], 0)
        self.assertEqual(self.run_lint("--strict")[0], 1)

    def test_pick_ids_and_unknown_id(self):
        self.add("q001", explanation="没有字母")
        self.add("q002", options={**SAME, "B": "先查数据"})
        self.assertEqual(self.run_lint("--strict", "q002")[0], 0)
        self.assertEqual(self.run_lint("--strict", "questions/q001.yml")[0], 1)
        self.assertEqual(self.run_lint("q999")[0], 2)
        self.assertEqual(self.run_lint("--stric")[0], 2)

    def test_open_ignored_and_broken_reported(self):
        (self.dir / "q001.yml").write_text("type: open\nstem: 开放题\n", encoding="utf-8")
        (self.dir / "q002.yml").write_text("type: [", encoding="utf-8")
        self.add("q003", "E")
        code, out = self.run_lint()
        self.assertEqual(code, 0)
        self.assertIn("体检 0 题", out)
        self.assertIn("没体检：q002、q003", out)
        self.assertEqual(self.run_lint("--strict")[0], 1)


if __name__ == "__main__":
    unittest.main()
