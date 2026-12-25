#!/usr/bin/env python3
"""术语表检查：同一个词不能有两行，中文版和英文版各查一次。

两个分支各加了同一个词，合并时「两边都留」，术语表就会有两行、两种解释，别的检查都看不出来。

算同一个词：大小写、空格、连字符、全角半角、加粗或链接、单复数不同（Merge queue 和 merge-queues）；
一行写了几个叫法的，每个都算（「Change request (CR)」占了 Change request 和 CR，「Float / Slack」占了 Float 和 Slack）；
一行的「英文全称」是另一行的词（SPC 一行、Statistical Process Control 又一行）。
两个意思共用一个缩写，也写在同一行里，用斜杠隔开。中文一栏不查：节拍可以是 CT，也可以是 takt time。

用法：python scripts/check_glossary.py     # 退出码非 0 表示有重复，CI 会失败
只用标准库。
"""
from __future__ import annotations

import pathlib
import re
import sys
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = "core/reference/glossary.md"
PAGES = [ROOT / "docs" / PAGE, ROOT / "i18n" / "en" / PAGE]
CELL = re.compile(r"(?<!\\)\|")   # 「\|」是格子里的竖线
RULE = re.compile(r"\|[\s:|-]+")  # 表头下面那一行 |---|---|
SPLIT = re.compile(r"\s+/\s+|\s*[（(]|[）)]")
LINK = re.compile(r"\[([^\]]*)\]\([^)]*\)|\{\s*#[^}]*\}|<[^<>]*>")  # [词](页面.md) 只留「词」，{#锚点} 和 <span id="…"> 去掉
NOTE = re.compile(r"[（(][^）)]*[）)]")                   # 全称里括号的补充说明


def norm(name: str) -> str:
    name = re.sub("[\u200b\u2060\ufeff]", "", unicodedata.normalize("NFKC", name))  # 全角转半角，去掉看不见的字符
    name = " ".join(re.sub(r"[*`_\-‐‑–]", " ", name).casefold().split())
    name = re.sub(r" ?/ ?", "/", name)
    return re.sub(r"(?<=\w{3})(?<![sui])s$", "", name)  # 复数；MES、class、status、analysis 不动


def names(cells: list[str]) -> list[str]:
    """这一行占了哪几个叫法：词本身、斜杠和括号拆开的每一个，还有英文全称。"""
    term, full = LINK.sub(r"\1", cells[0]), LINK.sub(r"\1", "".join(cells[1:2]))
    found = [term, *SPLIT.split(term), full, NOTE.sub(" ", full)]
    return [n for n in dict.fromkeys(map(norm, found)) if n and n != "—"]


def check(text: str) -> tuple[int, list[tuple[int, str]]]:
    """返回（词条数，[（行号，哪里重复）]）。"""
    seen: dict[str, tuple[int, str]] = {}
    count, errors, in_table = 0, [], False
    for n, line in enumerate(text.splitlines(), 1):
        line = line.strip()
        if not line.startswith("|"):
            in_table = False
        elif RULE.fullmatch(line):
            in_table = True
        elif in_table:
            cells = [c.strip() for c in CELL.split(line)[1:]]
            count += 1
            mine = names(cells)
            clash = next((seen[k] for k in mine if k in seen), None)
            if clash:
                errors.append((n, f"「{cells[0]}」和第 {clash[0]} 行「{clash[1]}」是同一个词，合成一行"))
            for k in mine:
                seen.setdefault(k, (n, cells[0]))
    return count, errors


def main() -> int:
    bad, counts = 0, []
    for path in PAGES:
        rel = path.relative_to(ROOT).as_posix()
        try:
            count, errors = check(path.read_text(encoding="utf-8"))
        except (OSError, UnicodeDecodeError):
            print(f"{rel}: 读不了，文件不在或不是 UTF-8；页面挪了就改 {pathlib.Path(__file__).name} 里的 PAGE"); bad += 1; continue
        if not count:
            errors.append((1, "没找到术语表的表格"))
        for n, why in errors:
            print(f"{rel}:{n}: {why}")
        bad += len(errors)
        counts.append(count)
    if bad:
        print(f"\n术语表检查失败：{bad} 处问题。", file=sys.stderr)
        return 1
    print(f"术语表检查通过：中文 {counts[0]} 条，英文 {counts[1]} 条，没有重复的词。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
