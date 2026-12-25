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
        self.assertIn("超过最长干扰项 1.3 倍：1 题\n  q002（1.40 倍）", out)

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

    def test_unnamed_fifth_option(self):
        five = {**SAME, "E": "先开个会吧"}
        self.add("q001", "AB", five, "A、B 对，C 太晚，D 没用。", type="multi")
        self.add("q002", "AB", five, "A、B 对，C 太晚，D 没用。E 也要做，但不急。", type="multi")
        self.assertIn("解析没点名错误选项：1 题\n  q001（E）", self.run_lint()[1])

    def test_letters_that_are_not_options(self):
        for text in ("A 客户催得急", "A 类问题", "IPC-A-610", "FMEA", "Plan A1", "开发者 A 太急", "AOI 在 A 面",
                     "电流 2 A 不够", "「A quick update」更自然"):
            self.assertFalse(lint.named("A", text), text)
        for text in ("写 8D 报告", "D=2", "D5 对策", "3D 打印", "BCD 都不行"):
            self.assertFalse(lint.named("D", text), text)
        for text in ("回流到 245 °C", "85°C", "85℃", "代工厂 C"):
            self.assertFalse(lint.named("C", text), text)
        for text in ("A 太早", "A、C 都不行", "选A的人", "（A）", "A 类似 B", "A 客户催得急，A 太早",
                     "A 面对客户时没数据", "A——太早", "A we use 要改", "245 °C 没错，A 太早"):
            self.assertTrue(lint.named("A", text), text)

    def test_ratio_multi(self):
        ten = {k: "一" * 10 for k in "BCD"}
        self.add("q001", "AB", {**ten, "A": "一" * 14}, "C 太晚，D 没用。", type="multi")
        self.add("q002", "AB", {**ten, "A": "一" * 13}, "C 太晚，D 没用。", type="multi")
        code, out = self.run_lint("--strict")
        self.assertEqual(code, 1)
        self.assertIn("1.3 倍：1 题\n  q001（1.40 倍）", out)
        self.assertIn("正确项是最长选项：0 / 0 题", out)  # 最长比例只看单选

    def test_leak_words(self):
        for i in range(11):  # 错误项 11 次、正确项 0 次；正确项 11 次、错误项 0 次
            self.add(f"q{i:03}", options={**SAME, "A": "免得停线吧", "B": "书面确认"})
        code, out = self.run_lint()
        self.assertIn("【提醒】可能露馅的词：2 个", out)
        self.assertIn("免得 / 省得 / 以免：错误项 11，正确项 0，错误项在 q000A、q001A", out)
        self.assertIn("书面：错误项 0，正确项 11，正确项在 q000B", out)
        self.assertNotIn("露馅", out.split("可能露馅的词")[0])
        self.assertEqual(code, 0, out)

    def test_leak_words_never_fail_strict(self):
        for i in range(12):
            k, x = "ABCD"[i % 4], "ABCD"[(i + 1) % 4]
            self.add(f"q{i:03}", k, {**{o: "五个字选项" for o in "ABCD"}, x: "免得停线吧", k: "四个字的"}, "A、B、C、D 都说了。")
        code, out = self.run_lint("--strict")
        self.assertIn("免得 / 省得 / 以免：错误项 12，正确项 0", out)
        self.assertEqual(code, 0, out)
        self.assertIn("题库体检通过", out)

    def test_leak_words_not_reported(self):
        for i in range(10):  # 错误项占四分之三，10 : 0 有 5.6% 的可能是碰巧，不报
            self.add(f"q{i:03}", options={**SAME, "A": "免得停线吧", "B": "先查数据"})
        for i in range(10, 20):  # 错误项 30 次、正确项 10 次，出现率一样
            self.add(f"q{i:03}", options={k: "直接停线查" for k in "ABCD"})
        self.assertIn("可能露馅的词：0 个", self.run_lint()[1])

    def test_leak_words_rate_boundary(self):
        # 20 题：错误选项 60 个、正确选项 20 个。「口头」错误项 27 次（45%）、正确项 3 次（15%），正好 3 倍，报
        for i in range(20):
            opts = {**SAME, "B": "口头说一声" if i < 3 else "先查数据", "A": "口头说一声"}
            if i < 7:
                opts["C"] = "口头说一声"
            self.add(f"q{i:03}", options=opts)
        self.assertIn("口头：错误项 27，正确项 3，", self.run_lint()[1])
        self.add("q019", options={**SAME, "B": "先查数据"})  # 少 1 次，不到 3 倍，不报
        self.assertNotIn("口头：", self.run_lint()[1])

    def test_chance(self):
        self.assertAlmostEqual(lint.chance(5, 5, 0.5), 1 / 32)
        self.assertAlmostEqual(lint.chance(0, 7, 0.3), 1)

    def test_leak_words_long_list_and_picked_ids(self):
        for i in range(12):
            self.add(f"q{i:03}", options={**SAME, "A": "免得停线吧", "B": "先查数据"})
        self.add("q100", options={**SAME, "B": "先查数据"})
        self.assertIn("q009A 等 12 处\n", self.run_lint()[1])
        _, out = self.run_lint("q011")  # 只看 1 题：次数仍按全库
        self.assertIn("免得 / 省得 / 以免：错误项 12，正确项 0，错误项在 q011A\n", out)
        self.assertIn("可能露馅的词：0 个", self.run_lint("q100")[1])

    def test_leak_word_patterns(self):
        pats = dict(lint.WORDS)
        self.assertEqual(len(pats), len(lint.WORDS))  # 没有重名
        for name, yes, no in (
            ("，等…… / 等……再", "先不动，等客户来", "压力分三等，等级另定"),
            ("，等…… / 等……再", "两个口径等大家看到数据再定", "先烘烤，等离子清洗后重测"),
            ("……后再 / 时再", "口径一致以后，再补交", "先扫码后放产品"),
            ("……后再 / 时再", "到时候再定", "查清后通知"),
            ("不用 / 不必 / 没必要", "检查表不用重过", "不用气的工作照做"),
            ("先不 / 暂时", "先不回应", "先不良品隔离"),
            ("肯定 / 保证 / 绝对", "保证不再发生", "目标统一定成 99%，提交保证书"),
            ("……后再 / 时再", "修好了再发", "两周后再次出现，之后再现"),
            ("再决定 / 再说", "看情况再说", "当面再说明一遍"),
            ("肯定 / 保证 / 绝对", "一定没问题", "不一定认，留一定数量"),
            ("事后 / 随后补 / 补办", "随后再补一份说明", "随后通知客户"),
        ):
            self.assertRegex(yes, pats[name])
            self.assertNotRegex(no, pats[name])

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
        (self.dir / "q004.yml").write_text(  # answer 里写成了键值对
            "type: single\noptions: {A: x, B: y, C: z}\nanswer:\n- A: 停线\n", encoding="utf-8")
        (self.dir / "q005.yml").write_bytes("题干：你好".encode("gbk"))
        (self.dir / "q006.yml").write_text("when: 2026-13-45\n", encoding="utf-8")
        (self.dir / "q007.yml").write_text("", encoding="utf-8")
        code, out = self.run_lint()
        self.assertEqual(code, 0)
        self.assertIn("体检 0 题", out)
        self.assertIn("没体检：q002、q003、q004、q005、q006、q007", out)
        self.assertEqual(self.run_lint("--strict")[0], 1)


if __name__ == "__main__":
    unittest.main()
