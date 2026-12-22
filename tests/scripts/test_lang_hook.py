"""scripts/lang_hook.py 的测试：整段英文标 lang="en"，中文、缩写、代码和已经标过的不动。

用法：python -m unittest discover -s tests/scripts
"""
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts"))
from lang_hook import mark  # noqa: E402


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


if __name__ == "__main__":
    unittest.main()
