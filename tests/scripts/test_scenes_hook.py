"""scripts/scenes_hook.py 的测试。"""
import re
import sys
import unittest

from sandbox import REPO

sys.path.insert(0, str(REPO / "scripts"))
import scenes_hook  # noqa: E402


def out(text):
    return scenes_hook.on_page_markdown(text, None, None, None)


class ScenesHook(unittest.TestCase):
    def test_scene_links_become_text(self):
        self.assertEqual(out("接着[质量不放行](../../scenes/quality-holds-shipment.md)往下写。"), "接着质量不放行往下写。")
        self.assertEqual(out("[a](scenes/x.md) [b](../scenes/y.md#say)"), "a b")

    def test_other_links_stay(self):
        for text in ("[a](../reference/x.md)", "[a](https://x.test/scenes/x.md)", "[a](../scenes.md)", "![图](../../scenes/x.png)", "[a](../b/scenes/x.md)"):
            self.assertEqual(out(text), text)

    def test_nothing_is_left_in_the_real_pages(self):
        """正文里每一个指向场景练习的链接都认得出来，不管写成哪种样子。"""
        for root in ("docs", "i18n/en"):
            for path in (REPO / root).rglob("*.md"):
                self.assertNotRegex(out(path.read_text(encoding="utf-8")), r"scenes/[\w-]+\.md", str(path))

    def test_hook_is_switched_on(self):
        self.assertTrue(re.search(r"^  - scripts/scenes_hook\.py\b", (REPO / "mkdocs.yml").read_text(encoding="utf-8"), re.M))


if __name__ == "__main__":
    unittest.main()
