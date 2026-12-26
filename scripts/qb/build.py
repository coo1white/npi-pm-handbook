#!/usr/bin/env python3
"""题库：校验 questions/*.yml，并生成网站用的三样东西。

题目只有 questions/ 这一份。网站构建时自动生成（线上的网站由 web/read/read.py，旧网站由 mkdocs 钩子 scripts/qb/hook.py；线上的做题页和全部题目页再去掉软件题）：
  quiz/questions.json         在线做题和复习页读的数据（题目 + docs/practice/decks 里的自测卡）
  quiz/all.md                 全部题目浏览页（答案折叠）
  practice/decks/question-bank.tsv   Anki 卡组
生成物不进仓库，所以不会和题目不同步。

英文站用同一套题。中文是唯一源头，i18n/en/ 下只放译文，构建英文站时和源文件拼起来，生成同样三个文件：
  i18n/en/questions/qNNN.yml          只有文字（stem、options、explanation、reference、followup）
                                      维度、题型、难度、答案、章节、标准、状态一律取自 questions/qNNN.yml
  i18n/en/practice/decks/<卡组>.tsv   和 docs/practice/decks/<卡组>.tsv 逐行对应，开头两行 #source_sha: 和 #source_ids:
没翻译的题和卡组不进英文站，只报数量；过期的照用，只提醒；译文结构和原文对不上算错误。

用法：
  python scripts/qb/build.py                      # 只校验（中文题库和英文译文），CI 会跑
  python scripts/qb/build.py --out DIR            # 校验并把中文站的生成物写到 DIR，方便本地查看
  python scripts/qb/build.py --lang en --out DIR  # 同上，写英文站的
"""
from __future__ import annotations

import json
import pathlib
import re
import sys
from types import SimpleNamespace

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[2]
QDIR = ROOT / "questions"
DOCS = ROOT / "docs"
EN = ROOT / "i18n" / "en"
sys.path.insert(0, str(ROOT / "scripts"))
from i18n_check import FRONT, card_ids, recorded_sha, rows, sha12  # noqa: E402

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
STATUS = {"待校验", "AI 已核对", "已校验"}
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
CHOICE_ONLY, OPEN_ONLY = ["options", "answer", "explanation"], ["reference"]
REQUIRED = ["id", "dim", "type", "difficulty", "lang", "stem", "followup", "pages", "source", "status"]
LISTS = {"answer", "pages", "standards"}
LETTERS = "ABCDEF"
OPTION_COUNT = {"single": (3, 4), "multi": (4, 6)}  # 每种题型最少、最多几个选项
# 只认括号里的「（选 2 个）」：题干里的「挑选 3 个样品」不是在说答案数
PICK_N = re.compile(r"[（(]\s*选\s*(\d+|[一二两三四五六])\s*[个项]")
CN_NUM = {"一": 1, "二": 2, "两": 2, "三": 3, "四": 4, "五": 5, "六": 6}
WORD_N = {"two": 2, "three": 3, "four": 4, "five": 5}
SAYS = re.compile(r"\s*选 ?([A-F](?:[、和与 ]*[A-F])*)(?=\s*(?:[，。、；：,.:;（(]|$))")  # 解析开头的「选 D，……」；「选 A 客户……」不算
PICK_N_EN = re.compile(r"\b(?:choose|pick|select)\s+(\d+|" + "|".join(WORD_N) + r")\b", re.I)
CJK = re.compile(r"[\u3000-\u9fff\uff00-\uffef]")  # 汉字和全角标点，英文译文里不该有
TEXT_KEYS = ("stem", "options", "explanation", "reference", "followup")  # 要翻译的字段，其余都是元数据

# 两种语言的文案。生成 JSON / Markdown / TSV 的代码只有一份，不同的只有这里
ZH = SimpleNamespace(
    root=DOCS, dims=DIMS, short=None, types=TYPES, levels={x: x for x in LEVELS}, status={x: x for x in STATUS}, decks=DECKS,
    sep="、", semi="；", colon="：",
    title="全部题目",
    intro="共 {n} 题，按维度排列，答案默认折叠。想计分、记错题，去 [在线做题](index.md)。",
    partial="",
    warn_title="还没有从业者看过",
    warn="题目由 AI 出题或改写，再由另一个 AI 独立核对过，还没有行业从业者逐题看过。",
    warn_ai="标着「AI 已核对」的是新题，维护者也还没看过。",
    warn_pending="标着「待校验」的连这一步也还没做。",
    report_hint="发现题目有错，展开那道题的答案，点最后一行的链接告诉我们。",
    toc_width=20, jump="跳到：", jump_item="[{label}](#{dim})（{n}）",
    wrong="题目有错", wrong_links="[给 {id} 提 issue]({issue})（题号已填好），或 [看 {id} 的源文件]({file})", issue="question.md", source="questions",
    fold="答案与要点", reference="参考答案要点", answer="答案", followup="面试官追问", followup_short="追问",
    standards="相关标准", see="（见 [行业标准速查](../hardware/reference/standards.md)）", pages="相关章节",
)
EN_TEXT = SimpleNamespace(
    root=EN,
    dims={
        "npi": "NPI and yield fundamentals",
        "quality": "Quality tools and FA",
        "supply": "Supply chain and cost",
        "comms": "Customer communication and cross-functional work",
        "english": "English and interview skills",
        "ai": "Extension: AI servers",
        "software": "Software delivery and working with AI",
    },
    # 以前给雷达图用的短名。quiz.js 已经不画雷达图，现在没有地方读它
    short={"npi": "NPI, yield", "quality": "Quality, FA", "supply": "Supply, cost", "comms": "Communication",
           "english": "English, interviews", "ai": "AI servers", "software": "Software, AI"},
    types={"single": "Single answer", "multi": "Multiple answers", "open": "Open question"},
    levels={"基础": "Basic", "进阶": "Advanced", "压力": "High pressure"},
    status={"待校验": "Not yet verified", "AI 已核对": "Checked by AI", "已校验": "Verified"},
    decks={
        "npi": "NPI process and acceptance",
        "pm": "Schedule, cost, risk, SOPs and team",
        "quality": "MIL, FACA, abnormalities and root cause",
        "english": "Customer communication in English",
        "software": "Software delivery and working with AI",
    },
    sep=", ", semi="; ", colon=": ",
    title="All questions",
    intro="{n} questions, grouped by topic. Click to show each answer. To keep score and track your mistakes, "
          "use the [online quiz](index.md).",
    partial="Questions not translated yet: {missing}. You can read them on the [Chinese site]({site}quiz/all/).",
    warn_title="Not yet reviewed by people in the industry",
    warn="These questions were written or rewritten by AI, and a second AI then checked them. No one who works in the "
         "industry has reviewed them one by one yet.",
    warn_ai=" Questions marked \"Checked by AI\" are new, and the maintainer has not reviewed them either.",
    warn_pending=" Questions marked \"Not yet verified\" have not had this second check either.",
    report_hint="Found a mistake? Open the answer to that question and use the links in the last line to tell us.",
    toc_width=28, jump="Jump to: ", jump_item="[{label}](#{dim}) ({n})",
    wrong="Report a mistake", wrong_links="[open an issue for {id}]({issue}) (the number is already filled in), or [see the source file of {id}]({file})",
    issue="question-en.md", source="i18n/en/questions",
    fold="Answer and key points", reference="Model answer (key points)", answer="Answer", followup="Interviewer follow-up",
    followup_short="Follow-up",
    standards="Related standards", see=" (see [Industry standards quick reference](../hardware/reference/standards.md))",
    pages="Related pages",
)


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


def page_title(rel: str, root: pathlib.Path = DOCS) -> str:
    text = (root / rel).read_text(encoding="utf-8")
    m = FRONT.match(text)
    for line in text[m.end() if m else 0:].splitlines():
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
            lo, hi = OPTION_COUNT[q["type"]]
            if not lo <= len(opts) <= hi:
                e(f"{TYPES[q['type']]}题要 {lo}–{hi} 个选项，现在有 {len(opts)} 个")
            elif list(opts) != list(LETTERS[: len(opts)]):
                e(f"options 要从 A 开始按顺序编号，中间不跳，现在是 {'、'.join(opts)}")
            if len({v.strip() for v in opts.values()}) < len(opts):
                e("有两个选项一样")
            if "reference" in q:
                e("选择题不要写 reference，要点写在 explanation")
            if not q.get("explanation"):
                e("缺 explanation（要点）")
            if not ans or any(a not in opts for a in ans):
                e(f"answer {ans} 不在选项里")
            elif ans != sorted(ans):
                e(f"answer 要按字母顺序写，现在是 {'、'.join(ans)}")
            if q["type"] == "single" and len(ans) != 1:
                e("单选题 answer 只能有 1 个")
            if q["type"] == "multi" and len(ans) < 2:
                e("多选题 answer 至少 2 个")
            if q["type"] == "multi" and opts and set(ans) == set(opts):
                e("多选题至少留 1 个错误选项")
            # 换了答案或选项顺序却忘了改解析，读者会看到两个答案
            m = SAYS.match(q.get("explanation") or "")
            if m and sorted(re.findall(f"[{LETTERS}]", m.group(1))) != sorted(ans):
                e(f"解析开头写「选 {m.group(1)}」，answer 是 {'、'.join(ans)}")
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


def load_en(qs: list[dict]) -> tuple[list[dict], SimpleNamespace]:
    """英文站的题：译文的文字 + 源题的元数据。返回（题目，报告）。

    报告里 errors 会让构建失败；stale / left_out / missing 只提醒：中文先改、英文后跟是正常节奏，不能挡中文的合并。
    所以译文过期、而且选项或答案已经和新原文对不上时，这题先不进英文站（left_out），不算错误。
    """
    r = SimpleNamespace(errors=[], stale=[], left_out=[], missing=[])
    src = {q["id"]: q for q in qs}
    tdir = EN / "questions"
    for path in sorted(tdir.glob("*")) if tdir.is_dir() else []:
        if path.suffix != ".yml" or path.stem not in src:
            r.errors.append(f"i18n/en/questions/{path.name}: questions/ 下没有对应的题")
    out = []
    for q in qs:
        path = tdir / f"{q['id']}.yml"
        where = f"i18n/en/questions/{path.name}"
        if not path.is_file():
            r.missing.append(q["id"]); continue
        try:
            raw = path.read_text(encoding="utf-8-sig")
            t = yaml.load(raw, Loader)  # noqa: S506
        except UnicodeDecodeError:
            r.errors.append(f"{where}: 不是 UTF-8 编码，另存为 UTF-8"); continue
        except yaml.YAMLError as e:
            r.errors.append(f"{where}: YAML 解析失败：{e}"); continue
        if not isinstance(t, dict):
            r.errors.append(f"{where}: 内容不是键值对"); continue
        bad = []  # 译文自己写坏了，一定是错误
        sha = recorded_sha(raw)
        if not sha:
            bad.append("缺 source_sha（跑 scripts/i18n_check.py --stamp 生成）")
        if t.get("id") != q["id"]:
            bad.append(f"id「{t.get('id')}」要和文件名「{q['id']}」一致")
        if extra := sorted(str(k) for k in set(t) - {"id", "source_sha", "source_answer", *TEXT_KEYS}):
            bad.append(f"多了 {', '.join(extra)}：译文只写文字，其他信息取自 questions/{path.name}")
        texts = {k: t[k] for k in TEXT_KEYS if k in t and k != "options"}
        if isinstance(t.get("options"), dict):
            texts |= {f"options.{k}": v for k, v in t["options"].items()}
        elif "options" in t:
            bad.append("options 要写成 A: / B: 这样的键值对")
        for k, v in texts.items():
            if not isinstance(v, str):
                bad.append(f"{k} 是空的或不是文字（Yes、No、纯数字要加引号）")
            elif not v.strip():
                bad.append(f"{k} 是空的")
            elif CJK.search(v):
                bad.append(f"{k} 里还有中文")
        off = []  # 和原文对不上：译文是照当前原文译的算错误，过期的先不用
        for k in TEXT_KEYS:
            if bool(q.get(k)) != (k in t):
                off.append(f"缺 {k}" if q.get(k) else f"原文没有 {k}，译文也不要写")
        if q.get("options") and isinstance(t.get("options"), dict) and list(t["options"]) != list(q["options"]):
            off.append(f"选项是 {'/'.join(map(str, t['options']))}，原文是 {'/'.join(q['options'])}")
        # 答案取自源题。源题换了答案或调了选项顺序，旧译文就会教错，所以 --stamp 时记下当时的答案，变了就不用
        if t.get("source_answer") != q.get("answer"):
            off.append(f"翻译时记下的答案（source_answer）是 {t.get('source_answer')}，原文是 {q.get('answer')}"
                       "；核对过译文再跑 scripts/i18n_check.py --stamp")
        if q["type"] == "multi" and isinstance(t.get("stem"), str):
            m = PICK_N_EN.search(t["stem"])
            n = (WORD_N.get(m.group(1).lower()) or int(m.group(1))) if m else None
            if n is None and PICK_N.search(q["stem"]):
                off.append(f"原文题干说选几个，译文题干也要写「choose {len(q['answer'])}」")
            elif n is not None and n != len(q["answer"]):
                off.append(f"题干说选 {n} 个，answer 有 {len(q['answer'])} 个")
        now = sha12(QDIR / path.name)
        stale = bool(sha) and sha.lower() != now
        if bad or (off and not stale):
            r.errors += [f"{where}: {x}" for x in bad + off]; continue
        if off:
            r.left_out.append(f"{where}: 原文改过，译文对不上（{'；'.join(off)}），先不放进英文站"); continue
        if stale:
            r.stale.append(f"{where}: 译自 {sha}，原文现在是 {now}")
        for k in texts:  # 译文用 | 或 > 写多行时，末尾会多出换行
            if k in t:
                t[k] = t[k].strip()
        if "options" in t:
            t["options"] = {k: v.strip() for k, v in t["options"].items()}
        out.append({**q, **{k: t[k] for k in TEXT_KEYS if k in t},
                    "difficulty": EN_TEXT.levels[q["difficulty"]], "status": EN_TEXT.status[q["status"]],
                    "pages": [p for p in q["pages"] if (EN / p).is_file()]})  # 只链英文站有的页
    return out, r


def web(s: str) -> str:
    """卡组里用 <br> 换行（Anki 认），网页把卡片当纯文字显示，换成真的换行。"""
    return s.replace("<br>", "\n")


def load_cards() -> list[dict]:
    """把 docs/practice/decks/*.tsv 的自测卡也放进网页复习。格式由 scripts/check_cards.py 检查。"""
    cards = []
    for deck in DECKS:
        path = DOCS / "practice" / "decks" / f"{deck}.tsv"
        if not path.exists():
            continue  # 新卡组登记了、文件还没写，先跳过
        text = path.read_text(encoding="utf-8")
        lines = [n for n, x in enumerate(text.splitlines(), 1) if x.strip() and not x.startswith("#")]
        for n, i, cols in zip(lines, card_ids(text), rows(text)):
            if len(cols) != 3:
                raise ValueError(f"{path.relative_to(ROOT).as_posix()}:{n}: 要 3 列，实际 {len(cols)} 列，先跑 scripts/check_cards.py")
            cards.append({"id": f"c-{deck}-{i}", "deck": deck, "front": web(cols[0]), "back": web(cols[1])})
    return cards


def load_cards_en() -> tuple[list[dict], SimpleNamespace]:
    """英文自测卡。id 用翻译时同一行中文卡的 id（--stamp 记在 #source_ids:），两种语言共用一份复习记录。

    原文以后加删、调换卡片，译文没跟上时照用记下的 id，不会把进度记到别的卡上。返回（卡片，报告），报告同 load_en。
    """
    r = SimpleNamespace(errors=[], stale=[], missing=[])
    tdir = EN / "practice" / "decks"
    for path in sorted(tdir.glob("*")) if tdir.is_dir() else []:
        if path.suffix != ".tsv" or path.stem not in DECKS or not (DOCS / "practice" / "decks" / path.name).is_file():
            r.errors.append(f"i18n/en/practice/decks/{path.name}: docs/practice/decks/ 下没有对应的卡组")
    cards = []
    for deck in DECKS:
        src, path = (root / "practice" / "decks" / f"{deck}.tsv" for root in (DOCS, EN))
        where = f"i18n/en/practice/decks/{path.name}"
        if not src.is_file():
            continue
        if not path.is_file():
            r.missing.append(deck); continue
        zh_text, text = src.read_text(encoding="utf-8"), path.read_text(encoding="utf-8")
        en, sha, now = rows(text), recorded_sha(text), sha12(src)
        m = re.search(r"(?m)^#source_ids:(.*)$", text)
        ids = m.group(1).split() if m else []
        bad = [f"第 {n} 张卡要有 3 列（正面/背面/标签），而且都不能空" for n, c in enumerate(en, 1) if len(c) != 3 or not all(c)]
        bad += [f"第 {n} 张卡里还有中文" for n, c in enumerate(en, 1) if CJK.search(" ".join(c))]
        if not sha or not ids:
            bad.append("缺开头的 #source_sha: 或 #source_ids:（跑 scripts/i18n_check.py --stamp 生成）")
        elif len(en) != len(ids):
            bad.append(f"有 {len(en)} 张卡，盖章时原文有 {len(ids)} 张，要逐行对应；补齐后重跑 --stamp")
        elif sha == now and ids != card_ids(zh_text):
            bad.append("#source_ids: 和原文对不上，重跑 scripts/i18n_check.py --stamp")
        elif sha == now and headers(text) != headers(zh_text):
            bad.append("除了开头的 #source_ 两行，# 开头的行要和原文一样")
        if bad:
            r.errors += [f"{where}: {x}" for x in bad]; continue
        if sha != now:
            r.stale.append(f"{where}: 译自 {sha}，原文现在是 {now}")
        cards += [{"id": f"c-{deck}-{i}", "deck": deck, "front": web(c[0]), "back": web(c[1])} for i, c in zip(ids, en)]
    return cards, r


def headers(text: str) -> list[str]:
    return [x for x in text.splitlines() if x.startswith("#") and not x.startswith("#source_")]


def deck_files_en() -> dict[str, str]:
    """英文站提供下载的卡组。#source_ 开头的两行只给我们自己核对用，发布时去掉：Anki 只认得它自己的几种 # 头。"""
    return {f"practice/decks/{p.name}": "".join(x for x in p.read_text(encoding="utf-8").splitlines(keepends=True)
                                                if not x.startswith("#source_"))
            for p in sorted((EN / "practice" / "decks").glob("*.tsv"))}


def issue_url(t: SimpleNamespace) -> str:
    """报错的网址，后面接题号。做题页（经 questions.json 的 issue）和全部题目页都用这一个。"""
    return f"{REPO}/issues/new?template={t.issue}&title="


def to_json(qs: list[dict], cards: list[dict], t: SimpleNamespace = ZH) -> str:
    titles = {p: page_title(p, t.root) for q in qs for p in q["pages"]}
    data = {
        "dims": t.dims, **({"short": t.short} if t.short else {}),
        "types": t.types, "levels": list(t.levels.values()), "decks": t.decks, "issue": issue_url(t),
        "pages": titles,
        "questions": [
            {k: q[k] for k in ("id", "dim", "type", "difficulty", "lang", "stem", "options", "answer",
                               "explanation", "reference", "followup", "standards", "pages", "status")
             if q.get(k)}
            for q in qs
        ],
        "cards": cards,
    }
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


def site_url() -> str:
    """中文站的网址，从 mkdocs.yml 读：写死在这里，换网址时会漏掉。"""
    config = ROOT / "mkdocs.yml"
    m = re.search(r"""^site_url:\s*["']?([^\s"']+)""", config.read_text(encoding="utf-8"), re.M) if config.is_file() else None
    return m.group(1).rstrip("/") + "/" if m else "/"


def link(p: str, t: SimpleNamespace) -> str:
    # all.md 在 docs/quiz/ 下
    return f"[{page_title(p, t.root)}](../{p})"


def indent(s: str) -> str:
    return str(s).replace("\n", "\n    ")  # 折叠块里每一行都要缩进，否则后几行会掉到外面


def toc_label(q: dict, width: int = ZH.toc_width) -> str:
    """目录里显示的名字：题号加题干开头。只写题号的话，一百多行目录看不出哪题是哪题。汉字算两格，侧栏一行放得下。"""
    text = re.sub(r"^(（[^）]{1,6}）|开放题：|Open question: |\(Choose [^)]*\) )", "", q["stem"].strip())
    text = re.sub(r"\s+", " ", re.sub(r"[\"{}\\*_`\[\]]", "", text))  # 这些字符会弄坏标题属性
    text = text.replace("<", "＜").replace(">", "＞")  # 删掉的话「良率 <90%」会变成「良率 90%」
    text = text[:1].upper() + text[1:]
    cut, used = "", 0
    for ch in text:
        used += 1 if ch.isascii() else 2
        if used > width:
            if ch.isascii() and ch.isalnum() and " " in cut:  # 不把英文单词切成两半
                cut = re.sub(r"[A-Za-z0-9.%/-]+$", "", cut)
            cut = re.sub(r"(?: (?:an?|the|of|to|in|on|at|for|and|or|is|are|has|have|been|with|from|by|you|your))+ ?$", "", cut)  # 也不停在 the、of 上
            return f"{q['id']} {cut.rstrip(' ，。、：；,.:;(')}…"
        cut += ch
    return f"{q['id']} {text}"


def to_markdown(qs: list[dict], t: SimpleNamespace = ZH, missing: int = 0) -> str:
    pending, checked = t.status["待校验"], t.status["AI 已核对"]
    groups = [(dim, label, group) for dim, label in t.dims.items() if (group := [q for q in qs if q["dim"] == dim])]
    out = [f"# {t.title}", "", t.intro.format(n=len(qs)), ""]
    if missing and t.partial:
        out += [t.partial.format(missing=missing, site=site_url()), ""]
    out += [t.report_hint, "", t.jump + " · ".join(t.jump_item.format(label=label, dim=dim, n=len(group)) for dim, label, group in groups), ""]
    warn = t.warn + (t.warn_ai if any(q["status"] == checked for q in qs) else "") + (t.warn_pending if any(q["status"] == pending for q in qs) else "")
    out += [f'!!! warning "{t.warn_title}"', f"    {warn}", ""]
    for dim, label, group in groups:
        out += [f"## {label} {{ #{dim} }}", ""]
        for q in group:
            tag = f"{t.types[q['type']]} · {q['difficulty']}" + (f" · {q['status']}" if q["status"] in (pending, checked) else "")
            out += [f"### {q['id']} {{ #{q['id']} data-toc-label=\"{toc_label(q, t.toc_width)}\" }}", "", f"<small>{tag}</small>", "", str(q["stem"]).strip(), ""]
            for k, v in (q.get("options") or {}).items():
                out.append(f"- **{k}.** {v}")
            if q.get("options"):
                out.append("")
            out.append(f'??? success "{t.fold}"')
            if q["type"] == "open":
                out.append(f"    **{t.reference}**{t.colon}{indent(q['reference'])}")
            else:
                out.append(f"    **{t.answer}**{t.colon}{t.sep.join(q['answer'])}")
                out += ["", f"    {indent(q['explanation'])}"]
            out += ["", f"    **{t.followup}**{t.colon}{indent(q['followup'])}"]
            if q.get("standards"):
                out += ["", f"    **{t.standards}**{t.colon}{t.sep.join(q['standards'])}{t.see}"]
            if q["pages"]:
                out += ["", f"    **{t.pages}**{t.colon}{t.semi.join(link(p, t) for p in q['pages'])}"]
            out += ["", f"    **{t.wrong}**{t.colon}" + t.wrong_links.format(
                id=q['id'], issue=issue_url(t) + q['id'], file=f"{REPO}/blob/main/{t.source}/{q['id']}.yml"), ""]
    return "\n".join(out)


def esc(s: str) -> str:
    """题目里的文字放进 Anki 卡组，Anki 把内容当 HTML。

    只转义真会出错的写法：「<10%」「GR&R」原样留着。已经导入过的人重新导入时，Anki 靠正面文字认出旧卡，能不改就不改。
    """
    s = re.sub(r"&(?=#?\w+;)", "&amp;", str(s))
    s = re.sub(r"<(?=[A-Za-z/!?])", "&lt;", s)
    return re.sub(r"\r\n?|\n", "<br>", s.replace("\t", " "))


def to_tsv(qs: list[dict], t: SimpleNamespace = ZH) -> str:
    rows = ["#separator:tab", "#html:true", "#tags column:3"]
    for q in qs:
        front = esc(q["stem"])
        # 一栏以英文引号开头，Anki 会一直读到下一个引号；一行以 # 开头，会当成注释丢掉
        front = {'"': "&quot;", "#": "&#35;"}.get(front[:1], front[:1]) + front[1:]
        if q.get("options"):
            front += "<br><br>" + "<br>".join(f"{k}. {esc(v)}" for k, v in q["options"].items())
        if q["type"] == "open":
            back = f"<b>{t.reference}</b>{t.colon}{esc(q['reference'])}"
        else:
            back = f"<b>{t.answer}{t.colon}{t.sep.join(q['answer'])}</b><br>{esc(q['explanation'])}"
        back += f"<br><br><b>{t.followup_short}</b>{t.colon}{esc(q['followup'])}"
        tags = f"qb qb::{q['dim']} qb::{q['type']} {q['id']}"
        rows.append(f"{front}\t{back}\t{tags}")
    return "\n".join(rows) + "\n"


# 生成物的路径，outputs() 照这个顺序给内容
GENERATED = ["quiz/questions.json", "quiz/all.md", "practice/decks/question-bank.tsv"]


def outputs(qs: list[dict]) -> dict[str, str]:
    return dict(zip(GENERATED, (to_json(qs, load_cards()), to_markdown(qs), to_tsv(qs)), strict=True))


def outputs_en(qs: list[dict]) -> tuple[dict[str, str], list[str], list[str]]:
    """英文站的生成物。qs 是 load() 读出来的源题。返回（文件，错误，给人看的报告）。有错误时文件不可用。"""
    en, rq = load_en(qs)
    cards, rc = load_cards_en()
    report = [f"英文题库：{len(en)} / {len(qs)} 题"
              + (f"，{len(rq.missing)} 题没翻译、不进英文站" if rq.missing else "")
              + f"；自测卡 {len(cards)} 张"
              + (f"，没翻译的卡组：{'、'.join(rc.missing)}" if rc.missing else "") + "。"]
    report += [f"  过期（照用，译文要跟）：{x}" for x in rq.stale + rc.stale] + [f"  {x}" for x in rq.left_out]
    files = {
        "quiz/questions.json": to_json(en, cards, EN_TEXT),
        "quiz/all.md": to_markdown(en, EN_TEXT, missing=len(qs) - len(en)),
        "practice/decks/question-bank.tsv": to_tsv(en, EN_TEXT),
        **deck_files_en(),
    }
    return files, rq.errors + rc.errors, report


def main(argv: list[str]) -> int:
    opts = dict(zip(argv[::2], argv[1::2]))
    lang = opts.get("--lang", "zh")
    if len(argv) % 2 or set(opts) - {"--out", "--lang"} or lang not in ("zh", "en") or "--lang" in opts and "--out" not in opts:
        print("用法：python scripts/qb/build.py [[--lang en] --out 目录]", file=sys.stderr)
        return 2
    qs, errs = load()
    if errs:
        print("\n".join(errs))
        print(f"\n题库检查失败：{len(errs)} 处问题。", file=sys.stderr)
        return 1
    count = {d: sum(q["dim"] == d for q in qs) for d in DIMS}
    print(f"题库检查通过：{len(qs)} 题。" + "，".join(f"{DIMS[d]} {n}" for d, n in count.items()))
    files_en, errs, report = outputs_en(qs)
    print("\n".join(report))
    if errs:
        print("\n".join(errs))
        print(f"\n英文译文检查失败：{len(errs)} 处问题。", file=sys.stderr)
        return 1
    if "--out" in opts:
        out = pathlib.Path(opts["--out"])
        for rel, text in (files_en if lang == "en" else outputs(qs)).items():
            (out / rel).parent.mkdir(parents=True, exist_ok=True)
            (out / rel).write_text(text, encoding="utf-8")
        print(f"生成物已写到 {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
