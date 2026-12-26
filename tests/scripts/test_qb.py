"""scripts/qb/build.py 和 scripts/qb/generate.py 的测试。"""
import csv
import html
import json
import re

from sandbox import Sandbox

Q = """id: q001
dim: npi
type: single
difficulty: 基础
lang: zh
stem: 题干
options:
  A: 甲
  B: 乙
  C: 丙
answer: [C]
explanation: 要点
followup: 追问
standards: [8D]
pages:
  - a.md
source: community
status: 待校验
"""
MULTI = Q.replace("single", "multi").replace("题干", "题干（选 2 个）").replace("[C]", "[A, C]").replace("  C: 丙\n", "  C: 丙\n  D: 丁\n")
MULTI6 = MULTI.replace("  D: 丁\n", "  D: 丁\n  E: 戊\n  F: 己\n").replace("（选 2 个）", "（选 3 个）").replace("[A, C]", "[A, E, F]")
OPEN = Q[:Q.index("options:")].replace("single", "open") + "reference: 答案\n" + Q[Q.index("followup:"):]


class Base(Sandbox):
    base = {"docs/a.md": "# 标题\n", "README.md": "x", "docs/practice/decks/npi.tsv": "#separator:tab\n正\t反\ta\n"}

    def q(self, text, name="q001.yml"):
        return {f"questions/{name}": text}


class Build(Base):
    script = "qb/build.py"

    def good(self, *texts):
        for t in texts:
            self.ok(self.q(t), "题库检查通过：1 题")

    def wrong(self, text, *expect, count=1):
        self.bad(self.q(text), "questions/q001.yml: ", f"题库检查失败：{count} 处", *expect)

    def test_good(self):
        self.good(Q, MULTI, OPEN, Q.replace("\n", "\r\n"), "\ufeff" + Q, Q.replace("standards: [8D]\n", ""), MULTI.replace("选 2 个", "选两个"),
                  MULTI.replace("题干（选 2 个）", "从 20 台里挑选 3 个样品，看哪几项？（选 2 个）"), Q.replace("题干", "从 20 台里选 3 个样品，先看什么？"),
                  Q.replace("甲", '"8:30"'), Q.replace("  C: 丙", "  C: 丙\n  D: 丁"),
                  MULTI.replace("  D: 丁", "  D: 丁\n  E: 戊"), MULTI6, MULTI6.replace("要点", "选 A、E、F。"),
                  MULTI6.replace("[A, E, F]", "[A, B, C, D, F]").replace("选 3 个", "选五个"))

    def test_answer(self):
        self.wrong(Q.replace("[C]", "[D]"), "不在选项里")
        self.wrong(Q.replace("[C]", "[c]"), "不在选项里")
        self.wrong(Q.replace("[C]", "[A, B]"), "只能有 1 个")
        self.wrong(Q.replace("[C]", "C"), "answer", "列表")  # 做题页对它调 join，会整页出错
        self.wrong(MULTI.replace("[A, C]", "AC"), "answer", "列表")
        self.wrong(MULTI.replace("[A, C]", "[A, A]"), "answer", "重复")
        self.wrong(MULTI.replace("（选 2 个）", "").replace("[A, C]", "[A]"), "至少 2 个")
        self.wrong(MULTI.replace("选 2 个", "选 4 个").replace("[A, C]", "[A, B, C, D]"), "至少留 1 个错误选项")
        self.wrong(MULTI6.replace("  F: 己\n", ""), "不在选项里")
        self.wrong(MULTI.replace("[A, C]", "[C, A]"), "按字母顺序", "C、A")
        self.wrong(MULTI6.replace("选 3 个", "选六个"), "题干说选 六 个，answer 有 3 个")

    def test_explanation_names_the_answer(self):
        self.good(Q.replace("要点", "选 C，因为"), Q.replace("要点", "选 A 客户熟悉的做法"), MULTI.replace("要点", "选 A、C。"), Q.replace("要点", "A 太早了，选 C"))
        self.wrong(Q.replace("要点", "选 B，因为"), "解析开头写「选 B」，answer 是 C")
        self.wrong(MULTI.replace("要点", "选 A、B。"), "answer 是 A、C")
        self.wrong(MULTI.replace("要点", "选 A 与 B。"), "解析开头写「选 A 与 B」，answer 是 A、C")
        self.wrong(MULTI6.replace("要点", "选 A、E。"), "解析开头写「选 A、E」，answer 是 A、E、F")

    def test_pick_count(self):
        for s in ("选 3 个", "选3个", "选 ３ 个", "选三个", "选 3 项"):
            self.wrong(MULTI.replace("选 2 个", s), "answer 有 2 个")
        self.wrong(MULTI.replace("（选 2 个）", "(选 3 个)"), "answer 有 2 个")
        self.wrong(MULTI.replace("题干（选 2 个）", "挑选 2 个样品，看哪几项？（选 3 个）"), "answer 有 2 个")
        self.wrong(Q.replace("题干", "题干（选 2 个）"), "answer 有 1 个")

    def test_options(self):
        self.wrong(Q.replace("  C: 丙\n", "  C: 丙\n  D: 丁\n").replace("  A: 甲\n", ""), "从 A 开始")
        self.wrong(Q.replace("  C: 丙\n", "").replace("[C]", "[A]"), "3")
        self.wrong(Q.replace("  B: 乙\n  C: 丙\n", "  C: 丙\n  B: 乙\n"), "从 A 开始")
        self.wrong(Q.replace("  C: 丙\n", "  C: 丙\n  D: 丁\n  E: 戊\n"), "单选题要 3–4 个选项，现在有 5 个")
        self.wrong(MULTI.replace("  D: 丁\n", ""), "多选题要 4–6 个选项，现在有 3 个")
        self.wrong(MULTI6.replace("  F: 己\n", "  F: 己\n  G: 庚\n"), "现在有 7 个")
        self.wrong(MULTI6.replace("  D: 丁\n", ""), "从 A 开始", "A、B、C、E、F")
        self.wrong(Q.replace("乙", '" "'), "B", "空")
        self.wrong(Q.replace(" 乙", ""), "B", "空")
        self.wrong(Q.replace("乙", "甲"), "一样")
        for v in ("8:30", "1.50", "No", "2026-12-22", "0123"):  # YAML 会读成 510、1.5、False、日期、83
            self.wrong(Q.replace("乙", v), "B", "引号")
        self.wrong(Q.replace("  A: 甲\n  B: 乙\n  C: 丙\n", "  - 甲\n  - 乙\n  - 丙\n"), "options")
        self.wrong(Q.replace("  B: 乙", "  1: 乙"), "options")

    def test_duplicate_key(self):
        """YAML 里同一个键写两次，后面的会悄悄盖掉前面的。"""
        self.wrong(Q.replace("  C: 丙", "  B: 丙\n  C: 丁"), "「B」", "两次", "line 10")
        self.wrong(Q + "answer: [A]\n", "「answer」", "两次")

    def test_unknown_field(self):
        self.wrong(Q.replace("standards:", "standard:"), "standard")
        self.wrong(Q + "reference: x\n", "reference")
        self.wrong(OPEN + "explanation: x\n", "explanation")
        self.wrong(OPEN + "options: {A: x}\n", "options")

    def test_types(self):
        self.wrong(Q.replace("题干", "123"), "stem", "引号")
        self.wrong(Q.replace("dim: npi", "dim: [npi]"), "dim")
        self.wrong(Q.replace("追问", "{a: b}"), "followup")
        self.wrong(Q.replace("追问", '"  "'), "followup")
        self.wrong(Q.replace("要点", "2026-12-22"), "explanation", "引号")
        self.wrong(Q.replace("\n  - a.md", " a.md"), "pages", "列表")
        self.wrong(Q.replace("[8D]", "8D"), "standards", "列表")

    def test_enums_and_id(self):
        for old, new, field in (("npi", "xx", "dim"), ("single", "xx", "type"), ("基础", "xx", "difficulty"), ("lang: zh", "lang: xx", "lang"),
                                ("待校验", "xx", "status"), ("community", "xx", "source"), ("8D", "ISO 1", "standards"), ("q001", "q002", "文件名")):
            self.wrong(Q.replace(old, new), field)
        self.wrong(Q.replace("explanation: 要点\n", ""), "explanation")
        self.wrong(OPEN.replace("reference: 答案\n", ""), "reference")

    def test_pages(self):
        for p in ("nope.md", "../README.md", "/etc/hostname", "practice/decks/npi.tsv"):
            self.wrong(Q.replace("a.md", p), "pages", p)

    def test_files(self):
        self.wrong("", "空")
        self.wrong("# 只有注释\n", "空")
        self.wrong("- a\n", "键值对")
        self.wrong("id: q001\nstem: a: b\n", "YAML 解析失败", "line 2")
        self.wrong("id: q001\nstem: \x07\n", "YAML 解析失败")
        self.wrong(Q.encode("gbk"), "UTF-8")
        for name in ("q002.yaml", "q002.YML", "sub/q002.yml", "q002.yml.txt"):  # 不认的文件名以前直接当没看见
            self.bad({**self.q(Q), **self.q(Q.replace("q001", "q002"), name)}, f"questions/{name}: ")
        self.ok({**self.q(Q), "questions/.DS_Store": b"\x00"})
        self.bad({}, "没有题目")

    def test_same_stem_or_id(self):
        self.bad({**self.q(Q), **self.q(Q.replace("题干", " 题 干").replace("q001", "q002"), "q002.yml")}, "questions/q002.yml: 题干和 questions/q001.yml 重复")
        self.bad({**self.q(Q), **self.q(Q.replace("题干", "别的"), "q002.yml")}, "questions/q002.yml: id「q001」")

    def test_unregistered_deck(self):
        """卡组文件放进去了、DECKS 没登记：网站上不会出现，也没人知道。"""
        self.bad({**self.q(Q), "docs/practice/decks/new.tsv": "正\t反\ta\n"}, "docs/practice/decks/new.tsv: ", "DECKS")
        self.ok({**self.q(Q), "docs/practice/decks/question-bank.tsv": "正\t反\ta\n"})

    def test_out(self):
        self.run_script(self.q(MULTI))
        out = self.root / "out"
        self.assertEqual(self.again("--out", str(out))[0], 0)
        data = json.loads((out / "quiz/questions.json").read_text(encoding="utf-8"))
        self.assertEqual((data["questions"][0]["answer"], data["cards"][0]["front"], data["pages"]), (["A", "C"], "正", {"a.md": "标题"}))
        self.assertIn("**答案**：A、C", (out / "quiz/all.md").read_text(encoding="utf-8"))
        self.assertEqual(self.again("--out")[0], 2)

    def test_out_six_options(self):
        """E、F 在做题页的数据、全部题目页和 Anki 卡里都不能丢。"""
        md = self.page(MULTI6)
        out = self.root / "out"
        q, = json.loads((out / "quiz/questions.json").read_text(encoding="utf-8"))["questions"]
        self.assertEqual((list(q["options"]), q["answer"]), (list("ABCDEF"), ["A", "E", "F"]))
        self.assertIn("- **F.** 己\n", md)
        self.assertIn("**答案**：A、E、F", md)
        card = (out / "practice/decks/question-bank.tsv").read_text(encoding="utf-8").splitlines()[-1].split("\t")
        self.assertTrue(card[0].endswith("<br>D. 丁<br>E. 戊<br>F. 己"), card)
        self.assertTrue(card[1].startswith("<b>答案：A、E、F</b>"), card)

    def page(self, *texts):
        """生成的「全部题目」页；每个参数是一道题，题号依次是 q001、q002……"""
        out = self.root / "out"
        code, text = self.run_script({f"questions/q{n:03}.yml": t.replace("q001", f"q{n:03}") for n, t in enumerate(texts, 1)}, "--out", str(out))
        self.assertEqual(code, 0, text)
        return (out / "quiz/all.md").read_text(encoding="utf-8")

    def test_all_page_links(self):
        md = self.page(Q, MULTI.replace("dim: npi", "dim: software"))
        self.assertIn("跳到：[NPI 与良率基本功](#npi)（1） · [软件交付与 AI 协作](#software)（1）", md)
        self.assertIn("## 软件交付与 AI 协作 { #software }", md)
        for n in ("q001", "q002"):  # 链接里的题号要是这道题自己的
            part = md[md.index(f"### {n} {{ #{n} "):].split("\n### ")[0]
            self.assertIn(f"issues/new?template=question.md&title={n})", part)
            self.assertIn(f"blob/main/questions/{n}.yml)", part)

    def test_all_page_pending_note(self):
        self.assertIn("标着「待校验」的连这一步也还没做", self.page(Q))
        md = self.page(Q.replace("待校验", "AI 已核对"))
        self.assertIn(" · AI 已核对</small>", md)
        self.assertIn("标着「AI 已核对」的，维护者也没有逐题看过", md)
        self.assertNotIn("待校验", md)
        md = self.page(Q.replace("待校验", "已校验"))  # AI 核对过不等于从业者看过，这句一直在
        self.assertIn('!!! warning "还没有从业者看过"', md)
        self.assertNotIn("待校验", md)
        self.assertNotIn("AI 已核对", md)

    def test_all_page_toc_label(self):
        for stem, want in (("开放题：短题干", "短题干"), ("（多选）DFM 检讨时，先看哪几项？", "DFM 检讨时，先看哪几…"),
                           ("一二三四五六七八九十一二三四五", "一二三四五六七八九十…"),
                           ("'The customer asks for a schedule'", "The customer asks…"),
                           ("""'甲"乙 {#x} <b>&丙'""", "甲乙 #x ＜b＞&丙"),
                           ("GR&R 结果", "GR&R 结果"), ("良率 <90%，Cpk > 1", "良率 ＜90%，Cpk ＞ 1"), ("Supercalifragilisticexpialidocious", "Supercalifragilistic…")):
            self.assertIn(f'### q001 {{ #q001 data-toc-label="q001 {want}" }}\n', self.page(Q.replace("题干", stem, 1)))

    def anki(self, *swap):
        """像 Anki 那样读卡组：# 开头的行是注释，开头的英文引号表示「读到下一个引号为止」，内容当 HTML 显示。"""
        self.run_script(self.q(Q.replace(*swap)))
        out = self.root / "out"
        self.assertEqual(self.again("--out", str(out))[0], 0)
        lines = (out / "practice/decks/question-bank.tsv").read_text(encoding="utf-8").splitlines(keepends=True)
        rows = list(csv.reader([x for x in lines if not x.startswith("#")], delimiter="\t"))
        self.assertEqual([len(r) for r in rows], [3])
        return [html.unescape(re.sub(r"<[a-zA-Z/!?][^>]*>", lambda m: "\n" if m[0] == "<br>" else "", c)) for c in rows[0]]

    def test_anki_shows_what_was_written(self):
        for stem in ['"Ready?" 客户这样问', '"没有配对的引号', "#8 螺丝漏锁", "Cpk<Ppk 说明什么", "写成 &lt; 会怎样", "GR&R <10%", "a\tb"]:
            with self.subTest(stem):
                front = self.anki("stem: 题干", "stem: " + json.dumps(stem, ensure_ascii=False))[0]
                self.assertEqual(front.split("\n")[0], stem.replace("\t", " "))

    def test_anki_multiline(self):
        front = self.anki("stem: 题干", "stem: |\n  第一行\n  第二行")[0]
        self.assertEqual(front, "第一行\n第二行\n\n\nA. 甲\nB. 乙\nC. 丙")
        self.assertTrue(self.anki("explanation: 要点", 'explanation: "Cpk<Ppk\\r\\n下一行"')[1].startswith("答案：C\nCpk<Ppk\n下一行"))

    def test_card_line_break_on_the_web(self):
        """卡组里的 <br> 是换行。网页把卡片当纯文字显示，不换掉就会看到「<br>」四个字符。"""
        self.run_script({**self.q(Q), "docs/practice/decks/npi.tsv": "正\t一<br>二\ta\n"})
        self.again("--out", str(self.root / "out"))
        data = json.loads((self.root / "out/quiz/questions.json").read_text(encoding="utf-8"))
        self.assertEqual(data["cards"][0]["back"], "一\n二")

    def test_malformed_deck_names_the_line(self):
        self.run_script({**self.q(Q), "docs/practice/decks/npi.tsv": "#x\n正\t反\n"})
        with self.assertRaisesRegex(ValueError, r"npi\.tsv:2: "):
            self.again("--out", str(self.root / "out"))


class Generate(Base):
    script = "qb/generate.py"
    files = ("quiz/all.md", "quiz/questions.json", "practice/decks/question-bank.tsv")

    def exists(self):
        return [(self.root / "docs" / f).exists() for f in self.files]

    def test_generate_and_clean(self):
        self.ok(self.q(Q), "1 题")
        self.assertEqual(self.exists(), [True] * 3)
        code, _ = self.again()  # 自己上次生成的 question-bank.tsv 不能把自己绊倒
        self.assertEqual(code, 0)
        self.write({"docs/practice/decks/npi.tsv": "坏卡组\n"})
        self.assertEqual(self.again("--clean")[0], 0)  # 卡组坏了也能清理
        self.assertEqual(self.exists(), [False] * 3)
        self.assertTrue((self.root / "docs/practice/decks/npi.tsv").exists())

    def test_bad_question_writes_nothing(self):
        self.bad(self.q(Q.replace("[C]", "[D]")), "questions/q001.yml", "不在选项里")
        self.assertEqual(self.exists(), [False] * 3)
