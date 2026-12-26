#!/usr/bin/env python3
"""记下哪几页由 AI 对照公开资料核对过。真的逐条核对过才能记；没有人审过这一页，这里不写谁审过。

用法：python web/read/approve.py zh,en "ASQ、SAE AS13000A" core/how-to/run-8d.md
第一个参数是核对过的那种语言：zh、en，两种都核对过写 zh,en。没核对过的那种不会跟着变。第二个参数是对照了什么，写短一点。
写进 src/config/review.json：状态、对照了什么、每种语言的日期和当时那一版的指纹。以后这一页改了，日期还在，node check/all.mjs 会提醒再核对一次。
"""
import datetime
import json
import sys

from read import LANGS, ROOT, WEB, fingerprint

FILE = WEB / "src/config/review.json"


def approve(review: dict, languages: list[str], against: str, pages: list[str], today: str) -> list[str]:
    """改 review，返回问题；有一个问题就什么都不该写。"""
    problems = [f"没有这种语言：{lang}" for lang in languages if lang not in LANGS]
    if not against.strip():
        problems.append("没写对照了什么")
    for page in pages if not problems else []:
        if page.startswith("quiz/"):
            problems.append(f"{page}：题目不在这个文件里，指纹管不住，不能这样标")
        for lang in languages:
            folder = (ROOT / LANGS[lang][0]).resolve()
            path = (folder / page).resolve()
            # 路径要和网站用的一字不差，不然记下了也对不上
            if not path.is_file() or path.suffix != ".md" or not path.is_relative_to(folder) or path.relative_to(folder).as_posix() != page:
                problems.append(f"没有这一页（{lang}）：{page}")
                continue
            record = review["pages"].setdefault(page, {"status": "checked"})
            record["against"] = against.strip()
            record[lang] = {"date": today, "mark": fingerprint(path)}
    return problems


def dump(review: dict) -> str:
    """一页一行，改了哪一页一眼看得出。"""
    rows = ",\n".join(f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}" for k, v in review["pages"].items())
    return f'{{\n "_": {json.dumps(review["_"], ensure_ascii=False)},\n "pages": {{\n{rows}\n }}\n}}\n'


def main(languages: str, against: str, pages: list[str]) -> int:
    review = json.loads(FILE.read_text(encoding="utf-8"))
    problems = approve(review, languages.split(","), against, pages, datetime.datetime.now(datetime.timezone.utc).date().isoformat())
    if problems:
        print("\n".join(problems) + "\n什么都没记。")
        return 1
    FILE.write_text(dump(review), encoding="utf-8")
    print(f"记下了 {len(pages)} 页（{languages}）")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2], sys.argv[3:]) if len(sys.argv) > 3 else print(__doc__) or 2)
