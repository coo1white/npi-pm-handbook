"""scripts/lang_hook.py 的测试：中文页里整段英文标 lang="en"，中文、缩写、代码和已经标过的不动；英文页里的汉字标 lang="zh"。

用法：python -m unittest discover -s tests/scripts
"""
import pathlib
import sys
import unittest

from mkdocs.config import load_config

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts"))
from lang_hook import mark, mark_zh  # noqa: E402


class Lang(unittest.TestCase):
    def same(self, html):
        self.assertEqual(mark(html), html)

    def test_english_cell(self):
        self.assertEqual(mark("<tr><td>开场</td><td><em>Let's get started.</em></td></tr>"),
                         "<tr><td>开场</td><td lang=\"en\"><em>Let's get started.</em></td></tr>")

    def test_only_the_english_part_of_a_mixed_line(self):
        self.assertEqual(mark('<p>可以说\n<em class="x">I will get back to you.</em> 不要说</p>'),
                         '<p>可以说\n<em lang="en" class="x">I will get back to you.</em> 不要说</p>')

    def test_outermost_only(self):
        self.assertEqual(mark("<ul><li><p>We are on track.</p></li></ul>"), '<ul><li lang="en"><p>We are on track.</p></li></ul>')

    def test_acronyms_and_names_are_left_alone(self):
        self.same("<td>DFM / DFA / FAT / SAT</td><li>OEE</li><td>Kestrel</td><td>question-bank.tsv</td><p>中文 with some English words</p>")

    def test_code_does_not_count(self):
        self.same("<p><code>git add some file</code></p><pre><code>one two three four</code></pre>")

    def test_existing_lang_wins(self):
        self.same('<p lang="en">We are on track.</p><p><span lang="fr">Bonjour tout le monde</span></p>'
                  '<div lang="en"><p>We are on track.</p></div>')

    def test_a_marked_item_does_not_hide_its_siblings(self):
        self.assertEqual(mark('<ul><li lang="fr">Bonjour</li><li>We are on track.</li></ul>'),
                         '<ul><li lang="fr">Bonjour</li><li lang="en">We are on track.</li></ul>')

    def test_unclosed_and_void_tags(self):
        self.assertEqual(mark("<ul><li>中文<li>We are on track.</ul><p>a<br>b</p>"),
                         '<ul><li>中文<li lang="en">We are on track.</ul><p>a<br>b</p>')

    def test_chinese_on_an_english_page(self):
        zh = '<span lang="zh">{}</span>'.format
        self.assertEqual(mark_zh("<td>8D 问题解决法</td><td>蜂群 / 并行代理</td>"), f"<td>8D {zh('问题解决法')}</td><td>{zh('蜂群 / 并行代理')}</td>")
        self.assertEqual(mark_zh("<li>Steps marked 【内容】 (content) or 【环境】</li>"), f"<li>Steps marked {zh('【内容】')} (content) or {zh('【环境】')}</li>")

    def test_every_hook_is_registered_on_both_sites(self):
        """漏登记不会让构建失败，读屏的语言标记只是悄悄没了。mkdocs.en.yml 写了自己的 hooks 就会整个盖掉中文站的。"""
        root = pathlib.Path(__file__).resolve().parents[2]
        for name in ("mkdocs.yml", "mkdocs.en.yml"):
            self.assertEqual(set(load_config(str(root / name))["hooks"]),
                             {f"scripts/{x}.py" for x in ("qb/hook", "counts_hook", "seo_hook", "lang_hook")}, name)

    def test_chinese_outside_the_text_is_left_alone(self):
        for html in ('<a title="中文 > 英文" href="#a">x</a>', "<!-- 中文 -->", "<p>Plain English — “quoted”</p>"):
            self.assertEqual(mark_zh(html), html)


if __name__ == "__main__":
    unittest.main()
