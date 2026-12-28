"""每页的出处：句子取得对不对，漏了核对和分类拦不拦得住。"""
import json
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
import sources  # noqa: E402


class Collect(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(); self.addCleanup(self.tmp.cleanup)
        self.root = pathlib.Path(self.tmp.name); (self.root / "mkdocs.yml").write_text("site_url: https://own.test/\n", encoding="utf-8")
        for name, value in {"ROOT": self.root, "CONFIG": self.root / "web/src/config", "SITES": {"zh": self.root / "docs", "en": self.root / "i18n/en"}}.items():
            old = getattr(sources, name); setattr(sources, name, value); self.addCleanup(setattr, sources, name, old)

    def write(self, path, text):
        f = self.root / path; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(text, encoding="utf-8")

    def got(self, text):
        self.write("docs/a.md", text); return sources.collect("zh", "a.md")

    def test_footnote_after_the_full_stop(self):
        one = self.got("# 页\n\n第一句。后面这一句才是有出处的那句。[^a] 第三句。\n\n[^a]: [书](https://x.org/a_(b))，2020。\n")
        self.assertEqual(one["https://x.org/a_(b)"], {"title": "书", "said": ["后面这一句才是有出处的那句"]})

    def test_table_row_and_header(self):
        one = self.got("# 页\n\n| 名称 | 现行版[^h] |\n|---|---|\n| 甲 | J 版[^r] |\n\n[^h]: [表](https://x.org/h)\n[^r]: [行](https://x.org/r)\n")
        self.assertEqual(one["https://x.org/h"]["said"], ["表里「现行版」这一列"])
        self.assertEqual(one["https://x.org/r"]["said"], ["甲：J 版"])

    def test_own_links_are_not_sources(self):
        self.assertEqual(self.got("# 页\n\n见[仓库](https://github.com/coo1white/x)和[站](https://own.test/en/)。\n"), {})

    def test_short_sentence_takes_the_one_before(self):
        one = self.got("# 页\n\n领导也牵涉在里面，就找举报渠道。不用先找到证据[^a]。\n\n[^a]: [书](https://x.org/a)\n")
        self.assertEqual(one["https://x.org/a"]["said"], ["领导也牵涉在里面，就找举报渠道。不用先找到证据"])

    def test_line_that_only_lists_sources(self):
        one = self.got("# 页\n\n来源：[甲](https://x.org/a_(b))、[乙](https://x.org/c)。\n")
        self.assertEqual([x["said"] for x in one.values()], [[], []])

    def site(self, checks, basis, **more):
        c = "web/src/config/"
        self.write(c + "taxonomy.json", json.dumps({"chapters": [{"id": "c", "n": 1, "zh": "章", "en": "Chapter"}], "scope": {"off": []}}))
        self.write(c + "pages.json", json.dumps([{"id": "a.md", "chapter": "c"}, {"id": "b.md", "chapter": "c"}]))
        self.write(c + "ready.json", json.dumps({"pages": {"a.md": {"zh": True}, "b.md": {"zh": True}}}))
        self.write(c + "sources.json", json.dumps({"checks": checks, "basis": basis, "own": [], **more}))
        self.write("docs/a.md", "# 甲\n\n一句[出处](https://x.org/)。\n"); self.write("docs/b.md", "# 乙\n\n没有出处。\n")

    def test_new_link_and_unsorted_page_are_reported(self):
        self.site({}, {})
        bad = "\n".join(sources.check()); self.assertIn("https://x.org/", bad); self.assertIn("b.md: 没有公开来源", bad)

    def test_name_and_note(self):
        more = {"names": {"https://x.org/": {"zh": "全名"}}, "notes": {"a.md|https://x.org/": {"zh": "只管一点"}, "b.md|https://x.org/": {"zh": "旧的"}}}
        self.site({"https://x.org/": {"date": "2026-12-28"}}, {"b.md": "example"}, **more)
        self.assertIn("[全名](https://x.org/)，x.org：只管一点\n", sources.build("zh"))
        self.assertEqual(sources.check(), ["sources.json 的 notes 里这一条用不上了，去掉：b.md|https://x.org/"])

    def test_complete(self):
        self.site({"https://x.org/": {"date": "2026-12-28"}}, {"b.md": "example"}); self.assertEqual(sources.check(), [])
        page = sources.build("zh"); self.assertIn("1 页有公开来源，1 页没有", page); self.assertIn("编的教学例子", page)


if __name__ == "__main__":
    unittest.main()
