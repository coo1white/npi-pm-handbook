#!/usr/bin/env python3
"""只查旧网站（MkDocs，留作退路）；线上的网站由 web/check/pages.test.mjs 查。
检查构建结果里每一页的描述、标题、译文互指（hreflang）、分享标签和语言菜单，以及 robots.txt、sitemap、404 页、旧网址跳转页。
中英两站都构建完再跑。

用法：python scripts/check_seo.py [site 目录，默认 site/]     # 退出码非 0 表示有问题，CI 会失败

查什么：
- 每页恰好一个标题、描述、网址（canonical）和一套 og: / twitter: 标签；属性没有因为漏转义而断开
- 同一个站里标题不重复、描述不重复
- hreflang 用绝对网址，指向真实存在的页面，两边写的完全一样（互指并含自己），有 x-default；
  两站同一路径都有页面就必须互指，没有译文的页不能有
- 语言菜单指向存在的页面，有译文就到译文页
- 英文页的标题、描述和分享标签里没有中文
- noindex 只出现在文件名以下划线开头的投稿模板页上
- robots.txt 只在根目录有，对各家搜索引擎（SEARCHERS）都不挡任何页面，列出两份 sitemap
- 两份 sitemap 合起来正好是全部该收录的页，各管各的语言，不重复；写了日期就得是真日期、不在未来；
  在 GitHub Actions 里一条日期都没有算失败（checkout 少了 fetch-depth: 0），本地没有 git 历史不算
- 404 页中文、英文各有一段正文，各自有到本语言首页的链接；链接都通、资源用绝对路径（任何深度的网址都会显示它）
- 旧网址跳转页：canonical、自动跳转、脚本、手点的链接四处指向同一个存在的页面，保留 #锚点，没有 noindex
页面有没有译文是从两站的输出直接看的，不依赖 seo_hook.py 的判断。只用标准库。
"""
from __future__ import annotations

import collections
import datetime
import os
import pathlib
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin
from urllib.robotparser import RobotFileParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
EN = "en/"
CJK = re.compile(r"[\u3000-\u9fff\uff00-\uffef]")   # 汉字和全角标点
META = ["description", "og:site_name", "og:type", "og:title", "og:description", "og:url", "og:locale", "twitter:card"]


class Head(HTMLParser):
    def __init__(self, text: str) -> None:
        super().__init__(convert_charrefs=True)
        self.titles: list[str] = []
        self.meta = collections.defaultdict(list)
        self.canonical: list[str] = []
        self.alternates: list[tuple[str, str]] = []
        self.menu: list[tuple[str, str]] = []
        self.redirect = ""              # 自动跳转的目标，不是跳转页就为空
        self.links: list[str] = []      # 正文里 <a> 的地址
        self.assets: list[str] = []     # 样式、脚本、图片的地址
        self.sections: dict[str, tuple[list[str], list[str]]] = {}   # 看得见的 <section lang="…">：语言 →（文字，链接）
        self._section: tuple[list[str], list[str]] | None = None
        self.broken: list[str] = []
        self._in_head = self._in_title = False
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
            if self._section:
                self._section[1].append(a["href"])
        if asset := a.get("src") or (tag == "link" and "canonical" not in (a.get("rel") or "") and a.get("href")):
            self.assets.append(asset)
        if tag == "section":
            self._section = self.sections.setdefault(a["lang"], ([], [])) if a.get("lang") and "hidden" not in a else None
        if tag == "head":
            self._in_head = True
        elif tag == "body":
            self._in_head = False
        elif tag == "title" and self._in_head:
            self._in_title = True
            self.titles.append("")
        elif tag == "meta":
            if (a.get("http-equiv") or "").lower() == "refresh":
                self.redirect = (a.get("content") or "").partition("url=")[2]
            if name := a.get("name") or a.get("property"):
                self.meta[name].append(a.get("content") or "")
            if set(a) - {"charset", "name", "property", "content", "http-equiv", "media"}:
                self.broken.append(self.get_starttag_text() or "")
        elif tag == "link" and "canonical" in (a.get("rel") or "").split():
            self.canonical.append(a.get("href") or "")
        elif tag == "link" and "alternate" in (a.get("rel") or "").split() and "hreflang" in a:
            self.alternates.append((a["hreflang"] or "", a.get("href") or ""))
        elif tag == "a" and "md-select__link" in (a.get("class") or "").split():
            self.menu.append((a.get("hreflang") or "", a.get("href") or ""))

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        elif tag == "section":
            self._section = None
        elif tag == "head":
            self._in_head = False

    def handle_data(self, data):
        if self._in_title:
            self.titles[-1] += data
        elif self._section:
            self._section[0].append(data)


SEARCHERS = ["Googlebot", "bingbot", "Baiduspider", "360Spider", "Sogou web spider"]   # 读者多在国内，不能只看 Google


def check_robots(site: pathlib.Path, base: str, pages) -> list[str]:
    if not (site / "robots.txt").is_file():
        return ["没有 robots.txt"]
    text = (site / "robots.txt").read_text(encoding="utf-8")
    robots = RobotFileParser()
    robots.parse(text.splitlines())
    want = [base + "sitemap.xml", base + EN + "sitemap.xml"]
    errs = [] if robots.site_maps() == want else [f"robots.txt 应该列出 {want}，现在是 {robots.site_maps()}"]
    blocked = collections.defaultdict(list)   # 挡住的地址 → 对哪几家
    for agent in SEARCHERS:
        if paths := tuple(p for p in [*pages, "assets/"] if not robots.can_fetch(agent, base + p)):
            blocked[paths].append(agent)
    errs += [f"robots.txt 对 {'、'.join(agents)} 挡住了 /{paths[0]}{f' 等 {len(paths)} 处' if len(paths) > 1 else ''}"
             for paths, agents in blocked.items()]
    if (site / EN / "robots.txt").exists():
        errs.append("/en/robots.txt 不该有：搜索引擎只读根目录那份")
    return errs


def check_sitemaps(site: pathlib.Path, base: str, pages: dict[str, Head]) -> tuple[list[str], int]:
    errs: list[str] = []
    dated = 0
    today = datetime.datetime.now(datetime.timezone.utc).date()
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    for folder in ("", EN):
        name = f"/{folder}sitemap.xml"
        try:
            entries = ET.parse(site / folder / "sitemap.xml").getroot().findall(ns + "url")
        except (OSError, ET.ParseError) as e:
            errs.append(f"{name} 读不了：{e}")
            continue
        listed = collections.Counter((e.findtext(ns + "loc") or "").strip() for e in entries)
        want = {base + p for p, h in pages.items() if p.startswith(EN) == bool(folder) and not h.meta["robots"]}
        errs += [f"{name}：{url} 重复 {n} 次" for url, n in listed.items() if n > 1]
        errs += [f"{name}：{url} 不该收（页面不存在、写了 noindex，或属于另一个站）" for url in sorted(set(listed) - want)]
        errs += [f"{name}：漏了 {url}" for url in sorted(want - set(listed))]
        for e in entries:
            if (day := e.findtext(ns + "lastmod")) is None:
                continue
            dated += 1
            try:
                ok = datetime.date.fromisoformat(day) <= today
            except ValueError:
                ok = False
            if not ok:
                errs.append(f"{name}：{e.findtext(ns + 'loc')} 的日期不对：{day!r}")
    if not dated and os.environ.get("GITHUB_ACTIONS") == "true":
        errs.append("两份 sitemap 里一条日期都没有：多半是工作流的 checkout 少了 fetch-depth: 0，取不到 git 历史")
    return errs, dated


def check_404(site: pathlib.Path, base: str, pages: dict[str, Head]) -> list[str]:
    if not (site / "404.html").is_file():
        return ["没有 404.html"]
    h = Head((site / "404.html").read_text(encoding="utf-8"))
    errs = [] if h.meta["robots"] == ["noindex"] else ["/404.html：应该写 noindex"]
    if h.alternates:
        errs.append("/404.html：不要写 hreflang，主题脚本会据此改写点击")
    errs += [f"/404.html：资源要用绝对路径：{u}" for u in h.assets if not u.startswith(("/", "https://", "data:"))]
    targets = set()
    for href in h.links:
        if not href.startswith(("/", "#", "https://")):
            errs.append(f"/404.html：链接要用绝对路径：{href}")
        url = urljoin(base + "404.html", href).split("#")[0].split("?")[0]
        if url.startswith(base) and url != base + "404.html":
            targets.add(url[len(base):])
    errs += [f"/404.html：链接指向不存在的页面 /{t}" for t in sorted(targets - set(pages))]
    # 标题和顶栏里两种语言都有，所以要看正文那两段
    for lang, name, home in (("zh", "中文", ""), ("en", "英文", EN)):
        text, links = h.sections.get(lang, ([], []))
        if not "".join(text).strip():
            errs.append(f"/404.html：没有{name}说明（看得见的 <section lang=\"{lang}\">）")
        elif base + home not in {urljoin(base + "404.html", link) for link in links}:
            errs.append(f"/404.html：{name}那段里没有到首页 /{home} 的链接")
    return errs


def check_redirect(where: str, text: str, h: Head, base: str, pages) -> list[str]:
    here = base + where.removesuffix("index.html")
    script = re.search(r'location\.href="([^"]*)"\+\(anchor\?"#"\+anchor:""\)', text)
    goes = {"canonical": h.canonical, "自动跳转": [h.redirect], "脚本": [script[1]] if script else [], "链接": h.links}
    targets = {what: [urljoin(here, u) for u in urls] for what, urls in goes.items()}
    errs = []
    if any(len(urls) != 1 for urls in targets.values()) or len({u for urls in targets.values() for u in urls}) != 1:
        errs.append(f"跳转页 /{where}：四处应该各写一次、指向同一页，脚本要保留 #锚点；现在是 {goes}")
    elif not (target := targets["自动跳转"][0]).startswith(base) or unquote(target[len(base):]).split("#")[0] not in pages:
        errs.append(f"跳转页 /{where}：目标不存在，或者又是一个跳转页：{target}")
    if h.meta["robots"]:
        errs.append(f"跳转页 /{where}：不要写 robots 标签，noindex 会让搜索引擎不把旧网址并到新网址")
    return errs


def main() -> int:
    site = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "site"
    base = re.search(r"^site_url:\s*(\S+)", (ROOT / "mkdocs.yml").read_text(encoding="utf-8"), re.M)[1]
    pages: dict[str, Head] = {}   # 网址路径（相对站点根，如 en/core/）→ 解析结果
    redirects: dict[str, tuple[str, Head]] = {}
    for f in sorted(site.rglob("*.html")):
        rel = f.relative_to(site).as_posix()
        if rel.endswith("404.html") or rel.startswith("assets/"):  # assets/ 里的网页是给人下载的，不是本站的页
            continue
        text = f.read_text(encoding="utf-8")
        head = Head(text)
        if head.redirect:
            redirects[rel] = text, head
            continue
        pages[rel.removesuffix("index.html")] = head
    if not any(p.startswith(EN) for p in pages) or "" not in pages:
        print(f"{site} 里没有中英两站的页面：先跑 mkdocs build，再跑 mkdocs build -f mkdocs.en.yml")
        return 2

    errs: list[str] = []

    def path_of(url: str) -> str | None:
        """绝对网址 → pages 的键；不在本站返回 None。"""
        return unquote(url[len(base):]) if url.startswith(base) else None

    seen = {"标题": collections.defaultdict(list), "描述": collections.defaultdict(list)}
    for path, h in pages.items():
        where = "/" + path
        errs += [f"{where}：标签属性断开了，多半是漏转义：{t[:120]}" for t in h.broken]
        for name in META:
            if len(h.meta[name]) != 1 or not h.meta[name][0].strip():
                errs.append(f"{where}：{name} 应该恰好一个且不为空，现在是 {h.meta[name]}")
        if len(h.titles) != 1 or not h.titles[0].strip():
            errs.append(f"{where}：<title> 应该恰好一个且不为空，现在是 {h.titles}")
        if h.canonical != [base + path] or h.meta["og:url"] != h.canonical:
            errs.append(f"{where}：canonical {h.canonical} 和 og:url {h.meta['og:url']} 都应该是 {base + path}")
        template = path.rstrip("/").rsplit("/", 1)[-1].startswith("_")
        if h.meta["robots"] != (["noindex"] if template else []):
            errs.append(f"{where}：只有投稿模板页该写 noindex，现在 robots 是 {h.meta['robots']}")
        lang = "en" if path.startswith(EN) else "zh"
        if lang == "en":
            errs += [f"{where}：英文页的标题或描述里有中文：{t[:80]}" for t in [*h.titles, *(c for name in META for c in h.meta[name])] if CJK.search(t)]
        seen["标题"][lang, "".join(h.titles).strip()].append(where)
        seen["描述"][lang, "".join(h.meta["description"])].append(where)

        twin = path[len(EN):] if path.startswith(EN) else EN + path
        alternates = dict(h.alternates)
        if twin in pages:
            zh, en = sorted((path, twin), key=lambda p: p.startswith(EN))
            want = {"zh": base + zh, "en": base + en, "x-default": base + zh}
            if alternates != want or len(h.alternates) != len(want):
                errs.append(f"{where}：hreflang 应该是 {want}，现在是 {h.alternates}")
        elif h.alternates:
            errs.append(f"{where}：没有译文却写了 hreflang：{h.alternates}")
        errs += [f"{where}：hreflang 指向不存在的页面 {url}" for url in alternates.values() if path_of(url) not in pages]

        menu = {code: path_of(urljoin(base + path, href)) for code, href in h.menu}
        other = "zh" if lang == "en" else "en"
        want_menu = {lang: path, other: twin if twin in pages else ("" if other == "zh" else EN)}
        if menu != want_menu:
            errs.append(f"{where}：语言菜单应该到 {want_menu}，现在到 {menu}")
    for what, groups in seen.items():
        errs += [f"{lang} 站 {len(where)} 页{what}重复「{text[:60]}」：{'、'.join(where[:5])}{' 等' if len(where) > 5 else ''}"
                 for (lang, text), where in groups.items() if len(where) > 1]

    errs += check_robots(site, base, pages)
    sitemap_errs, dated = check_sitemaps(site, base, pages)
    errs += sitemap_errs + check_404(site, base, pages)
    for rel, (text, head) in redirects.items():
        errs += check_redirect(rel, text, head, base, pages)

    if errs:
        print("\n".join(errs))
        print(f"\n页面信息检查失败：{len(errs)} 处")
        return 1
    pairs = sum(1 for p, h in pages.items() if h.alternates and p.startswith(EN))
    en = sum(1 for p in pages if p.startswith(EN))
    print(f"页面信息检查通过：中文 {len(pages) - en} 页、英文 {en} 页，{pairs} 对译文互指；"
          f"{len(redirects)} 个旧网址跳转页、robots.txt、404 页正常；"
          f"sitemap 里 {dated} 条写了日期{'' if dated else '（取不到 git 历史）'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
