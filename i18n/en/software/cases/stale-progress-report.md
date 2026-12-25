---
source: software/cases/stale-progress-report.md
source_sha: 111632af6f2b
description: "Case: an AI agent's daily summary says a project has stalled for 6 days, but there were 74 new commits. Why the report was wrong and what changed afterward."
---

# The progress report was wrong: "stalled for 6 days" was really 74 new commits

> Tags: reporting · data sources · rules for AI agents · fictional project Kestrel (numbers are illustrative)

## Situation

Week 6 of Kestrel, one week before beta. The PM (project manager) already had a report that checked the lines of work every 2 hours. From Tuesday of week 5, the PM added a daily summary: every morning, another AI agent summed up overall progress and posted it in the project channel.

Monday morning's report said:

> The main repository has had no new commits for 6 days. The project may be stalled. We suggest re-evaluating the beta date.

Two developers saw it. One of them started drafting a "beta delayed by one week" notice for the external trial users.

When the PM read it, something felt wrong: the PM had merged 5 PRs (pull requests) only the Friday before.

## Decision

Possible options:

1. **Trust the report**: the agent calculated the data from the repository, so it should be more accurate than a person's memory. Replan right away and notify the external trial users.
2. **Trust yourself**: the report must be wrong. Delete it and carry on as normal.
3. **Check first, then decide**: the report contradicts what you know. First find where the data came from and why it differs. Then decide whether to send anything and whether to change anything.

We chose 3. The risk of option 1 is sending out a delay notice based on a wrong number. That cannot be taken back. The risk of option 2 is that if the report was in fact right (for example, the PRs the PM merged did not reach the main branch), the problem would stay hidden. And even if the report was wrong this time, it would be wrong again next time unless we found the cause.

## What we did

1. **First stop anything from going out.** The PM replied in the channel: "This report contradicts what I know. I will check first. Do not send the delay notice yet."
2. **Go to the source yourself.** The PM looked directly at the commit history of the remote main branch: 74 new commits in the past 6 days, the latest one the evening before.
3. **Find which data the reporting agent used.** The cause was found quickly. The reporting agent ran in a local working copy. That copy had been cloned 6 days earlier, and no one had run a fetch in it since. The agent counted the commits in the local copy, and the local copy really had not changed in 6 days.
4. **See what the report itself was missing.** "No new commits for 6 days" did not say where the data came from or when it was taken. If it had said "local copy, last fetched 6 days ago", anyone would have seen the problem at a glance.
5. **Send a correction within an hour**:

    > Correction: this morning's report was wrong. The remote main branch has 74 new commits in the past 6 days (remote main branch, fetched Monday 09:40). The original report used a local copy that had not been updated for 6 days. The beta date does not change.

6. **Change the rules, not just this one report.** The PM searched first: "numbers carry their source and time" was written only on the other reporting agent's task card, where the new agent could not see it. The PM moved it into `AGENTS.md` in the repository root, left a link on the card, and added two more rules, three in all:
    - Before reporting progress, fetch the latest data. Do not use an old local copy or a cache.
    - Every number in a report carries its source and the time it was taken.
    - When the result contradicts what people know, check first. If you cannot confirm it, write in the report "contradicts what [someone] says; to be verified".
7. **Change the report template**: after every number, leave a space for "(source, time)". If it is empty, the report is not finished.

## Result

- The delay notice was never sent. The external trial users got no wrong information.
- In the daily reports over the next 4 weeks, every number carried its source and time. Twice, the reporting agent itself found a contradiction with what a person had said, and wrote "to be verified" instead of drawing a conclusion.
- Beta started on the original date.

## Lessons learned

In the [5-line format](../tutorial/07-retro.md#five-lines):

```
Date: Week 6, Monday
What happened: the scheduled report said the main repository had stalled for 6 days; in fact there were 74 new commits; we nearly sent a delay notice to external users
Cause (one sentence): the reporting agent read a local copy not fetched for 6 days; the number had no source or time, so nobody could tell
How it was fixed: checked against the remote main branch, sent a correction within an hour
How to prevent it next time: three rules in AGENTS.md (fetch first, source and time, check contradictions first) + a source field in the report template; PM; same day
```

- **What we did right**: when the contradiction appeared, we first stopped the notice from going out, then checked. Once we found the cause, we changed the rules, not just this one report.
- **What we would do differently**: write "every number carries its source and time" into `AGENTS.md` on the day the first scheduled report is set up, not only on one card.
- **Principle**: **a number without a source and time must not be used to make decisions.** This holds for people and agents alike.

On the hardware line, the counterpart is [A UPH gap one week before acceptance](../../hardware/cases/uph-gap-before-buyoff.md): there too, a number (UPH, units per hour) was reported to stakeholders every day. The difference is that there, the number was reported every day in the same format and measured the same way, so the customer could trust it.
