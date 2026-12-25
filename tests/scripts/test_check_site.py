"""scripts/check_site.py 的测试：每一类问题都放一个反例（必须抓到）和相近的正常写法（不能误报）。

用法：python -m unittest discover -s tests/scripts     # 只用标准库，不需要先建站
"""
import contextlib
import io
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "scripts"))
import check_site  # noqa: E402

BASE = "https://example.test/"


def jump(url):
    return (f'<script>var anchor=window.location.hash.substr(1);location.href="{url}"+(anchor?"#"+anchor:"")</script>'
            f'<meta http-equiv="refresh" content="0; url={url}"><a href="{url}">new</a>')


class Case(unittest.TestCase):
    def problems(self, body="", files=None, base=BASE, page="a/b/index.html"):
        """建一个小站，把 body 放进 page，返回 {文件: [问题]}。"""
        tree = {
            "index.html": '<h1 id="home">首页</h1>',
            "en/index.html": '<h1 id="home">Home</h1>',
            "a/index.html": '<h2 id="sec">节</h2><h2 id="中文">节</h2><a name="old"></a>',
            "assets/x.css": "body{color:red}", "assets/x.js": "", "assets/x.png": "", "assets/mermaid-loader.js": "",
            page: body, **(files or {}),
        }
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            for name, text in tree.items():
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text(text, encoding="utf-8")
            out = {}
            for file, e in check_site.Site(root, base).problems():
                out.setdefault(file, []).append(e)
            return out

    def bad(self, body, expect, **kw):
        with self.subTest(body=body):
            found = [e for es in self.problems(body, **kw).values() for e in es]
            self.assertEqual(len(found), 1, found)
            self.assertIn(expect, found[0])

    def ok(self, body, **kw):
        with self.subTest(body=body):
            self.assertEqual(self.problems(body, **kw), {})


class Links(Case):
    def test_missing_page(self):
        for href in ("../nope/", "/nope/", "/en/a/", "../../../a/nope.html", BASE + "nope/", "//example.test/nope/",
                     "/A/", "/assets/", "/assets/x.png/"):
            self.bad(f'<a href="{href}">x</a>', "打不开")

    def test_good(self):
        for href in ("../", "..", "/", "/.", "", "?q=1", "/en/", "/a", "/a/index.html", "../../assets/x.png", BASE, BASE + "a/",
                     "https://other.test/nope", "mailto:a@b.c", "javascript:void(0)", "tel:1"):
            self.ok(f'<a href="{href}">x</a>')

    def test_anchor(self):
        self.bad('<a href="#nope">x</a>', "锚点不存在")
        self.bad('<a href="/a/#nope">x</a>', "锚点不存在")
        self.bad('<a href="/a/#Sec">x</a>', "锚点不存在")
        for href in ("#here", "#", "#top", "/a/#sec", "/a/#old", "/a/#中文", "/a/#%E4%B8%AD%E6%96%87", "/a/#sec:~:text=x",
                     "/assets/x.png#page=2", "https://other.test/#nope"):
            self.ok(f'<p id="here"></p><a href="{href}">x</a>')

    def test_subpath_site(self):
        base = BASE + "sub/"
        self.ok('<a href="/sub/a/#sec">x</a><a href="/sub">x</a><a href="../">x</a>', base=base)
        self.bad('<a href="/a/">x</a>', "打不开", base=base)
        self.bad('<link rel="stylesheet" href="/assets/x.css">', "缺文件", base=base)


class Redirects(Case):
    def test_good(self):
        self.ok(jump("../a/"), page="old/index.html")
        self.ok(jump("../mid/"), page="old/index.html", files={"mid/index.html": jump("../a/")})
        self.ok('<a href="/old/#sec">x</a>', files={"old/index.html": jump("../a/")})

    def test_missing_target(self):
        found = self.problems(jump("../nope/"), page="old/index.html")
        self.assertEqual(list(found), ["old/index.html"])
        self.assertIn("打不开", found["old/index.html"][0])

    def test_script_and_meta_differ(self):
        page = jump("../a/").replace('location.href="../a/"', 'location.href="../nope/"')
        self.bad(page, "打不开", page="old/index.html")

    def test_loop(self):
        found = self.problems(jump("../two/"), page="one/index.html", files={"two/index.html": jump("../one/")})
        self.assertEqual(sorted(found), ["one/index.html", "two/index.html"])
        self.assertIn("走不到", found["one/index.html"][0])

    def test_anchor_through_redirect(self):
        self.bad('<a href="/old/#nope">x</a>', "锚点不存在", files={"old/index.html": jump("../a/")})


class Files(Case):
    def test_missing(self):
        for html in ('<img src="no.png">', '<img src="/assets/X.png">', '<img src="/assets/x.png" srcset="/assets/x.png 1x, no.png 2x">',
                     '<script src="no.js"></script>', '<link rel="stylesheet" href="no.css">', '<link rel="icon" href="no.png">',
                     '<source src="no.mp4">', '<p style="background:url(no.png)">x</p>', "<style>p{background:url('no.png')}</style>"):
            self.bad(html, "缺文件")
        self.bad('<img src="">', "空的")
        self.bad("", "缺文件", files={"assets/x.css": "p{background:url(no.png)}"})

    def test_good(self):
        self.ok('<img src="/assets/x.png" srcset="/assets/x.png 1x"><img src="data:image/png;base64,AA=="><script src="../../assets/x.js?v=1"></script>'
                '<link rel="stylesheet" href="/assets/x.css"><img src="https://other.test/x.png">'
                '<script>var s = "<img src=no.png>"</script>')
        self.ok("", files={"assets/x.css": "/* url(no.png) */ p{background:url(x.png);mask:url(#m);cursor:url(\"data:image/svg+xml,<svg a='b(c)'/>\")}"})

    def test_external_script_and_style(self):
        for html in ('<script src="https://unpkg.com/x.js"></script>', '<script src="//cdn.test/x.js"></script>',
                     '<link rel="modulepreload" href="https://cdn.test/x.js">', '<link rel="preload" as="script" href="https://cdn.test/x.js">'):
            self.bad(html, "从外部主机加载脚本")
        for html in ('<link rel="stylesheet" href="https://fonts.test/x.css">', '<style>@import "https://cdn.test/x.css";</style>',
                     "<style>@import url(//cdn.test/x.css);</style>"):
            self.bad(html, "从外部主机加载样式")
        self.bad("", "从外部主机加载样式", files={"assets/x.css": "@import url('https://cdn.test/x.css');"})
        self.ok('<link rel="preconnect" href="https://cdn.test"><script src="https://example.test/assets/x.js"></script>')

    def test_files_fetched_by_scripts(self):
        quiz = '<div id="quiz-app" data-src="q.json" data-fsrs="/assets/fsrs.js"></div>'
        self.bad(quiz, "缺文件：q.json", files={"assets/fsrs.js": ""})
        self.bad(quiz, "缺文件：/assets/fsrs.js", files={"a/b/q.json": "{}"})
        self.ok(quiz, files={"a/b/q.json": "{}", "assets/fsrs.js": ""})
        js = {"assets/x.js": 'import("./m/main.mjs").then(f)', "assets/m/main.mjs": 'import{a}from"./c/one.mjs";b=()=>import("./c/two.mjs")',
              "assets/m/c/one.mjs": 'import"../main.mjs";export*from \'./two.mjs\'', "assets/m/c/two.mjs": 'x="from ./no.mjs";import("https://other.test/y.mjs")'}
        self.ok("", files=js)
        for gone, count in {"assets/m/main.mjs": 2, "assets/m/c/one.mjs": 1, "assets/m/c/two.mjs": 2}.items():
            found = self.problems(files={k: v for k, v in js.items() if k != gone})
            self.assertEqual(sum(gone.rsplit("/", 1)[1] in e for es in found.values() for e in es), count, found)

    def test_mermaid_needs_local_loader(self):
        self.bad('<pre class="mermaid"><code>a</code></pre>', "mermaid")
        self.bad('<pre class="mermaid"><code>a</code></pre><script src="https://unpkg.com/mermaid.js"></script>', "外部主机")
        self.ok('<pre class="mermaid"><code>a</code></pre><script src="/assets/mermaid-loader.js"></script>')


class Ids(Case):
    def test_duplicate(self):
        self.bad('<p id="x">1</p><p id="x">2</p>', "id 重复 2 次：x")

    def test_good(self):
        self.ok('<p id="x">1</p><p id="X">2</p><p id="">3</p><p id="">4</p><pre>id="x" &lt;p id="x"&gt;</pre>')


class Markdown(Case):
    def test_leftovers(self):
        for html, kind in {
            "<p><strong>准备</strong>\n- [ ] 一\n- [x] 二</p>": "勾选列表",
            "<p>正文 - [ ] 接在同一行</p>": "勾选框",
            "<p>有三点：\n- 一\n- 二</p>": "列表",
            "<p>有三点：<br />\n* 一</p>": "列表",
            "<div>- <code>a</code></div>": "列表",
            "<div>\n- 一\n- 二\n</div>": "列表",
            "<p>\n- 一</p>": "列表",                                   # 手写的 <p> 里换行再写列表
            "<p>-\u00a0从网页粘来的不换行空格</p>": "列表",
            "<p>- 一\n- 二</p>": "列表",
            "<p>- [ ] 一</p>": "勾选列表",
            "<p><svg></svg> 说明\n- 一</p>": "列表",
            "<p><pre>x</pre>\n- 一</p>": "列表",
            "<h6># 七级</h6>": "标题",
            "<p>## 行首多一个空格</p>": "标题",
            "<p># 行首多一个空格</p>": "标题",
            "<p># 5. 试产验证</p>": "标题",
            "<p># 8D 报告</p>": "标题",
            "<p># 5 个常见错误</p>": "标题",
            "<ol><li>一\n<p>说明。\n4. 四</p></li></ol>": "编号列表",
            "<p>表：\n| a | b |\n|---|---|\n| 1 | 2 |</p>": "表格",
            "<p>表：\na | b\n--- | ---\n1 | 2</p>": "表格",
            '<p>x\n!!! note "提示"\n内容</p>': "提示框",
            '<p>x\n??? question\n内容</p>': "提示框",
            '<p>=== "标签"</p>': "提示框",
            "<p>已有：\n21. 甲\n22. 乙</p>": "编号列表",
            "<p>| a | b |</p>": "表格",
            "<p>|a|b|</p>": "表格",
            "<p>|a-1|b|c|</p>": "表格",
            "<p>|甲|乙\n|1|2</p>": "表格",
            "<div>## 标题</div>": "标题",
            "<p>x\n```yaml</p>": "代码块",
            "<p>这是**加粗**字</p>": "加粗",
            "<td>这是**加粗**字</td>": "加粗",
            "<p>这是 __加粗__ 字</p>": "加粗",
            "<p>5**重点**</p>": "加粗",
            "<p>和/或 **没收尾</p>": "加粗",
            "<p>__init__ 之外的 __main thing__ 也查</p>": "加粗",
            "<div>见 [模板](mil.md)</div>": "链接",
            "<p>见注[^1]</p>": "脚注",
            "<p>见注[^fmea-ap]</p>": "脚注",
            "<p>见注[^gb-2010-9001]</p>": "脚注",             # 里面碰巧有 0-9、a-z，不是正则
            "<p>见注[^data-zone]</p>": "脚注",
            "<nav><a>**粗** 的导航名</a></nav>": "加粗",
            "<title>写 `x` 的标题</title>": "行内代码",
            "<h2>用 <code>**</code> 加粗</h2><nav><a>说明 ** 加粗</a></nav>": "加粗",   # 只放过和标题一字不差的
            "<h2><code>**</code></h2><nav><a>**粗** 的导航名</a></nav>": "加粗",
            "<h2>用 <code>**</code> 加粗</h2><p>用 ** 加粗</p>": "加粗",                 # 正文里漏了反引号还是要报
            "<p>按钮{ .md-button }</p>": "属性",
            "<p>:material-factory: 图标</p>": "图标",
            "<p>一个 ` 没配对</p>": "行内代码",
            "<div><b>{{ count.cards }}</b><span>张</span></div>": "占位符",
            "<p>{{ count.cards }</p>": "占位符",
            "<p>{ count.cards }</p>": "占位符",
            "<pre>x</pre><p>- [ ] 代码块后面</p>": "勾选列表",
        }.items():
            self.bad(html, f"没渲染（{kind}")

    def test_good(self):
        for html in ("<pre><code>- [ ] a\n**b**\n| a |</code></pre>", "<p>CI 里写 <code>${{ secrets.X }}</code></p>", "<p>写成 <code>- [ ] 任务</code> 或 <code>**粗**</code></p>",
                     "<textarea>- [ ] a</textarea>", "<script>var a = '\\n- [ ] x **y**'</script>",
                     "<h1>1. 立项与需求</h1><p>1. 单独一行</p>", "<label>导航</label><a>\n1. 立项</a>",
                     "<table><tr><td>- 5%</td><td># of units</td><td>&gt; 98%</td></tr></table>",
                     "<p>连续 __ 天，崩溃率 ≤ __%，签字 ____，日期 __/__</p>", "<p>2026-12-22 - 改名；5 * 3 * 2；a | b；C# 和 #1</p>",
                     "<p>数组 a[0](见注) 和 {id}，时间 9:30:00</p>".replace("(见注)", " (见注)"),
                     '<ul><li><label><input type="checkbox" disabled></label> 一</li></ul>', "<p>第一行\n2026. 年份</p>"):
            self.ok(html)

    def test_readable_as_is(self):
        """读者看着正常、源码里也没写错的，不能挡合并。"""
        for html in ("<p>连续__天，良率__%，签字__。</p>", "<li>班次__产量__件</li>", "<p>见 __init__.py 和 __main__</p>",
                     "<p>* 经验值，没有公开来源。</p>", "<li>* 不含税</li>", "<p>- 5% 以内</p>", "<p>- <code>a</code></p>",
                     '<p><span class="twemoji"><svg><path/></svg></span> - 已完成</p>', "<p><svg></svg> - 图例</p>",
                     "<p>|偏差| ≤ 0.05 mm 才放行，|x| 是绝对值。</p>", "<p>|Δx| ≤ |Δy|</p>",
                     "<p>5**2 = 25，电话 138****5678</p>", "<p>匹配 docs/**/*.md 或 **/*.png 或 src/**</p>",
                     "<p>The yield target is\n98. We hit it in March.</p>", "<p>正则 [^a-z] 和 [^\\d]</p>", "<p>正则 [^0-9]、[^a-zA-Z0-9_] 和 [^0-9a-z.]</p>"):
            self.ok(html)

    def test_code_in_heading(self):
        """标题里的行内代码，到了 <title>、导航、目录、上一页下一页里就没有代码标记了。"""
        for code in ("**/*.md", "- [ ]", "[文字](a.md)", "**", "{{ x }}", "[^1]", ":material-check:"):
            head = f'写好 <code>{code}</code> 清单<a class="headerlink" href="#x">¶</a>'
            copy = f"写好 {code} 清单"
            self.ok(f'<title>{copy} · 参考 - Loopbook</title><nav><a>\n  {copy}\n</a></nav><h1 id="x">{head}</h1>'
                    f'<nav><span>\n 上一页 {copy}</span></nav>')
            self.ok(f"<nav><a>{copy}</a></nav>", files={"a/index.html": f'<h1 id="sec">{head.replace("#x", "#sec")}</h1><p id="中文"></p><a name="old"></a>'})

    def test_unclosed_code_is_reported(self):
        self.bad("<p><code>a</p><p>- [ ] 看不到了</p>", "没有闭合")


class TableHeads(Case):
    def row(self, *cells, tag="th"):
        return "<table><thead><tr>" + "".join(f"<{tag}>{c}</{tag}>" for c in cells) + "</tr></thead><tbody><tr><td></td><td>1</td></tr></tbody></table>"

    def test_empty(self):
        for first in ("", " ", "&nbsp;", "\u200b", "<br>", "<strong></strong>", '<img src="/assets/x.png" alt="">',
                      '<span class="twemoji"><svg><title>图</title><path/></svg></span>'):
            self.bad(self.row(first, "网页", "Anki"), "表头有空格子：|  | 网页 | Anki |")
        self.bad(self.row("项目", ""), "表头有空格子：| 项目 |  |")
        self.bad(self.row("", ""), "表头有空格子：|  |  |")
        self.bad("<table><tr><th></th><td>1</td></tr></table>", "表头有空格子")            # 竖着的表头
        self.bad(self.row("甲", "乙") + self.row("", "丙"), "表头有空格子：|  | 丙 |")      # 只报有问题的那张

    def test_good(self):
        """正文里的空格子（留给人填的）、只有代码或带说明的图的表头，都不算。"""
        for first in ("对比项", "#", "%", "<code>Cpk</code>", "<strong>项</strong>", '<img src="/assets/x.png" alt="图">',
                      '<span aria-label="勾选"></span>'):
            self.ok(self.row(first, "网页"))
        self.ok(self.row("", "", tag="td"))
        self.ok("<table><tr><th>甲<table><tr>乙<td></td></tr></table></th></tr></table>")   # 表里套表，不能崩
        self.ok('<table><tr><th aria-label="勾选"></th></tr></table>')
        self.ok("<table><tr><th>甲</th></tr></table><p></p><table><tr><td></td></tr></table>")


class Main(Case):
    def run_main(self, tree):
        with tempfile.TemporaryDirectory() as tmp, contextlib.redirect_stdout(io.StringIO()) as out, contextlib.redirect_stderr(out):
            for name, text in tree.items():
                (pathlib.Path(tmp) / name).parent.mkdir(parents=True, exist_ok=True)
                (pathlib.Path(tmp) / name).write_text(text, encoding="utf-8")
            return check_site.main([tmp]), out.getvalue()

    def test_exit_codes(self):
        good = {"index.html": "a", "en/index.html": "b"}
        self.assertEqual(self.run_main(good)[0], 0)
        self.assertEqual(self.run_main({"index.html": "a"})[0], 2)      # 只建了中文站
        code, out = self.run_main({k: '<a href="/nope/">x</a>' for k in good})
        self.assertEqual(code, 1)
        self.assertIn("等 2 页", out)                                    # 每页都有的问题合并成一行


if __name__ == "__main__":
    unittest.main()
