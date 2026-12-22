#!/usr/bin/env python3
"""题库体检：不懂内容、只看长相，能不能猜出答案。

格式对不对由 build.py 管；这里看出题质量，报告四样：
  1. 单选题里，正确项是最长选项（含并列最长）的比例，目标不超过三分之一
  2. 单选题里，正确项超过最长干扰项 1.3 倍的题
  3. 单选题正确答案在 A/B/C/D 的分布，满 12 题才判断，哪个位置都不该超过 40%
  4. 单选和多选题里，解析没有点名（写出字母）的错误选项

加 --lang en 看英文译文（i18n/en/questions/），前四样照查，再多看两样：
  5. 多选题题干有没有写「choose N」，N 对不对
  6. 用词：中文标点、英式拼写、和术语表不一致的译法（开放题也看）

用法：
  python scripts/qb/lint.py               # 看全部题，只提醒，退出码 0
  python scripts/qb/lint.py q119 q120     # 只看这几题，改一批题时用
  python scripts/qb/lint.py --strict      # 有任何一项不达标，退出码 1
  python scripts/qb/lint.py --lang en     # 看英文译文，也可以跟题号

点名只认单独出现的字母（「A 太早了」「B、C 都不行」）。「A 客户」「A 类」「D=2」「8D」「IPC-A-610」不算。
英文句首的 A 可能是冠词：后面跟标点、and / or 或动词才算点名（「A shuts the gate」算，「A delay is」不算）。
它看不出解析讲得对不对，这一点还是要靠人看。
"""
from __future__ import annotations

import collections
import pathlib
import re
import sys

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[2]
QDIR = ROOT / "questions"
EN_QDIR = ROOT / "i18n" / "en" / "questions"
sys.path.insert(0, str(ROOT / "scripts" / "qb"))
from build import PICK_N, PICK_N_EN, WORD_N  # noqa: E402

MAX_RATIO = 1.3        # 正确项长度 / 最长干扰项长度
MAX_LONGEST = 1 / 3    # 正确项是最长选项的题，占单选题的比例
MAX_POSITION = 0.4     # 同一个字母做正确项的比例
MIN_FOR_POSITION = 12  # 题太少时分布没有意义，只报数字

# 英文译文里不该出现的写法：（正则，提示）。译法以术语表 docs/core/reference/glossary.md 为准。
# 只放一看就能定的；「in person」「critical」这类要看上下文的不放，免得误报。最后一条区分大小写
EN_WORDS = [(re.compile(p, re.I), tip) for p, tip in [
    (r"[\u3000-\u303f\uff00-\uffef“”‘’]|——|……", "中文标点，改半角"),
    (r"\b(?:colour|behaviour|favour|labour|honour|neighbour|centre|(?:milli|centi)?metre|litre|fibre|mould|grey|programme|licence|"
     r"defence|judgement|whilst|learnt|artefact|aluminium|fulfil(?!l)|enquir|practis|sceptic|per cent\b)\w*", "美式拼写"),
    (r"\b(?:organ|recogn|priorit|standard|minim|maxim|optim|summar|final|central|visual|real|categor|author|util|custom|"
     r"stabil|character|normal|special|emphas|apolog|critic|synchron|local)is(?:e|ed|es|ing|ation)\b", "美式拼写（-ize）"),
    (r"\banalys(?:e|ed|ing)\b|\b(?:cancel|label|model|travel|level|signal)l(?:ed|ing)\b", "美式拼写"),
    (r"\bdone criteria\b", "completion criteria"),
    (r"\b(?:closing|close) (?:criteria|standards?)\b", "closure criteria"),
    (r"\breview(?:er|ing) agents?\b", "review agent"),
    (r"\bcommit (?:hash(?:es)?|numbers?)\b", "commit ID"),
    (r"\b(?:canary|phased|gradual) (?:rollout|release)s?\b", "staged rollout"),
    (r"\b(?:leftover|remaining) issues?\b", "open issue"),
    (r"\bdecision-makers?\b", "decision maker"),
    (r"\boutside users?\b", "external users"),
    (r"\bsubscription users?\b", "flat-rate subscribers"),
    (r"(?<!production )\bline managers?\b", "production line manager"),
    (r"\belectrical control\b", "controls"),
    (r"\bequipment (?:supplier|vendor)s?\b", "equipment maker"),
    (r"\bglue break\w*", "broken glue beads"),
    (r"\b(?:GRR|gage R&R)\b", "GR&R"),
    (r"\bfailure analysis & corrective\b", "failure analysis and corrective action"),
    (r"\bjigs?\b", "fixture"),
    (r"\b(?:poka-yoke|fool-?proof\w*)", "mistake-proofing"),
    (r"\bskills matri\w+", "skill matrix"),
    (r"\bfirst piece\b", "first article"),
    (r"\bman, machine\b", "people, machine"),
    (r"\bretrospectives?\b", "postmortem（事故）或 review（项目）"),
    (r"\btime to restore service\b", "time to restore"),
    (r"\baccept(?:ed|ing)? against\b", "can be used for acceptance"),
    (r"\bon the other line, the\b", "写明 hardware line 还是 software line"),
    (r"(?<![\w.,/-])(?<!ISO )(?<!IEC )(?<!IPC )(?<!GB/T )(?!(?:19|20)\d\d\b)\d{4,}\b", "加千分位"),  # 年份和标准号不算
]] + [(re.compile(r"\b(?:Cpk|Ppk)\b"), "CPK、PPK")]


def named_en(letter: str, text: str) -> bool:
    """同 named，英文版。「Class A」「Customer A」是名字，不算。"""
    text = re.sub(r"\b(?i:class|type|customer|supplier|grade|plan|rev|station|line) [A-D]\b", "", " ".join(text.split()))
    pat = rf"(?<![\w\-/&]){letter}(?![\w\-/&])(?!\s*=)"
    if letter == "A":
        # 句子中间的大写 A 一定是选项；句首的 A 看后面：标点、助动词、以 s 结尾的动词（冠词后的名词、形容词很少以 s 结尾，-ss、-us 除外）
        pat = rf"(?<=[\w,;)] ){pat}|{pat}(?=\W*$|[^\w\s]|\s+(?:and|or|only|also|must|should|can|could|will|would|may|are|did)\b|\s+[a-z]+(?<![su])s\b)"
    return re.search(pat, text) is not None


def named(letter: str, text: str) -> bool:
    """解析里有没有把这个字母当选项提到。"""
    not_option = r"\s*(?:客户|类(?!似)|级)" if letter == "A" else r"\s*(?:类(?!似)|级)"
    pat = rf"(?<![A-Za-z0-9\-]){letter}(?![A-Za-z0-9\-])(?!{not_option})(?!\s*[=＝])"
    return re.search(pat, text) is not None


def load(qdir: pathlib.Path, ids: list[str], src: pathlib.Path | None = None) -> tuple[list[dict], list[str]]:
    """读出单选和多选题；读不了的列进 skipped，由 build.py 说明错在哪。

    给了 src（中文题目录）就是读英文译文：题型取自中文题，答案取翻译时记下的 source_answer，它才和译文的选项对得上。
    """
    qs, skipped = [], []
    for path in sorted(qdir.glob("*.yml")):
        if ids and path.stem not in ids:
            continue
        try:
            q = yaml.safe_load(path.read_text(encoding="utf-8"))
            if src and isinstance(q, dict):
                zh = yaml.safe_load((src / path.name).read_text(encoding="utf-8")) or {}
                q |= {"type": zh.get("type"), "answer": q.get("source_answer"), "zh_stem": zh.get("stem")}
        except (yaml.YAMLError, OSError):
            skipped.append(path.stem)
            continue
        if isinstance(q, dict) and q.get("type") == "open":
            continue
        opts = q.get("options") if isinstance(q, dict) else None
        ans = q.get("answer") if isinstance(q, dict) else None
        ok = (isinstance(opts, dict) and isinstance(ans, list) and ans
              and all(a in opts for a in ans) and len(opts) > len(ans)
              and (q.get("type") == "multi" or q.get("type") == "single" and len(ans) == 1))
        if not ok:
            skipped.append(path.stem)
            continue
        qs.append({
            "id": path.stem,
            "type": q["type"],
            "options": {str(k): str(v).strip() for k, v in opts.items()},
            "answer": [str(a) for a in ans],
            "explanation": str(q.get("explanation") or ""),
            "stem": str(q.get("stem") or ""),
            "zh_stem": str(q.get("zh_stem") or ""),
        })
    return qs, skipped


def check_en(qs: list[dict], qdir: pathlib.Path, ids: list[str]) -> tuple[list, list]:
    """英文译文多看的两样：多选题的 choose N，和用词。用词逐行看文件，开放题也看。"""
    choose, words = [], []
    for q in qs:
        if q["type"] == "multi":
            m = PICK_N_EN.search(q["stem"])
            n = (WORD_N.get(m.group(1).lower()) or int(m.group(1))) if m else None
            if n != len(q["answer"]):
                why = f"写的是 {n}" if m else "没写" if PICK_N.search(q["zh_stem"]) else "中文题干也没写「选 N 个」，先改中文"
                choose.append((q["id"], f"{why}；应为 choose {len(q['answer'])}"))
    for path in sorted(qdir.glob("*.yml")):
        if ids and path.stem not in ids:
            continue
        text = re.sub(r"(?m)^source_.*$", "", path.read_text(encoding="utf-8"))
        text = " ".join(text.split())  # 折行处也要能匹配到词组
        words += [(path.stem, f"{m.group(0)} → {tip}") for pat, tip in EN_WORDS for m in pat.finditer(text)]
    return choose, words


def check(qs: list[dict], named=named) -> dict:
    single = [q for q in qs if q["type"] == "single"]
    longest, too_long = [], []
    for q in single:
        right = len(q["options"][q["answer"][0]])
        wrong = max(len(v) for k, v in q["options"].items() if k != q["answer"][0])
        if right >= wrong:
            longest.append(q["id"])
        if right > MAX_RATIO * wrong:
            too_long.append((q["id"], right / max(wrong, 1)))
    pos = collections.Counter(q["answer"][0] for q in single)
    unnamed = []
    for q in qs:
        miss = [k for k in q["options"] if k not in q["answer"] and not named(k, q["explanation"])]
        if miss:
            unnamed.append((q["id"], miss))
    n = len(single)
    crowded = [k for k in sorted(pos) if n >= MIN_FOR_POSITION and pos[k] > MAX_POSITION * n]
    return {
        "total": len(qs), "single": n, "longest": longest, "too_long": too_long,
        "position": pos, "crowded": crowded, "unnamed": unnamed,
        # 只有 1 题时不按比例算，免得单独看一题也报
        "longest_bad": len(longest) > 1 and len(longest) > MAX_LONGEST * n,
    }


def main(argv: list[str], qdir: pathlib.Path = QDIR, en_qdir: pathlib.Path = EN_QDIR) -> int:
    argv, lang = list(argv), "zh"
    if "--lang" in argv:
        i = argv.index("--lang")
        lang = argv[i + 1] if i + 1 < len(argv) else ""
        del argv[i:i + 2]
        if lang not in ("zh", "en"):
            print("--lang 只能是 zh 或 en", file=sys.stderr)
            return 2
    en, src = lang == "en", None
    if en:
        qdir, src = en_qdir, qdir
    strict = "--strict" in argv
    unknown = [a for a in argv if a.startswith("-") and a != "--strict"]
    ids = [pathlib.Path(a).stem for a in argv if not a.startswith("-")]
    missing = [i for i in ids if not (qdir / f"{i}.yml").is_file()]
    if unknown or missing:
        for a in unknown:
            print(f"不认识的参数：{a}（只有 --strict 和 --lang）", file=sys.stderr)
        for i in missing:
            print(f"没有这道题：{'i18n/en/' if en else ''}questions/{i}.yml", file=sys.stderr)
        return 2

    qs, skipped = load(qdir, ids, src)
    r = check(qs, named_en if en else named)
    n = r["single"]
    bad = []

    def mark(name: str, failed: bool) -> str:
        if failed:
            bad.append(name)
        return "【不达标】" if failed else ""

    print(f"体检 {r['total']} 题（单选 {n}，多选 {r['total'] - n}；开放题不看）")
    share = f"，占 {len(r['longest']) / n:.0%}" if n else ""
    print(f"{mark('正确项最长', r['longest_bad'])}正确项是最长选项：{len(r['longest'])} / {n} 题{share}（目标不超过三分之一）")
    if r["longest_bad"]:
        print("  " + "、".join(r["longest"]))
    print(f"{mark('正确项过长', bool(r['too_long']))}正确项超过最长干扰项 {MAX_RATIO} 倍：{len(r['too_long'])} 题")
    if r["too_long"]:
        print("  " + "、".join(f"{i}（{x:.1f} 倍）" for i, x in r["too_long"]))
    letters = sorted({k for q in qs if q["type"] == "single" for k in q["options"]})
    dist = "，".join(f"{k} {r['position'][k]}" + (f"（{r['position'][k] / n:.0%}）" if n else "") for k in letters)
    note = f"（不到 {MIN_FOR_POSITION} 题，不判断）" if n < MIN_FOR_POSITION else ""
    print(f"{mark('答案位置', bool(r['crowded']))}正确答案位置：{dist or '没有单选题'}{note}")
    print(f"{mark('解析没点名', bool(r['unnamed']))}解析没点名错误选项：{len(r['unnamed'])} 题")
    if r["unnamed"]:
        print("  " + "、".join(f"{i}（{' '.join(m)}）" for i, m in r["unnamed"]))
    if en:
        choose, words = check_en(qs, qdir, ids)
        print(f"{mark('choose N', bool(choose))}多选题没写对 choose N：{len(choose)} 题")
        for i, x in choose:
            print(f"  {i}：{x}")
        print(f"{mark('用词', bool(words))}用词要改：{len(words)} 处")
        for i, x in words:
            print(f"  {i}：{x}")
    if skipped:
        print(f"{mark('读不了', True)}读不了、没体检：{'、'.join(skipped)}（先跑 python scripts/qb/build.py 看错在哪）")

    if not bad:
        print("题库体检通过。")
        return 0
    if strict:
        print(f"\n题库体检失败：{'、'.join(bad)}。", file=sys.stderr)
        return 1
    print(f"题库体检有 {len(bad)} 项不达标：{'、'.join(bad)}。只是提醒，不挡合并；加 --strict 才算失败。")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
