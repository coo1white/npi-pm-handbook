"""浅色、深色两种模式下的对比度（WCAG 2.2 AA）：从主题自带的样式和 docs/assets/ 里的 CSS 变量算出颜色再比。

只管「变量压变量」这一层：首页大图的渐变、图片、浏览器自己画的控件不在里面。换主题版本或改配色时会报错。
用法：python -m unittest discover -s tests/scripts
"""
import colorsys
import pathlib
import re
import unittest

import material

ROOT = pathlib.Path(__file__).resolve().parents[2]
SHEETS = pathlib.Path(material.__file__).parent / "templates/assets/stylesheets"
FILES = [next(SHEETS.glob("main.*.min.css")), next(SHEETS.glob("palette.*.min.css")),
         ROOT / "docs/assets/theme.css", ROOT / "docs/assets/quiz.css"]
BG, SOFT = "--md-default-bg-color", "--hb-surface"
# （说明，前景，底色，至少几比一）。正文 4.5；边框、图标、焦点框 3
PAIRS = [
    ("正文", "--md-default-fg-color", BG, 4.5), ("正文压浅灰底", "--md-default-fg-color", SOFT, 4.5),
    ("说明文字", "--md-default-fg-color--light", BG, 4.5), ("说明文字压浅灰底", "--md-default-fg-color--light", SOFT, 4.5),
    ("链接", "--md-typeset-a-color", BG, 4.5), ("表头里的链接", "--md-typeset-a-color", SOFT, 4.5),
    ("链接悬停、焦点框", "--md-accent-fg-color", BG, 4.5),
    ("次要按钮的字和边框", "--md-primary-fg-color", BG, 4.5), ("主按钮的字", "--md-primary-bg-color", "--md-primary-fg-color", 4.5),
    ("做题：答对", "--qz-ok", BG, 4.5), ("做题：答错", "--qz-bad", BG, 4.5),
    ("做题：选项边框、搜索框、七步卡片", "--hb-control", BG, 3), ("做题：进度条填色压底色", "--md-primary-fg-color", "--qz-line", 3),
    ("橙色图标、待校验边框", "--hb-amber-ui", BG, 3), ("检查表对勾", "--hb-ok", BG, 3),
]


def variables(scheme: str) -> dict[str, str]:
    """这种模式下生效的变量。选择器只认变量定义用到的几种：:root、配色属性、#quiz-app。"""
    body = {f'[data-md-color-scheme="{scheme}"]', '[data-md-color-primary="custom"]', '[data-md-color-accent="custom"]'}
    found: dict[str, tuple] = {}
    for order, file in enumerate(FILES):
        css = re.sub(r"/\*.*?\*/", "", file.read_text(encoding="utf-8"), flags=re.S)
        css = re.sub(r"@media[^{]*(?:print|forced-colors)[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", "", css)
        css = re.sub(r"=([\w-]+)\]", r'="\1"]', css)
        for m in re.finditer(r"([^{};]+)\{([^{}]*)\}", css):
            for selector in m[1].split(","):
                parts = re.findall(r"\[[^\]]+\]|:root|#quiz-app", selector)
                if not parts or "".join(parts) != re.sub(r"\s", "", selector) or any(p[0] == "[" and p not in body for p in parts):
                    continue
                rank = (("#quiz-app" in parts), len(parts), order, m.start())
                # 写在 body 上的压过写在 :root 上的：离得近
                rank = (rank[0], parts != [":root"], *rank[1:])
                for name, value in re.findall(r"(--[\w-]+)\s*:\s*([^;]+)", m[2]):
                    if name not in found or rank >= found[name][0]:
                        found[name] = (rank, value.strip())
    return {name: value for name, (_, value) in found.items()}


def color(value: str, table: dict[str, str]) -> tuple[float, ...]:
    while "var(" in value:
        value = re.sub(r"var\((--[\w-]+)\)", lambda m: table[m[1]], value)
    if value[0] == "#":
        h = value[1:] if len(value) > 5 else "".join(c * 2 for c in value[1:])
        return tuple(int((h + "ff")[i:i + 2], 16) / 255 for i in (0, 2, 4, 6))
    kind, inside = re.fullmatch(r"(\w+)\((.*)\)", value).groups()
    n = [float(x.strip().rstrip("%deg")) / (100 if "%" in x else 1) for x in re.split(r"[,/]", inside)] + [1.0]
    if kind.startswith("hsl"):
        return (*colorsys.hls_to_rgb(n[0] / 360, n[2], n[1]), n[3])
    return (n[0] / 255, n[1] / 255, n[2] / 255, n[3])


def over(top, below):
    return tuple(t * top[3] + b * (1 - top[3]) for t, b in zip(top[:3], below)) + (1.0,)


def ratio(a, b) -> float:
    light = [sum(w * (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for w, c in zip((0.2126, 0.7152, 0.0722), x)) for x in (a, b)]
    return (max(light) + 0.05) / (min(light) + 0.05)


def measure(scheme: str, top: str, below: str) -> float:
    table = variables(scheme)
    page = color(table[BG], table)
    base = over(color(table[below], table), page)
    return ratio(over(color(table[top], table), base), base)


class Contrast(unittest.TestCase):
    def test_the_arithmetic(self):
        self.assertAlmostEqual(ratio((0, 0, 0), (1, 1, 1)), 21)
        self.assertAlmostEqual(ratio(color("#767676", {}), color("#fff", {})), 4.54, places=2)
        self.assertEqual(color("hsla(0, 100%, 50%, .5)", {}), (1, 0, 0, .5))

    def test_every_pair_in_both_modes(self):
        for scheme in ("default", "slate"):
            for what, top, below, least in PAIRS:
                with self.subTest(scheme=scheme, what=what):
                    self.assertGreaterEqual(measure(scheme, top, below), least)


if __name__ == "__main__":
    unittest.main()
