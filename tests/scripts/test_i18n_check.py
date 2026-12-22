"""scripts/i18n_check.py 的测试。"""
import hashlib
import os
import subprocess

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

    def git(self, *args):
        env = {**os.environ, "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}
        subprocess.run(["git", "-C", str(self.root), "-c", "user.name=t", "-c", "user.email=t@example.com", *args], check=True, capture_output=True, env=env)

    def commit(self, files):
        self.write(files)
        self.git("add", "-A")
        self.git("commit", "-q", "-m", "x")

    def stamp(self, name="i18n/en/a.md"):
        code, out = self.again("--stamp", str(self.root / name))
        self.assertEqual(code, 0, out)
        return out

    def test_stamp_shows_what_changed_in_chinese(self):
        """盖了章、译文却没跟上：盖章时把中文改过的行列出来，让人对照。隔了几次提交、改了还没提交的都算。"""
        self.run_script(self.page("---\nsource: a.md\n---\n"))
        self.git("init", "-q")
        self.commit({"docs/a.md": "# 原文\n\n甲\n乙\n丙\n"})
        out = self.stamp()
        self.assertNotIn("中文改过", out)  # 第一次盖章，没有「上次」
        self.commit({"docs/a.md": "# 原文\n\n甲\n线 8 开了 PR\n丙\n"})
        self.write({"docs/a.md": "# 原文\n\n甲\n线 8 开了 PR\n丙\n\n丁\n"})
        out = self.stamp()
        for line in ("  - 4: 乙\n", "  + 4: 线 8 开了 PR\n", "  + 7: 丁\n"):
            self.assertIn(line, out)
        self.assertNotIn("甲", out)
        self.assertNotIn("中文改过", self.stamp())  # 再盖一次，中文没变

    def test_stamp_shortens_long_lines(self):
        """一段就是一行：只显示改动的地方和前后各 20 个字，两处改动之间的也留着。"""
        self.run_script(self.page("---\nsource: a.md\n---\n"))
        self.git("init", "-q")
        line = "头" * 50 + "{}" + "中" * 50 + "{}" + "尾" * 50
        self.commit({"docs/a.md": line.format("甲", "乙") + "\n"})
        self.stamp()
        self.commit({"docs/a.md": line.format("丙丙", "") + "\n"})
        out = self.stamp()
        self.assertIn(f"  - 1: …{'头' * 20}甲{'中' * 50}乙{'尾' * 20}…\n", out)
        self.assertIn(f"  + 1: …{'头' * 20}丙丙{'中' * 50}{'尾' * 20}…\n", out)
        self.commit({"docs/a.md": line.format("丙丙", "") + "尾\n"})  # 只多一个一样的字
        self.assertIn(f"  + 1: …{'尾' * 21}\n", self.stamp())

    def test_stamp_shows_changes_in_questions_and_decks(self):
        self.run_script({"questions/q001.yml": "id: q001\nstem: 甲\nanswer: [A]\n", "i18n/en/questions/q001.yml": "id: q001\nstem: A\n",
                         "docs/practice/decks/npi.tsv": "正\t甲\tx\n", "i18n/en/practice/decks/npi.tsv": "F\tA\tx\n"})
        self.git("init", "-q")
        self.commit({})
        names = ("i18n/en/questions/q001.yml", "i18n/en/practice/decks/npi.tsv")
        for name in names:
            self.stamp(name)
        self.commit({"questions/q001.yml": "id: q001\r\nstem: 乙\r\nanswer: [A]\r\n", "docs/practice/decks/npi.tsv": "正\t乙\tx\n"})
        for name, old, new in zip(names, ("- 2: stem: 甲", "- 1: 正\t甲"), ("+ 2: stem: 乙", "+ 1: 正\t乙")):
            out = self.stamp(name)
            self.assertIn(old, out)
            self.assertIn(new, out)

    def test_stamp_finds_a_version_that_only_a_merge_has(self):
        self.run_script(self.page("---\nsource: a.md\n---\n"))
        self.git("init", "-q", "-b", "main")
        self.commit({"docs/a.md": "一\n二\n三\n"})
        self.git("checkout", "-q", "-b", "side")
        self.commit({"docs/a.md": "一\n二\n三改\n"})
        self.git("checkout", "-q", "main")
        self.commit({"docs/a.md": "一改\n二\n三\n"})
        self.git("merge", "-q", "side", "-s", "ours", "--no-commit")
        self.commit({"docs/a.md": "一改\n二\n三改\n"})
        self.stamp()
        self.commit({"docs/a.md": "一改\n二改\n三改\n"})
        self.assertIn("  - 2: 二\n  + 2: 二改\n", self.stamp())

    def test_stamp_without_history(self):
        """不在 git 仓库里，或那一版没提交过：照样盖章，说清楚列不出来。"""
        self.run_script(self.page("---\nsource: a.md\nsource_sha: 0123456789ab\n---\n"))
        self.assertIn("找不到上次盖章时的中文（0123456789ab）", self.stamp())
        self.git("init", "-q")
        self.commit(self.page("---\nsource: a.md\nsource_sha: 0123456789ab\n---\n"))
        self.assertIn("找不到上次盖章时的中文（0123456789ab）", self.stamp())
