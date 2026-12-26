"""scripts/lang_hook.py 的测试：中文页里整段英文标 lang="en"，中文、缩写、代码和已经标过的不动；英文页里的汉字标 lang="zh"。

用法：python -m unittest discover -s tests/scripts
"""
import pathlib
import sys
import unittest

from mkdocs.config import load_config

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts"))
from lang_hook import mark, mark_blocks, mark_runs, mark_zh, on_config  # noqa: E402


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

    def test_a_long_english_run_inside_a_chinese_sentence(self):
        self.assertEqual(mark_runs("<summary>❌「We will fix it later.」错在哪</summary>"),
                         '<summary>❌「<span lang="en">We will fix it later.</span>」错在哪</summary>')
        self.assertEqual(mark_runs('<p>问：<a href="#a b c d e">Do your lines &amp; ours match now?</a></p>'),
                         '<p>问：<a href="#a b c d e"><span lang="en">Do your lines &amp; ours match now?</span></a></p>')

    def test_short_runs_code_and_marked_text_are_not_wrapped(self):
        for html in ("<p>中文 with some English words</p>", "<p>先看 FAT SAT OEE UPH DFM FACA 几个词</p>",
                     "<p>运行 <code>one two three four five six</code></p>", "<pre><code>one two three four five six</code></pre>",
                     '<p>他说 <em lang="en">we will fix it later today</em></p>', "<!-- one two three four five six -->"):
            self.assertEqual(mark_runs(html), html)

    def test_english_letters_in_code_blocks_but_not_commands(self):
        letter = "Subject: Line 2 stopped\n\nHi Lee,\n\nLine 2 stopped at 10:20 because the air pressure dropped. We are checking it now and will write again at noon."
        self.assertEqual(mark_blocks(f"<pre><span></span><code>{letter}</code></pre>"), f'<pre lang="en"><span></span><code>{letter}</code></pre>')
        words = "one two three four five six seven eight nine ten " * 3
        for code in (f"git fetch origin\n{words}", f'<span class="nb">{words}</span>', f"{words} 中文", "one two three"):
            self.assertEqual(mark_blocks(f"<pre><code>{code}</code></pre>"), f"<pre><code>{code}</code></pre>")

    def test_link_titles_written_by_extensions_follow_the_site(self):
        root = pathlib.Path(__file__).resolve().parents[2]
        for name, expected in (("mkdocs.yml", "本节链接"), ("mkdocs.en.yml", None)):
            config = on_config(load_config(str(root / name)))
            self.assertEqual(config.mdx_configs["toc"].get("permalink_title"), expected)

    def test_chinese_on_an_english_page(self):
        zh = '<span lang="zh">{}</span>'.format
        self.assertEqual(mark_zh("<td>8D 问题解决法</td><td>蜂群 / 并行代理</td>"), f"<td>8D {zh('问题解决法')}</td><td>{zh('蜂群 / 并行代理')}</td>")
        self.assertEqual(mark_zh("<li>Steps marked 【内容】 (content) or 【环境】</li>"), f"<li>Steps marked {zh('【内容】')} (content) or {zh('【环境】')}</li>")

    def test_every_hook_is_registered_on_both_sites(self):
        """漏登记不会让构建失败，读屏的语言标记只是悄悄没了。mkdocs.en.yml 写了自己的 hooks 就会整个盖掉中文站的。"""
        root = pathlib.Path(__file__).resolve().parents[2]
        for name in ("mkdocs.yml", "mkdocs.en.yml"):
            self.assertEqual(set(load_config(str(root / name))["hooks"]),
                             {f"scripts/{x}.py" for x in ("qb/hook", "counts_hook", "scenes_hook", "seo_hook", "lang_hook", "search_hook")}, name)

    def test_chinese_outside_the_text_is_left_alone(self):
        for html in ('<a title="中文 > 英文" href="#a">x</a>', "<!-- 中文 -->", "<p>Plain English — “quoted”</p>"):
            self.assertEqual(mark_zh(html), html)


if __name__ == "__main__":
    unittest.main()
