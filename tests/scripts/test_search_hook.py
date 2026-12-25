"""scripts/search_hook.py 的测试：词典、切法、只改该改的地方，以及主题变了要报错。

用法：python -m unittest discover -s tests/scripts     # 要装 requirements.txt，不需要先建站
搜索结果本身由 tests/quiz/search.test.js 看住。
"""
import json
import pathlib
import sys
import tempfile
import unittest
from collections import Counter
from types import SimpleNamespace as Obj

import material
from mkdocs.exceptions import PluginError

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
import search_hook as hook  # noqa: E402

WORKER = next(pathlib.Path(material.__file__).parent.glob("templates/assets/javascripts/workers/search.*.js"))


class Words(unittest.TestCase):
    def test_words_are_runs_seen_on_their_own(self):
        words = hook.learn(Counter({"启动": 2, "项目": 3, "第一次项目启动会": 1, "只见一次": 1, "这一段比四个字长": 9}))
        self.assertEqual(words, {"启动", "项目"})
        self.assertEqual(hook.cut("第一次项目启动会", words), ["第一次", "项目", "启动", "会"])

    def test_compound_of_two_words_is_split(self):
        words = hook.learn(Counter({"停线": 2, "通知": 2, "停线通知": 5}))
        self.assertEqual(hook.cut("停线通知", words), ["停线", "通知"])

    def test_repeated_leftovers_become_words(self):
        words = hook.learn(Counter({"项目": 2, "这个项目复盘": 2, "上次项目复盘": 1}))
        self.assertIn("复盘", words)

    def test_nothing_is_lost(self):
        words = hook.learn(Counter({"良率": 2, "产线": 2}))
        for run in ("良率", "良", "率良率产线停", "产线良率", "没有认识的词"):
            self.assertEqual("".join(hook.cut(run, words)), run)


class Build(unittest.TestCase):
    def build(self, language="zh", worker=None):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.site = pathlib.Path(tmp.name)
        self.index, self.js = self.site / "search/search_index.json", self.site / "assets/javascripts/workers" / WORKER.name
        self.docs = [{"location": "a/", "title": "启动", "text": "<p>项目启动会，FAT &amp; <code>启动</code></p>"},
                     {"location": "b/", "title": "项目", "text": "项目", "tags": ["项目启动"]}]
        for path, text in ((self.index, json.dumps({"config": {"lang": ["zh"]}, "docs": self.docs})),
                           (self.js, worker or WORKER.read_text(encoding="utf-8"))):
            path.parent.mkdir(parents=True)
            path.write_text(text, encoding="utf-8")
        self.config = Obj(theme={"language": language}, site_dir=str(self.site))
        self.before = self.index.read_bytes(), self.js.read_bytes()
        hook.on_post_build(self.config)

    def test_only_separators_are_added(self):
        self.build()
        docs = json.loads(self.index.read_text(encoding="utf-8"))["docs"]
        self.assertEqual(docs[0]["text"], "<p>项目\u200b启动\u200b会，FAT &amp; <code>启动</code></p>")
        self.assertEqual(json.loads(json.dumps(docs, ensure_ascii=False).replace("\u200b", "")), self.docs)

    def test_english_site_is_untouched(self):
        self.build(language="en")
        self.assertEqual((self.index.read_bytes(), self.js.read_bytes()), self.before)

    def test_theme_query_function_is_replaced_once(self):
        self.build()
        js = self.js.read_text(encoding="utf-8")
        self.assertNotIn("Uint16Array", js)
        self.assertEqual(hook.patch(js), js)   # 再跑一次不变

    def test_changed_theme_fails_the_build(self):
        with self.assertRaisesRegex(PluginError, "找到 0 个"):
            self.build(worker="function fe(t,e){return [t]}")


if __name__ == "__main__":
    unittest.main()
