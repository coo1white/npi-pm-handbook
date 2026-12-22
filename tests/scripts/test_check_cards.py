"""scripts/check_cards.py 的测试。"""
from sandbox import Sandbox

HEAD = "#separator:tab\n#html:true\n#tags column:3\n"


class Cards(Sandbox):
    script = "check_cards.py"

    def deck(self, text):
        return {"docs/practice/decks/npi.tsv": text}

    def test_good(self):
        for text in (HEAD + "正面\t背面\tnpi a\n", HEAD + "# 说明\n\n正面\t背面\ta", (HEAD + "正\t反\ta\n正2\t反\ta\n").replace("\n", "\r\n"),
                     HEAD + '说 "Ready?" 时\t<10%、GR&R<br>第二行\ta\n', HEAD + "GR&R; bias, AT&T;\t反\ta\n", HEAD + "CR 和 NCR 差在哪\t反\ta\nCR 和 ncr 差在哪\t反\ta\n", "#columns:正\t反\t标签\n" + "正\t反\ta\n"):
            self.ok(self.deck(text), "卡组检查通过")

    def test_bad_line(self):
        for line, expect in (("正面\t背面", "实际 2 列"), ("正面\t背面\ta\t", "实际 4 列"), ("正\t\t反\ta", "实际 4 列"), ("正面 背面 a", "实际 1 列"),
                             ("\t反\ta", "为空"), ("正\t \ta", "为空"), ("正\t\u200b\ta", "为空"), ("正\t<br>&nbsp;\ta", "为空"), ("正\t反\t", "缺标签"),
                             ("#8 螺丝用多大扭力\t看图纸\ta", "注释"),
                             ('"Ready?" 怎么答\t反\ta', "英文引号"), ('正\t"反\ta', "英文引号"), ("Cpk<Ppk 说明什么\t反\ta", "HTML"), ("正\t<b>反</b>\ta", "HTML"),
                             ("正\tA &lt; B\ta", "HTML")):
            self.bad(self.deck(HEAD + line + "\n"), "docs/practice/decks/npi.tsv:4: ", expect)

    def test_duplicate_front(self):
        self.bad(self.deck(HEAD + "正 面\t反\ta\n正  面 \t反\ta\n"), "npi.tsv:5: ", "重复", "第 4 行")

    def test_crlf_line_numbers(self):
        self.bad(self.deck((HEAD + "正\t反\n").replace("\n", "\r\n")), "npi.tsv:4: ")

    def test_file_problems(self):
        self.bad(self.deck(HEAD), "npi.tsv", "没有卡")
        self.bad(self.deck(""), "npi.tsv", "没有卡")
        self.bad(self.deck("\ufeff" + HEAD + "正\t反\ta\n"), "npi.tsv", "BOM")
        self.bad(self.deck("正\t反\ta\n".encode("gbk")), "npi.tsv", "UTF-8")
        self.bad({}, "没有找到卡组")
