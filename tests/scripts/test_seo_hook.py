"""scripts/seo_hook.py 和 overrides/main.html 的测试：在临时目录里用真主题建一个小站，看生成的 HTML。

用法：python -m unittest discover -s tests/scripts     # 要装 requirements.txt，不需要先建站
"""
import json
import logging
import pathlib
import re
import shutil
import tempfile
import unittest

from mkdocs.commands.build import build
from mkdocs.config import load_config
from mkdocs.exceptions import Abort

ROOT = pathlib.Path(__file__).resolve().parents[2]
CONFIG = """
site_name: S
site_url: https://example.test/
theme: {name: material, font: false, custom_dir: overrides, static_templates: [robots.txt]}
hooks: [scripts/seo_hook.py]
plugins: []
extra:
  mermaid_loader: assets/mermaid-loader.js
  alternate:
    - {name: 中文, link: /, lang: zh, locale: zh_CN, docs_dir: docs}
    - {name: English, link: /en/, lang: en, locale: en_US, docs_dir: i18n/en}
markdown_extensions:
  - attr_list
  - pymdownx.superfences:
      custom_fences:
        - name: mermaid
          class: mermaid
          format: !!python/name:pymdownx.superfences.fence_code_format
"""


class SeoHook(unittest.TestCase):
    def pages(self, config=CONFIG, **docs):
        """{页名: Markdown} → {页名: 生成的 HTML}"""
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp).resolve()
            shutil.copytree(ROOT / "overrides", root / "overrides")
            (root / "scripts").mkdir()
            shutil.copy(ROOT / "scripts/seo_hook.py", root / "scripts")
            (root / "docs").mkdir()
            for name, text in {"index": "# 首页\n", **docs}.items():
                path = root / f"docs/{name}.md"
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(text, encoding="utf-8")
            (root / "mkdocs.yml").write_text(config, encoding="utf-8")
            build(load_config(str(root / "mkdocs.yml")))
            robots = root / "site/robots.txt"
            index = root / "site/search/search_index.json"
            self.index = json.loads(index.read_text(encoding="utf-8"))["docs"] if index.exists() else None
            self.robots = robots.read_text(encoding="utf-8") if robots.exists() else None
            return {name: (root / f"site/{name}/index.html").read_text(encoding="utf-8") for name in docs}

    def test_written_description(self):
        out = self.pages(a="---\ndescription: 自己写的一句\n---\n# 甲\n", b='---\ndescription: "8"\n---\n# 乙\n',
                         c="---\ndescription:\n---\n# 丙\n\n正文。\n")
        for name, expect in {"a": "自己写的一句", "b": "8", "c": "丙：正文。"}.items():
            self.assertIn(f'<meta name="description" content="{expect}">', out[name])

    def test_description_must_be_text(self):
        for value in ("[a, b]", "\n  - a\n  - b", "8", "2026-12-22"):
            with self.subTest(value), self.assertLogs("mkdocs", logging.ERROR) as log, self.assertRaises(Abort):
                self.pages(bad=f"---\ndescription: {value}\n---\n# 甲\n")
            self.assertIn("bad.md：front matter 的 description 要写成一两句话", "\n".join(log.output))

    def test_broken_front_matter(self):
        """MkDocs 读不了 front matter 时不报错，把整段印在页面上；要报出文件、行号和改法。"""
        for name, head, says in (
                ("冒号加空格", "---\ndescription: 问题关不掉: 五个原因\n---\n", "第 2 行"),
                ("@ 开头", "---\ntitle: 甲\ndescription: @所有人\n---\n", "第 3 行"),
                ("[ 开头", "---\ndescription: [急] 五个原因\n---\n", "第 2 行"),
                ("引号没包住整句", '---\ndescription: "闭环"的五个原因\n---\n', "第 2 行"),
                ("全角冒号", "---\ndescription：五个原因\n---\n", "半角冒号"),
                ("冒号后没空格", "---\ndescription:五个原因\n---\n", "半角冒号"),
                ("键是大写", "---\nTitle: 甲: 乙\n---\n", "第 2 行"),
                ("键是中文", "---\n描述: 甲: 乙\n---\n", "第 2 行"),
                ("键前面有空格", "---\n title: 甲: 乙\n---\n", "第 2 行"),
                ("没有结尾", "---\ndescription: 五个原因\n\n# 甲\n", "单独一行 ---"),
                ("结尾多一个横线", "---\ndescription: 五个原因\n----\n", "单独一行 ---"),
                ("前面有空行", "\n---\ndescription: 五个原因\n---\n", "第一行"),
                ("漏写冒号", "---\ntitle: 甲\ndescription 五个原因\nhide: [toc]\n---\n", "第 3 行"),
                ("没有这一天", "---\ntitle: 甲\ndate: 2026-02-30\n---\n", "加英文引号")):
            with self.subTest(name):
                with self.assertLogs("mkdocs", logging.ERROR) as log, self.assertRaises(Abort):
                    self.pages(bad=head + "# 甲\n")
                self.assertIn("bad.md：front matter", "\n".join(log.output))
                self.assertIn(says, "\n".join(log.output))

    def test_good_front_matter(self):
        out = self.pages(
            quoted='---\ndescription: "问题关不掉: 五个原因"\n---\n# 甲\n', url="---\ndescription: 见 https://a.test/ 和 12:30\n---\n# 甲\n",
            block="---\ndescription: >\n  问题关不掉: 五个原因\nhide:\n  - toc\n---\n# 甲\n", dots="---\ntitle: 甲\n...\n# 甲\n",
            crlf="---\r\ntitle: 甲\r\n---\r\n# 甲\r\n", empty="---\n---\n# 甲\n", none="# 甲\n\n---\n\ntitle: 乙\n\n---\n",
            rule="---\n\n正文先画一条线。\n\n---\n\n注意: 这是正文\n", note="---\n\nNote: a: b\n\n---\n", link="---\n\nhttps://a.test/\n\n---\n", rule_after="---\ntitle: 甲\n---\n---\n\nnote: 正文\n",
            step="---\nstep: 先断电\n\n再开盖。\n", sentence="---\n注意：先断电\n\n---\n", web="---\nhttps://a.test/\n\n---\n",
            code="```yaml\n---\ndescription: a: b\n---\n```\n")
        for name in ("quoted", "block"):
            self.assertIn('<meta name="description" content="问题关不掉: 五个原因">', out[name])

    def test_templates_and_checklists_use_the_heading(self):
        """导航里叫「变更申请」，操作指南也叫「变更申请」；搜索结果里要看得出哪个是模板。"""
        config = CONFIG + """
nav:
  - index.md
  - 模板:
      - 变更申请: core/templates/cr.md
      - 问题清单: core/templates/mil.md
  - 变更申请怎么走: core/how-to.md
"""
        out = self.pages(config=config, **{"core/templates/cr": "# 变更申请 `CR` & 模板\n", "core/templates/mil": "---\ntitle: 自己写的\n---\n# 问题清单模板\n",
                                           "core/how-to": "# 别的大标题\n"})
        for name, expect in {"core/templates/cr": "变更申请 CR &amp; 模板", "core/templates/mil": "自己写的", "core/how-to": "变更申请怎么走"}.items():
            self.assertIn(f"<title>{expect} - S</title>", out[name])

    def test_search_index_keeps_ampersand(self):
        """查询是原样的 GR&R，索引里存成 GR&amp;R 就一条都搜不到；改了会变成别的字符的不动。"""
        self.pages(config=CONFIG.replace("plugins: []", "plugins: [search]"), a="# GR&R 怎么做\n\nGR&R、R&D、`a&copy`、x &amp; y、a&lt;b\n")
        page = next(d for d in self.index if d["location"] == "a/")
        self.assertEqual(page["title"], "GR&R 怎么做")
        for text in ("GR&R、R&D", "a&amp;copy", "x &amp; y", "a&lt;b"):
            self.assertIn(text, page["text"])

    def test_robots(self):
        """只由放在域名根目录的中文站输出，两份 sitemap 都写上；英文站、放在子路径时不输出。"""
        maps = "User-agent: *\nAllow: /\n\nSitemap: https://example.test/sitemap.xml\nSitemap: https://example.test/en/sitemap.xml"
        for url, expect in {"https://example.test/": maps, "https://example.test/en/": None, "https://example.test/sub/": None}.items():
            with self.subTest(url):
                self.pages(config=CONFIG.replace("https://example.test/", url))
                self.assertEqual(self.robots and self.robots.strip(), expect)

    def test_templates_have_no_python_methods(self):
        """Zensical 的模板引擎不认 Python 的字符串方法，迁过去整站建不出来；用过滤器写（split 由 seo_hook.py 补给 MkDocs）。"""
        for path in sorted((ROOT / "overrides").rglob("*.*")):
            code = re.sub(r"\{#.*?#\}", "", path.read_text(encoding="utf-8"), flags=re.S)
            tags = re.findall(r"\{%.*?%\}|\{\{.*?\}\}", code, re.S)
            found = [t for t in tags if re.search(r"\.(split|r?strip|lstrip|replace|format|startswith|endswith|lower|upper|join|items|keys|values|get)\(", t)]
            self.assertEqual(found, [], path.name)

    def test_every_diagram_page_gets_the_loader(self):
        graph = "# 图\n\n{}\nflowchart LR\n  A-->B\n```\n"
        out = self.pages(plain=graph.format("```mermaid"), with_id=graph.format("``` {.mermaid #fig1}"),
                         two=graph.format("```mermaid") + graph.format("``` {.mermaid .wide}"),
                         none='# mermaid\n\n写成 `<pre class="mermaid">`。\n\n``` {.html #x}\n<b>mermaid</b>\n```\n')
        count = {name: html.count('assets/mermaid-loader.js"></script>') for name, html in out.items()}
        self.assertEqual(count, {"plain": 1, "with_id": 1, "two": 1, "none": 0})
        # 主题脚本一看没有 mermaid 就去 unpkg 下载，所以要排在它前面
        self.assertLess(out["with_id"].index("mermaid-loader.js"), out["with_id"].index("assets/javascripts/bundle."))


if __name__ == "__main__":
    unittest.main()
