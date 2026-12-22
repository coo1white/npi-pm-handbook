"""scripts/check_seo.py 里 robots.txt、sitemap、404 几项的测试，以及 scripts/seo_hook.py 从 git 取日期的测试。

每一类问题放一个反例（必须抓到）和正常写法（不能误报）。取日期的测试要有 git 命令。
用法：python -m unittest discover -s tests/scripts
"""
import datetime
import os
import pathlib
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts"))
import check_seo  # noqa: E402
import seo_hook  # noqa: E402

BASE = "https://example.test/"
PAGES = dict.fromkeys(["", "core/", "en/", "en/core/"], check_seo.Head(""))
ZH = '<section lang="zh"><p>页面找不到</p><a href="/">中文首页</a></section>'
EN = '<section lang="en"><p>Not found</p><a href="/en/">English home</a></section>'
# 和真页面一样：标题两种语言都有，顶栏的语言菜单本来就链到两个首页
PAGE_404 = ('<meta name="robots" content="noindex"><nav><a href="/">中文</a><a href="/en/">English</a></nav>'
            '<h1><span lang="zh">页面找不到</span> / <span lang="en">Page not found</span></h1>')
ROBOTS = "User-agent: *\nAllow: /\n\nSitemap: https://example.test/sitemap.xml\nSitemap: https://example.test/en/sitemap.xml\n"
SITEMAP = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{}</urlset>'


class Files(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = pathlib.Path(tmp.name).resolve()
        (self.root / "en").mkdir()

    def bad(self, errs, expect):
        self.assertEqual(len(errs), 1, errs)
        self.assertIn(expect, errs[0])


class NotFound(Files):
    def check(self, html):
        (self.root / "404.html").write_text(html, encoding="utf-8")
        return check_seo.check_404(self.root, BASE, PAGES)

    def test_good(self):
        self.assertEqual(self.check(PAGE_404 + ZH + EN), [])
        self.assertEqual(self.check(PAGE_404 + EN + ZH), [])

    def test_language_missing(self):
        """标题和顶栏里还有那种语言，正文整段没了，也要报。"""
        self.bad(self.check(PAGE_404 + ZH), "英文")
        self.bad(self.check(PAGE_404 + EN), "中文")

    def test_language_hidden_or_empty(self):
        self.bad(self.check(PAGE_404 + ZH + EN.replace("<section", "<section hidden")), "英文")
        self.bad(self.check(PAGE_404 + ZH + '<section lang="en"><a href="/en/"></a></section>'), "英文")

    def test_language_without_own_home(self):
        self.bad(self.check(PAGE_404 + ZH + EN.replace("/en/", "/en/core/")), "首页 /en/")
        self.bad(self.check(PAGE_404 + ZH.replace('"/"', '"/core/"') + EN), "首页 /")


class Robots(Files):
    def check(self, text):
        (self.root / "robots.txt").write_text(text, encoding="utf-8")
        return check_seo.check_robots(self.root, BASE, PAGES)

    def test_good(self):
        self.assertEqual(self.check(ROBOTS), [])
        self.assertEqual(self.check("User-agent: GPTBot\nDisallow: /\n\n" + ROBOTS), [])   # 不是搜索引擎，挡不挡随维护者

    def test_blocked(self):
        self.bad(self.check(ROBOTS.replace("Allow: /", "Disallow: /core/")), "挡住了 /core/")
        for agent in ("Baiduspider", "Googlebot", "bingbot", "360Spider", "Sogou web spider"):
            with self.subTest(agent):
                self.bad(self.check(f"User-agent: {agent}\nDisallow: /\n\n" + ROBOTS), agent)


class Sitemap(Files):
    def check(self, day="", actions=""):
        date = f"<lastmod>{day}</lastmod>" if day else ""
        for folder in ("", "en/"):
            urls = "".join(f"<url><loc>{BASE}{p}</loc>{date}</url>" for p in PAGES if p.startswith("en/") == bool(folder))
            (self.root / folder / "sitemap.xml").write_text(SITEMAP.format(urls), encoding="utf-8")
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": actions}):
            return check_seo.check_sitemaps(self.root, BASE, PAGES)

    def test_dates(self):
        self.assertEqual(self.check("2026-12-01", "true"), ([], 4))
        self.assertEqual(len(self.check("2999-01-01")[0]), 4)

    def test_no_dates(self):
        """本地没有历史很正常；CI 里一条日期都没有，是 checkout 的 fetch-depth: 0 丢了。"""
        self.assertEqual(self.check(), ([], 0))
        self.bad(self.check(actions="true")[0], "fetch-depth")


class Dates(Files):
    def git(self, *args, day="2026-12-01"):
        when = f"{day}T12:00:00+00:00"
        env = {**os.environ, "GIT_AUTHOR_DATE": when, "GIT_COMMITTER_DATE": when, "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}
        subprocess.run(["git", "-C", str(self.root), "-c", "user.name=t", "-c", "user.email=t@example.test", *args],
                       check=True, capture_output=True, env=env)

    def dates(self, folder="", day="2026-12-01"):
        for name in ("docs/首页.md", "i18n/en/a.md", "questions/q001.yml", "other.txt"):
            (self.root / folder / name).parent.mkdir(parents=True, exist_ok=True)
            (self.root / folder / name).write_text("x", encoding="utf-8")
        self.git("init", "-q")
        self.git("add", ".")
        self.git("commit", "-qm", "x", day=day)
        with mock.patch.object(seo_hook, "ROOT", self.root / folder):
            return seo_hook.content_dates()

    def test_repo_root(self):
        self.assertEqual(self.dates(), dict.fromkeys(["docs/首页.md", "i18n/en/a.md", "questions/q001.yml"], "2026-12-01"))

    def test_moved_into_monorepo(self):
        self.assertEqual(self.dates("apps/handbook"), dict.fromkeys(["docs/首页.md", "i18n/en/a.md", "questions/q001.yml"], "2026-12-01"))

    def test_clock_ahead(self):
        """提交的电脑时钟快了：写今天，不写未来，否则 check_seo.py 会挡住发布。"""
        today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
        self.assertIn(self.dates(day="2037-01-01")["docs/首页.md"], (today, datetime.datetime.now(datetime.timezone.utc).date().isoformat()))

    def test_no_history(self):
        with mock.patch.object(seo_hook, "ROOT", self.root):
            self.assertEqual(seo_hook.content_dates(), {})


if __name__ == "__main__":
    unittest.main()
