#!/usr/bin/env python3
"""检查自测卡组格式：docs/practice/decks/*.tsv

每行三列，用 Tab 分隔：正面<TAB>背面<TAB>标签（空格分隔）。
以 # 开头的行是注释（Anki 导入时也会跳过 #separator / #html 等头）。
Anki 导入：文件 → 导入 → 选 .tsv，字段分隔符选 Tab。
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DECKS = sorted((ROOT / "docs" / "practice" / "decks").glob("*.tsv"))
NOTHING = re.compile(r"<[^>]*>|&nbsp;|[\s\u200b-\u200f\u2060\ufeff]")  # 去掉这些还剩东西，才算有内容
MARKUP = re.compile(r"<(?!br>)[A-Za-z/!?]|&#?\w+;")  # Anki 当 HTML，网页当纯文字，两边显示不一样；只有 <br> 两边都是换行
LOST_CARD = re.compile(r"#(?!\s|[a-z ]+:).*\t.*\t")  # 「#8 螺丝<TAB>…<TAB>…」是卡，不是「# 注释」或「#separator:tab」


def main() -> int:
    errors, total = 0, 0
    if not DECKS:
        print("没有找到卡组", file=sys.stderr)
        return 1
    for deck in DECKS:
        fronts, before = {}, total
        try:
            text = deck.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            print(f"{deck.relative_to(ROOT)}: 不是 UTF-8 编码，另存为 UTF-8"); errors += 1; continue
        if text.startswith("\ufeff"):
            print(f"{deck.relative_to(ROOT)}: 开头有 BOM，第一行会认错，另存为不带 BOM 的 UTF-8"); errors += 1
            text = text[1:]
        for n, line in enumerate(text.splitlines(), 1):
            where = f"{deck.relative_to(ROOT)}:{n}"
            if LOST_CARD.match(line):
                print(f"{where}: 正面以 # 开头，整张卡会被当成注释丢掉，换个写法（真是注释就在 # 后空一格）"); errors += 1
            if not line.strip() or line.startswith("#"):
                continue
            cols = line.split("\t")
            if len(cols) != 3:
                print(f"{where}: 需要 3 列（正面/背面/标签），实际 {len(cols)} 列"); errors += 1; continue
            front, back, tags = (c.strip() for c in cols)
            if not NOTHING.sub("", front) or not NOTHING.sub("", back):
                print(f"{where}: 正面或背面为空"); errors += 1
            if front.startswith('"') or back.startswith('"'):
                print(f"{where}: 不要以英文引号开头，Anki 会一直读到下一个引号，把后面的卡吞进来；换成「」或在前面加字"); errors += 1
            if m := MARKUP.search(front + "\t" + back):
                print(f"{where}: 「{m[0]}」会被 Anki 当成 HTML，网页却原样显示；换个写法，换行只用 <br>"); errors += 1
            key = " ".join(front.split())
            if key in fronts:
                print(f"{where}: 正面和第 {fronts[key]} 行重复「{front[:20]}」"); errors += 1
            if not tags:
                print(f"{where}: 缺标签"); errors += 1
            fronts.setdefault(key, n); total += 1
        if total == before:
            print(f"{deck.relative_to(ROOT)}: 没有卡"); errors += 1
    if errors:
        print(f"\n卡组检查失败：{errors} 处问题。", file=sys.stderr)
        return 1
    print(f"卡组检查通过：{len(DECKS)} 个卡组，共 {total} 张卡。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
