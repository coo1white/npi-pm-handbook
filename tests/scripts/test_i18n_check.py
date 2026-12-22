"""scripts/i18n_check.py 的测试。"""
import hashlib

from sandbox import Sandbox

ZH = "# 原文\n"
SHA = hashlib.sha256(ZH.encode()).hexdigest()[:12]


class I18n(Sandbox):
    script = "i18n_check.py"
    base = {"docs/a.md": ZH, "docs/sub/b.md": ZH, "docs/en.md": "x", "README.md": "x"}

    def page(self, front, body="# Page\n", name="i18n/en/a.md"):
        return {name: front + body}

    def test_good(self):
        for front in (f"---\nsource: a.md\nsource_sha: {SHA}\n---\n", f"---  \nsource: 'a.md'\nsource_sha: \"{SHA}\"  # 注\n---\t\n",
                      f"---\ndescription: |\n  a\n  --- b\nsource: a.md\nsource_sha: {SHA}\n---\n", f"\ufeff---\nsource: a.md\nsource_sha: {SHA}\n---\n",
                      f"---\nsource: a.md\nsource_sha: {SHA.upper()}\n---\n", f"---\r\nsource: a.md\r\nsource_sha: {SHA}\r\n---\r\n"):
            self.ok(self.page(front), "过期：0 页", "已翻译：1 页", "未翻译：1 页")

    def test_body_rule_is_not_front_matter(self):
        self.ok(self.page(f"---\nsource: a.md\nsource_sha: {SHA}\n---\n", "正文\n\n---\n\nsource: x\n\n---\n"), "过期：0 页")

    def test_stale_only_reminds(self):
        for sha in ("000000000000", SHA + "zzz", "待定", "012345678901"):
            self.ok(self.page(f"---\nsource: a.md\nsource_sha: {sha}\n---\n"), "过期（原文改过，译文要跟）：1 页", f"译自 {sha}")

    def test_line_endings_do_not_make_it_stale(self):
        """Windows 上签出的原文是 CRLF，内容没变就不算过期。"""
        self.ok({**self.page(f"---\nsource: a.md\nsource_sha: {SHA}\n---\n"), "docs/a.md": ZH.replace("\n", "\r\n")}, "过期：0 页")

    def test_bad_front_matter(self):
        for front in ("", "\n---\nsource: a.md\n---\n", "---\nsource: a.md\n", "---\n---\n", "---\njust text\n---\n", "---\nsource: [a\n---\n", "----\nsource: a.md\n----\n"):
            self.bad(self.page(front), "i18n/en/a.md: ", "front matter")
        self.bad(self.page("---\nsource: a.md\n---\n"), "缺 source_sha", "--stamp")
        self.bad(self.page("---\nsource: a.md\nsource_sha:\n---\n"), "缺 source_sha")
        self.bad(self.page(f"---\nsource_sha: {SHA}\n---\n"), "缺 source")

    def test_bad_source(self):
        for source in ("nope.md", "../README.md", "sub", "/etc/hostname", "[a.md]"):
            self.bad(self.page(f"---\nsource: {source}\nsource_sha: {SHA}\n---\n"), "i18n/en/a.md: ", "source")

    def test_source_must_be_same_path(self):
        """从别的页复制 front matter 忘了改 source：盯的是别人的原文，自己过期了也不会报。"""
        self.bad(self.page(f"---\nsource: sub/b.md\nsource_sha: {SHA}\n---\n"), "i18n/en/a.md: ", "sub/b.md", "a.md")

    def test_bad_encoding(self):
        self.bad({"i18n/en/a.md": "---\n中文".encode("gbk")}, "i18n/en/a.md: ", "UTF-8")

    def test_stamp(self):
        for front in ("---\nsource: a.md\n---\n", "---\nsource: a.md\nsource_sha: 000\ntitle: T\n---\n", "---\nsource: a.md\nsource_sha:\n---\n",
                      "---\ntitle: T\nsource: a.md # 注\n---\n"):
            with self.subTest(front=front):
                self.run_script(self.page(front))
                path = self.root / "i18n/en/a.md"
                code, out = self.again("--stamp", str(path))
                self.assertEqual((code, SHA in out), (0, True), out)
                text = path.read_text(encoding="utf-8")
                self.assertTrue(text.endswith("---\n# Page\n"))
                self.assertEqual(text.count("source_sha"), 1)
                self.assertIn("过期：0 页", self.again()[1])

    def test_stamp_errors(self):
        self.run_script(self.page("# 没有 front matter\n"))
        for arg in ("i18n/en/a.md", "i18n/en/none.md"):
            self.assertEqual(self.again("--stamp", str(self.root / arg))[0], 1)
        self.assertEqual(self.again("--stamp")[0], 2)
