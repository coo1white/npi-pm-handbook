#!/usr/bin/env python3
"""脱敏审计：公开内容里不能出现真实客户名、代工厂名、项目代号。

用法：python scripts/audit.py            # 扫 docs/、根目录的 *.md 和题库 questions/*.yml
退出码非 0 表示有命中，CI 会失败。词表见 scripts/banned-words.txt。
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = [
    w.strip().lower()
    for w in (ROOT / "scripts" / "banned-words.txt").read_text(encoding="utf-8").splitlines()
    if w.strip() and not w.startswith("#")
]
TARGETS = [*ROOT.glob("*.md"), *(ROOT / "docs").rglob("*.md"), *(ROOT / "docs").rglob("*.tsv"),
           *(ROOT / "project").rglob("*.md"), *(ROOT / "questions").glob("*.yml"), ROOT / "mkdocs.yml"]


def pattern(word: str) -> re.Pattern:
    # 英文按单词边界匹配，避免 "byd" 误伤别的词；中文直接子串匹配
    if word.isascii():
        return re.compile(r"(?<![a-z])" + re.escape(word) + r"(?![a-z])", re.I)
    return re.compile(re.escape(word))


def main() -> int:
    pats = [(w, pattern(w)) for w in WORDS]
    hits = 0
    for path in TARGETS:
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for word, pat in pats:
                if pat.search(line):
                    hits += 1
                    print(f"{path.relative_to(ROOT)}:{n}: 出现敏感词「{word}」→ 改成代号（如 A 客户、代工厂 F）")
    if hits:
        print(f"\n脱敏审计失败：{hits} 处命中。", file=sys.stderr)
        return 1
    print(f"脱敏审计通过：扫描 {len(TARGETS)} 个文件，{len(WORDS)} 个敏感词，0 命中。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
