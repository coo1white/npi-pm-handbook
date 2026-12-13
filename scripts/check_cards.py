#!/usr/bin/env python3
"""检查自测卡组格式：docs/practice/decks/*.tsv

每行三列，用 Tab 分隔：正面<TAB>背面<TAB>标签（空格分隔）。
以 # 开头的行是注释（Anki 导入时也会跳过 #separator / #html 等头）。
Anki 导入：文件 → 导入 → 选 .tsv，字段分隔符选 Tab。
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DECKS = sorted((ROOT / "docs" / "practice" / "decks").glob("*.tsv"))


def main() -> int:
    errors, total = 0, 0
    if not DECKS:
        print("没有找到卡组", file=sys.stderr)
        return 1
    for deck in DECKS:
        fronts = set()
        for n, line in enumerate(deck.read_text(encoding="utf-8").splitlines(), 1):
            if not line.strip() or line.startswith("#"):
                continue
            cols = line.split("\t")
            where = f"{deck.relative_to(ROOT)}:{n}"
            if len(cols) != 3:
                print(f"{where}: 需要 3 列（正面/背面/标签），实际 {len(cols)} 列"); errors += 1; continue
            front, back, tags = (c.strip() for c in cols)
            if not front or not back:
                print(f"{where}: 正面或背面为空"); errors += 1
            if front in fronts:
                print(f"{where}: 正面重复「{front[:20]}」"); errors += 1
            if not tags:
                print(f"{where}: 缺标签"); errors += 1
            fronts.add(front); total += 1
    if errors:
        print(f"\n卡组检查失败：{errors} 处问题。", file=sys.stderr)
        return 1
    print(f"卡组检查通过：{len(DECKS)} 个卡组，共 {total} 张卡。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
