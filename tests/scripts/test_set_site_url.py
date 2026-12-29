"""scripts/set_site_url.py 的测试：该改的都改、不该改的一个字不动，换过去再换回来和原来一样。"""
import re

from sandbox import REPO, Sandbox

ZH = """site_name: 手册
site_url: https://old.test/
repo_url: https://github.com/x/handbook
extra:
  mermaid_loader: assets/m.js
  alternate:
    - name: 中文
      link: /
      docs_dir: docs
    - {name: English, link: /en/, lang: en}
not_in_nav: |
  /en.md
exclude_docs: /drafts/
plugins:
  - search: {separator: '[\\s/-]'}
nav:
  - 首页: index.md
  - 5. alpha / beta 试用: t/05.md
  - 关于 /en/ 目录: about.md
  - English site: https://old.test/en/
"""
EN = """INHERIT: mkdocs.yml
site_url: https://old.test/en/
extra_css:
  - /assets/theme.css   # 用中文站的
extra: {mermaid_loader: "/assets/m.js"}
nav:
  - 5. Alpha / beta trials: t/05.md
"""


class SetUrl(Sandbox):
    script = "set_site_url.py"
    base = {"mkdocs.yml": ZH, "mkdocs.en.yml": EN, "README.md": "<https://old.test/>，不带斜杠 https://old.test。\n", "README.en.md": "[x](https://old.test/en/)\n",
            "i18n/en/a/b.md": "[x](https://old.test/core/#a) https://old.test.evil/ https://old.tests/ either / or\n", "docs/a.md": "https://old.test/quiz/\n"}

    def snapshot(self):
        return {n: (self.root / n).read_text(encoding="utf-8") for n in self.base}

    def change(self, url, *flags):
        code, out = self.run_script(None, url, *flags)
        self.assertEqual(code, 0, out)
        return self.snapshot()

    def test_new_domain(self):
        got = self.change("https://new.example/")
        self.assertEqual(got["mkdocs.yml"], ZH.replace("old.test", "new.example"))
        self.assertEqual(got["mkdocs.en.yml"], EN.replace("old.test", "new.example"))
        self.assertEqual(got["README.md"], "<https://new.example/>，不带斜杠 https://new.example。\n")
        self.assertEqual(got["i18n/en/a/b.md"], "[x](https://new.example/core/#a) https://old.test.evil/ https://old.tests/ either / or\n")
        self.assertEqual(got["docs/a.md"], "https://new.example/quiz/\n")

    def test_subpath(self):
        got = self.change("https://new.example/npi/")
        want = (ZH.replace("https://old.test/", "https://new.example/npi/").replace("link: /\n", "link: /npi/\n").replace("link: /en/", "link: /npi/en/"))
        self.assertEqual(got["mkdocs.yml"], want)  # not_in_nav 的 /en.md、导航里的「alpha / beta」都不动
        self.assertEqual(got["mkdocs.en.yml"], EN.replace("https://old.test/", "https://new.example/npi/").replace("- /assets/", "- /npi/assets/")
                         .replace('"/assets/', '"/npi/assets/'))
        self.assertEqual(got["README.md"], "<https://new.example/npi/>，不带斜杠 https://new.example/npi。\n")

    def test_round_trip(self):
        for url in ("https://new.example/", "https://new.example/npi/", "https://new.example/a/b/"):
            with self.subTest(url=url):
                self.assertNotEqual(self.change(url), self.base)
                self.assertEqual(self.again("https://old.test/")[0], 0)
                self.assertEqual(self.snapshot(), self.base)

    def test_quoted_site_url(self):
        code, out = self.run_script({"mkdocs.yml": ZH.replace("site_url: https://old.test/", 'site_url: "https://old.test/"  # 注')}, "https://new.example/")
        self.assertEqual(code, 0, out)
        self.assertIn('site_url: "https://new.example/"  # 注', self.snapshot()["mkdocs.yml"])

    def test_check_and_same_url_write_nothing(self):
        self.assertEqual(self.change("https://new.example/npi/", "--check"), self.base)
        self.assertEqual(self.change("https://old.test/"), self.base)

    def test_bad_arguments_write_nothing(self):
        for args in ((), ("http://new.example/",), ("https://new.example",), ("https:///",), ("https://new.example/", "--chekc"), ("https://a.test/", "https://b.test/")):
            with self.subTest(args=args):
                self.assertEqual(self.run_script(None, *args)[0], 2)
                self.assertEqual(self.snapshot(), self.base)

    def test_no_hard_coded_url_elsewhere(self):
        """真仓库：模板、钩子、前端脚本里不能写死站点地址，否则换网址会漏掉它们。"""
        url = re.search(r"^site_url:\s*['\"]?https://([^/\s]+)", (REPO / "mkdocs.yml").read_text(encoding="utf-8"), re.M).group(1)
        files = [p for d in ("overrides", "docs/assets", "scripts", ".github") for p in (REPO / d).rglob("*") if p.is_file() and "__pycache__" not in p.parts]
        self.assertTrue(files)
        # 这两页的网址是 scripts/project-book/build.py 从 mkdocs.yml 读来写进去的，换网址后重新生成
        made = {"project-book.html", "project-book-en.html"}
        found = [str(p.relative_to(REPO)) for p in files if url.encode() in p.read_bytes() and p.name not in made | {"set_site_url.py"}]
        self.assertEqual(found, [])
