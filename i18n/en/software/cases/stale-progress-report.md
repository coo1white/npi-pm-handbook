---
source: software/cases/stale-progress-report.md
source_sha: a0ca1d3f8875
---

# The progress report was wrong: "stalled for 6 days" was really 74 new commits

> Tags: reporting · data sources · rules for AI agents · fictional project Kestrel (numbers are illustrative)

## Situation

Week 6 of Kestrel, one week before beta. The PM (project manager) had set up a scheduled report: every morning, an AI agent summed up the progress of each line of work and posted it in the project channel.

Monday morning's report said:

> The main repository has had no new commits for 6 days. The project may be stalled. We suggest re-evaluating the beta date.

Two developers saw it. One of them started drafting a "beta delayed by one week" notice for the outside trial users.

When the PM read it, something felt wrong: the PM had merged 5 PRs (pull requests) just last Friday.

## Decision

Possible options:

1. **Trust the report**: the agent calculated the data from the repository, so it should be more accurate than a person's memory. Re-plan right away and notify the outside trial users.
2. **Trust yourself**: the report must be wrong. Delete it and carry on as normal.
3. **Check first, then decide**: the report contradicts what you know. First find where the data came from and why it differs. Then decide whether to send anything and whether to change anything.

We chose 3. The risk of 1: sending a delay notice to the outside based on a wrong number, which cannot be taken back. The risk of 2: if the report was in fact right (for example, the PRs the PM merged did not reach the main branch), the problem would be hidden. And even if the report was wrong this time, without finding the cause it would be wrong again next time.

## What we did

1. **First stop the outward action.** The PM replied in the channel: "This report contradicts what I know. I will check first. Do not send the delay notice yet."
2. **Go to the source yourself.** The PM looked directly at the commit history of the remote main branch: 74 new commits in the past 6 days, the latest one the evening before.
3. **Find which data the reporting agent used.** The cause was found quickly. The reporting agent ran in a local working copy. That copy was cloned 6 days earlier and never fetched again. The agent counted the commits in the local copy, and the local copy really had not changed in 6 days.
4. **See what the report itself was missing.** "No new commits for 6 days" gave no data source and no time the data was taken. If it had said "local copy, last fetched 6 days ago", anyone would have seen the problem at a glance.
5. **Send a correction within an hour**:

    > Correction: this morning's report was wrong. The remote main branch has 74 new commits in the past 6 days (remote main branch, fetched Monday 09:40). The original report used a local copy that had not been updated for 6 days. The beta date does not change.

6. **Change the rules, not just this one report.** The PM added three rules to `AGENTS.md` in the repository root (after searching first: there were no similar rules):
    - Before reporting progress, fetch the latest data first. Do not use an old local copy or a cache.
    - Every number in a report carries its source and the time it was taken.
    - When the result contradicts what people know, check first. If you cannot, write in the report "contradicts what [someone] says; to be verified".
7. **Change the report template**: after every number, leave a space for "(source, time)". If it is empty, the report is not finished.

## Result

- The delay notice was never sent. The outside trial users got no wrong information.
- In the daily reports over the next 4 weeks, every number carried its source and time. Twice, the reporting agent itself found a contradiction with what a person had said, and wrote "to be verified" instead of drawing a conclusion.
- Beta started on the original date.

## Lessons learned

In the 5-line format ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md), in Chinese):

```
Date: Week 6, Monday
What happened: the scheduled report said the main repository had stalled for 6 days; in fact there were 74 new commits; we nearly sent a delay notice to the outside
Cause (one sentence): the reporting agent read a local copy not fetched for 6 days; the number had no source or time, so nobody could tell
How it was fixed: checked against the remote main branch, sent a correction within an hour
How to prevent it next time: three rules in AGENTS.md (fetch first, source and time, check contradictions first) + a source column in the report template; PM; same day
```

- **What we did right**: when the contradiction appeared, we stopped the outward action first, then checked. Once we found the cause, we changed the rules, not just this one report.
- **What we would do differently**: on the first day of setting up the scheduled report, require every number to carry its source and time.
- **Principle**: **a number without a source and time must not be used to make decisions.** This holds for people and agents alike.

On the hardware line, the counterpart is [A UPH gap one week before acceptance](../../hardware/cases/uph-gap-before-buyoff.md): there too a number was reported to stakeholders every day. The difference is that there, the number was reported every day in the same format and measured the same way, so the customer could trust it.
