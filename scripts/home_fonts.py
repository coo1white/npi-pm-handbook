"""首页大字的字体：只留用得到的字，拆成打开就要的小包和看答案时才要的包。

    python scripts/home_fonts.py 放字体包的文件夹

文件夹里要有解开的 fontsource-noto-serif-sc-* 和 fontsource-newsreader-*（npm 上的 @fontsource/noto-serif-sc、@fontsource/newsreader）。
要 fonttools 和 brotli（pip install fonttools brotli），和能跑 .ts 的 Node。改了首页的大字或 web/src/home/topics.json 里的第一步，就重跑一次；
忘了跑，npm run check 会说缺哪几个字。CI 不跑这个脚本，所以不写进 requirements.txt。
做出 web/static/fonts/ 里的四份 woff2，和 web/src/styles/system/cut-fonts.css。
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont

WEB = Path(__file__).resolve().parent.parent / "web"
FONTS, CSS = WEB / "static/fonts", WEB / "src/styles/system/cut-fonts.css"
LATIN = set(map(chr, range(32, 127))) | set("’‘“”–—…·×°")


def han(text):
    return {c for c in text if ord(c) > 0x2E7F}


def spans(chars):
    """U+4e00-4e02,U+4e10 这种写法，浏览器看它决定要不要下载"""
    out = []
    for code in sorted(map(ord, chars)):
        if out and out[-1][1] == code - 1:
            out[-1][1] = code
        else:
            out.append([code, code])
    return ",".join(f"U+{a:x}" + (f"-{b:x}" if b > a else "") for a, b in out)


def make(folder, package, weight, chars, name, keep):
    """fontsource 把一套字切成很多份：每份拿出要的字，再合成一份"""
    base = next(Path(folder).glob(f"fontsource-{package}-[0-9]*/package"))
    files = sorted(set(re.findall(r"\./files/([^)]+\.woff2)", (base / f"{weight}.css").read_text())), key=lambda f: ("latin-ext" in f, f))
    left, parts, owner = set(map(ord, chars)), [], TTFont(base / "files" / files[0])["name"].getDebugName(0)
    with tempfile.TemporaryDirectory() as work:
        for file in files:
            font = TTFont(base / "files" / file)
            mine = set(font.getBestCmap()) & left
            if not mine:
                continue
            left -= mine
            options = subset.Options()
            options.layout_features, options.notdef_outline, options.glyph_names = keep, True, False
            cutter = subset.Subsetter(options)
            cutter.populate(unicodes=mine)
            cutter.subset(font)
            font.flavor = None
            for table in () if keep else ("vhea", "vmtx", "VORG", "GSUB", "GPOS", "GDEF", "BASE"):
                if table in font:
                    del font[table]
            parts.append(f"{work}/{len(parts)}.ttf")
            font.save(parts[-1])
        if left:
            sys.exit(f"{package} 里没有这几个字：{''.join(map(chr, sorted(left)))}")
        font = Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])
        # 切过的字体换个名字：几个小包不会被当成同一份，也不拿原来的名字冒充整套
        font["name"].names = []
        for number in (1, 4, 6):
            font["name"].setName("Yokoten-" + name.removesuffix(".woff2"), number, 3, 1, 0x409)
        font["name"].setName(owner, 0, 3, 1, 0x409)  # 版权那一行要跟着字体走
        font.flavor = "woff2"
        font.save(FONTS / name)
    print(f"{name}  {len(chars)} 个字  {(FONTS / name).stat().st_size / 1024:.1f} KB")
    return owner, base / "LICENSE"


def keep_license(made, name):
    """许可证全文照抄，第一行的版权换成字体文件自己写的：fontsource 给思源宋体配的那一行写错了主人"""
    owner, source = made
    _, rest = source.read_text(encoding="utf-8").split("\n", 1)
    (FONTS / name).write_text(owner.strip() + "\n" + rest, encoding="utf-8")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    words = json.loads(subprocess.run(["node", "--no-warnings", "-e", "import('./src/home/words.ts').then((m)=>console.log(JSON.stringify(m.COPY)))"], cwd=WEB, capture_output=True, text=True, check=True).stdout)
    topics = json.loads((WEB / "src/home/topics.json").read_text(encoding="utf-8"))
    first = {"zh": han("".join(words["zh"]["h1"])), "en": set("".join(words["en"]["h1"])) | {" "}}
    later = han("".join(t["first"]["zh"] for t in topics) + "".join(words["zh"]["heads"])) - first["zh"]
    song = [make(sys.argv[1], "noto-serif-sc", 600, c, n, []) for c, n in ((first["zh"], "song-600-home.woff2"), (later, "song-600-answers.woff2"))]
    read = [make(sys.argv[1], "newsreader", 500, c, n, ["kern", "liga"]) for c, n in ((first["en"], "newsreader-500-home.woff2"), (LATIN, "newsreader-500-answers.woff2"))]
    keep_license(song[0], "LICENSE-Noto-Serif-SC.txt")
    keep_license(read[0], "LICENSE-Newsreader.txt")
    faces = [("Song", 600, "song-600-home", first["zh"]), ("Song", 600, "song-600-answers", later), ("Read", 500, "newsreader-500-home", first["en"]), ("Read Answers", 500, "newsreader-500-answers", LATIN)]
    CSS.write_text("/* scripts/home_fonts.py 做的，不要手改。首页的大字：Song 是思源宋体，Read 是 Newsreader；答案里的字用到时才下载 */\n" + "".join(
        f'@font-face{{font-family:"{family}";src:url("/fonts/{name}.woff2") format("woff2");font-weight:{weight};font-display:swap;unicode-range:{spans(chars)}}}\n' for family, weight, name, chars in faces), encoding="utf-8")


if __name__ == "__main__":
    main()
