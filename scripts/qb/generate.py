#!/usr/bin/env python3
"""题库预生成：不依赖 MkDocs，把题库生成物直接写进 docs/，给不跑钩子的构建工具用（如 Zensical）。

和 scripts/qb/hook.py 用同一份逻辑（build.load / build.outputs），只是写文件而不是往 MkDocs 的文件列表里加。
生成物（docs/quiz/all.md、docs/quiz/questions.json、docs/practice/decks/question-bank.tsv）不进仓库，见 .gitignore。

用法：
  python scripts/qb/generate.py            # 校验并写到 docs/
  python scripts/qb/generate.py --clean    # 删掉 docs/ 里的生成物（切回 MkDocs 钩子时用）
  zensical build                           # 之后再构建
"""
from __future__ import annotations

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build  # noqa: E402


def main(argv: list[str]) -> int:
    if "--clean" in argv:
        for rel in build.outputs([]):
            (build.DOCS / rel).unlink(missing_ok=True)
        print("已删除 docs/ 里的题库生成物")
        return 0
    qs, errs = build.load()
    if errs:
        print("题库检查失败：\n" + "\n".join(errs), file=sys.stderr)
        return 1
    for rel, text in build.outputs(qs).items():
        path = build.DOCS / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        # 内容没变就不重写，免得 serve 时无意义地重建
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            path.write_text(text, encoding="utf-8")
    print(f"题库生成物已写到 {build.DOCS}（{len(qs)} 题）")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
