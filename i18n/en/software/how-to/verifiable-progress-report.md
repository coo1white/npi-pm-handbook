---
source: software/how-to/verifiable-progress-report.md
source_sha: aa2b1de92fdc
---

# Make progress reports verifiable

"Verifiable" means: anyone who gets your report can go to the source, check it themselves, and get the same numbers. Three rules make this work: **get the latest data before you report; every number carries its source and time; when the result contradicts what others know, check before you report.**

**Who should read this**: when you start to receive reports from agents, the PM (project manager) reads the first two sections: hand out the template, and spot-check. The later sections are for the people and agents who write the reports. For what happens when nobody does this, see the case [The progress report was wrong](../cases/stale-progress-report.md).

## Template for scheduled reports

This template is for the reporting agent. Use it both for reports triggered by an event and for those that come out of a scheduled check. After every number, there is a place for "(source, time)". If it is empty, the report is not finished. Copy the time from the command output or the page. Do not type it from memory (when this template was tried out, all 4 times the agent typed in were made up). Send a report only when something is done, stuck, or needs a person to decide.

```markdown
[<project> report] <done / stuck / decision needed; more than one is fine>  HH:MM

Data taken from: <remote main branch / CI page / Issue board>, taken at HH:MM
(If you cannot get the latest data, write: Could not get the latest data; the numbers below are as of HH:MM. Reason: ____)

## Facts
- <line number, "card title">: <status> (source, time)
- Still missing before <the next gate, for example entering alpha>: <which criteria are not met> (source, time)
- __ new commits on the main branch this week (remote main branch, definition: ____, fetched HH:MM)

## Judgments
- Judgment: <conclusion>. Basis: <which facts>

## To be verified
- <whose statement or which number it contradicts>, <who will check>, <by when>

## Needs a person to decide
- <what to decide>, <what the options are>, <what happens if nobody decides>, <latest time to decide>
```

For the page that goes to stakeholders every week, use the [weekly report template](../../core/reference/templates/weekly-report.md). The scheduled report here goes out only when there is something to say, and it is for the people on the project.

## Check someone else's report: three numbers in three minutes

When you get a report written by an agent, first see whether every number has a source and a time. If not, send it back; there is no need to check further. If it does, pick three numbers and check them at the source. If new commits came in after the data was taken, a number can be a little higher; that is normal. Otherwise, **if one of them does not match, do not use the whole report yet**. Have the agent take the data again, because the other numbers most likely come from the same source. Open the web pages and check yourself. Do not let the agent that wrote the report check itself:

1. **New commits or merges on the main branch**: open the commit page of the main branch and see when the latest one was made. Then search the PR (pull request) list for `is:pr is:merged merged:>=START` (write the start with its time zone) and compare the number. This catches a report built entirely on old data.
2. **One line reported as "done"**: open its PR and see whether it was merged into the main branch (if not merged, see whether all checks passed on the latest commit). Then pick one completion criterion and look at its evidence. This catches "handed in" being reported as "done".
3. **One line reported as "stuck", or if there is none, the oldest PR waiting for review**: look at the time of the last activity, and see whether it matches the report. This catches a report copied from the last one.

## Rule 1: get the latest data before you report

- **Take it from the source, not from copies or caches.** For commit counts, look at the remote main branch, not your local working copy. For CI (continuous integration) status, look at the CI page, not the last report.
- **Fetch first, then count the remote main branch.** When an agent runs in a local copy, its first step before reporting is to fetch (download the latest data from the remote repository). Fetching only updates `origin/main` (the remote main branch). It does not touch the local `main`: if you fetch and then count `main`, you still get old numbers. The PM only needs to ask one question: "Did the fetch succeed? Which branch did you count?"
- **If you cannot get it, say so.** If the network is down or you lack permission, write "Could not get the latest data; the numbers below are as of [time]". Do not quietly use old numbers.

## Rule 2: every number carries its source and time

A verifiable number has five parts:

| Part | Example |
|---|---|
| What | New commits on the main branch |
| Value | 23 |
| Definition | From Monday 00:00 until now, not counting merge commits (the commits git adds when branches are merged) |
| Source | Remote main branch |
| Time | Fetched Thursday 14:10 |

Written out: "23 new commits on the main branch this week (remote main branch, not counting merge commits, fetched Thursday 14:10)."

- **Write the definition clearly the first time it appears.** After that, you can leave it out in the same report. If the definition changes, you must say so. Otherwise you cannot compare this week's number with last week's. The time zone is part of the definition too: say which time zone "today" and "this week" are in.
- **If you can, include how you got the number**: a command, a link, a filter. A number is verifiable only when others can do the same and get the same result.

## Rule 3: check contradictions first

When the report's result does not match what people know ("the data says no commits for 6 days" versus "I merged 5 PRs just last Friday"):

1. **First stop any outward action.** A notice sent out because of a number that may be wrong cannot be taken back.
2. **Check both sides at the source.** Do not assume the data is right. Do not assume the person is right either.
3. **Report once it is clear.** If you cannot clear it up quickly, write in the report "contradicts what [someone] says; to be verified", and do not draw a conclusion.

Any number that changed a lot since the last report: check it again yourself first.

## How to get the five numbers you report most

| Number | Where to look | Where it most often goes wrong |
|---|---|---|
| New commits | Remote main branch | Counted without fetching; the start has no time of day or time zone |
| Merged PRs | PR list | Using the number of commits instead. When the merge method changes, the number of commits jumps, but the work is the same |
| PRs waiting for review, and how many days the oldest has waited | PR list | Count from the day it became ready for review, not from the day the draft was created. Write "since Monday", not just "3 days", which is wrong the next day |
| Whether CI is green | CI page | Green means **one particular commit** is green. If something was pushed after that, look again. "Nothing is red" does not mean green: checks may still be running, be skipped, or never have started. A green PR does not mean a green main branch; report them separately |
| Stuck lines | [Line status table](run-a-swarm.md#line-table), plus the failure record or the other side's reply | The agent saying "it is running" is not evidence; look at the last push. No push does not mean stuck either; ask before you report. For what counts as stuck, see the "Report" section of [Run a swarm](run-a-swarm.md#7) |

??? example "For developers and reporting agents: the commands, and where the numbers go wrong (PMs can skip this)"
    The example uses git and GitHub (2026-12-22, git 2.43, gh 2.89; the git commands were run in temporary repositories, for the gh commands only the parameters were checked). Write the start with date, time and time zone. If your default branch is not called `main`, change it.
    ```bash
    S="2026-12-21T00:00:00+08:00"
    git fetch origin &&
    git rev-list --count --no-merges --since="$S" origin/main &&
    git log -1 --format='%h %ci' origin/line-6-signing &&
    gh run list --commit "$(git rev-parse origin/main)"
    ```
    In order: the number of new commits, the last commit pushed on line L6, and CI for the latest commit on the main branch. Do not replace `&&` with a semicolon. When the fetch fails, it must stop; with a semicolon, it would go on and count an old number. **If the fetch did not succeed, follow rule 1 and write "Could not get the latest data".**
    ```bash
    gh pr list --state merged --base main --search "merged:>=$S" -L 500
    gh pr list --search "draft:false -review:approved -review:changes_requested sort:created-asc" -L 500
    gh pr checks 41
    ```
    In order: merged PRs, PRs waiting for review (oldest first), and CI for PR number 41.

    **New commits**

    - **The date is incomplete**: `--since=2026-12-21` counts from "the current time of day" on that date, not from midnight. `--since=today` counts from now. Without a time zone, the machine's own is used: for the same repository, Beijing time gave 3 and UTC gave only 1.
    - **Looking at the wrong date**: `--since` filters by commit date, while `git log` shows the author date by default. Old commits that were rebased count as this week's. When you check, use `--format='%h %ci %s'`.
    - **A shallow clone** (`--depth 1`) has only the latest commit, so it counts too few. Run `git fetch --unshallow` first.
    - **One machine's clock is wrong**: if the latest commit has a date that is too early, `--since` stops there and does not count the older commits behind it. The result may be 0. When the number is absurdly low, count again with `--since-as-filter`.

    **Merged PRs**

    - For the same PR with 4 commits, the main branch gets 1 more commit with a squash merge, 4 with a rebase merge, and 5 with a normal merge (including the merge commit).
    - A normal merge keeps the original commit dates. Work written last week and merged this week is not in this week's new commits.
    - With only a date, `merged:` counts from midnight UTC. `gh pr list` lists only 30 by default; if you count exactly 30, be suspicious.

    **PRs waiting for review**: in a repository that does not have "review required" set, filtering with `review:required` gives 0. That does not mean nobody is waiting.

## A report has three kinds of content. Write them separately

| Kind | How to write it | Example |
|---|---|---|
| Fact | With source and time | L8's PR: CI green (CI page, 14:05) |
| Judgment | Say it is a judgment, and give the basis | Judgment: L8 can be merged by this Friday, because only one completion criterion is left and it already has a test |
| To be verified | Say what it contradicts, and who will check | To be verified: signing certificate status. The supplier's email and the admin console do not agree. The PM checks today |

Writing a judgment as a fact is the fastest way for a report to lose trust.

## Check yourself

1. What does "verifiable" mean? Which three rules make it work?
2. What five parts make up a verifiable number? If you only write "23 new commits this week", why might others count a different number?
3. When a report's result contradicts what people know, what is the first step? Why?
4. Why should a report write facts, judgments and to-be-verified items separately?
5. This time the reporting agent cannot get the latest data. What should the report say? Why must it not quietly use the numbers from last time?

On the hardware line, the counterpart is the case [A UPH gap one week before acceptance](../../hardware/cases/uph-gap-before-buyoff.md): the customer only trusted the number because it was reported every day in the same format and measured the same way.
