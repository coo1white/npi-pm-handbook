"""scripts/audit.py 的测试。词都是编的，这个文件自己也要过脱敏审计。"""
import base64
import os
import pathlib
import re
import struct
import subprocess
import time
import urllib.parse
import zlib
from unittest import mock

from sandbox import REPO, Sandbox

SECRET = "zhongwen私有Corp"


def png(*chunks):
    """一张只有元数据的 PNG。"""
    body = b"".join(struct.pack(">I", len(d)) + kind + d + b"\0\0\0\0" for kind, d in chunks)
    return b"\x89PNG\r\n\x1a\n" + body + b"\0\0\0\0IEND\0\0\0\0"


def jpeg(*segments):
    """APPn / 注释段，后面跟一段像素数据。"""
    head = b"".join(b"\xff" + bytes([m]) + struct.pack(">H", len(d) + 2) + d for m, d in segments)
    return b"\xff\xd8" + head + b"\xff\xda\x00\x02 acme \xff\xd9"


class Audit(Sandbox):
    script = "audit.py"
    base = {"scripts/banned-words.txt": "# 词表，一行一个，说明里有逗号, 不算词\nacme\n虚构公司\nfoo bar\n3q\n", "README.md": "ok\n"}

    def each(self, texts, words="acme\n虚构公司\nfoo bar\n3q\n"):
        """每段文字放一个文件，一次跑完；每个文件都要在第 2 行报出来。"""
        texts = list(texts)
        code, out = self.run_script({"scripts/banned-words.txt": words, **{f"docs/{i}.md": f"x\n{t}\n" for i, t in enumerate(texts)}})
        self.assertEqual([t for i, t in enumerate(texts) if f"docs/{i}.md:2: " not in out], [], out)

    def test_clean(self):
        self.ok({"docs/a.md": "正常内容 acmeology placeme foo. bar 说明里有逗号 不算词 foobarista 13q 3 q 本 3qa\n"}, "0 命中")

    def test_variants(self):
        for text in ("Acme", "ACME", "acme1", "acme_x", "在acme上班", "ａｃｍｅ", "ＡＣＭＥ", "ac\u200bme", "ac\u00adme", "\ufeffacme", "a\u2060cme",
                     "acme™", "acme®", "虚构公司", "虚\u200b构公司", "Foo Bar", "foo  bar", "foo\u00a0bar", "foo\u3000bar", "foo-bar", "foo_bar", "foo.bar@example.com", "FooBar", "3Q"):
            self.bad({"docs/a.md": f"第一行\n{text}\n"}, "docs/a.md:2: ")

    def test_merge_conflict_markers(self):
        ours, base, mid, theirs = "<" * 7, "|" * 7, "=" * 7, ">" * 7  # 拼出来，这个文件自己不能有
        for path in ("docs/a.md", "questions/q001.yml", "docs/assets/x.js", ".github/workflows/ci.yml", "a.tsv", "docs/assets/vendor/x.js"):
            self.bad({path: f"一\n{ours} HEAD\n二\n{mid}\n三\n{theirs} 分支名\n"}, f"{path}:2: 合并冲突没解完")
        self.bad({"a.md": f"一\r\n{ours}\r\n二"}, "a.md:2: 合并冲突")    # 没有分支名、CRLF
        self.bad({"a.md": f"一\n二\n{theirs} x"}, "a.md:3: 合并冲突")      # 只删了一半
        self.bad({"a.md": f"一\n{base} 1a2b3c4\n二"}, "a.md:2: 合并冲突")   # diff3 样式多出来的那行
        self.ok({"a.md": f"标题\n{mid}\n\n{base}\n|---|\n\n> 引用\n\n{'>' * 6} 六层\n\n{ours}{ours} 长\n\n {ours} HEAD 举例\n\n```\ncat {ours} x\n```\n"})

    def test_word_broken_across_lines(self):
        self.bad({"docs/a.md": "一\n二 foo\nbar 三\n"}, "docs/a.md:2: ")

    def test_invisible_between_two_words(self):
        """零宽字符可能夹在词中间，也可能夹在两个词之间；从网页复制的文字里两种都有。"""
        self.each(t.replace("|", c) for c in "\u200b\u200c\u200d\u200e\u2060\u2066\ufeff\u00ad" for t in ("the|acme", "acme|line", "ac|me", "foo|bar", "the|foo bar"))

    def test_markup_inside_a_word(self):
        self.each(("**A**cme", "A**cm**e", "A<b>c</b>me", "ac<wbr>me", "<tspan x='1'>Ac</tspan><tspan>me</tspan>", "**foo** bar", "`foo` *bar*", "~~foo~~ bar",
                     "[foo](https://example.com/x) bar", "foo[^1] bar", "foo <b>bar</b>", "**虚构**公司", "[虚构](a.md)公司", "foo\\_bar",
                     "ac==me==", "==虚构==公司", "==foo== bar",
                     "> foo\n> bar", "# foo\n# bar", "// foo\n// bar"))

    def test_tags_that_start_a_new_line_or_cell(self):
        """换行、分格的标签两边不是同一个词；带空格的词写成两行，图里很常见，照样要报。"""
        self.each(("supplier<br>**foo** bar", "FAT<br/>**FOO** BAR", "<td>FAT</td><td>**foo** bar</td>", "Foo<br>Bar", "虚构<BR />公司"))
        self.bad({"docs/a.md": "foo<br\n>**foo**<td\n>**foo** bar"}, "docs/a.md:3: ")  # 标签里的换行还算行号
        self.ok({"docs/a.md": "<td>ac</td><td>me</td>\n\nac<br>me\n\n<li>ac</li><li>me</li>\n\n<h2>foo</h2><p>bar</p>\n"})

    def test_very_long_line(self):
        """一行里几十万个没关上的括号（压缩过的文件、坏掉的导出）：要在几秒内跑完，后面的词照样报。"""
        start = time.monotonic()
        self.each(mark * 50_000 + " acme" for mark in ("[^", "](", "](a(b", "][", "<a", "==", "==a", "== a"))
        self.each(["<" + "a" * 200_000 + " acme"])
        self.assertLess(time.monotonic() - start, 10)

    def test_encoded_text(self):
        """复制网址、导出 JSON、手写 HTML 时会带进来的编码写法。"""
        self.each(("foo&nbsp;bar", "ac&shy;me", "&#97;cme", "&#x865A;&#26500;公司", "https://example.com/?q=%E8%99%9A%E6%9E%84%E5%85%AC%E5%8F%B8",
                     "https://example.com/?u=https%3A%2F%2Facme.example", "https://example.com/foo%20bar", "https://example.com/?q=foo+bar",
                     '<a href="https://example.com/%E8%99%9A%E6%9E%84%E5%85%AC%E5%8F%B8">x</a>', '{"a": "\\u865a\\u6784\\u516c\\u53f8"}',
                     '"第一行\\nAcme"', '"a\\tacme"'))
        self.bad({"docs/a.md": "x\n%0A&#10;\\n <b\n> acme\n"}, "docs/a.md:3: ")  # 解码出来的换行不能算进行号
        for word, text in (("a&b", "A&amp;B"), ("a&b", "A & B"), ("o'zed", "O’Zed")):
            self.bad({"docs/a.md": text}, "docs/a.md:1: ", env={"AUDIT_EXTRA_WORDS": word})

    def test_copied_from_other_tools(self):
        """国内网站的 GBK 链接、套了两层的跳转链接、终端打印的中文文件名、邮件源码、网页源码里的注释。"""
        word = "虚构公司"
        octal = "".join(f"\\{b:o}" for b in word.encode())
        qp = "".join(f"={b:02X}" for b in word.encode())
        self.each((f"https://example.com/?q={urllib.parse.quote(word.encode('gbk'))}", f"https://example.com/?u={urllib.parse.quote(urllib.parse.quote(word))}",
                   f'modified: "docs/{octal}.md"', "".join(f"\\x{b:02x}" for b in word.encode()), qp, f"{qp[:12]}=\n{qp[12:]}", "\\u{865a}\\u{6784}公司",
                   "https://xn--" + word.encode("punycode").decode() + ".example", "ac<!-- -->me", "foo<!-- --> bar", "<!-- ac**me** -->", "<!-- [foo](a.md) bar -->", "x<!-- x -->ac**me**", "ac\ufe0fme", "ac\u034fme", "虚\u3164构公司",
                   "".join(chr(0x24D0 + ord(c) - 97) for c in "acme"), "".join(chr(0x1D400 + ord(c) - 97 + 26) for c in "acme")))

    def test_base64(self):
        """流程图软件的原文、在线画图的分享链接、嵌进网页的图、邮件正文：看着是乱码，解开就是原文。"""
        text = ("graph TD; A[来料] --> B[虚构公司]; " + "B --> C; " * 9).encode()
        deflate = zlib.compressobj(9, zlib.DEFLATED, -15)
        drawio = deflate.compress(urllib.parse.quote(text).encode()) + deflate.flush()
        mail = base64.encodebytes(text).decode().strip()
        self.assertIn("\n", mail)
        image = png((b"tEXt", b"Author\0Acme Line"), (b"IDAT", bytes(40)))
        self.each((base64.b64encode(text).decode(), "https://example.com/edit#pako:" + base64.urlsafe_b64encode(zlib.compress(text)).decode(),
                   f"<diagram>{base64.b64encode(drawio).decode()}</diagram>", mail, f"![](data:image/png;base64,{base64.b64encode(image).decode()})"))
        self.bad({"docs/a.eml": f"{mail}\n\nacme\n"}, f"docs/a.eml:{mail.count(chr(10)) + 3}: ")  # 解开之后行号不能错
        self.ok({"docs/a.md": "a" * 41 + "\n" + "docs/core/how-to/" * 5 + "\n" + base64.b64encode(bytes(range(256))).decode()})

    def test_pdf_and_word_processor_habits(self):
        """从 PDF 复制：行尾连字符断词、部首字形、连字、汉字间多出空格；自动更正把连字符换成长横。"""
        self.each(("ac-\nme", "虚构公⼠", "虚 构 公 司", "虚构\n公司", "虚构\n  公司", "ﬁzco", "foo–bar", "foo — bar", "foo\u2011bar", "4q 胶带", "4Q胶带"),
                  "acme\n虚构公司\n虚构公士\nfizco\nfoo bar\n4q胶带\n")

    def test_glued_names(self):
        """系统名、变量名、文件名常把公司名和别的词连着写，靠大小写分开。"""
        self.each(("AcmeMES", "ACMELine", "acmeLine", "mesAcme", "MESAcme"))
        self.bad({"docs/AcmeLine.png": b"\x89"}, "文件名")
        self.ok({"docs/a.md": "Acmeology ACMEOLOGY placeMe"})

    def test_two_word_entry_does_not_cross_blocks(self):
        self.ok({"docs/a.md": "一段结尾 foo\n\nbar 开头\n\n- foo\n- bar\n\n虚构\n\n公司\n"})

    def test_media_metadata(self):
        """图片里的字查不了，但作者、公司、标题、绘图软件存的原文这些元数据能查。"""
        exif = b"Exif\0\0II*\0\x08\0\0\0"
        for name, data in (("a.png", png((b"tEXt", b"Author\0Acme"))), ("b.png", png((b"zTXt", b"mxfile\0\0" + zlib.compress(b"%3Cb%3EAcme")))),
                           ("c.png", png((b"iTXt", b"XML:com.adobe.xmp\0\0\0\0\0" + "<dc:creator>虚构公司</dc:creator>".encode()))),
                           ("d.png", png((b"iTXt", b"Title\0\1\0\0\0" + zlib.compress("虚构公司".encode())))),
                           ("a.jpg", jpeg((0xE1, exif + b"Cam\0Acme\0"))), ("b.jpg", jpeg((0xE1, exif + "虚构公司".encode("utf-16-le")))),
                           ("c.JPEG", jpeg((0xE1, exif + b"\0" + "Acme".encode("utf-16-le")))), ("d.jpg", jpeg((0xE0, b"JFIF\0"), (0xFE, b"by acme"))),
                           ("a.webp", b"RIFF\0\0\0\0WEBPVP8 \3\0\0\0abc\0XMP \4\0\0\0acme"), ("a.mp4", b"\0\0\0\x20ftyp\xffauthor: Acme Line 3\0\xff")):
            self.bad({f"docs/{name}": data}, f"docs/{name}: 元数据里出现敏感词")
        # 像素数据和色彩配置文件不算；坏文件不能崩
        for name, data in (("a.png", png((b"IDAT", b"acme"), (b"zTXt", b"k\0\0bad"))), ("a.jpg", jpeg((0xE2, b"ICC_PROFILE\0 acme"))),
                           ("b.jpg", b"\xff\xd8\xff"), ("b.png", b"\x89PNG\r\n\x1a\n\0"), ("a.webp", b"RIFF\0\0\0\0WEBPXMP"), ("a.mp4", b"\xffacme\xff"), ("c.png", b"")):
            self.ok({f"docs/{name}": data}, "0 命中")

    def test_media_metadata_in_gbk(self):
        for name, data in (("a.png", png((b"tEXt", b"Author\0" + "虚构公司".encode("gbk")))), ("a.jpg", jpeg((0xFE, "虚构公司".encode("gbk"))))):
            self.bad({f"docs/{name}": data}, f"docs/{name}: 元数据里出现敏感词")

    def test_ascii_only_pdf(self):
        """有的 PDF 全是可打印字符，能当文本读，但字是压缩过的。"""
        self.bad({"docs/a.pdf": "%PDF-1.4\nstream\nGatU0;,<\n"}, "docs/a.pdf: 读不了")

    def test_big_file(self):
        """几 MB 的一行：不能卡住，也不能跳过。"""
        for filler in ("](", "[^", "<a ", "x- ", "虚 ", "%E8", "ab+/" * 3, "<!-- "):
            start = time.monotonic()
            self.bad({"docs/a.txt": filler * (300_000 // len(filler)) + "\n虚构公司"}, "docs/a.txt:2: ")
            self.assertLess(time.monotonic() - start, 10, filler)

    def test_every_text_file_is_scanned(self):
        for name in ("a.md", "docs/a.csv", "docs/a.yaml", "docs/a.html", "docs/assets/a.svg", "docs/assets/quiz.js", "mkdocs.yml", ".github/workflows/ci.yml", "docs/assets/vendor/README.md", "docs/x.json", "docs/A.MD",
                     "questions/q1.yaml", "questions/sub/q1.yml", "overrides/404.html", "project/a.yml", ".github/ISSUE_TEMPLATE/a.md",
                     "scripts/a.py", "tests/a.py", "i18n/en/a.txt", "LICENSE", "new-dir/a.md"):
            self.bad({name: "acme\n"}, f"{name}:1: ")

    def test_file_names(self):
        for name in ("docs/acme.md", "docs/assets/Acme-line.png", "docs/虚构公司/a.md", "docs/foo-bar.md"):
            self.bad({name: "x\n"}, "文件名")

    def test_symlink_target(self):
        """软链接存的是目标路径，git 照样公开出去。"""
        for target in ("/home/x/acme/notes", "../../acme"):
            self.run_script({"docs/a.md": "ok"})
            os.symlink(target, self.root / "docs" / "notes")
            code, out = self.again()
            self.assertEqual(code, 1, out)
            self.assertIn("docs/notes", out)

    def test_file_name_in_gbk(self):
        """Windows 压缩包里的中文文件名：认得出里面的词，但不能把字节打印出来。"""
        self.run_script()
        name = os.fsencode(self.root) + b"/" + "虚构公司".encode("gbk") + b".md"
        try:
            pathlib.Path(os.fsdecode(name)).write_text("ok")
        except OSError:
            self.skipTest("这个系统不让建这种文件名")
        code, out = self.again(env={"AUDIT_EXTRA_WORDS": "虚构公司"})
        self.assertEqual(code, 1, out)
        self.assertIn("***.md: 文件名不是 UTF-8", out)
        self.assertIn("***.md: 文件名里出现敏感词", out)
        self.assertNotRegex(out, r"[\ud800-\udfff]|\\udc")

    def test_binary_and_bad_encoding(self):
        self.ok({"docs/a.png": b"\x89PNG\r\n\x00\xff acme"}, "只查了文件名和元数据", "docs/a.png")
        for name, data in (("docs/a.md", "中文 虚构公司".encode("gbk")), ("docs/a.tsv", "acme".encode("utf-16")),
                           ("docs/b.md", "acme".encode("utf-16-le"))):
            self.bad({name: data}, f"{name}: ", "UTF-8")

    def test_third_party_and_tech_names(self):
        fruit = "app" + "le"  # 拆开写，这个文件自己也要过审计
        self.ok({"docs/assets/vendor/x.js": "acme", "docs/assets/x.css": f"font-family: -{fruit}-system", f"docs/{fruit}-touch-icon.png": b"\x89",
                 "scripts/banned-words.txt": f"acme\n{fruit}\n"})
        hashes = [f"sha{n}-" + ("Ab/acme+AcmeX3Q/" * 6)[:size] + "=" * pad for n, size, pad in ((256, 43, 1), (384, 64, 0), (512, 86, 2))]
        self.ok({"package-lock.json": "".join(f'"integrity": "{h}"\n' for h in hashes)})
        self.each(h + s for h in hashes for s in ("虚构公司", "/acme/notes", "acme"))  # 紧跟在哈希后面的词不能一起删掉
        for text in (fruit, f"-{fruit.title()}-System"):
            self.bad({"docs/a.md": text, "scripts/banned-words.txt": fruit}, f"「{fruit}」")

    def test_life_words_of_the_question_box(self):
        """问答框的词表里，life 那一栏可以有单独成一条的公开词；别的写法、别的栏、别的文件、私有词都照报。"""
        name = "web/src/config/scope-words.json"
        life = lambda x, work="客户": f'{{\n "work": {{"zh": ["{work}"]}},\n "life": {{"en": ["phone", {x}]}}\n}}\n'
        self.ok({name: life('"acme", "foo bar"')}, "0 命中")
        for x in ('"acme parts"', '"my acme"', '"Acme-1"', 'acme'):
            self.bad({name: life(x)}, f"{name}:3: ")
        self.bad({name: life('"x"', work="acme")}, f"{name}:2: ")
        for other in ("web/src/config/spoken.json", "docs/scope-words.json", "docs/a.md"):
            self.bad({other: life('"acme"')}, f"{other}:3: ")
        self.assertNotIn(SECRET.lower(), self.bad({name: life(f'"{SECRET}"')}, f"{name}:3: ", env={"AUDIT_EXTRA_WORDS": SECRET}).lower())

    def test_private_word_is_never_printed(self):
        """日志是公开的：命中私有词时，词本身、变体、带这个词的文件名都不能出现。"""
        files = {"docs/a.md": f"x\n{SECRET}\n", f"docs/{SECRET}.md": SECRET.upper(), f"docs/{SECRET}.docx": b"\xff"}
        for kw in ({"env": {"AUDIT_EXTRA_WORDS": SECRET}}, {"files": {**files, "private/banned-words.txt": SECRET}}):
            out = self.bad(kw.pop("files", files), "docs/a.md:2: 出现敏感词私有词表中的一项", **kw)
            self.assertNotIn(SECRET.lower(), out.lower())
            self.assertNotIn("私有corp", out.lower())
        self.assertNotIn(SECRET.lower(), self.ok(env={"AUDIT_EXTRA_WORDS": SECRET}).lower())

    def test_private_word_in_file_name_is_masked_whole(self):
        """换了写法的、长词里套短词的，文件名里都要整个打掉；打不干净就把那一段路径都盖住。"""
        env = {"AUDIT_EXTRA_WORDS": "hush, hush widgets, 某某厂"}
        for name in ("docs/hush-widgets/a.md", "docs/Hush_Widgets.png", "docs/HushMES.md", "docs/mesHush/a.md", "docs/%E6%9F%90%E6%9F%90%E5%8E%82.png", "docs/某某 厂.md", "docs/hush.docx"):
            out = self.bad({name: b"\xff"}, "docs/***", env=env)
            for leak in ("hush", "widgets", "某某", "%e6%9f%90"):
                self.assertNotIn(leak, out.lower())

    def test_unreadable_file(self):
        """没有权限读：给一句话，不能是带完整路径的堆栈。"""
        self.run_script({"docs/hushhush.md": "ok"})
        real = pathlib.Path.read_bytes
        def deny(path):
            if path.name == "hushhush.md":
                raise PermissionError(13, "Permission denied", str(path))
            return real(path)
        with mock.patch.object(pathlib.Path, "read_bytes", deny):
            code, out = self.again(env={"AUDIT_EXTRA_WORDS": "hushhush"})
        self.assertEqual(code, 1)
        self.assertIn("docs/***.md: 读不了", out)
        self.assertNotIn("hushhush", out)

    def test_crash_does_not_print_the_file(self):
        """没料到的错：说清哪个文件、第几行，不打印堆栈，后面的文件照查。"""
        self.run_script({"docs/hushhush.md": "ok", "docs/z.md": "acme"})
        real = pathlib.Path.read_bytes
        def crash(path):
            if path.name == "hushhush.md":
                raise RuntimeError("内容是 hushhush")
            return real(path)
        with mock.patch.object(pathlib.Path, "read_bytes", crash):
            code, out = self.again(env={"AUDIT_EXTRA_WORDS": "hushhush"})
        self.assertEqual(code, 1)
        self.assertRegex(out, r"docs/\*\*\*\.md: 没查完，脚本出错（RuntimeError，第 \d+ 行）")
        self.assertIn("docs/z.md:1: ", out)
        self.assertNotIn("hushhush", out)

    def test_crash_outside_files_does_not_print_words(self):
        self.run_script()
        with mock.patch.object(re, "escape", side_effect=RuntimeError("hushhush")):
            code, out = self.again(env={"AUDIT_EXTRA_WORDS": "hushhush"})
        self.assertEqual(code, 1)
        self.assertIn("没跑完", out)
        self.assertNotIn("hushhush", out)

    def test_long_suffix_is_masked(self):
        out = self.bad({"docs/hushhush.某地分公司": "x"}, "docs/***: ", env={"AUDIT_EXTRA_WORDS": "hushhush"})
        self.assertNotIn("某地", out)

    def test_script_does_not_contain_short_words(self):
        """脚本自己也在审计范围里：注释里举例用编的词，别写真公司名和「数字 + 字母」的短词。"""
        self.assertEqual(re.findall(r"(?i)(?<![a-z0-9])[1-9][a-z](?![a-z0-9])", (REPO / "scripts" / "audit.py").read_text(encoding="utf-8")), [])

    def test_private_word_in_public_list_file(self):
        out = self.bad({"scripts/banned-words.txt": "acme\n# 比如 hushhush\n"}, "scripts/banned-words.txt:2: ", env={"AUDIT_EXTRA_WORDS": "hushhush"})
        self.assertNotIn("hushhush", out)

    def test_private_list_formats(self):
        for words in ("aaa,hushhush", "aaa，hushhush", "aaa、hushhush", "aaa\r\nhushhush\r\n", "\ufeffhushhush", "hushhush  # 某客户", "# 说明\nHushHush", "ｈｕｓｈhush",
                      "aaa;hushhush", "aaa；hushhush", '"hushhush"', "“hushhush”", "- hushhush", "aaa\\nhushhush"):
            with self.subTest(words=words):
                out = self.bad({"docs/a.md": "hushhush"}, "docs/a.md:1: ", env={"AUDIT_EXTRA_WORDS": words})
                self.assertNotIn("hushhush", out)
        out = self.bad({"docs/a.md": "hushhush"}, env={"AUDIT_EXTRA_WORDS": "aaa, bbb # 旧客户, hushhush"})  # 一行式词表，注释只到下一个逗号
        self.assertIn("docs/a.md:1: ", out)
        self.ok({"docs/a.md": "华东"}, "其中私有 1 个", env={"AUDIT_EXTRA_WORDS": "aaa # 旧客户, 华东"})  # 一行一个，注释到行尾
        self.ok({"docs/a.md": "---\n某客户 - _\n"}, "其中私有 0 个", env={"AUDIT_EXTRA_WORDS": "# 说明，某客户\n---\n , \n"})
        self.bad({"private/banned-words.txt": "客户".encode("gbk")}, "private/banned-words.txt", "UTF-8")

    def test_reminds_when_no_private_list(self):
        self.ok(None, "没有读到私有词表", env={"AUDIT_EXTRA_WORDS": ""})

    def test_git_repo(self):
        """在 git 仓库里：没提交的新文件也扫，.gitignore 掉的（构建结果、虚拟环境）不扫。"""
        self.run_script({".gitignore": "myenv/\n", "myenv/a.md": "acme", "docs/中文.md": "ok"})
        subprocess.run(["git", "init", "-q", str(self.root)], check=True)
        self.assertEqual(self.again()[0], 0)
        self.write({"docs/中文.md": "acme"})
        code, out = self.again()
        self.assertEqual(code, 1)
        self.assertIn("docs/中文.md:1: ", out)

    def test_without_git_program(self):
        """没装 git：全扫，不能崩。只跳过最外层的 site/ 和 private/。"""
        self.run_script({"docs/site/a.md": "acme", "docs/private/a.md": "acme", "site/a.md": "acme", "node_modules/x/a.md": "acme"})
        with mock.patch.object(subprocess, "run", side_effect=FileNotFoundError("git")):
            code, out = self.again()
        self.assertEqual(code, 1, out)
        for name, found in (("docs/site/a.md", True), ("docs/private/a.md", True), ("\nsite/a.md", False), ("node_modules", False)):
            self.assertEqual(name in "\n" + out, found, name + out)

    def test_nothing_is_skipped_silently(self):
        """git 里有、磁盘上没有的，嵌在里面的别的仓库：都要说一声。"""
        self.run_script({"docs/gone.md": "ok"})
        git = ["git", "-C", str(self.root)]
        subprocess.run([*git, "init", "-q"], check=True)
        subprocess.run([*git, "add", "docs"], check=True)
        (self.root / "docs/gone.md").unlink()
        self.write({"other/a.md": "x"})
        subprocess.run(["git", "init", "-q", str(self.root / "other")], check=True)
        code, out = self.again()
        self.assertEqual(code, 0, out)
        self.assertIn("1 个文件 git 里有、磁盘上没有", out)
        self.assertIn("other: 里面是另一个 git 仓库", out)
