"""MkDocs 钩子：把正文里的 {{ count.名字 }} 换成构建时从仓库内容数出来的数。中英两站共用，首页的数字就是这样来的。

口径（数的是读者在这个站里能打开的，所以中英两站各数各的）：
- hardware_steps / software_steps：硬件线、软件线教程各有几步。只数 tutorial/ 下「两位编号-」开头的页，编号必须从 01 连续
- how_to：操作指南篇数，共享内核 + 硬件线 + 软件线三处 how-to/ 的合计，不算各栏的目录页（index.md）
- questions：题库题数，questions/ 下一题一个文件，和做题页读到的是同一份（qb/build.py 的 load；英文站是 load_en，只数译好的）
- cards：自测卡张数，docs/practice/decks/ 里手写的卡，和网页复习用的是同一份（qb/build.py 的 load_cards / load_cards_en）。
  不含题库：由题目生成的 Anki 卡组 question-bank.tsv 已经算在 questions 里，再加就重复了

数不准就让构建失败：名字写错、数出来是 0、教程编号断了、页面在目录里却没进导航、卡组文件没登记（网页复习读不到）。
占位符写坏了、或者这个钩子没登记，花括号会原样留在页面上，由 scripts/check_site.py 拦下。
"""
import pathlib
import re
import sys

from mkdocs.exceptions import PluginError

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "qb"))
import build  # noqa: E402

COUNT = re.compile(r"\{\{\s*count\.(\w+)\s*\}\}")
HOW_TO = re.compile(r"(?:core|hardware|software)/how-to/(?!index\.md$)[^/]+\.md")
_nav: set[str] = set()   # 导航里有的页，on_nav 里取


def pages(files, pattern: str | re.Pattern) -> list[str]:
    found = sorted(f.src_uri for f in files.documentation_pages() if re.fullmatch(pattern, f.src_uri))
    if hidden := [p for p in found if p not in _nav]:
        raise ValueError(f"这些页没进导航，读者找不到：{'、'.join(hidden)}")
    return found


def steps(files, line: str) -> int:
    found = pages(files, rf"{line}/tutorial/\d\d-[^/]+\.md")
    numbers = [int(p.rsplit("/", 1)[1][:2]) for p in found]
    if numbers != list(range(1, len(numbers) + 1)):
        raise ValueError(f"{line}/tutorial/ 的编号不是从 01 连续的：{numbers}")
    return len(found)


def questions(en: bool) -> int:
    found, errs = build.load()
    if en and not errs:
        found, report = build.load_en(found)
        errs = report.errors
    if errs:
        raise ValueError("题库有错，先跑 python scripts/qb/build.py")
    return len(found)


def cards(en: bool) -> int:
    decks = {p.stem for p in (build.DOCS / "practice" / "decks").glob("*.tsv")} - {"question-bank"}
    if decks != set(build.DECKS):
        raise ValueError(f"卡组文件和 scripts/qb/build.py 里登记的 DECKS 对不上：{'、'.join(sorted(decks ^ set(build.DECKS)))}")
    if not en:
        return len(build.load_cards())
    found, report = build.load_cards_en()
    if report.errors:
        raise ValueError("英文卡组有错，先跑 python scripts/qb/build.py")
    return len(found)


COUNTS = {
    "hardware_steps": lambda files, en: steps(files, "hardware"),
    "software_steps": lambda files, en: steps(files, "software"),
    "how_to": lambda files, en: len(pages(files, HOW_TO)),
    "questions": lambda files, en: questions(en),
    "cards": lambda files, en: cards(en),
}


def on_nav(nav, config, files):
    _nav.clear()
    _nav.update(p.file.src_uri for p in nav.pages)
    return nav


def on_page_markdown(markdown, page, config, files):
    en = pathlib.Path(config.docs_dir).resolve() == build.EN

    def fill(match: re.Match) -> str:
        name = match[1]
        try:
            if name not in COUNTS:
                raise ValueError(f"没有这个名字，可用的：{'、'.join(COUNTS)}")
            number = COUNTS[name](files, en)
            if not number:
                raise ValueError("数出来是 0")
        except ValueError as e:
            raise PluginError(f"{page.file.src_uri} 的 {match[0]}：{e}") from e
        return str(number)

    return COUNT.sub(fill, markdown)
