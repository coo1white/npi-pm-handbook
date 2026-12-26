#!/usr/bin/env python3
"""脱敏审计：公开内容里不能出现真实客户名、代工厂名、项目代号。

用法：python scripts/audit.py            # 扫仓库里的每个文件：内容和文件名（.gitignore 掉的不扫）
退出码非 0 表示有命中，或者有文件读不了内容，CI 会失败。
防的是写作时不小心带进来，不防故意伪装。不影响匹配的写法：
- 大小写、全角半角、零宽字符、弯引号；靠大小写分开、连着写的系统名；从 PDF 复制带来的行尾断词、部首字形、汉字间空格
- 词条里本来就有的空格，写成连字符、下划线、点、换行或不写都算；英文单词中间多出来的空格不算
- Markdown 强调和链接、HTML 标签和注释、HTML 实体、网址编码（含 GBK 和编了两遍的）、JSON 转义、git 打印的八进制文件名、邮件的 =E8=99 写法把词拆开或换了样子
- 较长的 base64：流程图软件的原文、在线画图的分享链接、嵌在网页里的图、邮件正文
- 图片等文件的元数据（作者、标题、绘图软件存的原文）、软链接指向的路径
私有词在任何输出里都不打印：文件名、工作表名带私有词就盖住，出错时只说错误类型和第几行，不打印堆栈。
Office 文件：只允许 docs/assets/downloads/ 下的 .xlsx，放别处或别的格式都报错；改了后缀的按文件头认。
.xlsx 会拆开扫：单元格、公式、批注、工作表名（含隐藏的）、数据验证、页眉页脚、图表、文件属性；作者、公司这类字段非空就报错。
顺带查没解完的合并冲突（行首的 <<<<<<<、||||||| 和 >>>>>>>，第三方代码里也查），因为只有这个脚本每个文件都看；单独一行 ======= 是 Markdown 的标题线，不算。
查不到的：图片里的字（会列出来提醒人看一眼）、形近字母（西里尔字母冒充英文）、提交说明和 PR 文字；
繁体、拼音、缩写、复数、去掉重音符的写法、和别的词全小写连写的域名，要各自登记进词表。

词表分两层：
- 公开词表 scripts/banned-words.txt：只放通用的大品牌，谁来贡献都该挡。
- 私有词表：维护者自己的相关方名单，不进仓库，命中时也不打印词本身。来源二选一或都用：
  环境变量 AUDIT_EXTRA_WORDS（CI 里来自同名 secret，一行一个或逗号分隔），
  本地文件 private/banned-words.txt（private/ 已在 .gitignore）。
"""
from __future__ import annotations

import base64
import binascii
import collections
import html
import os
import pathlib
import re
import stat
import struct
import subprocess
import sys
import unicodedata
import urllib.parse
import xml.etree.ElementTree as ET
import zipfile
import zlib
from collections.abc import Callable, Iterator

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC_FILE = ROOT / "scripts" / "banned-words.txt"
PRIVATE_FILE = ROOT / "private" / "banned-words.txt"
VENDOR = "docs/assets/vendor/"  # 第三方原样代码，只看文件名（.md / .txt 照扫）
MEDIA = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".mp3", ".mp4"}
SKIP_DIRS = {".git", "node_modules", "__pycache__", ".venv", "venv"}  # 只在没有 git 时用
SKIP_TOP = {"site", "private"}  # 同上，但只跳过最外层的：docs/site/ 是正文

INVISIBLE = re.compile(r"[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u206f\ufeff\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180e\u3164\uffa0\ufe00-\ufe0f\U000e0000-\U000e01ef]")
CAMEL = re.compile(r"(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])")  # 连着写的两个词，大小写变化的地方就是交界
SAME = {  # 看着一样、编码不同的字；部首字形在 PDF 里常代替正常汉字
    "\u3000": " ", "\u2018": "'", "\u2019": "'", "\u2212": "-", **{chr(c): "-" for c in range(0x2010, 0x2016)},
    **{chr(c): chr(c - 0xFEE0) for c in range(0xFF01, 0xFF5F)}, **{chr(c): unicodedata.normalize("NFKC", chr(c)) for c in range(0x2F00, 0x2FD6)}}
ODD = re.compile(f"[{''.join(SAME)}]")
# 不是在说哪家公司：网页技术里的固定写法，依赖清单里的哈希（随机字母，短词会撞上）。哈希按真实长度删，紧跟在后面的词还要查
TECH = re.compile(r"-apple-system|apple-touch-icon|apple-mobile-web-app|sha(?:256-[a-zA-Z0-9+/]{43}=|384-[a-zA-Z0-9+/]{64}|512-[a-zA-Z0-9+/]{86}==)")
TAG = re.compile(r"<!--(?:(?!-->)[^<])*-->|</?([a-zA-Z][a-zA-Z0-9]*)(?![a-zA-Z0-9])[^<>]*>")
# 只有这一个文件的 "life" 一栏例外：问答框靠它认出手册不写的生活话题（比如手机怎么用），直说手册没写，里面免不了有日常说的产品名。
# 它不是在说哪家客户，也不显示在页面上。只认单独成一条的公开词；写进句子、写在别的栏、私有词，照样报
LIFE_WORDS = "web/src/config/scope-words.json"
BLOCK = {"br": " ", **dict.fromkeys("td th tr li dt dd p div h1 h2 h3 h4 h5 h6".split(), "|")}  # 读者看到换行或另起一格的标签，前后的字不粘在一起
CONFLICT = re.compile(r"^(?:<{7}(?=\s|$)|>{7}(?=\s|$)|\|{7} )", re.M)  # git 总写在行首，后面是空格或换行。竖线那行是 diff3 样式才有的，要求带空格：光有竖线可能是空表格
BASE64 = re.compile(r"(?<![A-Za-z0-9+/_-])[A-Za-z0-9+/_-]{40,}(?:\r?\n[ \t]*[A-Za-z0-9+/_-]{4,})*={0,2}")
PICTURE_HEADS = (b"\x89PNG", b"\xff\xd8", b"RIFF")
MAX_TEXT = 5_000_000  # 一段 base64 最多解压出这么长，免得一小段撑爆内存
GAP = r"(?:\.(?=\S)|(?:[^\S\n]|[_-])*(?:\n[^\S\n]*)?)"  # 最多跨一个换行：隔了空行或到了下一个列表项，就不是同一个词了


def same_lines(m: re.Match) -> str:
    """删掉匹配到的内容，留下换行，行号才对得上。"""
    return "\n" * m[0].count("\n")


def one_line(text: str) -> str:
    return re.sub(r"[\r\n]", " ", text)


def from_bytes(data: bytes) -> str:
    """先按 UTF-8，不行再按 GBK（国内网站的链接、老软件写的文件名和元数据）。"""
    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        return data.decode("gb18030", "replace")


def unpack_base64(m: re.Match) -> str:
    """base64 还原成字；里面可能还压缩过，也可能是一张图。认不出就原样留着。"""
    try:
        data = base64.b64decode(re.sub(r"[\s=]", "", m[0]).replace("-", "+").replace("_", "/") + "==")
    except binascii.Error:
        return m[0]
    if data.startswith(PICTURE_HEADS):
        return one_line(metadata(data)) + same_lines(m)
    for wbits in (None, zlib.MAX_WBITS, -zlib.MAX_WBITS):  # 没压缩、zlib、只有压缩数据没有头
        try:
            raw = data if wbits is None else zlib.decompressobj(wbits).decompress(data, MAX_TEXT)
            return one_line(raw.decode("utf-8")) + same_lines(m)
        except (zlib.error, UnicodeDecodeError):
            pass
    return m[0]


def decode(text: str) -> str:
    """base64、网址编码、HTML 实体、各种转义还原成字。还原出来的换行写成空格，行号才对得上。"""
    def octets(pattern: str, base: int, text: str) -> str:
        """连着写的一串字节：\\350\\231、\\xe8\\x99、=E8=99。"""
        return re.sub(rf"(?:{pattern})+", lambda m: one_line(from_bytes(bytes(int(b, base) for b in re.findall(pattern, m[0])))) + same_lines(m), text)
    text = BASE64.sub(unpack_base64, text)
    text = re.sub(r"%(?:25)+(?=[\da-fA-F]{2})", "%", text)  # 链接套链接，编了两遍
    text = re.sub(r"(?:%[\da-fA-F]{2})+", lambda m: one_line(from_bytes(urllib.parse.unquote_to_bytes(m[0]))), text)
    text = re.sub(r"&#?\w{2,32};", lambda m: one_line(html.unescape(m[0])), text)
    text = re.sub(r"\\u([\da-fA-F]{4})|\\u\{([\da-fA-F]{1,5})\}", lambda m: one_line(chr(int(m[1] or m[2], 16))), text)
    text = octets(r"\\([0-3][0-7]{2})", 8, text)
    text = octets(r"\\x([\da-fA-F]{2})", 16, text)
    text = octets(r"=([89A-F][\dA-F])(?:=\r?\n)?", 16, text)
    text = re.sub(r"(?i)\bxn--([a-z0-9-]+)", from_punycode, text)
    return re.sub(r"\\[nrt]|(?<=\w)\+(?=\w)", " ", text)


def from_punycode(m: re.Match) -> str:
    """中文域名在链接里写成 xn-- 开头的一串。"""
    try:
        return m[1].encode("ascii").decode("punycode")
    except (UnicodeError, ValueError, OverflowError):
        return m[0]


def strip_markup(text: str) -> str:
    """去掉 Markdown 和 HTML 的记号，接近读者看到的字。"""
    text = TAG.sub(lambda m: BLOCK.get((m[1] or "").lower(), "") + same_lines(m), text)
    text = re.sub(r"(?m)^([ \t]*)(?:(?:>|#+|//)[ \t]*)+", r"\1", text)  # 引用、标题、注释的行首记号
    text = re.sub(r"(?m)^([ \t]*)\*(?=[ \t])", r"\1-", text)  # 列表项不能和上一行接起来
    text = re.sub(r"==(?=\S)([^=\n]+)(?<=\S)==", r"\1", text)  # ==高亮==；代码里单个的 a == b 不动
    # 脚注和链接都是碰到下一个开头就停，不然一行里有几十万个没关上的括号时要跑几十秒
    text = re.sub(r"\[\^[^\[\]\n]*\]|\]\((?:(?!\]\()[^)\n])*\)|\]\[[^\]\n]*\]|[*`\[\]]|~~|\\(?=[^a-zA-Z0-9\s])", "", text)
    return re.sub(r"(?<=[a-zA-Z])-\n[ \t]*([a-zA-Z]+)", r"\1\n", text)  # 行尾断词接回上一行


def norm(text: str) -> str:
    """统一全角半角、字形和大小写，去掉零宽字符。换行不增不减。"""
    return INVISIBLE.sub("", unify(text)).casefold()


def unify(text: str) -> str:
    return unicodedata.normalize("NFC", ODD.sub(lambda m: SAME[m[0]], text))


def views(text: str) -> set[str]:
    """同一段文字的几种读法，任何一种里有敏感词都算。原文总在里面，所以加一种读法只会多查，不会少查。"""
    text = TECH.sub(" ", text)
    # 注释整个删掉是一种读法；留着注释里的字、只去掉里面的记号是另一种
    stripped = {strip_markup(t) for t in {text, text.replace("<!--", " ")}}
    texts = {unify(t) for t in {text, decode(text), *map(decode, stripped)}}
    texts |= {unicodedata.normalize("NFKC", t) for t in texts}  # 圈字母、数学粗体、上标；另算一种读法，因为 ™ 会变成 TM 粘在词后面
    glued = {INVISIBLE.sub("", t) for t in texts}  # 零宽字符夹在词中间
    split = {CAMEL.sub(" ", INVISIBLE.sub(" ", t)) for t in texts}  # 零宽字符夹在两个词之间；连着写的词从大小写交界处断开
    return {t.casefold() for t in glued | split}


def read(path: pathlib.Path) -> str | None:
    """读成文本；读不了或者不是 UTF-8 文本就返回 None。PDF 有时全是可打印字符，但字是压缩过的，也不算文本。"""
    try:
        text = path.read_bytes().decode("utf-8")
    except (UnicodeDecodeError, OSError):
        return None
    return None if "\0" in text or text.startswith("%PDF-") else text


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
                    parts.append(zlib.decompressobj().decompress(packed, MAX_TEXT) if packed else b"")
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
    return " ".join(t for p in parts for t in (from_bytes(p).replace("\0", " "), p.decode("gb18030", "replace").replace("\0", " "), *utf16(p)))


def utf16(data: bytes) -> list[str]:
    """有的软件用 UTF-16 存字，起点可能是单数也可能是双数。"""
    return [data[i:].decode("utf-16-le", "replace").replace("\0", " ") for i in (0, 1)]


def parse(text: str) -> list[str]:
    """一行一个，或用逗号、顿号、分号分隔；词两头的引号不算；# 后面是注释。一行里写了好几个词的，注释只到下一个逗号，免得悄悄丢掉后面的词。"""
    out = []
    for line in norm(text).splitlines():
        words = re.split(r"(?:^|\s)#", line)[0]
        if words.strip() and re.search(r"[,、;]", words):
            words = re.sub(r"\s#[^,、;]*", "", line)
        for w in re.split(r"[,、;]", words):
            if any(c.isalnum() for c in w):
                out.append(w.strip(" \t\"'`“”「」"))
    return out


def load_words() -> tuple[list[str], list[str]]:
    """返回（公开词，私有词）。"""
    private = parse(os.environ.get("AUDIT_EXTRA_WORDS", "").replace("\\n", "\n"))  # 有人把换行写成 \\n 存进 secret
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
    """git 管着的和还没提交的文件；没有 git，或不在 git 仓库里（下载的 zip）就全扫，跳过构建结果和依赖。"""
    try:
        git = subprocess.run(["git", "-C", str(ROOT), "ls-files", "-coz", "--exclude-standard"], capture_output=True)
        listed = git.stdout.split(b"\0") if git.returncode == 0 else None
    except OSError:
        listed = None
    if listed is not None:
        files = {ROOT / os.fsdecode(f) for f in listed if f}
    else:
        parts = {p: p.relative_to(ROOT).parts for p in ROOT.rglob("*")}
        files = {p for p, names in parts.items() if not SKIP_DIRS & set(names) and names[0] not in SKIP_TOP and (p.is_symlink() or not p.is_dir())}
    return sorted(files)


# ---------- Office 文件 ----------

DOWNLOADS = ROOT / "docs" / "assets" / "downloads"
OFFICE_EXT = re.compile(r"\.((xls|xlt|doc|dot|ppt|pot|pps)[xmb]?|rtf)$", re.I)
EXCEL_ESCAPE = re.compile(r"_x([\da-fA-F]{4})_")  # Excel 把特殊字符存成 _x000D_ 这样
MAX_UNZIPPED = 200 * 1024 * 1024
PERSON_FIELDS = {"creator": "作者", "lastModifiedBy": "最后修改人", "Company": "公司", "Manager": "经理"}
NO_NAME = re.compile(r"|作者|author|tc=\{[\da-f-]{36}\}", re.I)  # Excel 清掉个人信息后，批注作者会变成这些；tc= 是新式批注的编号
CLEAN_HINT = "在 Excel 里点「文件 → 信息 → 检查文档」，删掉个人信息再保存"
SKIP_ATTRS = {"r", "ref", "sqref", "spans", "topLeftCell", "activeCell", "hashValue", "saltValue"}  # 单元格地址和密码散列，不是文字
PERSON_ATTRS = {"refreshedBy", "userName"}  # 数据透视表的刷新人、共享或只读设置里的用户名
ZIP_HEAD, OLE_HEAD = (b"PK\x03\x04", b"PK\x05\x06"), b"\xd0\xcf\x11\xe0"  # xlsx 等是 zip；xls 和加了密码的是 OLE
GUID = re.compile(r"\{[\da-fA-F-]{36}\}")
CELL_ADDRESS = re.compile(r"\$?\b[A-Z]{1,3}\$?[0-9]+\b|\$?\b[A-Z]{1,3}:\$?[A-Z]{1,3}\b")  # 后一种是整列 A:C
XML_ASIDE = re.compile(r"<!--.*?-->|<\?.*?\?>", re.S)  # 注释和处理指令，解析 XML 时会被丢掉
FORMULA_TAGS = {"f", "formula", "formula1", "formula2", "definedName"}
HEADER_CODE = re.compile(r'&"[^"]*"|&K(?:[\da-fA-F]{6}|[0-9]{2}[+-][0-9]{3})|&[A-Za-z]|&[0-9]+')  # 页眉里 &C 是「居中」，会和后面的字粘在一起


def is_packed(head: bytes) -> bool:
    return head.startswith((*ZIP_HEAD, OLE_HEAD))


def is_office(path: pathlib.Path) -> bool:
    """看后缀，也看文件头：xlsx 改名成 .bak、.zip 照样认得出。"""
    if OFFICE_EXT.search(path.name):
        return True
    try:
        with path.open("rb") as f:
            return is_packed(f.read(4))
    except OSError:  # 读不了的，后面当文字文件报
        return False


def excel_unescape(text: str) -> str:
    return EXCEL_ESCAPE.sub(lambda m: chr(int(m[1], 16)), text)


def cell_ref(el: ET.Element, name: str, default: str = "") -> str:
    """单元格地址会打印出来，长得不像地址就不要。"""
    ref = el.get(name, "")
    return ref if CELL_ADDRESS.fullmatch(ref) else default


def local(name: str) -> str:
    return name.rsplit("}", 1)[-1]


def joined(el: ET.Element) -> str:
    """一格里分段设了格式的字，拼回一整句；跳过注音。"""
    own = el.text or "" if local(el.tag) == "t" else ""
    return own + "".join(joined(c) for c in el if local(c.tag) != "rPh")


def formula_texts(text: str) -> Iterator[str]:
    """去掉单元格地址（ABC7 是地址，不是词），引号里的字保留；"虚"&"构" 再拼起来查一遍。"""
    parts = re.split(r'("[^"]*")', text)
    yield "".join(p if p.startswith('"') else CELL_ADDRESS.sub(" ", p) for p in parts)
    yield "".join(re.findall(r'"([^"]*)"', re.sub(r'"\s*[&,]\s*"', "", text)))


def sheet_labels(z: zipfile.ZipFile, safe: Callable[[str], str]) -> dict[str, str]:
    """xl/worksheets/sheet3.xml → 工作表「计划」，报错时好找。对不上就用原来的文件名。"""
    try:
        rels = {el.get("Id"): el.get("Target", "") for el in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    except KeyError:
        return {}
    labels = {}
    for el in ET.fromstring(z.read("xl/workbook.xml")).iter():
        if local(el.tag) == "sheet":
            target = next((rels.get(v, "") for k, v in el.attrib.items() if k.endswith("}id")), "")
            path = target.lstrip("/") if target.startswith("/") else f"xl/{target}"
            hidden = "" if el.get("state", "visible") == "visible" else "（隐藏的）"
            labels[path] = f"工作表「{safe(excel_unescape(el.get('name', '')))}」{hidden}"
    return labels


def xml_texts(el: ET.Element, where: str = "") -> Iterator[tuple[str, str]]:
    """产出（单元格地址或空，文字）。元素文字和属性值都算。"""
    tag = local(el.tag)
    if tag == "c":
        where = cell_ref(el, "r", where)
    elif tag in ("comment", "threadedComment"):
        where = cell_ref(el, "ref", where)
    text = el.text or ""
    if tag in ("si", "is", "text", "p"):
        yield where, joined(el)
    elif tag in FORMULA_TAGS:
        text, joined_text = formula_texts(text)
        yield where, joined_text
    elif tag.endswith(("Header", "Footer")):
        yield where, HEADER_CODE.sub("", text)  # 词中间换了格式：虚&B构
        text = HEADER_CODE.sub(" ", text)
    yield where, text
    yield where, el.tail or ""
    for name, value in el.attrib.items():
        if name == "formatCode":
            value = value.replace("\\", "")  # 数字格式里字前面有反斜杠
        elif name == "location":
            value = CELL_ADDRESS.sub(" ", value)  # 超链接跳到本文件的哪一格
        if local(name) not in SKIP_ATTRS and not GUID.fullmatch(value):
            yield where, value
    for child in el:
        yield from xml_texts(child, where)


def used_shared(root: ET.Element) -> Iterator[tuple[int, str]]:
    """工作表里哪一格用了第几条共享文字。"""
    for el in root.iter():
        if local(el.tag) == "c" and el.get("t") == "s":
            index = next((c.text for c in el if local(c.tag) == "v"), None)
            if index:
                yield int(index), cell_ref(el, "r", "?")


def personal_info(root: ET.Element, place: str, shown: str, errors: list[str], notes: list[str]) -> None:
    """人名、公司、电脑路径这类字段：不管在不在词表里都报，不打印内容。"""
    for el in root.iter():
        tag, value = local(el.tag), (el.text or "").strip()
        if local(root.tag) in ("coreProperties", "Properties") and tag in PERSON_FIELDS and value:
            errors.append(f"文件属性里的{PERSON_FIELDS[tag]}（{tag}）不是空的 → {CLEAN_HINT}")
        elif (tag == "author" and not NO_NAME.fullmatch(value)
              or tag == "person" and (not NO_NAME.fullmatch(el.get("displayName", "").strip()) or "@" in el.get("userId", ""))):
            errors.append(f"批注作者（{shown}）带着名字 → {CLEAN_HINT}")
        elif PERSON_ATTRS & el.attrib.keys() and any(el.get(a, "").strip() for a in PERSON_ATTRS):
            errors.append(f"{place} 存着用户名（{'、'.join(sorted(PERSON_ATTRS & el.attrib.keys()))}）→ {CLEAN_HINT}")
        elif tag == "userInfo" and el.get("name", "").strip():
            errors.append(f"{place} 存着共享过这个文件的人名（userInfo）→ {CLEAN_HINT}")
        elif tag == "property":
            notes.append(f"有自定义文件属性（{shown}），可能带人名或公司信息 → {CLEAN_HINT}")
        elif tag == "Relationship" and el.get("Target", "").lower().startswith(("file:", "\\\\")):
            notes.append(f"{shown} 连着作者电脑或公司共享盘上的文件 → 在 Excel 里点「数据 → 编辑链接」断开")
        elif tag == "absPath":
            notes.append(f"{shown} 存着作者电脑上的文件夹路径，可能带用户名 → {CLEAN_HINT}")


def inner_name(info: zipfile.ZipInfo) -> str:
    """没标 UTF-8 的中文文件名，zipfile 会读成乱码。"""
    if info.flag_bits & 0x800 or info.filename.isascii():
        return info.filename
    try:
        return from_bytes(info.filename.encode("cp437"))
    except UnicodeEncodeError:
        return info.filename


def scan_xlsx(path: pathlib.Path, safe: Callable[[str], str]) -> tuple[list[tuple[str, str]], list[str], list[str]]:
    """返回（[(位置, 文字)]，错误，提醒）。safe 把名字里的私有词盖住。文件坏了抛异常。"""
    texts, errors, notes = [], [], []
    shared: list[ET.Element] = []
    used_at: dict[int, str] = {}  # 共享文字第几条 → 第一次用在哪一格
    with zipfile.ZipFile(path) as z:
        parts = z.infolist()
        if "xl/workbook.xml" not in z.namelist():
            raise ValueError("里面没有工作簿")
        if sum(i.file_size for i in parts) > MAX_UNZIPPED:
            raise ValueError("解压后超过 200 MB")
        labels = sheet_labels(z, safe)
        texts.append(("压缩包注释", from_bytes(z.comment)))
        for info in parts:
            name, data = inner_name(info), z.read(info)
            shown = safe(name)  # 打印只用这个
            place = labels.get(name, shown)
            ext = name.rsplit(".", 1)[-1].lower()
            texts += [(f"内部文件名 {shown}", name), (f"{shown} 的压缩包备注", from_bytes(info.comment))]
            if info.is_dir():
                continue
            if name.lower().endswith("vbaproject.bin"):
                errors.append("里面有宏，扫不到 → 另存为不带宏的 .xlsx")
                continue
            if "embeddings/" in name.lower() or OFFICE_EXT.search(name) or is_packed(data):
                errors.append(f"里面嵌了别的文件（{shown}），扫不到 → 删掉嵌入的文件")
                continue
            if ext == "vml":  # 旧式批注框，不一定是合法 XML，按纯文本扫
                raw = html.unescape(data.decode("utf-8", "replace"))
                texts += [(shown, raw), (shown, re.sub(r"<[^>]*>", "", raw))]
                continue
            root = None
            if ext in ("xml", "rels"):
                root = ET.fromstring(data)
            elif data.lstrip(b"\xef\xbb\xbf\xff\xfe\x00 \r\n\t").startswith(b"<"):  # 后缀不是 xml，内容是
                try:
                    root = ET.fromstring(data)
                except ET.ParseError:
                    pass
            if root is None:
                if not data.startswith(PICTURE_HEADS):  # 打印机名、从别的软件贴进来的 EMF 图里的字，都是 UTF-16 存的
                    texts += [(shown, t) for t in utf16(data)]
                texts.append((f"{shown} 的元数据", metadata(data)))
                notes.append(f"{shown} 扫不到（图片、打印机设置等）→ 请人看一眼有没有客户信息")
                continue
            raw = data.decode("utf-16" if data[:2] in (b"\xff\xfe", b"\xfe\xff") else "utf-8", "replace")
            texts += [(f"{place} 的 XML 注释", aside) for aside in XML_ASIDE.findall(raw)]
            if local(root.tag) == "sst":
                shared += list(root)
                continue
            texts += [(f"{place} 的 {cell}" if cell else place, text) for cell, text in xml_texts(root)]
            texts += [(place, name) for name in {n for el in root.iter() for n in (el.tag, *el.attrib)}]  # 自定义 XML 的标签名、命名空间
            for n, cell in used_shared(root):
                used_at.setdefault(n, f"{place} 的 {cell}")
            personal_info(root, place, shown, errors, notes)
        for n, item in enumerate(shared):
            place = used_at.get(n, f"xl/sharedStrings.xml 第 {n + 1} 条")
            texts += [(place, text) for _, text in xml_texts(item)]
    return texts, errors, notes


def office_problems(path: pathlib.Path, safe: Callable[[str], str], words_in: Callable[[str], list[str]]) -> tuple[list[str], list[str]]:
    """一个 Office 文件的（错误，提醒）。words_in 返回一段文字命中的词，写成能打印的样子。"""
    if path.name.startswith("~$"):
        return ["这是 Excel 打开文件时的临时文件，带用户名 → 关掉 Excel 再删掉它"], []
    if path.parent != DOWNLOADS or path.suffix != ".xlsx":
        what = "Office 文件" if OFFICE_EXT.search(path.name) else "这是压缩包，或改了后缀的 Office 文件，"
        return [f"{what}不能放这里 → 公开模板存成 .xlsx 放 docs/assets/downloads/；个人或客户资料移到 private/"], []
    try:
        texts, errors, notes = scan_xlsx(path, safe)
    except (zipfile.BadZipFile, zlib.error, ET.ParseError, ValueError, LookupError, EOFError,
            NotImplementedError, RuntimeError, OSError) as e:
        return [f"打不开（{type(e).__name__}）→ 可能是文件损坏、设了打开密码，"
                "或把 .xls 直接改了后缀。用 Excel 重新另存为 .xlsx"], []
    words = {t: words_in(excel_unescape(t)) for t in {t for _, t in texts} if t.strip()}
    errors += [f"{place} 出现敏感词{w} → 改成代号（如 A 客户、代工厂 F）" for place, t in texts for w in words.get(t, [])]
    return list(dict.fromkeys(errors)), list(dict.fromkeys(notes))  # 去重并保持顺序


def is_utf8(name: str) -> bool:
    """不是 UTF-8 的文件名，Python 会用半个代理字符顶替，打印时会崩，也能倒推出原字。"""
    return not re.search(r"[\ud800-\udfff]", name)


def where_failed(e: BaseException) -> str:
    """只说错误类型和第几行。"""
    tb = e.__traceback__
    while tb and tb.tb_next and tb.tb_next.tb_frame.f_code.co_filename == __file__:
        tb = tb.tb_next
    return f"脚本出错（{type(e).__name__}，第 {tb.tb_lineno if tb else '?'} 行）"


def main() -> int:
    public, private = load_words()
    private_pats = [(None, *pattern(w)) for w in private]
    pats = [(w, *pattern(w)) for w in public] + private_pats
    files, media, count = targets(), [], collections.Counter()

    def is_private(text: str) -> bool:
        return any(p.search(v) for v in views(text) for _, head, p in private_pats if head in v)

    def safe(name: str) -> str:
        """文件名里带私有词时不能原样打印：那一段路径整个盖住，只留短后缀，免得剩下的半截还认得出来。不是 UTF-8 的也盖住。"""
        def mask(part: str) -> str:
            suffix = pathlib.PurePath(part).suffix
            return "***" + (suffix if re.fullmatch(r"\.[A-Za-z0-9]{1,5}", suffix) else "")
        name = "/".join(mask(part) if is_private(part) or not is_utf8(part) else part for part in name.split("/"))
        return "***" if is_private(name) else name

    def shown(word: str | None) -> str:
        return f"「{word}」" if word else "私有词表中的一项"

    def words_in(text: str) -> list[str]:
        vs = views(text)
        return [shown(w) for w, head, p in pats if any(head in v and p.search(v) for v in vs)]

    def scan(text: str, where: str, use) -> None:
        """where 里的 {n} 换成行号。同一行同一个词只报一次。"""
        found = {(v.count("\n", 0, m.start()) + 1, i) for v in views(text) for i, (_, head, p) in enumerate(use) if head in v for m in p.finditer(v)}
        for n, i in sorted(found):
            print(f"{where.replace('{n}', str(n))}出现敏感词{shown(use[i][0])} → 改成代号（如 A 客户、代工厂 F）")
        count["命中"] += len(found)

    def problem(kind: str, line: str) -> None:
        count[kind] += 1
        print(line)

    def check(path: pathlib.Path, name: str) -> None:
        if not is_utf8(name):
            problem("读不了", f"{safe(name)}: 文件名不是 UTF-8（多半是 Windows 压缩包里带来的）→ 改名后重新提交")
        scan(from_bytes(os.fsencode(name)), f"{safe(name)}: 文件名里", pats)
        try:
            mode = path.lstat().st_mode
        except FileNotFoundError:
            count["不在"] += 1
            return
        if stat.S_ISLNK(mode):  # git 存的是目标路径，不是目标的内容
            scan(from_bytes(os.fsencode(os.readlink(path))), f"{safe(name)}: 软链接的目标路径里", pats)
        elif stat.S_ISDIR(mode):
            print(f"提醒：{safe(name)}: 里面是另一个 git 仓库，没扫")
        elif is_office(path):  # 要在第三方目录之前：哪里都不能放
            count["Office"] += 1
            errors, notes = office_problems(path, safe, words_in)
            for line in errors:
                problem("命中", f"{safe(name)}: {line}")
            for line in notes:
                print(f"提醒：{safe(name)}: {line}")
        else:
            text = read(path)
            for m in CONFLICT.finditer(text or ""):  # 第三方代码里也查：升级 mermaid 时一样会撞
                problem("冲突", f"{safe(name)}:{text.count(chr(10), 0, m.start()) + 1}: 合并冲突没解完（{m[0].strip()}）→ 留下要的内容，删掉几种标记行；正文里要举例就在行首空一格")
            if not name.startswith(VENDOR) or path.suffix.lower() in {".md", ".txt"}:
                check_content(path, name, text)

    def check_content(path: pathlib.Path, name: str, text: str | None) -> None:
        if text is None and path.suffix.lower() in MEDIA and os.access(path, os.R_OK):
            media.append(safe(name))
            scan(one_line(metadata(path.read_bytes())), f"{safe(name)}: 元数据里", pats)
        elif text is None:
            problem("读不了", f"{safe(name)}: 读不了，或不是 UTF-8 文本，查不了内容 → 转成 UTF-8，或不要放进仓库")
        else:
            if name == LIFE_WORDS:
                before, life, words = text.partition('"life"')
                text = before + life + re.sub(r'"([^"\n]*)"', lambda m: '""' if m[1] in public else m[0], words)
            # 公开词表自己当然有公开词，但不能写进私有词
            scan(text, f"{safe(name)}:{{n}}: ", private_pats if path == PUBLIC_FILE else pats)

    for path in files:
        name = path.relative_to(ROOT).as_posix()
        try:
            check(path, name)
        except Exception as e:  # 一个文件出意外，别的照查；异常信息里可能有路径和内容，不打印
            problem("读不了", f"{safe(name)}: 没查完，{where_failed(e)} → 能打开就重新保存一次再试，还不行就提 issue")
    if media:
        print(f"提醒：{len(media)} 个图片 / 字体等文件只查了文件名和元数据，画面里有没有客户信息要人看：{'、'.join(media)}")
    if count["不在"]:
        print(f"提醒：{count['不在']} 个文件 git 里有、磁盘上没有，没查内容。")
    if count["命中"] or count["读不了"] or count["冲突"] or not files:
        print(f"\n脱敏审计失败：{count['命中']} 处命中，{count['读不了']} 个文件读不了，{count['冲突']} 处合并冲突标记，共 {len(files)} 个文件。", file=sys.stderr)
        return 1
    if not private:
        print("提醒：没有读到私有词表（AUDIT_EXTRA_WORDS 或 private/banned-words.txt），只按公开词表审计。")
    print(f"脱敏审计通过：扫描 {len(files)} 个文件（其中 {count['Office']} 个 Excel 模板拆开扫过），{len(public) + len(private)} 个敏感词（其中私有 {len(private)} 个），0 命中。")
    return 0


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):  # Windows 老终端打不出的字换成代码，不能因此半路停下
        sys.stdout.reconfigure(errors="backslashreplace")
    try:
        sys.exit(main())
    except Exception as e:  # CI 日志是公开的，堆栈里可能带私有词
        sys.exit(f"脱敏审计没跑完：{where_failed(e)}")
