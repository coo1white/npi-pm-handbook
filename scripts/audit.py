#!/usr/bin/env python3
"""脱敏审计：公开内容里不能出现真实客户名、代工厂名、项目代号。

用法：python scripts/audit.py            # 扫 docs/、i18n/、project/、根目录的 *.md、mkdocs*.yml 和题库 questions/*.yml
退出码非 0 表示有命中，CI 会失败。

词表分两层：
- 公开词表 scripts/banned-words.txt：只放通用的大品牌，谁来贡献都该挡。
- 私有词表：维护者自己的相关方名单，不进仓库。来源二选一或都用：
  环境变量 AUDIT_EXTRA_WORDS（CI 里来自同名 secret，一行一个或逗号分隔），
  本地文件 private/banned-words.txt（private/ 已在 .gitignore）。
"""
import os
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PRIVATE_FILE = ROOT / "private" / "banned-words.txt"


def load_words() -> tuple[list[str], int]:
    """返回（全部词，私有词个数）。私有词只计数，不打印，避免在 CI 日志里露出来。"""
    def parse(text: str) -> list[str]:
        out = []
        for line in text.replace(",", "\n").splitlines():
            w = line.strip().lower()
            if w and not w.startswith("#"):
                out.append(w)
        return out

    public = parse((ROOT / "scripts" / "banned-words.txt").read_text(encoding="utf-8"))
    private = parse(os.environ.get("AUDIT_EXTRA_WORDS", ""))
    if PRIVATE_FILE.exists():
        private += parse(PRIVATE_FILE.read_text(encoding="utf-8"))
    private = sorted(set(private) - set(public))
    return public + private, len(private)


WORDS, N_PRIVATE = load_words()
PRIVATE_WORDS = set(WORDS[len(WORDS) - N_PRIVATE:])
TARGETS = [*ROOT.glob("*.md"), *(ROOT / "docs").rglob("*.md"), *(ROOT / "docs").rglob("*.tsv"),
           *(ROOT / "i18n").rglob("*.md"),  # 译文和原文一样要脱敏
           *(ROOT / "project").rglob("*.md"), *(ROOT / "questions").glob("*.yml"),
           *ROOT.glob("mkdocs*.yml")]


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
                    shown = "私有词表中的一项" if word in PRIVATE_WORDS else f"「{word}」"
                    print(f"{path.relative_to(ROOT)}:{n}: 出现敏感词{shown} → 改成代号（如 A 客户、代工厂 F）")
    if hits:
        print(f"\n脱敏审计失败：{hits} 处命中。", file=sys.stderr)
        return 1
    if N_PRIVATE == 0:
        print("提醒：没有读到私有词表（AUDIT_EXTRA_WORDS 或 private/banned-words.txt），只按公开词表审计。")
    print(f"脱敏审计通过：扫描 {len(TARGETS)} 个文件，{len(WORDS)} 个敏感词（其中私有 {N_PRIVATE} 个），0 命中。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
