#!/usr/bin/env python3
"""脱敏审计：公开内容里不能出现真实客户名、代工厂名、项目代号。

用法：python scripts/audit.py            # 扫仓库里的每个文件：内容和文件名（.gitignore 掉的不扫）
退出码非 0 表示有命中，或者有文件读不了内容，CI 会失败。
防的是写作时不小心带进来，不防故意伪装。不影响匹配的写法：
- 大小写、全角半角、零宽字符、弯引号；靠大小写分开、连着写的系统名；从 PDF 复制带来的行尾断词、部首字形、汉字间空格
- 词条里本来就有的空格，写成连字符、下划线、换行或不写都算；英文单词中间多出来的空格不算
- Markdown 强调和链接、HTML 标签、HTML 实体、网址编码、JSON 转义把词拆开或换了样子
- 图片等文件的元数据（作者、标题、绘图软件存的原文）、软链接指向的路径
顺带查没解完的合并冲突（行首的 <<<<<<< 和 >>>>>>>），因为只有这个脚本每个文件都看；单独一行 ======= 是 Markdown 的标题线，不算。
查不到的：图片里的字（会列出来提醒人看一眼）、base64 或压缩过的内容、形近字母（西里尔字母冒充英文）、提交说明和 PR 文字；
繁体、拼音、缩写、复数、去掉重音符的写法、和别的词全小写连写的域名，要各自登记进词表。

词表分两层：
- 公开词表 scripts/banned-words.txt：只放通用的大品牌，谁来贡献都该挡。
- 私有词表：维护者自己的相关方名单，不进仓库，命中时也不打印词本身。来源二选一或都用：
  环境变量 AUDIT_EXTRA_WORDS（CI 里来自同名 secret，一行一个或逗号分隔），
  本地文件 private/banned-words.txt（private/ 已在 .gitignore）。
"""
from __future__ import annotations

import html
import os
import pathlib
import re
import struct
import subprocess
import sys
import unicodedata
import urllib.parse
import zlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC_FILE = ROOT / "scripts" / "banned-words.txt"
PRIVATE_FILE = ROOT / "private" / "banned-words.txt"
VENDOR = "docs/assets/vendor/"  # 第三方原样代码，只看文件名（.md / .txt 照扫）
MEDIA = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".mp3", ".mp4"}
SKIP_DIRS = {".git", "site", "node_modules", "__pycache__", ".venv", "private"}  # 只在没有 git 时用

INVISIBLE = re.compile(r"[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]")
CAMEL = re.compile(r"(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])")  # 连着写的两个词，大小写变化的地方就是交界
SAME = {  # 看着一样、编码不同的字；部首字形在 PDF 里常代替正常汉字
    "\u3000": " ", "\u2018": "'", "\u2019": "'", "\u2212": "-", **{chr(c): "-" for c in range(0x2010, 0x2016)},
    **{chr(c): chr(c - 0xFEE0) for c in range(0xFF01, 0xFF5F)}, **{chr(c): unicodedata.normalize("NFKC", chr(c)) for c in range(0x2F00, 0x2FD6)}}
ODD = re.compile(f"[{''.join(SAME)}]")
# 不是在说哪家公司：网页技术里的固定写法，依赖清单里的哈希（随机字母，短词会撞上）
TECH = re.compile(r"-apple-system|apple-touch-icon|apple-mobile-web-app|sha\d{3}-[\w+/=]{40,}")
CONFLICT = re.compile(r"^(?:<{7}|>{7})(?=\s|$)", re.M)  # git 总写在行首，后面是空格或换行
GAP = r"(?:[^\S\n]|[_-])*(?:\n[^\S\n]*)?"  # 最多跨一个换行：隔了空行或到了下一个列表项，就不是同一个词了


def same_lines(m: re.Match) -> str:
    """删掉匹配到的内容，留下换行，行号才对得上。"""
    return "\n" * m[0].count("\n")


def decode(text: str) -> str:
    """网址编码、HTML 实体、JSON 转义还原成字。还原出来的换行写成空格，行号才对得上。"""
    def one_line(s: str) -> str:
        return re.sub(r"[\r\n]", " ", s)
    text = re.sub(r"(?:%[\da-fA-F]{2})+", lambda m: one_line(urllib.parse.unquote(m[0])), text)
    text = re.sub(r"&#?\w{2,32};", lambda m: one_line(html.unescape(m[0])), text)
    text = re.sub(r"\\u([\da-fA-F]{4})", lambda m: one_line(chr(int(m[1], 16))), text)
    return re.sub(r"\\[nrt]|(?<=\w)\+(?=\w)", " ", text)


def strip_markup(text: str) -> str:
    """去掉 Markdown 和 HTML 的记号，接近读者看到的字。"""
    text = re.sub(r"</?[a-zA-Z][^<>]*>", same_lines, text)
    text = re.sub(r"(?m)^([ \t]*)(?:(?:>|#+|//)[ \t]*)+", r"\1", text)  # 引用、标题、注释的行首记号
    text = re.sub(r"(?m)^([ \t]*)\*(?=[ \t])", r"\1-", text)  # 列表项不能和上一行接起来
    text = re.sub(r"\[\^[^\]\n]*\]|\]\([^)\n]*\)|\]\[[^\]\n]*\]|[*`\[\]]|~~|\\(?=[^a-zA-Z0-9\s])", "", text)
    return re.sub(r"(?<=[a-zA-Z])-\n[ \t]*([a-zA-Z]+)", r"\1\n", text)  # 行尾断词接回上一行


def norm(text: str) -> str:
    """统一全角半角、字形和大小写，去掉零宽字符。换行不增不减。"""
    return INVISIBLE.sub("", unify(text)).casefold()


def unify(text: str) -> str:
    return unicodedata.normalize("NFC", ODD.sub(lambda m: SAME[m[0]], text))


def views(text: str) -> set[str]:
    """同一段文字的几种读法，任何一种里有敏感词都算。原文总在里面，所以加一种读法只会多查，不会少查。"""
    text = TECH.sub(" ", text)
    texts = {unify(t) for t in {text, decode(text), decode(strip_markup(text))}}
    glued = {INVISIBLE.sub("", t) for t in texts}  # 零宽字符夹在词中间
    split = {CAMEL.sub(" ", INVISIBLE.sub(" ", t)) for t in texts}  # 零宽字符夹在两个词之间；连着写的词从大小写交界处断开
    return {t.casefold() for t in glued | split}


def read(path: pathlib.Path) -> str | None:
    """读成文本；读不了或者不是 UTF-8 文本就返回 None。"""
    try:
        text = path.read_bytes().decode("utf-8")
    except (UnicodeDecodeError, OSError):
        return None
    return None if "\0" in text else text


def metadata(data: bytes) -> str:
    """图片等文件里的元数据。像素和色彩配置文件（里面有系统厂商的版权声明）不看。"""
    parts, i = [], 0
    if data.startswith(b"\x89PNG"):
        i = 8
        while i + 8 <= len(data):
            size, kind = struct.unpack(">I4s", data[i:i + 8])
            if kind in (b"tEXt", b"zTXt", b"iTXt", b"eXIf"):
                body = data[i + 8:i + 8 + size]
                parts.append(body)
                rest, packed = body.partition(b"\0")[2], b""
                if kind == b"zTXt":
                    packed = rest[1:]
                elif kind == b"iTXt" and rest[:1] == b"\1":
                    packed = rest[2:].split(b"\0", 2)[-1]
                try:
                    parts.append(zlib.decompress(packed) if packed else b"")
                except zlib.error:
                    pass
            i += 12 + size
    elif data.startswith(b"\xff\xd8"):
        i = 2
        while i + 4 <= len(data) and data[i] == 0xFF and data[i + 1] != 0xDA:  # DA 之后是像素
            size = struct.unpack(">H", data[i + 2:i + 4])[0]
            body = data[i + 4:i + 2 + size]
            if (data[i + 1] == 0xFE or 0xE0 <= data[i + 1] <= 0xEF) and not body.startswith(b"ICC_PROFILE"):
                parts.append(body)
            i += 2 + size
    elif data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        i = 12
        while i + 8 <= len(data):
            kind, size = struct.unpack("<4sI", data[i:i + 8])
            if kind in (b"EXIF", b"XMP "):
                parts.append(data[i + 8:i + 8 + size])
            i += 8 + size + size % 2
    else:  # 别的格式不拆，只看至少 8 个字符长的可读片段，短了会撞上随机数据
        parts = re.findall(rb"(?:[\t\n\r\x20-\x7e]|[\xc3-\xf4][\x80-\xbf]+){8,}", data)
    # 有的软件用 UTF-16 存，起点可能是单数也可能是双数
    return " ".join(b.decode(code, "replace").replace("\0", " ") for p in parts for b, code in ((p, "utf-8"), (p, "utf-16-le"), (p[1:], "utf-16-le")))


def parse(text: str) -> list[str]:
    """一行一个或逗号分隔；# 后面是注释。一行里写了好几个词的，注释只到下一个逗号，免得悄悄丢掉后面的词。"""
    out = []
    for line in norm(text).splitlines():
        words = re.split(r"(?:^|\s)#", line)[0]
        if words.strip() and re.search(r"[,、]", words):
            words = re.sub(r"\s#[^,、]*", "", line)
        for w in re.split(r"[,、]", words):
            if any(c.isalnum() for c in w):
                out.append(w.strip())
    return out


def load_words() -> tuple[list[str], list[str]]:
    """返回（公开词，私有词）。"""
    private = parse(os.environ.get("AUDIT_EXTRA_WORDS", ""))
    if PRIVATE_FILE.exists():
        text = read(PRIVATE_FILE)
        if text is None:
            sys.exit("private/banned-words.txt 不是 UTF-8 文本，另存为 UTF-8 再跑")
        private += parse(text)
    public = parse(PUBLIC_FILE.read_text(encoding="utf-8"))
    return public, sorted(set(private) - set(public))


def pattern(word: str) -> tuple[str, re.Pattern]:
    """返回（词的开头一截，正则）。先看文章里有没有开头那一截，没有就不用跑正则，快很多。"""
    # 英文按单词边界匹配，避免短词误伤别的词；中文直接子串匹配。
    # 词里的空格可以是任意个空白、连字符或没有；汉字和标点旁边本来没空格的，文章里多出空格也算
    parts = re.findall(r"[a-z0-9]+|[^\s_-]", word)
    body = GAP.join(map(re.escape, parts))
    if word.isascii():
        left = "a-z0-9" if word[0].isdigit() else "a-z"  # 数字开头或结尾的短词，不该命中更长的数字
        right = "a-z0-9" if word[-1].isdigit() else "a-z"
        return parts[0], re.compile(f"(?<![{left}]){body}(?![{right}])")
    return parts[0], re.compile(body)


def targets() -> list[pathlib.Path]:
    """git 管着的和还没提交的文件；不在 git 仓库里（下载的 zip）就全扫，跳过构建结果和依赖。"""
    git = subprocess.run(["git", "-C", str(ROOT), "ls-files", "-coz", "--exclude-standard"], capture_output=True)
    if git.returncode == 0:
        files = [ROOT / os.fsdecode(f) for f in git.stdout.split(b"\0") if f]
    else:
        files = [p for p in ROOT.rglob("*") if not SKIP_DIRS & set(p.relative_to(ROOT).parts)]
    return sorted({p for p in files if p.is_file() or p.is_symlink()})


def main() -> int:
    public, private = load_words()
    private_pats = [(None, *pattern(w)) for w in private]
    pats = [(w, *pattern(w)) for w in public] + private_pats
    files, media, hits, unreadable, conflicts = targets(), [], 0, 0, 0

    def is_private(text: str) -> bool:
        return any(p.search(v) for v in views(text) for _, head, p in private_pats if head in v)

    def safe(name: str) -> str:
        """文件名里带私有词时不能原样打印：那一段路径整个盖住，只留后缀，免得剩下的半截还认得出来。"""
        if not is_private(name):
            return name
        name = "/".join("***" + pathlib.PurePath(part).suffix if is_private(part) else part for part in name.split("/"))
        return "***" if is_private(name) else name

    def scan(text: str, where: str, use) -> int:
        """where 里的 {n} 换成行号。同一行同一个词只报一次。"""
        found = {(v.count("\n", 0, m.start()) + 1, i) for v in views(text) for i, (_, head, p) in enumerate(use) if head in v for m in p.finditer(v)}
        for n, i in sorted(found):
            word = use[i][0]
            shown = f"「{word}」" if word else "私有词表中的一项"
            print(f"{where.replace('{n}', str(n))}出现敏感词{shown} → 改成代号（如 A 客户、代工厂 F）")
        return len(found)

    for path in files:
        name = path.relative_to(ROOT).as_posix()
        hits += scan(name, f"{safe(name)}: 文件名里", pats)
        if name.startswith(VENDOR) and path.suffix.lower() not in {".md", ".txt"}:
            continue
        if path.is_symlink():  # git 存的是目标路径，不是目标的内容
            hits += scan(os.readlink(path), f"{safe(name)}: 软链接的目标路径里", pats)
            continue
        text = read(path)
        if text is None and path.suffix.lower() in MEDIA and os.access(path, os.R_OK):
            media.append(safe(name))
            hits += scan(metadata(path.read_bytes()).replace("\n", " "), f"{safe(name)}: 元数据里", pats)
        elif text is None:
            unreadable += 1
            print(f"{safe(name)}: 读不了，或不是 UTF-8 文本，查不了内容 → 转成 UTF-8，或不要放进仓库")
        else:
            for m in CONFLICT.finditer(text):
                conflicts += 1
                print(f"{safe(name)}:{text.count(chr(10), 0, m.start()) + 1}: 合并冲突没解完（{m[0]}）→ 留下要的内容，删掉三种标记行；正文里要举例就在行首空一格")
            # 公开词表自己当然有公开词，但不能写进私有词
            hits += scan(text, f"{safe(name)}:{{n}}: ", private_pats if path == PUBLIC_FILE else pats)
    if media:
        print(f"提醒：{len(media)} 个图片 / 字体等文件只查了文件名和元数据，画面里有没有客户信息要人看：{'、'.join(media)}")
    if hits or unreadable or conflicts or not files:
        print(f"\n脱敏审计失败：{hits} 处命中，{unreadable} 个文件读不了，{conflicts} 处合并冲突标记，共 {len(files)} 个文件。", file=sys.stderr)
        return 1
    if not private:
        print("提醒：没有读到私有词表（AUDIT_EXTRA_WORDS 或 private/banned-words.txt），只按公开词表审计。")
    print(f"脱敏审计通过：扫描 {len(files)} 个文件，{len(public) + len(private)} 个敏感词（其中私有 {len(private)} 个），0 命中。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
