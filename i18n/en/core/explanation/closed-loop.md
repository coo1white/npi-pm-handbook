---
source: core/explanation/closed-loop.md
source_sha: f263f95ea2e1
description: "Why project issues get found and discussed but never closed, the five steps an issue must go through to count as closed, and a three-question test."
---

# Why issues never seem to close

Some job descriptions ask for "a strong sense of closing the loop on a project". That sounds empty, but it means something concrete: **issues must actually get closed**. The opposite looks like this: an issue is found, it is discussed, someone says "I'll look into it", and then nothing more happens.

## What "closing the loop" means

An issue is closed only when it has gone through all five steps (this handbook's short form; they roughly match D2 and D4 to D7 in the [8D method](../how-to/run-8d.md), with D3, containment, kept separate[^eightd]):

```mermaid
flowchart LR
  accTitle: Five steps to close an issue
  accDescr: From left to right: find and record it → analyze and find the root cause → act and put the action in place → verify with data that it works → standardize, so it no longer depends on someone remembering
  A[Find<br>record it] --> B[Analyze<br>find the root cause]
  B --> C[Act<br>put the action in place]
  C --> D[Verify<br>data shows it works]
  D --> E[Standardize<br>no longer depends on someone remembering]
```

After you find an issue, contain it first (quarantine, 100% inspection; in software, a rollback), and then analyze it. Containment only stops the damage. **It does not close the loop.**

**The fifth step is also a [condition for closing an issue in the MIL](../how-to/run-mil.md)** (Master Issue List): the SOP (standard operating procedure), routine check sheet, parameter table and design documents related to the action must be updated and in effect before the issue can close. Rolling the action out to other lines gets its own entry and does not hold this one up.

Software projects go through the same five steps, with an Issue board instead of the MIL. See the [hardware and software crosswalk](../reference/crosswalk.md).

When an issue "will not close", use this table to see where it is stuck (this handbook's own list; we have no statistics):

| Where it is stuck | What you see | Why |
|---|---|---|
| Not recorded | Mentioned in a meeting, never added to the MIL | People thought it was minor; it was only said out loud |
| No owner | "Mechanical and Controls will look at it together" | Shared ownership = nobody owns it; each task has only one accountable person[^raci] |
| Only a temporary action | 100% inspection stops the defective parts, so nobody follows it up | No defective parts get out, so the pressure is gone |
| Not verified | "We already changed it" | Changed does not mean it works |
| Not standardized | Someone left, and the issue came back | The action lived only in one person's head |

## Why the PM must watch this

- **The later an issue closes, the more it costs.** An issue carried into the next phase costs more to fix (in your own factory → at the customer's site → as a customer complaint).[^late]
- **The customer also watches whether you can close issues.** Of course they care how serious an issue is. But issues during a trial run surprise nobody. What damages trust is an issue that stays open, or one that comes back after it was closed. So when you show the customer the MIL, give the open count, the overdue count and the recurrence count together (see [dashboard metrics](../how-to/run-mil.md#dashboard-metrics)). The closure rate (the share of issues you have closed) is not enough on its own: it also looks good when issues are closed without verification.
- **Issues between two departments easily end up with no owner.** Engineers look after their own part first, and that is normal. The job of the PM (project manager) crosses departments: make sure every issue has one owner.

## A simple test

Before you close an issue, ask three questions. When you spot-check issues that are already "closed", ask the same three. Below are two examples that can answer them (illustrative):

| Question | Hardware: [raised screws](../reference/templates/faca.md#example) | Software: [cost shown at double](../../software/how-to/handle-incident.md) |
|---|---|---|
| 1. What is the root cause? Where is the evidence? | Nobody controlled the wear of the screwdriver bit, and the machine judged only the final torque value. With the old bit, 5 of 50 units had raised screws; with a new bit, 0 | The merge logic counted a dropped and reconnected session as two sessions, and the test data had no such case. After the rollback to the previous version, the numbers were right again |
| 2. What is the action? Is it still being done today? | The machine stops at 20,000 cycles; it judges the torque curve. Check the counter and the NG (no good) records on the machine | The merge logic is fixed; CI (continuous integration) compares the session count before and after merging. Check the latest CI record |
| 3. If a new person took over tomorrow, would they know to do it this way? | It does not depend on their memory: the machine stops, and the SOP and the design standard say so too | It does not depend on their memory: if the session counts do not match, CI blocks the merge |

Close the issue only if you can answer all three.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the 8D steps behind the five steps, one accountable person for each task, and later fixes costing more. See the footnotes.
    - This handbook's view and advice: what job descriptions ask for, the list of places where issues get stuck, how customers see issues that stay open, issues between departments having no owner, which numbers to show the customer, and the three questions before closing.

## Next step

Today, pick one issue that is already "closed" and ask its owner the three questions above. If they cannot answer, reopen it. For how to run the meeting and close issues, see [Run a MIL meeting and drive issues to closure](../how-to/run-mil.md).

[^eightd]: [ASQ: Eight Disciplines (8D)](https://asq.org/quality-resources/eight-disciplines-8d): D2 define and describe the problem; D3 contain; D4 find and verify the root causes; D5 choose the corrective action and confirm it in preproduction; D6 implement it and verify that it works; D7 change management systems, operating systems, practices and procedures to prevent this and similar problems.
[^raci]: [PMI blog on RACI (July 2026)](https://www.pmi.org/blog/stakeholder-management-raci): several people can be Responsible for a task, but every task has exactly one Accountable person.
[^late]: A 2004 NASA study, [Error Cost Escalation Through the Project Life Cycle](https://ntrs.nasa.gov/citations/20100036670): if fixing a requirements error costs 1 unit in the requirements phase, the same error costs 7–16 units in manufacturing, 21–78 in integration and test, and from 29 to more than 1,500 in operations. The study is about hardware and software systems such as large spacecraft and military aircraft. Use only its direction, "later costs more"; the multiples do not apply to a production line.
