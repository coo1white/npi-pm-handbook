#!/usr/bin/env python3
"""题库：校验 questions/*.yml，并生成网站用的三样东西。

题目只有 questions/ 这一份。网站构建时（mkdocs 钩子 scripts/qb/hook.py）自动生成：
  quiz/questions.json         在线做题和复习页读的数据（题目 + docs/practice/decks 里的自测卡）
  quiz/all.md                 全部题目浏览页（答案折叠）
  practice/decks/question-bank.tsv   Anki 卡组
生成物不进仓库，所以不会和题目不同步。

用法：
  python scripts/qb/build.py            # 只校验，CI 会跑
  python scripts/qb/build.py --out DIR  # 校验并把生成物写到 DIR，方便本地查看
"""
from __future__ import annotations

import hashlib
import json
import pathlib
import re
import sys

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[2]
QDIR = ROOT / "questions"
DOCS = ROOT / "docs"

DIMS = {
    "npi": "NPI 与良率基本功",
    "quality": "质量工具与 FA",
    "supply": "供应链与成本",
    "comms": "客户沟通与跨部门推动",
    "english": "英语与面试表达",
    "ai": "扩展：AI 服务器",
    "software": "软件交付与 AI 协作",
}
TYPES = {"single": "单选", "multi": "多选", "open": "开放题"}
LEVELS = ["基础", "进阶", "压力"]
LANGS = {"zh", "en"}
STATUS = {"待校验", "已校验"}
SOURCES = {"notion", "handbook", "community"}
STANDARDS = [
    "IPC-A-610", "J-STD-001", "IPC-7711/7721", "IPC-7095", "IPC-7525", "IPC-6012", "IPC/WHMA-A-620",
    "AIAG-VDA FMEA", "AIAG APQP", "AIAG PPAP", "AIAG SPC", "AIAG MSA", "ANSI/ASQ Z1.4", "8D",
    "JEDEC JESD22", "PMBOK", "OCP", "ASHRAE TC 9.9",
]
DECKS = {
    "npi": "NPI 全流程与验收",
    "pm": "计划、成本、风险、SOP、团队",
    "quality": "MIL、FACA、异常与根因",
    "english": "英文客户沟通",
    "software": "软件交付与 AI 协作",
}
REPO = "https://github.com/coo1white/npi-pm-handbook"
ISSUE = f"{REPO}/issues/new?template=question.md&title="  # 后面接题号。做题页和全部题目页都用这一个
CHOICE_ONLY, OPEN_ONLY = ["options", "answer", "explanation"], ["reference"]
REQUIRED = ["id", "dim", "type", "difficulty", "lang", "stem", "followup", "pages", "source", "status"]
LISTS = {"answer", "pages", "standards"}
# 只认括号里的「（选 2 个）」：题干里的「挑选 3 个样品」不是在说答案数
PICK_N = re.compile(r"[（(]\s*选\s*(\d+|[一二两三四])\s*[个项]")
CN_NUM = {"一": 1, "二": 2, "两": 2, "三": 3, "四": 4}


class Loader(yaml.SafeLoader):
    """同一个键写两次就报错。YAML 默认让后面的悄悄盖掉前面的，少一个选项也看不出来。"""

    def construct_mapping(self, node, deep=False):
        data, seen = super().construct_mapping(node, deep), set()
        for key, _ in node.value:
            if key.value in seen:
                raise yaml.constructor.ConstructorError(None, None, f"「{key.value}」写了两次", key.start_mark)
            seen.add(key.value)
        return data


def type_errors(q: dict) -> list[str]:
    """字段是不是该有的那种类型。不先挡住，后面的检查会崩，或者网站上显示成别的东西。"""
    def text(name: str, v) -> list[str]:
        if v is None or isinstance(v, str) and not v.strip():
            return [f"{name} 是空的"]
        if isinstance(v, (dict, list)):
            return [f"{name} 要写成一句文字，现在是{'列表' if isinstance(v, list) else '键值对'}"]
        return [] if isinstance(v, str) else [f"{name} 被 YAML 读成了 {v}，要原样显示就加引号"]

    out = []
    for k, v in q.items():
        if k in LISTS:
            if v is None and k == "standards":
                continue  # 「standards:」后面空着，等于没写
            if not isinstance(v, list) or not all(isinstance(x, str) for x in v):
                out.append(f"{k} 要写成列表，每项是文字，如 [{'C' if k == 'answer' else '...'}]")
            elif len(set(v)) < len(v):
                out.append(f"{k} 里有重复：{', '.join(v)}")
        elif k == "options":
            if not isinstance(v, dict) or not all(isinstance(x, str) for x in v):
                out.append("options 要写成 A: / B: / C: 这样的键值对")
            else:
                out += [e for name, x in v.items() for e in text(f"选项 {name}", x)]
        else:
            out += text(str(k), v)
    return out


def page_title(rel: str) -> str:
    for line in (DOCS / rel).read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return rel


def load() -> tuple[list[dict], list[str]]:
    qs, errs = [], []
    stems = {}
    for path in sorted(p for p in QDIR.rglob("*") if p.is_file() and not p.name.startswith(".")):
        where = path.relative_to(ROOT).as_posix()
        if path.parent != QDIR or path.suffix != ".yml":
            errs.append(f"{where}: 不会被当成题目，题目要直接放在 questions/ 下、以 .yml 结尾"); continue
        try:
            q = yaml.load(path.read_text(encoding="utf-8-sig"), Loader)  # noqa: S506  Loader 是 SafeLoader 的子类
        except UnicodeDecodeError:
            errs.append(f"{where}: 不是 UTF-8 编码，另存为 UTF-8"); continue
        except yaml.YAMLError as e:
            errs.append(f"{where}: YAML 解析失败：{e}"); continue
        if q is None:
            errs.append(f"{where}: 文件是空的"); continue
        if not isinstance(q, dict):
            errs.append(f"{where}: 内容不是键值对"); continue
        miss = [k for k in REQUIRED if not q.get(k)]
        if miss:
            errs.append(f"{where}: 缺字段 {', '.join(miss)}"); continue
        wrong = type_errors(q)
        if wrong:
            errs += [f"{where}: {w}" for w in wrong]; continue
        unknown = [str(k) for k in q if k not in [*REQUIRED, "standards", *CHOICE_ONLY, *OPEN_ONLY]]
        if unknown:
            errs.append(f"{where}: 不认识的字段 {', '.join(unknown)}（写错字了？）")
        e = lambda msg: errs.append(f"{where}: {msg}")  # noqa: E731
        if q["id"] != path.stem:
            e(f"id「{q['id']}」要和文件名「{path.stem}」一致")
        if q["dim"] not in DIMS:
            e(f"dim 只能是 {', '.join(DIMS)}")
        if q["type"] not in TYPES:
            e(f"type 只能是 {', '.join(TYPES)}")
        if q["difficulty"] not in LEVELS:
            e(f"difficulty 只能是 {'、'.join(LEVELS)}")
        if q["lang"] not in LANGS:
            e("lang 只能是 zh 或 en")
        if q["status"] not in STATUS:
            e(f"status 只能是 {'、'.join(STATUS)}")
        if q["source"] not in SOURCES:
            e(f"source 只能是 {', '.join(SOURCES)}")
        for s in q.get("standards", []) or []:
            if s not in STANDARDS:
                e(f"standards 里的「{s}」不在 hardware/reference/standards.md 的清单里，先去那里登记")
        for p in q["pages"]:
            if not p.endswith(".md") or p.startswith("/") or ".." in p.split("/") or not (DOCS / p).is_file():
                e(f"pages 里的 {p} 不是 docs/ 下存在的 .md 页面")
        if q["type"] == "open":
            if not q.get("reference"):
                e("开放题要写 reference（参考答案要点）")
            extra = [k for k in CHOICE_ONLY if k in q]
            if extra:
                e(f"开放题不要写 {' / '.join(extra)}")
        elif q["type"] in TYPES:
            opts, ans = q.get("options") or {}, q.get("answer") or []
            if list(opts) != ["A", "B", "C", "D"][: len(opts)] or len(opts) < 3:
                e("options 要从 A 开始按顺序编号，3 到 4 个")
            if len({v.strip() for v in opts.values()}) < len(opts):
                e("有两个选项一样")
            if "reference" in q:
                e("选择题不要写 reference，要点写在 explanation")
            if not q.get("explanation"):
                e("缺 explanation（要点）")
            if not ans or any(a not in opts for a in ans):
                e(f"answer {ans} 不在选项里")
            if q["type"] == "single" and len(ans) != 1:
                e("单选题 answer 只能有 1 个")
            if q["type"] == "multi" and len(ans) < 2:
                e("多选题 answer 至少 2 个")
            m = PICK_N.search(q["stem"])
            if m and (CN_NUM.get(m.group(1)) or int(m.group(1))) != len(ans):
                e(f"题干说选 {m.group(1)} 个，answer 有 {len(ans)} 个")
        key = re.sub(r"\s+", "", str(q["stem"]))
        if key in stems:
            e(f"题干和 {stems[key]} 重复")
        stems[key] = where
        qs.append(q)
    if not qs and not errs:
        errs.append("questions/ 下没有题目")
    for path in sorted((DOCS / "practice" / "decks").glob("*.tsv")):
        if path.stem not in DECKS and path.name != "question-bank.tsv":  # 后者是生成物
            errs.append(f"{path.relative_to(ROOT).as_posix()}: 卡组没登记，网站上不会出现，加进 scripts/qb/build.py 的 DECKS")
    return qs, errs


def load_cards() -> list[dict]:
    """把 docs/practice/decks/*.tsv 的自测卡也放进网页复习。格式由 scripts/check_cards.py 检查。"""
    cards = []
    for deck in DECKS:
        path = DOCS / "practice" / "decks" / f"{deck}.tsv"
        if not path.exists():
            continue  # 新卡组登记了、文件还没写（如软件线的 software.tsv），先跳过
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if not line.strip() or line.startswith("#"):
                continue
            cols = [c.strip() for c in line.split("\t")]
            if len(cols) != 3:
                raise ValueError(f"{path.relative_to(ROOT).as_posix()}:{n}: 要 3 列，实际 {len(cols)} 列，先跑 scripts/check_cards.py")
            front, back, _tags = cols
            # id 由卡组和正面算出，卡片调换顺序时复习记录不丢
            cid = f"c-{deck}-" + hashlib.sha1(front.encode("utf-8")).hexdigest()[:8]
            # 卡组里用 <br> 换行（Anki 认），网页把卡片当纯文字显示，换成真的换行
            cards.append({"id": cid, "deck": deck, "front": front.replace("<br>", "\n"), "back": back.replace("<br>", "\n")})
    return cards


def to_json(qs: list[dict]) -> str:
    titles = {p: page_title(p) for q in qs for p in q["pages"]}
    data = {
        "dims": DIMS, "types": TYPES, "levels": LEVELS, "decks": DECKS, "issue": ISSUE,
        "pages": titles,
        "questions": [
            {k: q[k] for k in ("id", "dim", "type", "difficulty", "lang", "stem", "options", "answer",
                               "explanation", "reference", "followup", "standards", "pages", "status")
             if q.get(k)}
            for q in qs
        ],
        "cards": load_cards(),
    }
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


def link(p: str) -> str:
    # all.md 在 docs/quiz/ 下
    return f"[{page_title(p)}](../{p})"


def toc_label(q: dict, width: int = 20) -> str:
    """目录里显示的名字：题号加题干开头。只写题号的话，一百多行目录看不出哪题是哪题。汉字算两格，侧栏一行放得下。"""
    text = re.sub(r"^(（[^）]{1,6}）|开放题：|Open question: )", "", q["stem"].strip())
    text = re.sub(r"\s+", " ", re.sub(r"[\"{}<>&\\*_`\[\]]", "", text))  # 这些字符会弄坏标题属性
    cut, used = "", 0
    for ch in text:
        used += 1 if ch.isascii() else 2
        if used > width:
            if ch.isascii() and ch.isalnum() and " " in cut:  # 不把英文单词切成两半
                cut = re.sub(r"[A-Za-z0-9.%/-]+$", "", cut)
            return f"{q['id']} {cut.rstrip(' ，。、：；,.:;')}…"
        cut += ch
    return f"{q['id']} {text}"


def to_markdown(qs: list[dict]) -> str:
    groups = [(dim, label, group) for dim, label in DIMS.items() if (group := [q for q in qs if q["dim"] == dim])]
    out = [
        "# 全部题目",
        "",
        f"共 {len(qs)} 题，按维度排列，答案默认折叠。想计分、记错题，去 [在线做题](index.md)。",
        "",
        "发现题目有错，展开那道题的答案，点最后一行的链接告诉我们。",
        "",
        "跳到：" + " · ".join(f"[{label}](#{dim})（{len(group)}）" for dim, label, group in groups),
        "",
    ]
    if any(q["status"] == "待校验" for q in qs):
        out += ["!!! warning \"待校验\"", "    标着「待校验」的题由 AI 出题、还没有经过行业从业者逐题核对。", ""]
    for dim, label, group in groups:
        out += [f"## {label} {{ #{dim} }}", ""]
        for q in group:
            tag = f"{TYPES[q['type']]} · {q['difficulty']}" + (" · 待校验" if q["status"] == "待校验" else "")
            out += [f"### {q['id']} {{ #{q['id']} data-toc-label=\"{toc_label(q)}\" }}", "", f"<small>{tag}</small>", "", str(q["stem"]).strip(), ""]
            for k, v in (q.get("options") or {}).items():
                out.append(f"- **{k}.** {v}")
            if q.get("options"):
                out.append("")
            out.append('??? success "答案与要点"')
            if q["type"] == "open":
                out.append(f"    **参考答案要点**：{q['reference']}")
            else:
                out.append(f"    **答案**：{'、'.join(q['answer'])}")
                out += ["", f"    {q['explanation']}"]
            out += ["", f"    **面试官追问**：{q['followup']}"]
            if q.get("standards"):
                out += ["", f"    **相关标准**：{'、'.join(q['standards'])}（见 [行业标准速查](../hardware/reference/standards.md)）"]
            out += ["", f"    **相关章节**：{'；'.join(link(p) for p in q['pages'])}"]
            out += ["", f"    **题目有错**：[提 issue，题号已填好]({ISSUE}{q['id']})"
                        f"，或 [看这道题的源文件]({REPO}/blob/main/questions/{q['id']}.yml)", ""]
    return "\n".join(out)


def esc(s: str) -> str:
    """题目里的文字放进 Anki 卡组，Anki 把内容当 HTML。

    只转义真会出错的写法：「<10%」「GR&R」原样留着。已经导入过的人重新导入时，Anki 靠正面文字认出旧卡，能不改就不改。
    """
    s = re.sub(r"&(?=#?\w+;)", "&amp;", str(s))
    s = re.sub(r"<(?=[A-Za-z/!?])", "&lt;", s)
    return re.sub(r"\r\n?|\n", "<br>", s.replace("\t", " "))


def to_tsv(qs: list[dict]) -> str:
    rows = ["#separator:tab", "#html:true", "#tags column:3"]
    for q in qs:
        front = esc(q["stem"])
        # 一栏以英文引号开头，Anki 会一直读到下一个引号；一行以 # 开头，会当成注释丢掉
        front = {'"': "&quot;", "#": "&#35;"}.get(front[:1], front[:1]) + front[1:]
        if q.get("options"):
            front += "<br><br>" + "<br>".join(f"{k}. {esc(v)}" for k, v in q["options"].items())
        if q["type"] == "open":
            back = f"<b>参考答案要点</b>：{esc(q['reference'])}"
        else:
            back = f"<b>答案：{'、'.join(q['answer'])}</b><br>{esc(q['explanation'])}"
        back += f"<br><br><b>追问</b>：{esc(q['followup'])}"
        tags = f"qb qb::{q['dim']} qb::{q['type']} {q['id']}"
        rows.append(f"{front}\t{back}\t{tags}")
    return "\n".join(rows) + "\n"


# 生成物的路径，outputs() 照这个顺序给内容
GENERATED = ["quiz/questions.json", "quiz/all.md", "practice/decks/question-bank.tsv"]


def outputs(qs: list[dict]) -> dict[str, str]:
    return dict(zip(GENERATED, (to_json(qs), to_markdown(qs), to_tsv(qs)), strict=True))


def main(argv: list[str]) -> int:
    if argv and (argv[0] != "--out" or len(argv) != 2):
        print("用法：python scripts/qb/build.py [--out 目录]", file=sys.stderr)
        return 2
    qs, errs = load()
    if errs:
        print("\n".join(errs))
        print(f"\n题库检查失败：{len(errs)} 处问题。", file=sys.stderr)
        return 1
    count = {d: sum(q["dim"] == d for q in qs) for d in DIMS}
    print(f"题库检查通过：{len(qs)} 题。" + "，".join(f"{DIMS[d]} {n}" for d, n in count.items()))
    if argv:
        out = pathlib.Path(argv[1])
        for rel, text in outputs(qs).items():
            (out / rel).parent.mkdir(parents=True, exist_ok=True)
            (out / rel).write_text(text, encoding="utf-8")
        print(f"生成物已写到 {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
