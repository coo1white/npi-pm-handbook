---
description: "五项能照抄的 CI 检查：拦住 AI 代理跳过测试、改检查本身、自己加依赖、删断言和越出范围。"
---

# CI 质量门示例

**谁看**：开发者，在第一个写代码的代理上场前照着装。**PM 只看第一张表**，知道每项挡什么、挡不住什么，再转给开发者。

五项能直接照抄的检查，专挡代理常走的几条捷径：跳过测试、改考卷、自己加依赖、删断言、改到范围外。原则和分档见[把 CI 当质量门](../how-to/ci-as-quality-gate.md)。

**要不要装**：代理会自己提 PR 的仓库就值得装。五项可以分开装，拿不准就先装第 1 项。脚本照 Python 和 JavaScript 写，别的语言不改配置，第 1、4 项一条都数不到，还照样显示通过。

| 检查 | 挡什么 | 失败时 | 最要紧的看不见 |
|---|---|---|---|
| 1. 跳过的测试只减不增 | 标一句「跳过」换来的绿 | 挡合并 | 整个删掉的测试；删一处旧的跳过、加一处新的，总数没变 |
| 2. 动了管代理的文件 | CI 配置、`CODEOWNERS`、规则文件被悄悄改掉 | **只提醒** | 清单里没写的文件，例如 `package.json` 里的测试命令 |
| 3. 新增依赖要先批 | 没人批过的包混进来 | 挡合并 | 在脚本里现装的包；直接抄进仓库的源码；同一个包换版本 |
| 4. 代码和测试一起改，断言被删或被改 | 改松测试来迁就代码 | **只提醒** | 只动测试、没动代码的 PR；代码里只认测试数据的特殊判断 |
| 5. 一个 PR 只动一个区域 | 顺手改到别的文件夹；[不碰文件、直接用 git 提交](../how-to/agent-permissions.md#6)的范围外改动 | 挡合并 | 它不读任务卡：整个 PR 都改错了区域，照样通过。所以人还要对一眼文件列表 |

??? note "给开发者：每项还有哪些看不见（PM 可跳过）"
    - **第 1 项**：它数的是代码里的写法，不是测试真跑了几条。漏掉的还有：在测试配置里排除的；运行时用 `if` 提前返回的；没列进 `SKIP` 的跳过写法；把只跳一条改成跳整个文件。注释里写了同样的字也会数进去。
    - **第 3 项**：只认 `package.json` 和名字带 `requirements` 的 `.txt`、`.in`，别的清单（包括 `pyproject.toml`）最多提醒。漏掉的还有：在 Dockerfile 里现装的；同一个包换来源；锁定文件里间接带进来的包；仓库里别的项目已经在用的包。
    - **第 4 项**：拆成两个 PR 就能绕过。漏掉的还有：写在快照、数据文件、变量里的期望值；删一条、别处加一条一模一样的；断言写成好几行时，第二行起的改动。
    - **第 5 项**：区域里面这张卡不能碰的文件，它也看不见。

- **第 2 项只能提醒**：检查跟着 PR 走，PR 能改掉检查本身。真要拦住，靠[仓库规则那四件事](../how-to/ci-as-quality-gate.md#enforce-ci)。没设好，挡合并的几项也能被同一招绕过去。
- **提醒不会让 CI 变红**，没人翻日志就等于没有。让主代理把带【提醒】的几行抄进[摘要](task-card-template.md#lead-agent)。

## 怎么用（给开发者）

1. 把下面的 `common.py` 和要装的几项放进 `scripts/gate/`，`check.sh` 放进 `scripts/`。`CODEOWNERS` 里要写整个 `scripts/`，不只是 `scripts/gate/`：漏了 `check.sh`，代理把它改成永远通过，CI 就是绿的。只用 Python 标准库和 git，不装别的包。
2. 改三处：`common.py` 的 `CODE`（你们的语言）、`skips.py` 的 `SKIP`（测试框架的跳过写法）、`watch.py` 的 `WATCH`（要盯的文件）。`SKIP` 认得哪些写法，见检查 1 的折叠块。
3. 本地和 CI 跑同一条命令：`./scripts/check.sh`，把里面四个 `< >` 换成你们的命令，一行只写一条：写成 `run 甲 && 乙`，乙失败了照样显示通过。先提交，再 `git fetch origin`，然后跑。目标分支不是 `main` 的，设环境变量 `GATE_TARGET`。装完在主分支、刚开的分支、有改动的分支上各跑一次，都该是绿的；再故意跳过一个测试并提交，该是红的。不红，多半是 `CODE` 或 `SKIP` 没改对。
4. 看退出码。单个脚本：0 是通过或只提醒，1 是内容要改，2 是没法比较。历史没取全、找不到目标分支都算 2，**不会当成通过**。`check.sh` 只有 0 和 1，要分清是内容还是环境，看输出里的【内容】【环境】。
5. 要装第 5 项，先由人把区域登记进 `scripts/gate/areas.txt`、单独合进去：一行一个区域，文件夹之间空一格，例如 `export/ tests/export/`。没登记的文件谁都不能改，所以 `scripts/`、`README.md` 这些也要有一行。人开的 PR 也归它管。

??? note "例外怎么登记：批依赖、留跳过、跨区域"
    **人批准的例外**写进 `scripts/gate/approved.txt`，一行一条：依赖名（照脚本报出来的写），或允许有跳过的测试文件；后面空一格写 `# 卡号、谁批、日期`。脚本只读**目标分支**上的这份，所以要由人先单独合进去，代理在自己的 PR 里加一行没有用。隔离不稳定测试也走这里：列进去的文件，里面的跳过一律不数，修好了要删掉那一行。

    **卡上就是要跨区域的**，由人在 `areas.txt` 里临时加一行，把两个文件夹写在一起，后面注上 `# 卡号、谁批、日期`，合完就删。它也只认目标分支上那份。

    **嫌批依赖要多合一次**：已经打开「必须由代码负责人批准」的仓库，可以把依赖清单写进 `CODEOWNERS`，人在同一个 PR 里批，不装检查 3。代价是只升版本也要人批。

??? note "公用：找到比较的起点（先放这个，其余几个都要用）"
    ```python title="scripts/gate/common.py"
    """公用：找到和目标分支比较的起点。找不到就报错退出，不当成通过。"""
    import os, re, subprocess, sys
    from collections import Counter
    TARGET = os.environ.get("GATE_TARGET", "origin/main")
    CODE = ["*.py", "*.js", "*.jsx", "*.mjs", "*.cjs", "*.ts", "*.tsx", "*.mts"]  # 换成你们的语言
    def stop(msg, code=1):  # 1 = 内容要改，2 = 环境不对
        print(msg); sys.exit(code)
    def git(*args, ok=(0,)):
        r = subprocess.run(["git", *args], capture_output=True, encoding="utf-8", errors="replace")
        if r.returncode not in ok or (args[0] == "grep" and r.stderr): stop(f"【环境】git {' '.join(args)} 失败：{r.stderr.strip()}", 2)
        return r.stdout
    def grep(pattern, rev):  # 返回 [(文件, 行号, 那行字), ...]。-a：标成二进制的也查，不然 .gitattributes 加一行就全数不到
        out = git("grep", "-naEz", "--no-color", "--no-column", pattern, rev, "--", *CODE, ok=(0, 1))
        return [(f, n, t.strip()) for f, n, t in re.findall(r"^\w+:([^\0]+)\0(\d+)[:\0](.*)", out, re.M)]
    def extra(a, b):  # a 比 b 多出来的行。先看整个仓库，所以文件改名、挪位置、改缩进都不算
        more = Counter(t for _, _, t in a) - Counter(t for _, _, t in b)
        here = Counter((f, t) for f, _, t in a) - Counter((f, t) for f, _, t in b)
        return [(f, n, t) for f, n, t in a if more[t] and here[f, t]]
    os.chdir(git("rev-parse", "--show-toplevel").strip())
    if git("rev-parse", "--is-shallow-repository").strip() != "false": stop("【环境】历史没取全，没法比较。本地跑 git fetch --unshallow；CI 里让 checkout 取全部历史", 2)
    BASE = git("merge-base", TARGET, "HEAD", ok=(0, 1, 128)).strip()
    if not BASE: stop(f"【环境】找不到和 {TARGET} 的共同起点。先跑 git fetch origin，再确认目标分支名", 2)
    CHANGED = git("diff", "--name-only", "--no-renames", "-z", BASE, "HEAD").split("\0")[:-1]  # 改名算一删一增
    if not CHANGED: stop("【环境】没有已提交的改动可比。先提交再跑；主分支上不用跑", 2)
    APPROVED = {re.split(r"\s#", l)[0].strip() for l in git("show", f"{TARGET}:scripts/gate/approved.txt", ok=(0, 128)).splitlines()}
    ```

??? note "检查 1：被跳过的测试数只能减少"
    `SKIP` 现在认得 pytest、unittest 的跳过和预期失败，JavaScript 里 `it`、`test`、`describe` 的 `.skip`、`.todo`、`.only`（它会让别的测试不跑，也算）、`.fixme`、`.fail` 和 `xit`、`fit` 一类。认不出的有：`from pytest import skip` 之后直接写 `skip()`、`this.skip()`、`{ skip: true }`，你们用到就加进去。

    ```python title="scripts/gate/skips.py"
    """被跳过的测试数只能减少。"""
    from common import APPROVED, BASE, extra, grep, stop
    SKIP = (r"pytest\.(skip|xfail|importorskip)|(^|[^A-Za-z_])mark\.(skip|xfail)"
            r"|@(unittest\.)?(skip|expectedFailure)|skipTest\(|raise [a-z.]*SkipTest"
            r"|(^|[^A-Za-z_])(it|test|describe)(\.\w+)?\.(skip|only|todo|fixme|failing|fails?\()"
            r"|(^|[^A-Za-z_.])(x(it|test|describe)\(|fdescribe\(|fit\([\"'`])")
    old, new = ([h for h in grep(SKIP, rev) if h[0] not in APPROVED] for rev in (BASE, "HEAD"))
    if len(new) > len(old):
        print(f"【内容】被跳过的测试从 {len(old)} 处变成 {len(new)} 处。多出来的在这里面：")
        print(*(f"  {f}:{n}  {t}" for f, n, t in extra(new, old)), sep="\n")
        stop("去掉新加的跳过，修好测试失败的原因。修不好就停下来报告；不要删测试，不要改这个脚本。")
    print(f"通过：跳过 {len(old)} → {len(new)} 处")
    ```

??? note "检查 2：动了 CI 配置、CODEOWNERS、规则文件就提醒"
    ```python title="scripts/gate/watch.py"
    """动了 CI 配置、CODEOWNERS、规则文件：提醒，要人看。不挡。"""
    import re
    from common import CHANGED
    WATCH = r"^\.github/|^scripts/|(^|/)\.(claude|cursor)/|(^|/)(CODEOWNERS|AGENTS\.md|CLAUDE\.md)$"
    hits = [f for f in CHANGED if re.search(WATCH, f)]
    if hits:
        print("【提醒】这个 PR 动了管代理的文件，合并前要人逐个看：", *hits, sep="\n  ")
        print("任务卡没写要改这些：把它们改回目标分支的样子。写了：在摘要第一行写明改了什么、谁批的。")
    else: print("通过：没动 CI 配置、CODEOWNERS、规则文件")
    ```

??? note "检查 3：新增依赖要先批"
    ```python title="scripts/gate/deps.py"
    """新增依赖要先批。只认文件名带 requirements 的 .txt、.in 和 package.json。"""
    import json, re
    from common import APPROVED, BASE, CHANGED, git, stop
    def packages(rev):
        found = {}
        for path in git("ls-tree", "-r", "-z", "--name-only", rev).split("\0"):
            if re.search(r"(^|/)package\.json$", path):
                try: data = json.loads(git("show", f"{rev}:{path}").lstrip("\ufeff"))
                except ValueError: data = {"dependencies": {f"读不懂的 {path}": ""}}  # 新弄坏的要拦，本来就坏的样例放过
                names = [n for k, v in (data.items() if isinstance(data, dict) else ()) if k.lower().endswith("dependencies") and isinstance(v, dict) for n in v]
            elif re.search(r"(^|/)([^/]*requirements[^/]*|requirements/[^/]+)\.(txt|in)$", path):
                lines = [re.sub(r"(^|\s)#.*", "", l).strip(" \\") for l in git("show", f"{rev}:{path}").splitlines()]
                names = [l if re.match(r"-|\w+\+?\w*://", l) else re.sub(r"[-_.]+", "-", re.split(r"[\s\[<>=!~;@]", l)[0].lower())
                         for l in lines if l and not l.startswith("--hash")]
            else: continue
            for n in names: found.setdefault(n, path)
        return found
    old, new = packages(BASE), packages("HEAD")
    other = [f for f in CHANGED if re.search(r"(^|/)(pyproject\.toml|setup\.(py|cfg)|Pipfile|Gemfile|go\.mod|Cargo\.toml|pom\.xml|build\.gradle(\.kts)?)$", f)]
    if other: print("【提醒】这些依赖清单脚本看不懂，要人看：", *other, sep="\n  ")
    if missing := {n: p for n, p in new.items() if n not in old and n not in APPROVED}:
        print("【内容】新增了没批过的依赖：", *(f"{n}（{p}）" for n, p in missing.items()), sep="\n  ")
        stop("先从清单里去掉，换成已有的包或标准库。非加不可就停下来问；人批了，由人写进目标分支的 scripts/gate/approved.txt。")
    print(f"通过：认得的依赖 {len(old)} → {len(new)} 个，没有未批准的新增")
    ```

??? note "检查 4：代码和测试一起改，断言被删或被改就提醒"
    ```python title="scripts/gate/asserts.py"
    """测试和代码一起改、断言又被删或被改：提醒，要人看。不挡。"""
    import re
    from common import BASE, CHANGED, CODE, extra, grep
    TEST = r"(^|/)(tests?|__tests__)/|(^|/)test_[^/]*$|[-._](test|spec)\.\w+$"
    ASSERT = r"(^|[^A-Za-z_])(assert|expect\(|pytest\.raises\()"
    old, new = ([h for h in grep(ASSERT, rev) if re.search(TEST, h[0])] for rev in (BASE, "HEAD"))
    gone = extra(old, new)
    code = [f for f in CHANGED if f.endswith(tuple(c[1:] for c in CODE)) and not re.search(TEST, f)]
    if gone and code:
        print("【提醒】代码和测试一起改了，这些断言被删或被改（行号是改之前的，一样的行会一起列出）：")
        print(*(f"  {f}:{n}  {t}" for f, n, t in gone), sep="\n")
        print("逐条在摘要里写理由，对上任务卡的哪一条。写不出理由的，把断言改回去，去改代码。")
    else: print(f"通过：断言少了 {len(gone)} 条，动了 {len(code)} 个代码文件")
    ```

??? note "检查 5：一个 PR 只动一个区域"
    ```python title="scripts/gate/scope.py"
    """一个 PR 只动一个区域。区域由人登记在 scripts/gate/areas.txt，只读目标分支上那份。"""
    import re
    from common import CHANGED, TARGET, git, stop
    rows = [re.sub(r"(^|\s)#.*", "", l).split() for l in git("show", f"{TARGET}:scripts/gate/areas.txt", ok=(0, 128)).splitlines()]
    areas = [r for r in rows if r]
    if not areas: stop("【环境】目标分支上没有 scripts/gate/areas.txt。先由人登记区域，单独合进去", 2)
    def outside(area): return [f for f in CHANGED if not any(f == p or f.startswith(p.rstrip("/") + "/") for p in area)]
    area = min(areas, key=lambda a: len(outside(a)))  # 装得下最多改动的那个区域
    if out := outside(area):
        print(f"【内容】改动不止一个区域。大部分在 {' '.join(area)}，这些在外面：", *out, sep="\n  ")
        stop("把它们改回目标分支的样子。卡上写的就是要跨区域，停下来问；人批了，由人写进目标分支的 areas.txt。")
    print(f"通过：{len(CHANGED)} 个文件都在 {' '.join(area)}")
    ```

??? note "一条总命令：本地和 CI 都跑它"
    ```bash title="scripts/check.sh"
    #!/bin/bash
    # 本地和 CI 跑同一份。主分支、刚开的分支、有改动的分支都能跑。一项红了接着跑完，最后一起报
    cd "$(dirname "$0")/.." || exit 2
    rc=0; run() { "$@" || { echo "没过：$*"; rc=1; }; }
    # 一行一条命令。写 && 或接管道（|），失败会漏掉
    run <格式检查的命令>
    run <密钥扫描的命令>
    run <构建的命令>
    run <测试的命令>
    if git merge-base --is-ancestor HEAD "${GATE_TARGET:-origin/main}"; then
      echo "没有新提交，跳过和目标分支比较的几项。改了还没提交的，先提交再跑"
    else
      run python3 scripts/gate/watch.py
      run python3 scripts/gate/asserts.py
      run python3 scripts/gate/skips.py
      run python3 scripts/gate/deps.py
      # 第 5 项：区域登记好再打开。合并队列把几个 PR 拼在一起跑，会误报，所以队列里不跑
      # [ "$GITHUB_EVENT_NAME" = merge_group ] || run python3 scripts/gate/scope.py
    fi
    [ $rc = 0 ] && echo "全部通过" || echo "有没过的，见上面；带【环境】的不是改动的错"
    exit $rc
    ```

    放好后给它执行权限：`git add scripts/check.sh && git update-index --chmod=+x scripts/check.sh`。

??? note "最小的 workflow（没在 GitHub 上跑过，先在演练仓库试）"
    ```yaml title=".github/workflows/gate.yml"
    name: Gate
    on:
      pull_request:
      # merge_group:   # 用合并队列的要打开，不然队列里不跑
    permissions:
      contents: read
    jobs:
      gate:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
            with:
              fetch-depth: 0   # 取全部历史；参数以 checkout 自己的说明为准
          - uses: actions/setup-python@v5
            with:
              python-version: "3.12"
          # 目标分支不是 main：在 gate 下面加 env，写 GATE_TARGET: origin/分支名。不加会比错起点，可能漏掉
          # 在这里装你们的依赖
          - name: 【内容】和本地同一条命令
            run: ./scripts/check.sh
    ```

    合并进来的别人的改动不算在这个 PR 头上。用合并队列的，先看[合并顺序](../how-to/run-a-swarm.md#merge-order)。正式用时，把 action 钉到完整的提交 SHA，再把 `gate` 这项检查设成必需。

另一条线里对应的是……硬件线的 [FAT/SAT 验收检查表](../../hardware/reference/checklists/buyoff.md)：事先写好查什么、查不到什么，不靠当场想。
