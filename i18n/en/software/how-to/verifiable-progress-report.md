---
source: software/how-to/verifiable-progress-report.md
source_sha: 0a4c8f3fb9d5
---

# Make progress reports verifiable

"Verifiable" means: anyone who gets your report can go to the source, check it themselves, and get the same numbers. Three rules make this work: **get the latest data before you report; every number carries its source and time; when the result contradicts what others know, check before you report.**

**Result**: people can use the numbers in your report to make decisions directly. If a report is wrong, anyone can see where it went wrong within a few minutes.

These three rules apply to people and AI agents alike. Agents need them written down even more, because an agent does not question whether the data it reads is old. For an example of what goes wrong, see the case [The progress report was wrong](../cases/stale-progress-report.md).

## Rule 1: get the latest data before you report

- **Take it from the source, not from copies or caches.** For commit counts, look at the remote main branch, not your local working copy. For CI (continuous integration) status, look at the CI page, not the last report.
- **Fetch first, then count.** When an agent runs in a local copy, its first step before reporting is to fetch (download the latest data from the remote repository).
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

- **Write the definition clearly the first time it appears.** After that, you can leave it out in the same report. If the definition changes, you must say so. Otherwise you cannot compare this week's number with last week's.
- **If you can, include how you got the number**: a command, a link, a filter. A number is verifiable only when others can do the same and get the same result.
- **Leave room for the source in your template**: after every number, leave a "(source, time)". If it is empty, the report is not finished.

## Rule 3: check contradictions first

When the report's result does not match what people know ("the data says no commits for 6 days" versus "I merged 5 PRs (pull requests) just last Friday"):

1. **First stop any outward action.** A notice sent out because of a number that may be wrong cannot be taken back.
2. **Check both sides at the source.** Do not assume the data is right. Do not assume the person is right either.
3. **Report once it is clear.** If you cannot clear it up quickly, write in the report "contradicts what [someone] says; to be verified", and do not draw a conclusion.

## A report has three kinds of content. Write them separately

| Kind | How to write it | Example |
|---|---|---|
| Fact | With source and time | Line 3's PR: CI green (CI page, 14:05) |
| Judgment | Say it is a judgment, and give the basis | Judgment: line 3 can be merged by this Friday, because only one completion criterion is left and it already has a test |
| To be verified | Say what it contradicts, and who will check | To be verified: signing certificate status. The supplier's email and the admin console do not agree. The PM (project manager) checks today |

Writing a judgment as a fact is the fastest way for a report to lose trust.

## Check before sending

- [ ] Every number was taken fresh this time, with the time written after it
- [ ] Every number has a source; any changed definition is stated
- [ ] Facts, judgments and to-be-verified items are written separately
- [ ] I have checked again, myself, every number that changed a lot since the last report
- [ ] Anything that contradicts what people know is marked "to be verified"
- [ ] I send only in three situations: done, stuck, or a person needs to decide (see [Run a swarm](run-a-swarm.md))

## A good report and a bad report

!!! failure "Bad report"
    Going well, lots of commits lately. The empty-state text is basically done. The signing certificate has not arrived yet, which may affect the release.

!!! success "Good report"
    - 23 new commits on the main branch this week (remote main branch, not counting merge commits, fetched Thursday 14:10).
    - Line 8, "empty-state text": 2 of 3 completion criteria met. Left: "the message shown when there are no session records" (task card L8, PR page, 14:05).
    - Line 6 is stuck: the signing certificate has not arrived; waiting on someone outside since last Friday (supplier's email, last reply Tuesday 09:30). Judgment: if it does not arrive before week 6, there will not be enough time to add signing, and beta slips 1 week. The PM needs to decide whether to switch to expedited processing.

## Template for scheduled reports

This template is for the reporting agent. After every number, there is a place for "(source, time)". If it is empty, the report is not finished. Send it only in the three situations in the checklist above.

```markdown
[Kestrel report] <done / stuck / decision needed>  HH:MM

Data taken from: <remote main branch / CI page / Issue board>, taken at HH:MM
(If you cannot get the latest data, write: Could not get the latest data; the numbers below are as of HH:MM. Reason: ____)

## Facts
- <line number, such as L3, "card title">: <status> (source, time)
- __ new commits on the main branch this week (remote main branch, definition: ____, fetched HH:MM)

## Judgments
- Judgment: <conclusion>. Basis: <which facts>

## To be verified
- <whose statement or which number it contradicts>, <who will check>, <by when>

## Needs a person to decide
- <what to decide>, <what the options are>, <what happens if nobody decides>, <latest time to decide>
```

How this differs from the [weekly report template](../../core/reference/templates/weekly-report.md): the weekly report is one page that goes to stakeholders every week. A scheduled report goes out only when there is something to say, and it is for the people on the project. In both, every number must carry its source and time.

## Write it into AGENTS.md

Write the three rules into `AGENTS.md` in the repository root. For how to write it, see the [AGENTS.md template](../reference/agents-md-template.md). One rule lives in one place only. The report template and task cards link to it. Do not copy it into each of them.

## Check yourself

1. What does "verifiable" mean? Which three rules make it work?
2. What five parts make up a verifiable number?
3. When a report's result contradicts what people know, what is the first step? Why?
4. Why should a report write facts, judgments and to-be-verified items separately?
5. This time the reporting agent cannot get the latest data. What should the report say? Why must it not quietly use the numbers from last time?

On the hardware line, the counterpart is the case [A UPH gap one week before acceptance](../../hardware/cases/uph-gap-before-buyoff.md): the customer only trusted the number because it was reported every day in the same format and measured the same way. For how to write a weekly report in general, see the [weekly report template](../../core/reference/templates/weekly-report.md).
