"""英文题目和自测卡的校验。在临时目录里搭一个小仓库，照 CI 的样子跑脚本，看退出码、报告和生成物。

在仓库根目录跑：python -m unittest discover -s tests/scripts
"""
import csv
import html
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

REPO = pathlib.Path(__file__).resolve().parents[2]
Q = "questions/q001.yml"
EQ = "i18n/en/questions/q001.yml"
DECK = "docs/practice/decks/npi.tsv"
EDECK = "i18n/en/practice/decks/npi.tsv"
HEAD = "#separator:tab\n#html:true\n#tags column:3\n"
FILES = {
    "docs/a.md": "# 甲页\n",
    "docs/b.md": "# 乙页\n",
    "i18n/en/a.md": "---\nsource: a.md\n---\n\n# Page A\n",
    Q: "id: q001\ndim: npi\ntype: multi\ndifficulty: 基础\nlang: zh\nstem: 哪些对？（选 2 个）\noptions:\n  A: 甲\n  B: 乙\n  C: 丙\n  D: 丁\n"
       "answer:\n- A\n- C\nexplanation: 因为\nfollowup: 然后呢\npages:\n- a.md\n- b.md\nsource: handbook\nstatus: 已校验\n",
    "questions/q002.yml": "id: q002\ndim: comms\ntype: open\ndifficulty: 进阶\nlang: zh\nstem: 讲一次\nreference: 要点\n"
                          "followup: 然后呢\npages:\n- b.md\nsource: handbook\nstatus: 待校验\n",
    EQ: "id: q001\nstem: Which are right? (choose 2)\noptions:\n  A: First <b> & \"quoted\"\n  B: Second\n  C: Third\n  D: Fourth\n"
        "explanation: Because\nfollowup: And then?\n",
    DECK: HEAD + "一\t答一\tnpi\n二\t答二\tnpi\n三\t答三\tnpi\n",
    EDECK: HEAD + "One\tFirst\tnpi\nTwo\tSecond\tnpi\nThree\tThird\tnpi\n",
}


class EnglishQuiz(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = pathlib.Path(tmp.name)
        shutil.copytree(REPO / "scripts", self.root / "scripts", ignore=shutil.ignore_patterns("__pycache__"))
        for rel, text in FILES.items():
            (self.root / rel).parent.mkdir(parents=True, exist_ok=True)
            (self.root / rel).write_text(text, encoding="utf-8")
        self.stamp()

    def script(self, name, *args):
        r = subprocess.run([sys.executable, f"scripts/{name}", *args], cwd=self.root, capture_output=True, text=True, encoding="utf-8")
        self.assertNotIn("Traceback", r.stderr)
        return r.returncode, r.stdout + r.stderr

    def stamp(self):
        code, out = self.script("i18n_check.py", "--stamp", "i18n/en/a.md", EQ, EDECK)
        self.assertEqual(code, 0, out)

    def edit(self, rel, old, new):
        text = (self.root / rel).read_text(encoding="utf-8")
        self.assertIn(old, text)
        (self.root / rel).write_text(text.replace(old, new, 1), encoding="utf-8")

    def build(self, lang="en"):
        """构建成功时返回（报告，questions.json）。"""
        code, out = self.script("qb/build.py", "--lang", lang, "--out", "out")
        self.assertEqual(code, 0, out)
        return out, json.loads((self.root / "out/quiz/questions.json").read_text(encoding="utf-8"))

    def fails(self, message):
        code, out = self.script("qb/build.py")
        self.assertEqual(code, 1, out)
        self.assertIn(message, out)

    def ids(self, lang="en"):
        return {c["front"]: c["id"] for c in self.build(lang)[1]["cards"]}

    # ---------- 正常情况 ----------
    def test_metadata_from_source_text_from_translation(self):
        out, data = self.build()
        self.assertNotIn("过期", out)
        self.assertIn("1 / 2 题，1 题没翻译", out)
        q, = data["questions"]
        self.assertEqual((q["answer"], q["difficulty"], q["stem"]), (["A", "C"], "Basic", "Which are right? (choose 2)"))
        self.assertEqual(q["options"]["A"], 'First <b> & "quoted"')
        self.assertTrue(data["issue"].endswith("/issues/new?template=question-en.md&title="), data["issue"])  # 后面接题号
        self.assertEqual(data["pages"], {"a.md": "Page A"})  # b.md 没有英文页，不链
        self.assertEqual(list(self.ids().values()), list(self.ids("zh").values()))
        self.assertEqual(self.script("i18n_check.py")[0], 0)

    def all_page(self):
        self.build()
        return (self.root / "out/quiz/all.md").read_text(encoding="utf-8")

    def test_all_page_is_english(self):
        """跳转、目录、报错链接都要有英文的，而且链到英文模板和译文文件。"""
        md = self.all_page()
        self.assertIn("Jump to: [NPI and yield fundamentals](#npi) (1)\n", md)
        self.assertIn("## NPI and yield fundamentals { #npi }", md)
        self.assertIn('### q001 { #q001 data-toc-label="q001 Which are right? (choose 2)" }', md)
        self.assertIn("issues/new?template=question-en.md&title=q001)", md)
        self.assertIn("/blob/main/i18n/en/questions/q001.yml)", md)
        self.assertNotRegex(md, "[\u3000-\u9fff\uff00-\uffef]")
        self.assertTrue((REPO / ".github/ISSUE_TEMPLATE/question-en.md").is_file())

    def test_all_page_toc_label(self):
        for stem, want in [("(Choose 2) Which of the four build plans is right? (choose 2)", "Which of the four build…"),
                           ("tell me about the time you had to stop (choose 2)", "Tell me about the time…"),
                           ("GR&R is 35%. What now? (choose 2)", "GR&R is 35%. What now?…")]:
            with self.subTest(stem):
                self.edit(EQ, "stem: Which are right? (choose 2)", "stem: " + json.dumps(stem))
                self.assertIn(f'data-toc-label="q001 {want}"', self.all_page())
                self.edit(EQ, "stem: " + json.dumps(stem), "stem: Which are right? (choose 2)")

    def test_all_page_pending_note(self):
        md = self.all_page()  # AI 核对过不等于从业者看过，这句一直在
        self.assertIn('!!! warning "Not yet reviewed by people in the industry"', md)
        self.assertNotIn("Not yet verified", md)
        self.edit(Q, "status: 已校验", "status: 待校验")
        self.stamp()
        self.assertIn('Questions marked "Not yet verified" have not had this second check either.', self.all_page())

    def test_stamp_twice_changes_nothing(self):
        before = {p: p.read_bytes() for p in (self.root / "i18n").rglob("*.*")}
        self.stamp()
        self.assertEqual({p: p.read_bytes() for p in before}, before)

    def test_published_deck_has_no_source_lines(self):
        self.build()
        self.assertEqual((self.root / "out/practice/decks/npi.tsv").read_text(encoding="utf-8"), FILES[EDECK])

    def test_question_bank_for_anki(self):
        """像 Anki 那样读：题干以引号或 # 开头不丢，尖括号不当标签，栏目名是英文，标签两站一样。"""
        for stem in ('"Ready?" asks the customer (choose 2)', "#8 screw is missing (choose 2)", "CPK<PPK means? (choose 2)", "GR&R <10% (choose 2)"):
            with self.subTest(stem):
                self.edit(EQ, "stem: Which are right? (choose 2)", "stem: " + json.dumps(stem))
                self.build()
                text = (self.root / "out/practice/decks/question-bank.tsv").read_text(encoding="utf-8")
                self.edit(EQ, "stem: " + json.dumps(stem), "stem: Which are right? (choose 2)")
                rows = list(csv.reader([x for x in text.splitlines() if not x.startswith("#")], delimiter="\t"))
                (front, back, tags), = rows
                self.assertEqual(html.unescape(re.sub("<[a-zA-Z/!?].*", "", front)), stem)
                self.assertEqual(tags, "qb qb::npi qb::multi q001")
                self.assertTrue(back.startswith("<b>Answer: A, C</b><br>Because<br><br><b>Follow-up</b>: And then?"), back)

    def test_card_line_break_on_the_web(self):
        self.edit(EDECK, "First", "First<br>line")
        self.assertEqual(self.build()[1]["cards"][0]["back"], "First\nline")
        self.assertIn("First<br>line", (self.root / "out/practice/decks/npi.tsv").read_text(encoding="utf-8"))

    # ---------- 原文改过：只提醒，不挡中文合并 ----------
    def test_source_wording_changed_keeps_translation(self):
        self.edit(Q, "因为", "因为所以")
        out, data = self.build()
        self.assertIn("过期", out)
        self.assertEqual(len(data["questions"]), 1)
        self.assertEqual(self.script("i18n_check.py")[0], 0)

    def test_source_structure_changed_drops_translation(self):
        choice = FILES[Q][FILES[Q].index("type: multi"):FILES[Q].index("followup:")]  # 选择题改成开放题
        for old, new in [("- A\n- C", "- A\n- B"), ("  D: 丁\n", "  D: 丁\n  E: 戊\n"),
                         (choice, "type: open\ndifficulty: 基础\nlang: zh\nstem: 哪些对？\nreference: 要点\n")]:
            with self.subTest(new=new):
                text = (self.root / Q).read_text(encoding="utf-8")
                self.edit(Q, old, new)
                out, data = self.build()
                self.assertIn("先不放进英文站", out)
                self.assertEqual(data["questions"], [])
                (self.root / Q).write_text(text, encoding="utf-8")

    def test_source_deck_changed_never_moves_progress_to_another_card(self):
        want, rows = self.ids(), "一\t答一\tnpi\n二\t答二\tnpi\n三\t答三\tnpi\n"
        for name, new in [("调换", "二\t答二\tnpi\n一\t答一\tnpi\n三\t答三\tnpi\n"), ("删一张、末尾加一张", "二\t答二\tnpi\n三\t答三\tnpi\n四\t答四\tnpi\n"),
                          ("中间插一张", "一\t答一\tnpi\n四\t答四\tnpi\n二\t答二\tnpi\n三\t答三\tnpi\n"), ("删一张", "二\t答二\tnpi\n三\t答三\tnpi\n")]:
            with self.subTest(name):
                self.edit(DECK, rows, new)
                self.assertIn("过期", self.build()[0])
                self.assertEqual(self.ids(), want)
                self.edit(DECK, new, rows)

    # ---------- 译文写坏了：要失败 ----------
    def test_broken_question(self):
        for old, new, message in [
            ("stem: Which", "stem: a: Which", "YAML 解析失败"),
            ("followup: And then?\n", "", "缺 followup"),
            ("followup: And then?", "followup:", "followup 是空的"),
            ("followup: And then?", "followup: 然后呢", "followup 里还有中文"),
            ("  B: Second", "  B: No", "options.B 是空的或不是文字"),
            ("  B: Second\n", "", "选项是 A/C/D"),
            ("  D: Fourth\n", "  D: Fourth\n  E: Fifth\n", "选项是 A/B/C/D/E"),
            ("  C: Third\n", "  C: Third\n  C: Other\n", "「C」写了两次"),
            ("  A: First", "  B: First", "「B」写了两次"),
            ("explanation:", "answer: [A]\nexplanation:", "多了 answer"),
            ("choose 2", "choose three", "题干说选 3 个"),
            (" (choose 2)", "", "choose 2"),
            ("source_answer: [A, C]", "source_answer: [A, B]", "source_answer"),
            ("source_answer: [A, C]\n", "", "source_answer"),
            ("id: q001", "id: q002", "要和文件名"),
        ]:
            with self.subTest(new=new, old=old):
                text = (self.root / EQ).read_text(encoding="utf-8")
                self.edit(EQ, old, new)
                self.fails(message)
                (self.root / EQ).write_text(text, encoding="utf-8")

    def test_broken_deck(self):
        for old, new, message in [
            ("Two\tSecond\tnpi\n", "", "有 2 张卡"),
            ("Two\tSecond\tnpi", "Two\tSecond", "要有 3 列"),
            ("Two\t", "二\t", "还有中文"),
            ("#html:true", "#html:false", "要和原文一样"),
            ("#source_ids:", "#x:", "#source_ids:"),
            ("#source_ids:", "#source_ids:0", "和原文对不上"),
        ]:
            with self.subTest(new=new, old=old):
                text = (self.root / EDECK).read_text(encoding="utf-8")
                self.edit(EDECK, old, new)
                self.fails(message)
                (self.root / EDECK).write_text(text, encoding="utf-8")

    def test_card_anki_would_misread(self):
        for old, new, message in [("Second", '"Second" one', "英文引号"), ("Second", "CPK<PPK", "HTML"), ("Second", "A &lt; B", "HTML")]:
            with self.subTest(new):
                self.edit(EDECK, old, new)
                code, out = self.script("check_cards.py")
                self.assertEqual(code, 1)
                self.assertIn(message, out)
                self.edit(EDECK, new, old)

    def test_duplicate_card(self):
        self.edit(EDECK, "Two\t", "One\t")
        code, out = self.script("check_cards.py")
        self.assertEqual(code, 1)
        self.assertIn("行重复", out)

    def test_translation_without_source(self):
        for old, new in [(EQ, "i18n/en/questions/q009.yml"), (EDECK, "i18n/en/practice/decks/other.tsv")]:
            with self.subTest(new):
                (self.root / old).rename(self.root / new)
                self.fails("没有对应的")
                self.assertEqual(self.script("i18n_check.py")[0], 1)
                (self.root / new).rename(self.root / old)

    def test_missing_sha(self):
        for rel in (EQ, EDECK):
            with self.subTest(rel):
                self.edit(rel, "source_sha:", "x:")
                self.fails("source_sha")
                self.assertEqual(self.script("i18n_check.py")[0], 1)
                self.stamp() if rel == EDECK else self.edit(rel, "x:", "source_sha:")


if __name__ == "__main__":
    unittest.main()
