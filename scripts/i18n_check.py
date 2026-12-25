#!/usr/bin/env python3
"""翻译检查：英文站（i18n/en/）的每一页、每道题、每个卡组都要说清楚译自哪里、译的是哪个版本。

中文是唯一的源头。每个译文页开头写 front matter：

    ---
    source: core/how-to/run-mil.md   # 原文路径，相对 docs/
    source_sha: 3f2a9c0d1b4e         # 翻译时原文的 sha256 前 12 位（换行按 LF 算）
    ---

题目和自测卡的译文按文件名对应原文，不写 source，只记版本：

    i18n/en/questions/q001.yml          source_sha: 3f2a9c0d1b4e    （原文 questions/q001.yml；--stamp 还会记下 source_answer）
    i18n/en/practice/decks/npi.tsv      第一行 #source_sha:3f2a9c0d1b4e   （原文 docs/practice/decks/npi.tsv；--stamp 还会记下 #source_ids:）

这里只看有没有译、过没过期；译文结构对不对由 scripts/qb/build.py 检查。

用法：
  python scripts/i18n_check.py                       # 检查，CI 会跑
  python scripts/i18n_check.py -v                    # 同时列出还没翻译的中文页、题目、卡组
  python scripts/i18n_check.py --stamp i18n/en/x.md  # 翻译或同步完一页后，把原文当前版本写进 source_sha
                                                     # .yml 题目和 .tsv 卡组也一样
                                                     # 会打印上次盖章以来中文改过的行：盖章只说明版本，译文跟没跟上要人逐行对

报告三样：已翻译多少、还没翻译多少、哪些译文过期了（原文在翻译之后改过）。
退出码非 0 只在三种情况：译文没写清译自哪里（缺 front matter、source 或 source_sha），对应的原文不存在，
或 source 不是和译文同路径的那一页（多半是从别的页复制来忘了改，盯错原文就永远不会报过期）。
过期和未翻译只提醒，不挡合并：中文先改、英文后跟是正常节奏。
"""
from __future__ import annotations

import difflib
import hashlib
import os
import pathlib
import re
import subprocess
import sys

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
EN = ROOT / "i18n" / "en"
# 按文件名对应的译文：（叫什么、量词，译文目录，原文目录，扩展名）
PAIRED = [
    ("题目", "题", EN / "questions", ROOT / "questions", ".yml"),
    ("自测卡组", "组", EN / "practice" / "decks", DOCS / "practice" / "decks", ".tsv"),
]
# 中文站里本身就是英文、不需要翻译的页
NOT_FOR_TRANSLATION = {"en.md"}
FRONT = re.compile(r"\A---[ \t]*\n(.*?\n)?---[ \t]*(\n|\Z)", re.S)
SHA = re.compile(r"(?m)^#?source_sha:[ \t]*['\"]?([^'\"\s#]+)")


def sha12(path: pathlib.Path) -> str:
    return sha12_bytes(path.read_bytes())


def sha12_bytes(data: bytes) -> str:
    # Windows 上签出的文件可能是 CRLF，内容没变就不该算过期
    return hashlib.sha256(data.replace(b"\r\n", b"\n")).hexdigest()[:12]


def recorded_sha(text: str) -> str | None:
    """译文里记的 source_sha，按原样的字符串取：全是数字的哈希（如 012345678901）会被 YAML 读成整数、丢掉前导 0。"""
    m = SHA.search(text)
    return m.group(1) if m else None


def rows(text: str) -> list[list[str]]:
    """卡组里的卡：每行按 Tab 切开，跳过空行和 # 开头的行。"""
    return [[c.strip() for c in line.split("\t")] for line in text.splitlines() if line.strip() and not line.startswith("#")]


def card_ids(text: str) -> list[str]:
    """中文卡组每张卡的编号，由正面算出。做题记录按它存，卡片调换顺序时不丢。"""
    return [hashlib.sha1(c[0].encode("utf-8")).hexdigest()[:8] for c in rows(text)]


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
    if sha := recorded_sha(m.group(1) or ""):
        meta["source_sha"] = sha
    return meta


def git(*args: str, data: bytes = b"") -> bytes:
    """git 的输出；没装 git、不在仓库里或命令失败，返回空。"""
    try:
        run = subprocess.run(["git", "-C", str(ROOT), *args], input=data, capture_output=True)
    except OSError:
        return b""
    return run.stdout if run.returncode == 0 else b""


def committed(src: pathlib.Path, sha: str) -> str | None:
    """git 历史里指纹是 sha 的那一版原文。合并提交里才出现的版本也找（-m）；文件挪过位置，之前的找不到。"""
    raw = git("log", "--full-history", "-m", "--raw", "--no-abbrev", "--format=", "--", src.relative_to(ROOT).as_posix())
    for blob in dict.fromkeys(b for line in raw.decode().splitlines() for b in line.split()[2:4] if b.strip("0")):
        data = git("cat-file", "blob", blob)
        if sha12_bytes(data) == sha:
            return data.decode("utf-8", "replace")
    return None


def show_changes(src: pathlib.Path, old: str | None) -> None:
    """盖章前后各是哪一版中文，差在哪几行。只提醒，不影响盖章和退出码。"""
    if not old or old.lower() == sha12(src):
        return  # 新译的页，或中文没变
    before = committed(src, old.lower())
    if before is None:
        print(f"  找不到上次盖章时的中文（{old}）：没提交过、文件挪过位置，或仓库没拉全历史。列不出改了哪几行，请通读一遍对照")
        return
    a, b = before.splitlines(), src.read_text(encoding="utf-8").splitlines()
    print("  上次盖章以来中文改过这些行（- 旧，+ 新，数字是行号，… 是没变的部分）。逐行看英文改了没有：")
    for kind, i, i2, j, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if kind == "equal":
            continue
        old_lines, new_lines = a[i:i2], b[j:j2]
        if len(old_lines) == len(new_lines):
            old_lines, new_lines = zip(*map(around_change, old_lines, new_lines))
        print("".join(f"  - {n}: {x}\n" for n, x in enumerate(old_lines, i + 1) if x.strip())
              + "".join(f"  + {n}: {x}\n" for n, x in enumerate(new_lines, j + 1) if x.strip()), end="")


def around_change(old: str, new: str, keep: int = 20) -> tuple[str, str]:
    """中文一段就是一行，很长：只留从第一处到最后一处改动，前后各带 keep 个字。"""
    head = len(os.path.commonprefix([old, new]))
    tail = len(os.path.commonprefix([old[head:][::-1], new[head:][::-1]]))
    start, end = (head - keep if head > keep else 0), (tail - keep if tail > keep else 0)
    return tuple(("…" if start else "") + x[start:len(x) - end] + ("…" if end else "") for x in (old, new))


def stamp_paired(path: pathlib.Path, where, src: pathlib.Path) -> int:
    if not src.is_file():
        print(f"{where}: 原文 {src.relative_to(ROOT)} 不存在，译文的文件名要和原文一样", file=sys.stderr)
        return 1
    text, new = path.read_text(encoding="utf-8-sig"), sha12(src)
    old = recorded_sha(text)
    if path.suffix == ".tsv":  # Tab 分隔的文件没有别处可记，写成开头两行注释
        # 连每张中文卡的编号一起记：原文以后加删、调换卡片，build.py 才知道每张译文对应哪张卡
        ids = " ".join(card_ids(src.read_text(encoding="utf-8")))
        body = re.sub(r"(?m)^#source_(?:sha|ids):.*\n?", "", text)
        text = f"#source_sha:{new}\n#source_ids:{ids}\n{body}"
    elif not re.search(r"(?m)^id:.*$", text):
        print(f"{where}: 先写 id:，再来盖章", file=sys.stderr)
        return 1
    else:
        # 连当时的答案一起记：源题以后换了答案，build.py 才知道这份译文不能再用
        answer = (yaml.safe_load(src.read_text(encoding="utf-8")) or {}).get("answer")
        mark = f"source_sha: {new}" + (f"\nsource_answer: [{', '.join(answer)}]" if answer else "")
        body = re.sub(r"(?m)^source_(?:sha|answer):.*\n?", "", text)
        text = re.sub(r"(?m)^(id:.*)$", lambda m: m.group(1) + "\n" + mark, body, count=1)
    path.write_text(text, encoding="utf-8")
    print(f"{where}: source_sha {old or '（无）'} → {new}（原文 {src.relative_to(ROOT)}）")
    show_changes(src, old)
    return 0


def stamp(arg: str) -> int:
    path = pathlib.Path(arg).resolve()
    where = path.relative_to(ROOT) if path.is_relative_to(ROOT) else path
    if not path.is_file():
        print(f"{where}: 文件不存在", file=sys.stderr)
        return 1
    for _, _, tdir, sdir, ext in PAIRED:
        if path.suffix == ext and path.parent == tdir:
            return stamp_paired(path, where, sdir / path.name)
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
    show_changes(src, old)
    return 0


def check_paired(verbose: bool) -> tuple[list[str], bool]:
    """题目和卡组：打印覆盖率和过期清单，返回（错误，有没有过期或未翻译）。"""
    errors, behind = [], False
    for name, unit, tdir, sdir, ext in PAIRED:
        src = {p.name: p for p in sorted(sdir.glob("*" + ext))}
        done, stale = set(), []
        for path in sorted(tdir.glob("*" + ext)) if tdir.is_dir() else []:
            where = path.relative_to(ROOT).as_posix()
            if path.name not in src:
                errors.append(f"{where}: 原文 {sdir.relative_to(ROOT).as_posix()}/{path.name} 不存在")
                continue
            try:
                sha, now = recorded_sha(path.read_text(encoding="utf-8-sig")), sha12(src[path.name])
            except UnicodeDecodeError:
                errors.append(f"{where}: 不是 UTF-8 编码，另存为 UTF-8")
                continue
            if not sha:
                errors.append(f"{where}: 缺 source_sha（译完跑 --stamp 生成）")
                continue
            done.add(path.name)
            if sha.lower() != now:
                stale.append(f"{where}: 译自 {sha}，原文现在是 {now}")
        todo = [n.removesuffix(ext) for n in src if n not in done]
        print(f"{name}：已翻译 {len(done)} / {len(src)} {unit}，过期 {len(stale)} {unit}")
        if verbose and todo:
            print(f"  未翻译：{'、'.join(todo)}")
        print("".join(f"  {s}\n" for s in stale), end="")
        behind = behind or bool(stale or todo)
    return errors, behind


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
    paired_errors, behind = check_paired("-v" in argv)
    errors += paired_errors
    if errors:
        print("错误：")
        print("\n".join("  " + e for e in errors))
        print(f"\n翻译检查失败：{len(errors)} 处。", file=sys.stderr)
        return 1
    print("翻译检查通过。" + ("过期和未翻译只是提醒。" if stale or todo or behind else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
