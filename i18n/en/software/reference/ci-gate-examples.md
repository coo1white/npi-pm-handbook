---
source: software/reference/ci-gate-examples.md
source_sha: 39c853a30bbe
description: "Five CI checks you can copy to stop AI agents from skipping tests, changing the checks, adding dependencies, deleting assertions or going outside the scope."
---

# CI quality gate examples

**Who should read this**: developers. Set it up by following this page before the first agent that writes code starts. **The PM (project manager) only reads the first table**, to know what each check stops and what it cannot see, and then passes the page on to the developers.

Five checks you can copy as they are. They stop the shortcuts that agents often take: skipping tests, changing the exam paper (the checks themselves), adding dependencies on their own, deleting assertions, changing things outside the scope. For the principles, and which checks should block a merge, see [Use CI as a quality gate](../how-to/ci-as-quality-gate.md).

**Do you need them?** If agents open PRs (pull requests) by themselves in your repository, it is worth it. You can install the five one by one. If you are not sure, start with check 1. The scripts are written for Python and JavaScript. For another language, if you do not change the configuration, checks 1 and 4 will count nothing and still show a pass.

| Check | What it stops | When it fails | The main things it cannot see |
|---|---|---|---|
| 1. The number of skipped tests can only go down | A green that comes from marking a test "skipped" | Blocks the merge | Tests that are deleted completely; one old skip removed and a new one added, so the total stays the same |
| 2. Files that control the agents were changed | A quiet change to the CI (continuous integration) configuration, `CODEOWNERS` or the rule files | **Only warns** | Files that are not on the list, for example the test command in `package.json` |
| 3. New dependencies need approval first | Packages that nobody approved | Blocks the merge | Packages installed inside a script; source code copied straight into the repository; a different version of the same package |
| 4. Code and tests changed together, and assertions were deleted or changed | Loosening tests to fit the code | **Only warns** | PRs that change only tests and no code; special handling in the code that only recognizes the test data |
| 5. One PR changes one area only | Changing another folder along the way; changes outside the scope that are [committed directly with git, without touching a file](../how-to/agent-permissions.md#6) | Blocks the merge | It does not read the task card. If the whole PR is in the wrong area, it still passes, so a person still has to look at the file list |

??? note "For developers: what else each check cannot see (the PM can skip this)"
    - **Check 1** counts how the code is written, not how many tests really ran. It also misses: tests left out in the test configuration; tests that return early at run time with an `if`; ways of skipping that are not in `SKIP`; turning skipping one test into skipping a whole file. The same words in a comment are counted too.
    - **Check 3** only reads `package.json`, and `.txt` and `.in` files with `requirements` in the name. For other lists (including `pyproject.toml`) it warns at most. It also misses: packages installed in a Dockerfile; a different source for the same package; packages that come in through the lockfile; packages that another project in the repository already uses.
    - **Check 4** can be avoided with two separate PRs. It also misses: expected values kept in snapshots, data files or variables; one assertion deleted and an identical one added somewhere else; when an assertion covers several lines, changes from the second line on.
    - **Check 5** also does not see files inside the area that this card must not touch.

- **Check 2 can only warn.** The checks travel with the PR, and the PR can change the checks themselves. What really blocks this is [the four things in the repository rules](../how-to/ci-as-quality-gate.md#enforce-ci). Without them, the same trick gets around the checks that block a merge.
- **A warning does not turn CI red.** If nobody reads the log, it might as well not be there. Have the lead agent copy the lines marked [NOTE] into the [summary](task-card-template.md#lead-agent).

## How to use them (for developers)

1. Put `common.py` below, and the checks you want, into `scripts/gate/`, and put `check.sh` into `scripts/`. `CODEOWNERS` must cover all of `scripts/`, not only `scripts/gate/`. If you leave out `check.sh`, an agent can change it to always pass, and CI is green. The scripts use only the Python standard library and git. There is nothing else to install.
2. Change three places: `CODE` in `common.py` (your languages), `SKIP` in `skips.py` (how your test framework skips tests), and `WATCH` in `watch.py` (the files to watch). For what `SKIP` already knows, see the folded block for check 1.
3. Run the same command locally and in CI: `./scripts/check.sh`. Replace the four `< >` with your own commands, one per line. If you write `run a && b` and b fails, it still shows a pass. Commit first, then `git fetch origin`, then run. If your target branch is not `main`, set the environment variable `GATE_TARGET`. After installing, run it once on the main branch, on a new branch and on a branch with changes. All three should be green. Then skip one test on purpose and commit: it should be red. If it is not, `CODE` or `SKIP` is probably wrong.
4. Look at the exit code. For a single script: 0 means pass or only a warning, 1 means the content must change, 2 means it could not compare. An incomplete history or a missing target branch both give 2 and are **never counted as a pass**. `check.sh` only has 0 and 1. To tell content from environment, look for [CONTENT] and [ENV] in the output.
5. For check 5, a person first registers the areas in `scripts/gate/areas.txt` and merges that on its own: one area per line, with a space between folders, for example `export/ tests/export/`. Nobody can change a file that is not registered, so `scripts/`, `README.md` and so on need a line too. PRs opened by people are covered as well.

??? note "How to register an exception: approving a dependency, keeping a skip, crossing areas"
    **Exceptions that a person approved** go into `scripts/gate/approved.txt`, one per line: the name of the dependency (exactly as the script reports it), or a test file that may contain skips. After a space, write `# card number, who approved, date`. The scripts only read the copy on the **target branch**, so a person has to merge it first, on its own. If an agent adds a line in its own PR, it has no effect. Use this for isolating flaky tests too: in a file on this list, no skip is counted. Delete the line when the test is fixed.

    **If the card really asks for more than one area**, a person adds a temporary line to `areas.txt` with both folders on it, followed by `# card number, who approved, date`, and deletes it after the merge. Again only the copy on the target branch counts.

    **If one extra merge per dependency is too much**: in a repository where "require approval from code owners" is already on, you can put the dependency manifests into `CODEOWNERS`. A person then approves in the same PR, and you do not install check 3. The price is that a simple version upgrade needs a person's approval too.

??? note "Shared: find the point to compare from (put this in first, the others all need it)"
    ```python title="scripts/gate/common.py"
    """Shared: find the point to compare from on the target branch. If it cannot be found, exit with an error, never pass."""
    import os, re, subprocess, sys
    from collections import Counter
    TARGET = os.environ.get("GATE_TARGET", "origin/main")
    CODE = ["*.py", "*.js", "*.jsx", "*.mjs", "*.cjs", "*.ts", "*.tsx", "*.mts"]  # change this to your languages
    def stop(msg, code=1):  # 1 = the content must change, 2 = the environment is wrong
        print(msg); sys.exit(code)
    def git(*args, ok=(0,)):
        r = subprocess.run(["git", *args], capture_output=True, encoding="utf-8", errors="replace")
        if r.returncode not in ok or (args[0] == "grep" and r.stderr): stop(f"[ENV] git {' '.join(args)} failed: {r.stderr.strip()}", 2)
        return r.stdout
    def grep(pattern, rev):  # returns [(file, line number, text), ...]. -a: also search files marked as binary, or one line in .gitattributes hides everything
        out = git("grep", "-naEz", "--no-color", "--no-column", pattern, rev, "--", *CODE, ok=(0, 1))
        return [(f, n, t.strip()) for f, n, t in re.findall(r"^\w+:([^\0]+)\0(\d+)[:\0](.*)", out, re.M)]
    def extra(a, b):  # lines that a has and b does not. Looks at the whole repository first, so renames, moves and indentation do not count
        more = Counter(t for _, _, t in a) - Counter(t for _, _, t in b)
        here = Counter((f, t) for f, _, t in a) - Counter((f, t) for f, _, t in b)
        return [(f, n, t) for f, n, t in a if more[t] and here[f, t]]
    os.chdir(git("rev-parse", "--show-toplevel").strip())
    if git("rev-parse", "--is-shallow-repository").strip() != "false": stop("[ENV] The history is not complete, cannot compare. Locally run git fetch --unshallow; in CI have checkout fetch the full history", 2)
    BASE = git("merge-base", TARGET, "HEAD", ok=(0, 1, 128)).strip()
    if not BASE: stop(f"[ENV] No common starting point with {TARGET}. Run git fetch origin first, then check the name of the target branch", 2)
    CHANGED = git("diff", "--name-only", "--no-renames", "-z", BASE, "HEAD").split("\0")[:-1]  # a rename counts as one delete and one add
    if not CHANGED: stop("[ENV] No committed change to compare. Commit first, then run; no need to run this on the main branch", 2)
    APPROVED = {re.split(r"\s#", l)[0].strip() for l in git("show", f"{TARGET}:scripts/gate/approved.txt", ok=(0, 128)).splitlines()}
    ```

??? note "Check 1: the number of skipped tests can only go down"
    `SKIP` already knows skips and expected failures in pytest and unittest, and in JavaScript `.skip`, `.todo`, `.only` (it stops the other tests from running, so it counts), `.fixme` and `.fail` on `it`, `test` and `describe`, plus `xit`, `fit` and similar. It does not know: a plain `skip()` after `from pytest import skip`, `this.skip()`, and `{ skip: true }`. If you use these, add them.

    ```python title="scripts/gate/skips.py"
    """The number of skipped tests can only go down."""
    from common import APPROVED, BASE, extra, grep, stop
    SKIP = (r"pytest\.(skip|xfail|importorskip)|(^|[^A-Za-z_])mark\.(skip|xfail)"
            r"|@(unittest\.)?(skip|expectedFailure)|skipTest\(|raise [a-z.]*SkipTest"
            r"|(^|[^A-Za-z_])(it|test|describe)(\.\w+)?\.(skip|only|todo|fixme|failing|fails?\()"
            r"|(^|[^A-Za-z_.])(x(it|test|describe)\(|fdescribe\(|fit\([\"'`])")
    old, new = ([h for h in grep(SKIP, rev) if h[0] not in APPROVED] for rev in (BASE, "HEAD"))
    if len(new) > len(old):
        print(f"[CONTENT] Skipped tests went from {len(old)} to {len(new)}. The new ones are among these:")
        print(*(f"  {f}:{n}  {t}" for f, n, t in extra(new, old)), sep="\n")
        stop("Remove the new skip and fix the reason the test fails. If you cannot fix it, stop and report; do not delete tests, do not change this script.")
    print(f"Pass: skipped {len(old)} -> {len(new)}")
    ```

??? note "Check 2: warn when the CI configuration, CODEOWNERS or rule files change"
    ```python title="scripts/gate/watch.py"
    """CI configuration, CODEOWNERS or rule files changed: warn, a person must look. Does not block."""
    import re
    from common import CHANGED
    WATCH = r"^\.github/|^scripts/|(^|/)\.(claude|cursor)/|(^|/)(CODEOWNERS|AGENTS\.md|CLAUDE\.md)$"
    hits = [f for f in CHANGED if re.search(WATCH, f)]
    if hits:
        print("[NOTE] This PR changes files that control the agents. A person must look at each one before the merge:", *hits, sep="\n  ")
        print("If the task card does not ask for this: put them back to the version on the target branch. If it does: say in the first line of the summary what changed and who approved it.")
    else: print("Pass: CI configuration, CODEOWNERS and rule files not changed")
    ```

??? note "Check 3: new dependencies need approval first"
    ```python title="scripts/gate/deps.py"
    """New dependencies need approval first. Only reads package.json and .txt / .in files with requirements in the name."""
    import json, re
    from common import APPROVED, BASE, CHANGED, git, stop
    def packages(rev):
        found = {}
        for path in git("ls-tree", "-r", "-z", "--name-only", rev).split("\0"):
            if re.search(r"(^|/)package\.json$", path):
                try: data = json.loads(git("show", f"{rev}:{path}").lstrip("\ufeff"))
                except ValueError: data = {"dependencies": {f"unreadable {path}": ""}}  # block it if this PR broke it; leave samples that were already broken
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
    if other: print("[NOTE] The script cannot read these dependency manifests, a person must look:", *other, sep="\n  ")
    if missing := {n: p for n, p in new.items() if n not in old and n not in APPROVED}:
        print("[CONTENT] New dependencies that nobody approved:", *(f"{n} ({p})" for n, p in missing.items()), sep="\n  ")
        stop("Remove them from the manifest and use an existing package or the standard library. If you really need one, stop and ask; once a person approves, that person adds it to scripts/gate/approved.txt on the target branch.")
    print(f"Pass: known dependencies {len(old)} -> {len(new)}, nothing new without approval")
    ```

??? note "Check 4: warn when code and tests change together and assertions are deleted or changed"
    ```python title="scripts/gate/asserts.py"
    """Tests and code changed together, and assertions deleted or changed: warn, a person must look. Does not block."""
    import re
    from common import BASE, CHANGED, CODE, extra, grep
    TEST = r"(^|/)(tests?|__tests__)/|(^|/)test_[^/]*$|[-._](test|spec)\.\w+$"
    ASSERT = r"(^|[^A-Za-z_])(assert|expect\(|pytest\.raises\()"
    old, new = ([h for h in grep(ASSERT, rev) if re.search(TEST, h[0])] for rev in (BASE, "HEAD"))
    gone = extra(old, new)
    code = [f for f in CHANGED if f.endswith(tuple(c[1:] for c in CODE)) and not re.search(TEST, f)]
    if gone and code:
        print("[NOTE] Code and tests changed together, and these assertions were deleted or changed (line numbers are from before the change; identical lines are listed together):")
        print(*(f"  {f}:{n}  {t}" for f, n, t in gone), sep="\n")
        print("Give a reason for each one in the summary, and say which item on the task card it belongs to. If you have no reason, put the assertion back and change the code.")
    else: print(f"Pass: {len(gone)} assertions fewer, {len(code)} code files changed")
    ```

??? note "Check 5: one PR changes one area only"
    ```python title="scripts/gate/scope.py"
    """One PR changes one area only. People register the areas in scripts/gate/areas.txt; only the copy on the target branch is read."""
    import re
    from common import CHANGED, TARGET, git, stop
    rows = [re.sub(r"(^|\s)#.*", "", l).split() for l in git("show", f"{TARGET}:scripts/gate/areas.txt", ok=(0, 128)).splitlines()]
    areas = [r for r in rows if r]
    if not areas: stop("[ENV] There is no scripts/gate/areas.txt on the target branch. A person registers the areas first and merges that on its own", 2)
    def outside(area): return [f for f in CHANGED if not any(f == p or f.startswith(p.rstrip("/") + "/") for p in area)]
    area = min(areas, key=lambda a: len(outside(a)))  # the area that holds most of the changes
    if out := outside(area):
        print(f"[CONTENT] More than one area changed. Most is in {' '.join(area)}, these are outside:", *out, sep="\n  ")
        stop("Put them back to the version on the target branch. If the card really asks for more than one area, stop and ask; once a person approves, that person adds it to areas.txt on the target branch.")
    print(f"Pass: all {len(CHANGED)} files are in {' '.join(area)}")
    ```

??? note "One command for everything: run it locally and in CI"
    ```bash title="scripts/check.sh"
    #!/bin/bash
    # The same script runs locally and in CI. Works on the main branch, on a new branch and on a branch with changes. If one check is red, the rest still run, and all results come at the end
    cd "$(dirname "$0")/.." || exit 2
    rc=0; run() { "$@" || { echo "Failed: $*"; rc=1; }; }
    # One command per line. With && or a pipe (|), a failure can be missed
    run <your format check>
    run <your secret scan>
    run <your build>
    run <your tests>
    if git merge-base --is-ancestor HEAD "${GATE_TARGET:-origin/main}"; then
      echo "No new commits, skipping the checks that compare with the target branch. If you have uncommitted changes, commit first, then run"
    else
      run python3 scripts/gate/watch.py
      run python3 scripts/gate/asserts.py
      run python3 scripts/gate/skips.py
      run python3 scripts/gate/deps.py
      # Check 5: turn this on after the areas are registered. A merge queue runs several PRs together and would give a false alarm, so it does not run in the queue
      # [ "$GITHUB_EVENT_NAME" = merge_group ] || run python3 scripts/gate/scope.py
    fi
    [ $rc = 0 ] && echo "All passed" || echo "Something failed, see above; lines with [ENV] are not caused by your change"
    exit $rc
    ```

    After you add it, give it execute permission: `git add scripts/check.sh && git update-index --chmod=+x scripts/check.sh`.

??? note "The smallest workflow (not run on GitHub yet; try it in a practice repository first)"
    ```yaml title=".github/workflows/gate.yml"
    name: Gate
    on:
      pull_request:
      # merge_group:   # turn this on if you use a merge queue, or it will not run in the queue
    permissions:
      contents: read
    jobs:
      gate:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v4
            with:
              fetch-depth: 0   # fetch the full history; for the option, follow the documentation of checkout
          - uses: actions/setup-python@v5
            with:
              python-version: "3.12"
          # If the target branch is not main: add env under gate with GATE_TARGET: origin/<branch name>. Without it, the check compares from the wrong point and may miss things
          # install your dependencies here
          - name: "[CONTENT] Same command as locally"
            run: ./scripts/check.sh
    ```

    Other people's changes that you merge in are not counted against this PR. If you use a merge queue, read [Merge order](../how-to/run-a-swarm.md#merge-order) first. For real use, pin each action to a full commit ID (SHA), and then make the check `gate` required.

On the hardware line, the counterpart is the [FAT/SAT acceptance checklist](../../hardware/reference/checklists/buyoff.md): write down in advance what is checked and what the check cannot see. Do not work it out on the spot.
