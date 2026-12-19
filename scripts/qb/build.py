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
REQUIRED = ["id", "dim", "type", "difficulty", "lang", "stem", "followup", "pages", "source", "status"]
PICK_N = re.compile(r"选\s*(\d+)\s*个")


def page_title(rel: str) -> str:
    for line in (DOCS / rel).read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return rel


def load() -> tuple[list[dict], list[str]]:
    qs, errs = [], []
    stems = {}
    for path in sorted(QDIR.glob("*.yml")):
        where = f"questions/{path.name}"
        try:
            q = yaml.safe_load(path.read_text(encoding="utf-8"))
        except yaml.YAMLError as e:
            errs.append(f"{where}: YAML 解析失败：{e}"); continue
        if not isinstance(q, dict):
            errs.append(f"{where}: 内容不是键值对"); continue
        miss = [k for k in REQUIRED if not q.get(k)]
        if miss:
            errs.append(f"{where}: 缺字段 {', '.join(miss)}"); continue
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
            if not (DOCS / p).is_file():
                e(f"pages 里的 {p} 在 docs/ 下不存在")
        if q["type"] == "open":
            if not q.get("reference"):
                e("开放题要写 reference（参考答案要点）")
            if q.get("options") or q.get("answer"):
                e("开放题不要写 options / answer")
        elif q["type"] in TYPES:
            opts, ans = q.get("options") or {}, q.get("answer") or []
            if sorted(opts) != ["A", "B", "C", "D"][: len(opts)] or len(opts) < 3:
                e("options 要从 A 开始连续编号，至少 3 个")
            if any(not str(v).strip() for v in opts.values()):
                e("有空选项")
            if not q.get("explanation"):
                e("缺 explanation（要点）")
            if not ans or any(a not in opts for a in ans):
                e(f"answer {ans} 不在选项里")
            if q["type"] == "single" and len(ans) != 1:
                e("单选题 answer 只能有 1 个")
            if q["type"] == "multi":
                if len(ans) < 2:
                    e("多选题 answer 至少 2 个")
                m = PICK_N.search(q["stem"])
                if m and int(m.group(1)) != len(ans):
                    e(f"题干说选 {m.group(1)} 个，answer 有 {len(ans)} 个")
        key = re.sub(r"\s+", "", str(q["stem"]))
        if key in stems:
            e(f"题干和 {stems[key]} 重复")
        stems[key] = where
        qs.append(q)
    if not qs:
        errs.append("questions/ 下没有题目")
    return qs, errs


def load_cards() -> list[dict]:
    """把 docs/practice/decks/*.tsv 的自测卡也放进网页复习。格式由 scripts/check_cards.py 检查。"""
    cards = []
    for deck in DECKS:
        path = DOCS / "practice" / "decks" / f"{deck}.tsv"
        if not path.exists():
            continue  # 新卡组登记了、文件还没写（如软件线的 software.tsv），先跳过
        for line in path.read_text(encoding="utf-8").splitlines():
            if not line.strip() or line.startswith("#"):
                continue
            front, back, _tags = (c.strip() for c in line.split("\t"))
            # id 由卡组和正面算出，卡片调换顺序时复习记录不丢
            cid = f"c-{deck}-" + hashlib.sha1(front.encode("utf-8")).hexdigest()[:8]
            cards.append({"id": cid, "deck": deck, "front": front, "back": back})
    return cards


def to_json(qs: list[dict]) -> str:
    titles = {p: page_title(p) for q in qs for p in q["pages"]}
    data = {
        "dims": DIMS, "types": TYPES, "levels": LEVELS, "decks": DECKS,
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


def to_markdown(qs: list[dict]) -> str:
    out = [
        "# 全部题目",
        "",
        f"共 {len(qs)} 题，按维度排列，答案默认折叠。想计分、记错题，去 [在线做题](index.md)。",
        "",
        "!!! warning \"待校验\"",
        "    标着「待校验」的题由 AI 出题、还没有经过行业从业者逐题核对。发现错误欢迎提 issue 或 PR。",
        "",
    ]
    for dim, label in DIMS.items():
        group = [q for q in qs if q["dim"] == dim]
        if not group:
            continue
        out += [f"## {label}", ""]
        for q in group:
            tag = f"{TYPES[q['type']]} · {q['difficulty']}" + (" · 待校验" if q["status"] == "待校验" else "")
            out += [f"### {q['id']}", "", f"<small>{tag}</small>", "", str(q["stem"]).strip(), ""]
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
            out += ["", f"    **相关章节**：{'；'.join(link(p) for p in q['pages'])}", ""]
    return "\n".join(out)


def esc(s: str) -> str:
    return str(s).replace("\t", " ").replace("\n", "<br>")


def to_tsv(qs: list[dict]) -> str:
    rows = ["#separator:tab", "#html:true", "#tags column:3"]
    for q in qs:
        front = esc(q["stem"])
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


def outputs(qs: list[dict]) -> dict[str, str]:
    return {
        "quiz/questions.json": to_json(qs),
        "quiz/all.md": to_markdown(qs),
        "practice/decks/question-bank.tsv": to_tsv(qs),
    }


def main(argv: list[str]) -> int:
    qs, errs = load()
    if errs:
        print("\n".join(errs))
        print(f"\n题库检查失败：{len(errs)} 处问题。", file=sys.stderr)
        return 1
    count = {d: sum(q["dim"] == d for q in qs) for d in DIMS}
    print(f"题库检查通过：{len(qs)} 题。" + "，".join(f"{DIMS[d]} {n}" for d, n in count.items()))
    if "--out" in argv:
        out = pathlib.Path(argv[argv.index("--out") + 1])
        for rel, text in outputs(qs).items():
            (out / rel).parent.mkdir(parents=True, exist_ok=True)
            (out / rel).write_text(text, encoding="utf-8")
        print(f"生成物已写到 {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
