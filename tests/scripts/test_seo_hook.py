"""scripts/seo_hook.py 和 overrides/main.html 的测试：在临时目录里用真主题建一个小站，看生成的 HTML。

用法：python -m unittest discover -s tests/scripts     # 要装 requirements.txt，不需要先建站
"""
import logging
import pathlib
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
theme: {name: material, font: false, custom_dir: overrides}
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
    def pages(self, **docs):
        """{页名: Markdown} → {页名: 生成的 HTML}"""
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp).resolve()
            shutil.copytree(ROOT / "overrides", root / "overrides")
            (root / "scripts").mkdir()
            shutil.copy(ROOT / "scripts/seo_hook.py", root / "scripts")
            (root / "docs").mkdir()
            for name, text in {"index": "# 首页\n", **docs}.items():
                (root / f"docs/{name}.md").write_text(text, encoding="utf-8")
            (root / "mkdocs.yml").write_text(CONFIG, encoding="utf-8")
            build(load_config(str(root / "mkdocs.yml")))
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
