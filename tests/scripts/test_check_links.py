"""scripts/check_links.py 的测试。"""
from sandbox import Sandbox


class Links(Sandbox):
    script = "check_links.py"
    base = {
        "docs/index.md": "# 首页\n", "docs/a/index.md": "# a\n", "docs/a/b.md": "# b\n", "docs/a/中文 页.md": "# x\n", "docs/a/x(1).md": "# x\n",
        "docs/a/图 1.png": b"\x89", "docs/a/x.png": b"\x89", "i18n/en/index.md": "# Home\n",
        "mkdocs.yml": "site_name: x\nnav:\n  - 首页: index.md\n  - 还没写: a/todo.md\n#  - 去掉了: a/old.md\n  # - 去掉了: a/old2.md\nplugins: []\n",
    }

    def good(self, *lines, page="docs/a/page.md"):
        for text in lines:
            self.ok({page: "# 页\n\n" + text + "\n"}, "断链检查通过")

    def broken(self, *lines, page="docs/a/page.md", expect="断链检查失败：1 处"):
        for text in lines:
            self.bad({page: "# 页\n\n" + text + "\n"}, f"{page}:3: ", expect)

    def test_good(self):
        self.good("[x](b.md)", "[x](b.md#锚点)", "[x](../index.md)", '[x](b.md "标题")', "[x](<b.md>)", "[x](https://x.test/n.md)", "[x](#a)", "[x](mailto:a@b.md)",
                  "[r]: b.md", '<a href="../b/">x</a>', '<a href="../../">x</a>', "![图](x.png)", '<img src="../x.png">', "\\[x\\](nope.md)")

    def test_spaces_chinese_brackets_titles(self):
        self.good("[x](中文 页.md)", "[x](<中文 页.md>)", "[x](%E4%B8%AD%E6%96%87%20页.md)", "[x](x(1).md)", r"[x](x\(1\).md)", '[x](b.md "标题 (副) \'引\'")',
                  '![图](图 1.png "说明")', "[![图](x.png)](b.md)")
        self.broken("[x](没有 这页.md)", "[x](<没有 这页.md>)", "[x](nope(1).md)", '[x](nope.md "标题 (副)")', "[x](nope.md '标题')", "[x](nope%20x.md)",
                    "![图](没有 图.png)", '![图](nope.png "说明 (1)")', "[![图](x.png)](nope.md)", "[r]: nope.md", '[x](nope.md\n"标题")',
                    '<img src="../nope.png">', '<a href="../nope/">x</a>')

    def test_raw_html_md_link(self):
        """HTML 里的 href 不会被 MkDocs 换成网页地址，写 .md 读者一定打不开。"""
        self.broken('<a href="b.md">x</a>', page="docs/a/index.md")

    def test_code(self):
        self.good("```\n[x](nope.md)\n```", "~~~\n```\n[x](nope.md)\n~~~", "````md\n```\n[x](nope.md)\n```\n````", "```\n```text\n[x](nope.md)\n```",
                  "> ```\n> [x](nope.md)\n> ```", "`[x](nope.md)`", "`` a ` b [x](nope.md) ``")
        for before in ("````md\n```\n````", "~~~\n```\n~~~", "```\n~~~\n```", "```一行```", "```\n```text\n```", "`a", "- 一\n\n    ```\n    x\n    ```"):
            self.bad({"docs/a/page.md": before + "\n\n[x](nope.md)\n"}, f"docs/a/page.md:{before.count(chr(10)) + 3}: ", "nope.md")

    def test_unclosed_fence(self):
        """代码块没有收尾时，后面的链接全都不查，得说出来。"""
        self.broken("```\nx\n\n[x](nope.md)", expect="代码块")

    def test_footnote_is_not_a_reference_link(self):
        self.good("[^1]: [来源](b.md)", "[^1]: b.md，见那一页")
        self.broken("[^1]: [来源](nope.md)")

    def test_page_url_base(self):
        """文件名只是以 index.md 结尾的页，网址多一层目录，不能当成目录首页。"""
        self.good('<a href="../b/">x</a>', page="docs/a/my-index.md")
        self.broken('<a href="b/">x</a>', page="docs/a/my-index.md")
        self.good('<a href="b/">x</a>', page="docs/a/index.md")

    def test_generated_pages_on_both_sites(self):
        self.good("[x](../quiz/all.md)")
        self.good("[x](quiz/all.md)", page="i18n/en/p.md")
        self.broken("[x](quiz/none.md)", page="i18n/en/p.md")

    def test_other_site(self):
        self.broken("[x](../../docs/index.md)", page="i18n/en/p.md", expect="跑出了")

    def test_scenes_of_the_new_site(self):
        """场景练习的文字在 web/ 里，正文链接写成 scenes/名字.md；名字写错照样算断链。"""
        self.base = {**self.base, "web/src/content/scenes/no-reply.json": "{}"}
        self.good("[x](../scenes/no-reply.md)", "[x](../scenes/no-reply.md#say)")
        self.good("[x](scenes/no-reply.md)", page="i18n/en/p.md")
        self.broken("[x](../scenes/no-replay.md)", "[x](scenes/no-reply.md)")

    def test_planned_pages(self):
        self.ok({"docs/a/page.md": "[x](todo.md)"}, "待内容补齐")
        self.broken("[x](old.md)", "[x](old2.md)")

    def test_file_problems(self):
        self.bad({"docs/a/page.md": "中文".encode("gbk")}, "docs/a/page.md", "UTF-8")
        self.base = {}
        self.bad({"README.md": ""}, "没有找到页面")

    def test_generated_list_matches_build(self):
        """check_links.py 里手写的生成物清单要和 qb/build.py 真正生成的一致。"""
        import re, sys  # noqa: E401
        from sandbox import REPO
        sys.path.insert(0, str(REPO / "scripts" / "qb"))
        self.addCleanup(sys.path.pop, 0)
        sys.modules.pop("build", None)
        import build
        text = (REPO / "scripts" / "check_links.py").read_text(encoding="utf-8")
        listed = set(re.findall(r'"([^"]+)"', re.search(r"^GENERATED = \{(.*?)\}", text, re.M | re.S).group(1)))
        self.assertEqual(listed, set(build.GENERATED))
