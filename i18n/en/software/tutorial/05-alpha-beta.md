---
source: software/tutorial/05-alpha-beta.md
source_sha: 40e8d91af3cb
---

# 5. Alpha / beta trials

**What this step decides**: whether the product holds up in real use, and whether it can enter the next phase.

- **Alpha, internal trial** (weeks 4–6): were the features built right? This matches EVT (Engineering Verification Test) in hardware.
- **Beta, external trial** (weeks 7–8): on other people's machines and with other people's habits, are all acceptance criteria met? Do crash rate, performance and compatibility hold up? This matches DVT (Design Verification Test) in hardware.

For how these match, see the [Hardware ↔ software crosswalk](../../core/reference/crosswalk.md). The things to validate are the same, but the time is much shorter: weeks, not months, and one phase can hold several rounds of changes.

Alpha uses an unsigned internal package. On macOS, users generally have to allow it to run by hand, and updates are also installed by hand (for example, Electron's built-in update component [requires macOS apps to be signed first](https://electronjs.org/docs/latest/api/auto-updater)). The signing certificate arrives in week 5, and beta uses a signed package.

## What happened on Kestrel at this step

The PM (project manager) opened three **trial lines**. A trial line writes no code. It only uses the product, from three angles:

| Angle | Who on Kestrel | What was found (illustrative) |
|---|---|---|
| A first-time user | Before entering alpha: 2 colleagues who had never seen the code. Beta: 5 external users. | In the first beta round, 2 of the 5 took more than 10 minutes. They did not know the unit price had to be entered in settings, and thought the cost was just always 0. |
| An agent that only sees the command-line output and the docs | One AI agent, given only the installer, the README and the output of `kestrel --help` (the app's built-in help text) — no source code. Task: install it by following the docs, see last month's cost, export a CSV. | The README says `kestrel export --month 2026-10`, but the real parameter is `--period`. The error message only says "parse failed", without saying which file or which line, so the agent could not act on it. |
| Taking over | Another agent took over L6's half-finished signing pipeline. | The handoff note only said "done up to step 3". It did not say why this signing method was chosen or what step 4 needs. The agent taking over spent half a day working it out again. |

Everything the three lines found went onto **the same Issue board**. At first, Developer A kept the problems they saw during the trial in the chat. The PM asked Developer A to move them onto the board. The reason is simple: when problems are spread across several places, nobody knows how many there are in total, or which ones someone is already fixing.

Two items on the board were really one problem. The first-time user said "I don't know where to enter the unit price". The docs-only agent said "the docs do not say where to set the unit price". The PM merged them into one item and set its severity to "major": it directly blocks the acceptance criterion "see the first cost within 10 minutes".

By the middle of beta, 31 items had gone onto the board (illustrative), 4 of them blockers. The PM wrote them up as task cards for the next round, by severity, going back to the method from step 2: one card, one job, queue them and open lines.

On Monday of week 6 there was also a reporting incident. The reporting agent said "the main repository has had no new commits for 6 days", and someone nearly sent an external notice that beta was delayed. The PM checked first and found that the reporting agent had read a local copy that had not been updated for 6 days. For the full story, see the case [The progress report was wrong](../cases/stale-progress-report.md).

**Closing out alpha, week 6, Friday.** Starting beta does not mean passing all the criteria again. The PM only checks that four things are ready: the signed installer installs on a machine that never had it; crash reports come in; the open items left from step 4 are closed; no blocker issue from the internal trial is still open. Only when all four were ready did the PM say "send it to the external users".

**The gate out of beta, week 8, Friday** (illustrative numbers):

| Criterion for leaving beta | Result | Evidence (source, time) |
|---|---|---|
| Cost error against 3 users' monthly bills ≤ 3% | Pass, max 2.4% | Reconciliation sheet (week 8 Wednesday) |
| Landed check: sample 50 sessions, agreement with human judgment ≥ 95% | Pass, 48/50 | Sample list, sampled week 8 Monday |
| First use: at least 4 of 5 new people see their first cost within 10 minutes | Pass, all 5 | Screen recordings (retested with 5 different new people after the unit price fix, week 8 Tuesday) |
| Cold start ≤ 2 s (lowest-spec machine, median of 20 runs) | First 2.6 s, failed; 1.8 s after the fix | Test script output (week 8 Thursday) |
| Privacy: no outgoing requests other than checking PR status, checking for updates and crash reports | Pass | 1 hour of network traffic capture (week 8 Thursday) |
| Crash rate ≤ 0.5% (crashes ÷ launches) | Pass, 1 ÷ 360 ≈ 0.3% | Crash reports; the number of launches comes from the local logs of the 8 people who took part from start to finish (5 external, 3 internal), weeks 7–8, up to week 8 Friday 12:00 |
| Zero blocker issues | Pass | Issue board export (week 8 Friday 15:00) |

Always read the crash rate together with the number of launches: one more crash would make it 0.56%, a fail. With so few launches, this only stops a clearly bad version. Whether it crashes for real users is something you see in the staged rollout.

Cold start failed the first time. The PM had two choices: fix it and then pass the gate, or pass the gate with this item open and accept the risk in writing. This time the PM chose to fix it. The slow part was a full scan of session records at startup, and the fix would take one day: add a column to the local database that records how far the last scan got, and scan only new records at startup. This change shipped with RC1 (the first release candidate).

## What the PM does

1. **Open three trial lines.** They write no code; they only use the product. All three angles are needed. The take-over angle tests whether the [handoff note](../reference/handoff-template.md) is complete: how far it got, why it was done this way, and what comes next. For details, see the "Trial" step of [Run a swarm](../how-to/run-a-swarm.md).
2. **Find real "first-time users".** People who have never seen the code and never joined a review. The people who wrote the code know where the entry points are, so they cannot test "I can't find it". Start with only a few beta users, and have someone read the feedback every day. So much feedback that nobody reads it is the same as no feedback.
3. **Set clear limits for the docs-only agent**: no source code. Give it a few tasks to complete by following the docs, and have it record each step: the command, the output, and whether it matched the docs. It tests "are the docs and error messages good enough". Give it the source code and it will go around them.
4. **All findings go onto one Issue board**: remove duplicates, set severity (blocker / major / minor / suggestion; [how to tell them apart](../../core/how-to/run-mil.md#software-severity) is this handbook's own rule), write steps to reproduce, assign an owner. Put them into the next round's task cards by severity.
5. **Every day, look at the number of blocker and major issues and how it is moving.** If the number does not go down, fixes are not keeping up with new findings, and the next round should open fewer new features.
6. **At a stage gate, give evidence for each criterion as written.** Anything that did not pass is either fixed, or the decision maker accepts the risk in writing. A blocker has to be fixed. Do not loosen the criteria at the last minute in front of the gate.
7. **Check the data before you say anything outside the team.** A notice sent to external trial users cannot be taken back.

## Deliverables

- [ ] Records from the three trial angles (who, what they did, what they found)
- [ ] Issue board: duplicates removed, severity, owners
- [ ] Task cards for the fix round
- [ ] Alpha close-out check; conclusion for leaving beta: evidence for each item, open items

## Check yourself

1. In the three-angle trial, why must the docs-only agent not get the source code?
2. How does the PM handle the two findings "I don't know where to enter the unit price" and "the docs do not say where to set the unit price"?
3. Which hardware phases do alpha and beta match? What does each validate?
4. What does the take-over angle test? What did Kestrel's take-over trial expose?
5. One criterion for leaving beta did not pass. What are the two ways the PM can handle it?

**Next**: [6. Release the RC and GA](06-release.md)

On the hardware line, the counterpart is [Trial run validation](../../hardware/tutorial/05-trial-run.md). Run with real material, real operators and real shifts, and analyze the NG (no good) parts every day. Software alpha and beta work in much the same way: real people, real machines, real habits, and all problems on one list. But the phases they match are EVT and DVT, so do not hold alpha to PVT (Production Validation Test) standards.
