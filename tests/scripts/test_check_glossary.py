"""scripts/check_glossary.py 的测试。"""
import unittest

from sandbox import Sandbox

ZH, EN = "docs/core/reference/glossary.md", "i18n/en/core/reference/glossary.md"
HEAD = "# 术语\n\n| 英文缩写 | 英文全称 | 中文 | 一句话解释 | 分类 |\n|---|---|---|---|---|\n"
SPC = "| SPC | Statistical Process Control | 统计过程控制 | 看趋势 | 质量 |\n"
CR = "| Change request (CR) | — | 变更申请 | 一张纸 | 项目 |\n"


def row(term, full="—", zh="词", note="解释"):
    return f"| {term} | {full} | {zh} | {note} | 项目 |\n"


class Glossary(Sandbox):
    script = "check_glossary.py"
    base = {ZH: HEAD + SPC, EN: HEAD + SPC}

    def zh(self, *rows):
        return {ZH: HEAD + "".join(rows)}

    def test_good(self):
        for rows in ((SPC, CR), (row("CT", zh="节拍"), row("Takt time", zh="节拍")),   # 中文相同不算
                     (row("PCB / PCBA"), row("AC / EV"), row("Is / Is not")),
                     (row("Alpha"), row("Beta")),                                    # 全称都是「—」不算重复
                     (row("MES"), row("ME")), (row("CI/CD"), row("CI")), (row("PCB / PCBA", "Printed Circuit Board (Assembly)"), row("Assembly")),
                     (row("FAT"), row("FATP")), (row("CI", note="a \\| b"), row("CD", note="CI"))):
            self.ok(self.zh(*rows), "术语表检查通过")

    def test_duplicate(self):
        for a, b in ((SPC, SPC), (row("Merge queue", note="一种说法"), row("Merge queue", note="另一种说法")),
                     (row("Merge queue"), row("**merge-queue**")), (row("5 Why"), row("5-Why")), (row("AGENTS.md"), row("`AGENTS.md`")),
                     (CR, row("CR")), (row("CR"), CR), (CR, row("Change Request")), (row("Float / Slack"), row("Slack")),
                     (row("Slack / Float"), row("Float / Slack")), (SPC, row("Statistical process control")), (row("Statistical process control"), SPC),
                     (row("Golden sample"), row("Golden samples")), (SPC, row("[SPC](metrics.md)")), (SPC, row("ＳＰＣ")), (SPC, row("SPC\u200b")),
                     (row("Go/No-Go"), row("Go / No-Go")), (row("RTY", "Rolled Throughput Yield (multi-station FPY)"), row("Rolled throughput yield"))):
            self.bad(self.zh(a, row("Other"), b), f"{ZH}:7: ", "第 5 行", "同一个词", "1 处问题")

    def test_three_rows(self):
        self.bad(self.zh(SPC, SPC, SPC), f"{ZH}:6: ", f"{ZH}:7: ", "2 处问题")

    def test_two_tables(self):
        """表格拆成几段（比如按字母分）也要跨段查；表头不算词。"""
        self.bad({ZH: HEAD + SPC + "\n## 二\n\n" + HEAD + SPC}, "第 5 行", "1 处问题")
        self.ok({ZH: HEAD + SPC + "\n" + HEAD + CR}, "中文 2 条，英文 1 条")

    def test_english_page(self):
        self.bad({EN: HEAD + SPC + SPC}, f"{EN}:6: ")

    def test_nothing_to_check(self):
        """页面挪走、表格没了，不能当成通过。"""
        self.bad({ZH: "# 术语\n"}, "没找到术语表的表格")
        self.bad({ZH: HEAD}, "没找到术语表的表格")
        self.bad({EN: SPC.encode("gbk")}, EN, "UTF-8")
        code, out = self.run_script()
        self.assertEqual(code, 0, out)
        (self.root / EN).unlink()
        code, out = self.again()
        self.assertEqual(code, 1, out)
        self.assertIn(EN, out)


if __name__ == "__main__":
    unittest.main()
