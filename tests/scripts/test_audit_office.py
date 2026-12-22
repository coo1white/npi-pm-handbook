#!/usr/bin/env python3
"""audit.py 里 Office 文件那部分的测试。全部在临时目录里跑，不动仓库。词都是编的，这个文件自己也要过脱敏审计。

用法：python tests/scripts/test_audit_office.py       # 加 -v 看每一条；CI 跑 tests/scripts 时会带上
改了 audit.py 或 .gitignore 里的 Office 规则，先跑一遍。
"""
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import unittest
import urllib.parse
import zipfile

REPO = pathlib.Path(__file__).resolve().parents[2]
DOWNLOADS = "docs/assets/downloads"
WORDS = "acmecorp\n虚构康\nfoo bar\nzqd\n样例迪\n"  # 编的公开词表
SECRET = "测试私有词"  # 假的私有词，经环境变量传入
MIXED = "Q9科技"  # 中英混写的私有词
MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
DRAWING = "http://schemas.openxmlformats.org/drawingml/2006/main"


def core(**fields: str) -> str:
    body = "".join(f"<{k}>{v}</{k}>" for k, v in fields.items())
    return f'<coreProperties xmlns="http://schemas.openxmlformats.org/package/2006/metadata/core-properties">{body}</coreProperties>'


def app(**fields: str) -> str:
    body = "".join(f"<{k}>{v}</{k}>" for k, v in fields.items())
    return f'<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">{body}</Properties>'


def sst(inner: str) -> str:
    return f'<sst xmlns="{MAIN}"><si>{inner}</si></sst>'


def sheet(inner: str) -> str:
    return f'<worksheet xmlns="{MAIN}">{inner}</worksheet>'


def comments(author: str, text: str) -> str:
    return (f'<comments xmlns="{MAIN}"><authors><author>{author}</author></authors><commentList>'
            f'<comment ref="B2" authorId="0"><text><r><t>{text}</t></r></text></comment></commentList></comments>')


CLEAN = {
    "[Content_Types].xml": '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>',
    "xl/workbook.xml": f'<workbook xmlns="{MAIN}"><sheets><sheet name="计划" sheetId="1"/></sheets></workbook>',
    "xl/worksheets/sheet1.xml": sheet('<sheetData><row r="1"><c r="C7" t="s"><v>0</v></c></row></sheetData>'),
    "xl/sharedStrings.xml": sst("<t>A 客户</t>"),
    "docProps/core.xml": core(creator="", lastModifiedBy=""),
    "docProps/app.xml": app(Company=""),
}


class AuditOffice(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = pathlib.Path(tmp.name)
        (self.root / "scripts").mkdir()
        (self.root / DOWNLOADS).mkdir(parents=True)
        shutil.copy(REPO / "scripts" / "audit.py", self.root / "scripts")
        (self.root / "scripts" / "banned-words.txt").write_text(WORDS, encoding="utf-8")

    def xlsx(self, parts: dict | None = None, path: str = f"{DOWNLOADS}/t.xlsx") -> pathlib.Path:
        target = self.root / path
        target.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
            for name, data in {**CLEAN, **(parts or {})}.items():
                z.writestr(name, data)
        return target

    def audit(self) -> tuple[int, str]:
        r = subprocess.run([sys.executable, str(self.root / "scripts" / "audit.py")], capture_output=True,
                           encoding="utf-8", env={**os.environ, "AUDIT_EXTRA_WORDS": f"{SECRET},{MIXED}", "PYTHONUTF8": "1"})
        self.assertNotIn("Traceback", r.stderr)
        return r.returncode, r.stdout + r.stderr

    def assertBlocked(self, *expected: str) -> str:
        code, out = self.audit()
        self.assertEqual(code, 1, out)
        for text in expected:
            self.assertIn(text, out)
        return out

    def assertPasses(self) -> str:
        code, out = self.audit()
        self.assertEqual(code, 0, out)
        return out

    # 该放行的
    def test_clean(self):
        self.xlsx()
        self.assertPasses()

    def test_real_templates(self):
        for f in (REPO / DOWNLOADS).glob("*.xlsx"):
            shutil.copy(f, self.root / DOWNLOADS)
        shutil.copy(REPO / "scripts" / "banned-words.txt", self.root / "scripts")
        self.assertPasses()

    # 禁词：每个能藏字的地方
    def test_shared_string(self):
        self.xlsx({"xl/sharedStrings.xml": sst("<t>发给虚构康</t>")})
        self.assertBlocked("t.xlsx", "「虚构康」", "sheet1.xml 的 C7")

    def test_word_split_across_formatting(self):
        self.xlsx({"xl/sharedStrings.xml": sst("<r><t>虚构</t></r><r><rPr><b/></rPr><t>康</t></r>")})
        self.assertBlocked("「虚构康」")

    def test_inline_string(self):
        self.xlsx({"xl/worksheets/sheet1.xml": sheet(
            '<sheetData><row r="1"><c r="D9" t="inlineStr"><is><t>Acmecorp 样品</t></is></c></row></sheetData>')})
        self.assertBlocked("「acmecorp」", "D9")

    def test_comment(self):
        self.xlsx({"xl/comments1.xml": comments("", "问一下样例迪")})
        self.assertBlocked("「样例迪」", "B2")

    def test_sheet_name(self):
        self.xlsx({"xl/workbook.xml": CLEAN["xl/workbook.xml"].replace("计划", "虚构康计划")})
        self.assertBlocked("「虚构康」")

    def test_header_code_glued_to_word(self):
        self.xlsx({"xl/worksheets/sheet1.xml": sheet("<headerFooter><oddHeader>&amp;CAcmecorp</oddHeader></headerFooter>")})
        self.assertBlocked("「acmecorp」")

    def test_chart_title(self):
        self.xlsx({"xl/charts/chart1.xml": f'<c xmlns:a="{DRAWING}"><a:p><a:r><a:t>虚</a:t></a:r><a:r><a:t>构康</a:t></a:r></a:p></c>'})
        self.assertBlocked("「虚构康」")

    def test_doc_title(self):
        self.xlsx({"docProps/core.xml": core(title="虚构康模板")})
        self.assertBlocked("「虚构康」")

    def test_file_name(self):
        self.xlsx(path=f"{DOWNLOADS}/acmecorp-plan.xlsx")
        self.assertBlocked("「acmecorp」")

    def test_cell_address_is_not_a_word(self):
        self.xlsx({"xl/worksheets/sheet1.xml": sheet('<sheetData><row r="7"><c r="ZQD7"><v>1</v></c></row></sheetData>')})
        self.assertPasses()

    # 私有词：拦住，但不打印
    def test_private_word_not_printed(self):
        self.xlsx({"xl/sharedStrings.xml": sst(f"<t>{SECRET}</t>"),
                   "xl/workbook.xml": CLEAN["xl/workbook.xml"].replace("计划", SECRET)})
        self.assertNotIn(SECRET, self.assertBlocked("私有词表中的一项"))

    def test_private_word_in_path_not_printed(self):
        self.xlsx(path=f"{DOWNLOADS}/{SECRET}.xlsx")
        self.xlsx(path=f"docs/{SECRET}/a.docx")
        self.assertNotIn(SECRET, self.assertBlocked("私有词表中的一项", "a.docx"))

    def test_private_word_in_embedded_name_not_printed(self):
        self.xlsx({f"xl/embeddings/{SECRET}.xlsx": "x"})
        self.assertNotIn(SECRET, self.assertBlocked("嵌"))

    # 换个写法、换个地方藏，也要拦住
    def test_spelling_variants(self):
        for text in ("AcMeCoRp", "ＡＣＭＥＣＯＲＰ", "虚\u200b构康", "虚 构 康", "虚\n构康", "虚_x000D_构康",
                     "FooBar", "foo\u00a0bar", "Foo-Bar", "q9 科技"):
            with self.subTest(text):
                self.xlsx({"xl/sharedStrings.xml": sst(f"<t>{text}</t>")})
                self.assertBlocked("出现敏感词", "C7")

    def test_hiding_places(self):
        book = CLEAN["xl/workbook.xml"]
        inline = '<sheetData><row r="1"><c r="A1" t="inlineStr"><is><t>虚构康</t></is></c></row></sheetData>'

        def formula(text: str) -> dict:
            return {"xl/worksheets/sheet1.xml": sheet(f'<sheetData><row r="1"><c r="A1"><f>{text}</f></c></row></sheetData>')}

        def header(text: str) -> dict:
            return {"xl/worksheets/sheet1.xml": sheet(f"<headerFooter><oddHeader>{text}</oddHeader></headerFooter>")}

        for place, parts in {
            "数据验证提示": {"xl/worksheets/sheet1.xml": sheet(
                '<dataValidations><dataValidation prompt="发给虚构康" sqref="A1"/></dataValidations>')},
            "数据验证下拉": {"xl/worksheets/sheet1.xml": sheet(
                '<dataValidations><dataValidation><formula1>"虚构康,其他"</formula1></dataValidation></dataValidations>')},
            "自定义属性": {"docProps/custom.xml": '<Properties><property name="客户"><lpwstr>虚构康</lpwstr></property></Properties>'},
            "隐藏工作表": {"xl/worksheets/sheet2.xml": sheet(inline)},
            "定义名称": {"xl/workbook.xml": book.replace(
                "</workbook>", '<definedNames><definedName name="虚构康">1</definedName></definedNames></workbook>')},
            "公式拼接": formula('"虚构"&amp;"康"'),
            "公式里像地址的字": formula('"ZQD7"'),
            "页眉换格式": header("虚构&amp;B康"),
            "页眉颜色代码": header("&amp;K0000FFAcmecorp"),
            "数字格式": {"xl/styles.xml": f'<styleSheet xmlns="{MAIN}"><numFmt formatCode="0\\虚\\构\\康"/></styleSheet>'},
            "旧式批注框": {"xl/drawings/v.vml": "<xml><font>虚构</font><font>康</font></xml>"},
            "网址编码": {"xl/_rels/a.rels": f'<Relationships><Relationship Target="https://x.example/{urllib.parse.quote("虚构康")}"/></Relationships>'},
            "图片文件名": {"xl/media/acmecorp-logo.png": "x"},
            "工作表改后缀": {"xl/media/a.png": sheet(inline)},
            "打印机名": {"xl/printerSettings/p.bin": "\\\\ACMECORP\\HP".encode("utf-16-le")},
            "贴进来的 EMF 图": {"xl/media/image1.emf": b"\x01\0\0\0l\0\0\0\xff" + "虚构康".encode("utf-16-le")},
            "图片元数据": {"xl/media/image1.jpeg": b"\xff\xd8\xff\xfe\x00\x0aAcmecorp\xff\xd9"},
            "XML 注释": {"xl/worksheets/sheet1.xml": sheet("<sheetData/><!-- 虚构康 -->")},
            "自定义 XML 标签名": {"customXml/item1.xml": "<AcmecorpOrder/>"},
            "自定义 XML 命名空间": {"customXml/item1.xml": '<a xmlns="http://acmecorp.example/order"/>'},
            "空文件夹名": {"xl/acmecorp/": ""},
            "整列引用旁边的字": formula('SUM(A:C)&amp;"虚构康"'),
            "链接的显示文字": {"xl/worksheets/sheet1.xml": sheet('<hyperlinks><hyperlink ref="A1" location="计划!A1" display="虚构康"/></hyperlinks>')},
            "外部数据连接": {"xl/connections.xml": '<connections><connection><dbPr connection="Server=acmecorp-db;UID=x"/></connection></connections>'},
            "外部链接里缓存的值": {"xl/externalLinks/externalLink1.xml": f'<externalLink xmlns="{MAIN}"><sheetNames><sheetName val="虚构康"/></sheetNames></externalLink>'},
        }.items():
            with self.subTest(place):
                self.xlsx(parts)
                self.assertBlocked("出现敏感词")

    def test_zip_comment_and_gbk_inner_name(self):
        f = self.xlsx()
        with zipfile.ZipFile(f, "a") as z:
            info = zipfile.ZipInfo("xl/a.xml")
            info.comment = "虚构康".encode("gbk")
            z.writestr(info, "<a/>")
        self.assertBlocked("xl/a.xml 的压缩包备注 出现敏感词")
        f = self.xlsx({"xl/media/xxxxxx.png": "x"})  # 同样长度换成 GBK 字节，zip 里没有 UTF-8 标记
        f.write_bytes(f.read_bytes().replace(b"xxxxxx", "虚构康".encode("gbk")))
        self.assertBlocked("虚构康.png 出现敏感词")

    def test_private_word_in_odd_places_not_printed(self):
        """会打印出来的位置信息：工作表名里的转义、单元格地址、内部文件夹名。"""
        inline = f'<sheetData><row r="1"><c r="{SECRET}" t="inlineStr"><is><t>虚构康</t></is></c></row></sheetData>'
        rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        self.xlsx({
            "xl/workbook.xml": f'<workbook xmlns="{MAIN}" xmlns:r="{rel}"><sheets><sheet name="测试_x000D_私有词" r:id="rId1"/></sheets></workbook>',
            "xl/_rels/workbook.xml.rels": '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>',
            "xl/worksheets/sheet1.xml": sheet(inline), f"xl/{SECRET}/a.png": "x"})
        out = self.assertBlocked("工作表「***」", "「虚构康」")
        self.assertNotIn(SECRET, out)
        self.assertNotIn("私有词」", out)

    def test_office_file_in_vendor(self):
        f = self.xlsx(path="docs/assets/vendor/a.xlsx")
        self.assertBlocked("docs/assets/vendor/a.xlsx: Office 文件不能放这里")
        f.unlink()

    def test_terminal_that_cannot_print_chinese(self):
        """老终端打不出中文：照样查完，不能崩在打印上。"""
        (self.root / "docs/a.md").write_text("虚构康", encoding="utf-8")
        (self.root / "docs/b.md").write_text("acmecorp", encoding="utf-8")
        r = subprocess.run([sys.executable, str(self.root / "scripts" / "audit.py")], capture_output=True, encoding="ascii",
                           env={**os.environ, "PYTHONIOENCODING": "ascii:strict"})
        self.assertEqual(r.returncode, 1, r.stderr)
        self.assertIn("docs/b.md:1: ", r.stdout)

    def test_rtf(self):
        """RTF 能当文本读，但中文存成代码，查不出来。"""
        (self.root / "docs/a.rtf").write_text(r"{\rtf1 \'d0\'e9}", encoding="ascii")
        self.assertBlocked("docs/a.rtf: Office 文件不能放这里")

    def test_hidden_sheet_is_named_in_report(self):
        rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        self.xlsx({
            "xl/workbook.xml": f'<workbook xmlns="{MAIN}" xmlns:r="{rel}"><sheets>'
                               '<sheet name="旧数据" sheetId="1" state="veryHidden" r:id="rId1"/></sheets></workbook>',
            "xl/_rels/workbook.xml.rels": '<Relationships><Relationship Id="rId1" Target="/xl/worksheets/sheet1.xml"/></Relationships>',
            "xl/sharedStrings.xml": sst("<t>虚构康</t>")})
        self.assertBlocked("工作表「旧数据」（隐藏的） 的 C7")

    def test_formula_address_is_not_a_word(self):
        self.xlsx({"xl/worksheets/sheet1.xml": sheet('<sheetData><row r="1"><c r="A1"><f>$ZQD$7+ZQD8&amp;"件"&amp;SUM(ZQD:ZQD)</f></c></row></sheetData>')})
        self.assertPasses()
        self.xlsx({"xl/worksheets/sheet1.xml": sheet('<sheetView topLeftCell="ZQD7"/><hyperlinks><hyperlink ref="A1" location="计划!ZQD7"/></hyperlinks>')})
        self.assertPasses()

    # 作者信息：非空就拦，不打印内容
    def test_author_fields(self):
        for part, make, field in (("core", core, "creator"), ("core", core, "lastModifiedBy"),
                                  ("app", app, "Company"), ("app", app, "Manager")):
            with self.subTest(field):
                self.xlsx({f"docProps/{part}.xml": make(**{field: "Zhang San"})})
                self.assertNotIn("Zhang", self.assertBlocked(f"（{field}）"))

    def test_comment_author(self):
        self.xlsx({"xl/comments1.xml": comments("Zhang San", "没问题")})
        self.assertNotIn("Zhang", self.assertBlocked("批注作者"))
        for author in ("作者", "tc={0A1B2C3D-0000-1111-2222-333344445555}"):  # 后一种是新式批注的编号，不是人名
            self.xlsx({"xl/comments1.xml": comments(author, "没问题")})
            self.assertPasses()

    def test_user_names_elsewhere(self):
        for parts in (
            {"package/core/1.psmdcp": core(creator="Zhang San")},
            {"docprops/Core2.xml": core(creator="Zhang San")},
            {"xl/pivotCache/p.xml": f'<pivotCacheDefinition xmlns="{MAIN}" refreshedBy="Zhang San"/>'},
            {"xl/workbook.xml": CLEAN["xl/workbook.xml"].replace("<sheets>", '<fileSharing userName="Zhang San"/><sheets>')},
            {"xl/revisions/userNames.xml": f'<users xmlns="{MAIN}"><userInfo name="Zhang San" id="1"/></users>'},
            {"xl/persons/person.xml": '<personList><person displayName="Author" userId="S::Zhang@a.example::1"/></personList>'},
        ):
            with self.subTest(next(iter(parts))):
                self.xlsx(parts)
                self.assertNotIn("Zhang", self.assertBlocked("检查文档"))

    def test_macro(self):
        self.xlsx({"xl/vbaProject.bin": "x"})
        self.assertBlocked("宏")

    # 打不开、扫不全的
    def test_not_a_zip(self):
        (self.root / DOWNLOADS / "bad.xlsx").write_bytes(b"not a zip")
        self.assertBlocked("bad.xlsx", "打不开")

    def test_damaged_content(self):
        f = self.xlsx({"xl/sharedStrings.xml": sst("<t>" + "内容" * 500 + "</t>")})
        with zipfile.ZipFile(f) as z:
            info = z.getinfo("xl/sharedStrings.xml")
        data = bytearray(f.read_bytes())
        start = info.header_offset + 30 + len(info.filename)
        data[start:start + info.compress_size] = b"\xff" * info.compress_size
        f.write_bytes(data)
        self.assertBlocked("t.xlsx", "打不开")

    def test_broken_xml(self):
        self.xlsx({"xl/sharedStrings.xml": "<sst><si>"})
        self.assertBlocked("t.xlsx", "打不开")

    def test_zip_without_workbook(self):
        with zipfile.ZipFile(self.root / DOWNLOADS / "z.xlsx", "w") as z:
            z.writestr("a.txt", "x")
        self.assertBlocked("z.xlsx", "打不开")

    def test_embedded_file(self):
        self.xlsx({"xl/embeddings/oleObject1.bin": "x"})
        self.assertBlocked("嵌")

    def test_picture_only_reminds(self):
        self.xlsx({"xl/media/image1.png": "x"})
        self.assertIn("image1.png", self.assertPasses())

    # 放错地方
    def test_misplaced(self):
        for path in ("a.xlsx", "docs/a.docx", "project/a.pptx", "docs/a.XLSX", "docs/a.xlsm",
                     f"{DOWNLOADS}/a.docx", f"{DOWNLOADS}/sub/a.xlsx"):
            with self.subTest(path):
                f = self.xlsx(path=path)
                self.assertBlocked(path)
                f.unlink()

    def test_renamed_office_file(self):
        for path in ("docs/a.dat", "docs/a.xlsx.bak", "a.zip", f"{DOWNLOADS}/a.ods"):
            with self.subTest(path):
                f = self.xlsx(path=path)
                self.assertBlocked(path, "改了后缀")
                f.unlink()
        (self.root / "docs/old.bin").write_bytes(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1")  # 老格式 .xls 的文件头
        self.assertBlocked("docs/old.bin")

    # 文字文件
    def test_exported_csv(self):
        f = self.root / "docs/a.csv"
        for encoding, expected in (("utf-8", "docs/a.csv:1: 出现敏感词「虚构康」"), ("gbk", "转成 UTF-8"), ("utf-16", "转成 UTF-8")):
            with self.subTest(encoding):
                f.write_bytes("客户,虚构康".encode(encoding))
                self.assertBlocked("docs/a.csv", expected)

    def test_word_in_page_name(self):
        (self.root / "docs/acmecorp-line.md").write_text("正文", encoding="utf-8")
        self.assertBlocked("docs/acmecorp-line.md", "文件名")

    def test_local_private_and_site_are_ignored(self):
        self.xlsx(path="private/a.xlsx")
        self.xlsx(path="site/assets/downloads/a.xlsx")
        self.assertPasses()

    def test_private_file_added_to_git(self):
        f = self.xlsx(path="private/a.xlsx")
        for cmd in (["init", "-q"], ["add", "-f", str(f)]):
            subprocess.run(["git", *cmd], cwd=self.root, check=True)
        self.assertBlocked("private/a.xlsx")

    def test_gitignore(self):
        shutil.copy(REPO / ".gitignore", self.root)
        subprocess.run(["git", "init", "-q"], cwd=self.root, check=True)

        def ignored(path: str) -> bool:
            return subprocess.run(["git", "check-ignore", "-q", path], cwd=self.root).returncode == 0

        self.assertFalse(ignored(f"{DOWNLOADS}/a.xlsx"))
        for path in ("a.xlsx", "docs/a.xlsx", "docs/assets/a.xlsx", f"{DOWNLOADS}/sub/a.xlsx", "private/a.xlsx",
                     "docs/a.docx", "docs/a.pptx", "docs/a.xls", "docs/a.xlsm", "docs/a.doc", "docs/a.csv.zip", f"{DOWNLOADS}/~$a.xlsx"):
            with self.subTest(path):
                self.assertTrue(ignored(path))


if __name__ == "__main__":
    unittest.main()
