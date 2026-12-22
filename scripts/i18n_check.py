#!/usr/bin/env python3
"""翻译检查：英文站（i18n/en/）的每一页都要说清楚译自哪一页、译的是哪个版本。

中文是唯一的源头。每个译文页开头写 front matter：

    ---
    source: core/how-to/run-mil.md   # 原文路径，相对 docs/
    source_sha: 3f2a9c0d1b4e         # 翻译时原文的 sha256 前 12 位（换行按 LF 算）
    ---

用法：
  python scripts/i18n_check.py                       # 检查，CI 会跑
  python scripts/i18n_check.py -v                    # 同时列出还没翻译的中文页
  python scripts/i18n_check.py --stamp i18n/en/x.md  # 翻译或同步完一页后，把原文当前版本写进 source_sha

报告三样：已翻译几页、还没翻译几页、哪些译文过期了（原文在翻译之后改过）。
退出码非 0 只在三种情况：译文缺 front matter（或缺 source / source_sha），source 指向的原文不存在，
或 source 不是和译文同路径的那一页（多半是从别的页复制来忘了改，盯错原文就永远不会报过期）。
过期和未翻译只提醒，不挡合并：中文先改、英文后跟是正常节奏。
"""
from __future__ import annotations

import hashlib
import pathlib
import re
import sys

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
EN = ROOT / "i18n" / "en"
# 中文站里本身就是英文、不需要翻译的页
NOT_FOR_TRANSLATION = {"en.md"}
FRONT = re.compile(r"\A---[ \t]*\n(.*?\n)?---[ \t]*(\n|\Z)", re.S)


def sha12(path: pathlib.Path) -> str:
    # Windows 上签出的文件可能是 CRLF，内容没变就不该算过期
    return hashlib.sha256(path.read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:12]


def front_matter(text: str) -> dict | None:
    m = FRONT.match(text)
    if not m:
        return None
    try:
        meta = yaml.safe_load(m.group(1) or "") or {}
    except yaml.YAMLError:
        return None
    if not isinstance(meta, dict):
        return None
    # source_sha 按原样的字符串取：全是数字的哈希（如 012345678901）会被 YAML 读成整数、丢掉前导 0
    raw = re.search(r"(?m)^source_sha:[ \t]*['\"]?([^'\"\s#]+)", m.group(1) or "")
    if raw:
        meta["source_sha"] = raw.group(1)
    return meta


def stamp(arg: str) -> int:
    path = pathlib.Path(arg).resolve()
    where = path.relative_to(ROOT) if path.is_relative_to(ROOT) else path
    if not path.is_file():
        print(f"{where}: 文件不存在", file=sys.stderr)
        return 1
    text = path.read_text(encoding="utf-8-sig")
    meta = front_matter(text)
    if not meta or not meta.get("source"):
        print(f"{where}: 先在开头的 front matter 里写 source:（原文路径，相对 docs/），再来盖章", file=sys.stderr)
        return 1
    src = DOCS / str(meta["source"])
    if not src.is_file():
        print(f"{where}: source「{meta['source']}」在 docs/ 下不存在", file=sys.stderr)
        return 1
    new = sha12(src)
    m = FRONT.match(text)
    block = m.group(1) or ""
    if re.search(r"(?m)^source_sha:.*$", block):
        block = re.sub(r"(?m)^source_sha:.*$", f"source_sha: {new}", block)
    else:
        block = re.sub(r"(?m)^(source:.*\n)", rf"\g<1>source_sha: {new}\n", block, count=1)
    path.write_text("---\n" + block + "---" + m.group(2) + text[m.end():], encoding="utf-8")
    old = meta.get("source_sha")
    print(f"{where}: source_sha {old or '（无）'} → {new}（原文 docs/{meta['source']}）")
    return 0


def main(argv: list[str]) -> int:
    if "--stamp" in argv:
        files = argv[argv.index("--stamp") + 1:]
        if not files:
            print("用法：python scripts/i18n_check.py --stamp i18n/en/<页面>.md ...", file=sys.stderr)
            return 2
        return max(stamp(f) for f in files)

    errors, stale, covered, pages = [], [], set(), 0
    for md in sorted(EN.rglob("*.md")) if EN.is_dir() else []:
        pages += 1
        where = md.relative_to(ROOT).as_posix()
        try:
            meta = front_matter(md.read_text(encoding="utf-8-sig"))
        except UnicodeDecodeError:
            errors.append(f"{where}: 不是 UTF-8 编码，另存为 UTF-8")
            continue
        if meta is None:
            errors.append(f"{where}: 缺 front matter（开头写 source: 和 source_sha:）")
            continue
        miss = [k for k in ("source", "source_sha") if not meta.get(k)]
        if miss:
            errors.append(f"{where}: front matter 缺 {', '.join(miss)}"
                          + ("（写好 source 后跑 --stamp 生成 source_sha）" if miss == ["source_sha"] else ""))
            if "source" in miss:
                continue
        src = DOCS / str(meta["source"])
        if not src.is_file():
            errors.append(f"{where}: source「{meta['source']}」在 docs/ 下不存在（原文挪了？改成新路径）")
            continue
        same = md.relative_to(EN).as_posix()
        if str(meta["source"]) != same:
            errors.append(f"{where}: source 写的是「{meta['source']}」，应该是同路径的原文「{same}」")
            continue
        covered.add(same)
        now = sha12(src)
        if meta.get("source_sha") and str(meta["source_sha"]).lower() != now:
            stale.append(f"{where}: 译自 {str(meta['source_sha'])}，原文现在是 {now}（docs/{meta['source']}）")

    zh = sorted(p.relative_to(DOCS).as_posix() for p in DOCS.rglob("*.md"))
    todo = [p for p in zh if p not in covered and p not in NOT_FOR_TRANSLATION]

    print(f"已翻译：{len(covered)} 页（i18n/en/ 下共 {pages} 个文件）")
    print(f"未翻译：{len(todo)} 页（中文站共 {len(zh) - len(NOT_FOR_TRANSLATION & set(zh))} 页需要翻译）")
    if "-v" in argv:
        print("\n".join("  " + p for p in todo))
    if stale:
        print(f"过期（原文改过，译文要跟）：{len(stale)} 页")
        print("\n".join("  " + s for s in stale))
    else:
        print("过期：0 页")
    if errors:
        print("错误：")
        print("\n".join("  " + e for e in errors))
        print(f"\n翻译检查失败：{len(errors)} 处。", file=sys.stderr)
        return 1
    print("翻译检查通过。" + ("过期和未翻译只是提醒。" if stale or todo else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
