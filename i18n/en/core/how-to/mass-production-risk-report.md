---
source: core/how-to/mass-production-risk-report.md
source_sha: f0cd71286a01
---

# Write a mass-production risk report

**Result**: before MP (mass production), the customer and management clearly understand **what risks remain, how big they are, how to prevent them, what to do if one happens, and who agrees to move on with them**.

Fill in the [mass-production risk report template](../reference/templates/risk-report.md) as you read.

## Steps

1. **List the risks.** Look in these sources: open items in the MIL (master issue list), open items from FAT/SAT (factory / site acceptance test), unstable metrics in trial-run data, single points of failure, reliance on key people, wear-part life, the supply chain, and PFMEA (process failure mode and effects analysis) items whose AP (action priority) is high and whose actions are not in place. Write each risk as one sentence: "Because …, … may happen, and the result would be …". It does the same job as the "if …, then …" form[^rio].
2. **Score.** Use the scoring table below to score **likelihood** and **impact**. Multiply them to get the risk score. Write one sentence on the basis for each score. Score together with the site team and quality.
3. **Set actions.** Preventive actions lower the likelihood; a contingency plan reduces the impact. Medium and high risks need both.
4. **Score again to get the residual risk** (the risk that is left after the actions). **Count only actions that are already in place and have evidence.** Planned actions do not count.
5. **Set an owner and a date.** One person per risk.
6. **Write the conclusion.** Check the preconditions first: name the gate, make sure the metrics meet the targets of that gate, and make sure every issue that has to be closed first is closed. If one of these is missing, write "not recommended for MP". If all are met, give a clear recommendation based on the residual level. The decision maker accepts in writing any risk you carry forward. For which issues have to be closed first, see [how to conclude](#how-to-conclude-and-who-can-accept-the-risk).

## Scoring table

| Score | Likelihood | Impact |
|---|---|---|
| 1 | Has never happened on a similar project | No effect on output |
| 2 | Happens once in a while on similar projects | The line stops but recovers within 1 hour |
| 3 | Perhaps once a quarter after MP; at least 3 if it has already happened on this project and the action is not yet verified | The line stops for less than one shift, or UPH (units per hour) or yield misses the target that day |
| 4 | Perhaps once a month | The line stops for one shift to one day, or whole batches need rework |
| 5 | Perhaps once a week, or happening now | The line stops for more than one day, or defects reach the customer |

Risk score = likelihood × impact (1–25). **High ≥ 15, medium 5–14, low ≤ 4**.

- **What each score means and the cut-off lines are this handbook's suggestion.** The 5 × 5 scale is not our invention: the US Department of Defense's risk guide also uses 5 levels of likelihood and 5 of consequence, sorts risks into low, moderate and high, and says that a program may adapt the criteria[^rio]. If the customer has their own standard, use it.
- Scores only help you set the order. The numbers 1 to 5 are ranks, not measurements[^rio], so 15 points are not three times as much risk as 5. "Rare but severe" (1×5) and "frequent but minor" (5×1) have the same score, but they are not the same thing: **discuss every risk with an impact of 5 one by one; do not look only at the total**.
- The RPN (risk priority number) in FMEA uses a different scale. Do not copy it over as the risk score; score again. See [Quality tools quick reference](../../hardware/reference/quality-tools.md).
- If personal safety or regulations are involved, a low score is not a reason to go ahead: fix it until it meets the requirement, and only then talk about MP.

## Example entries

| Risk | Original score and its basis | Prevention | Contingency | Residual score | Owner |
|---|---|---|---|---|---|
| Because only one engineer can tune the vision program, a problem may come up while they are away, and the result would be a line stop of one shift to one day | 4×4 = 16 high. Basis: since debug started, this person has been needed about once a month | In place: this engineer stays on site until a second person passes the test. Planned: train and test the second person by Thursday of week 6 | In place: the restore steps are written as an SOP; the remote support channel has been tried and works | 2×3 = 6 medium | Vision engineer |
| Because AOI has only one camera, it may fail with no spare to swap in, and the result would be a line stop of more than one day | 2×5 = 10 medium. Basis: cameras on similar lines have failed once in a while, and a new one takes several days to buy | In place: check the camera status every day | In place: one spare camera on site, and a real test showed it can be swapped within 30 minutes; switch to the manual visual inspection SOP while waiting | 2×2 = 4 low | Vision engineer |
| Because screwdriver bit life is unstable, the torque NG rate may rise, and the result would be missing the yield target that day | 3×3 = 9 medium. Basis: it happened once in the trial run | In place: bit-life counter forces a change at 20,000 cycles | In place: torque curve judged in real time; NG units rejected automatically | 2×2 = 4 low | On-site engineer |

AOI = automated optical inspection. SOP = standard operating procedure. NG = no good (a failed unit).

In the first row, training the second person is still a plan, so the residual score counts only two things: the engineer staying on site, and the SOP.

## How to conclude, and who can accept the risk

**First write down which gate this report is for.** "Mass production" often means two different things, and the targets are different:

| Gate | When | What the metrics are compared with |
|---|---|---|
| Start of production (the ramp-up begins) | The trial run ends | The target for **week 1** of the ramp-up plan, agreed with the customer before the trial run |
| Full output | The ramp-up ends | The targets in the contract |

If you hold the first gate to the UPH and OEE (overall equipment effectiveness) in the contract, most healthy lines will fail too. Getting there is what the ramp-up is for, so the gap does not count as a risk you carry forward. Three kinds of issue must be closed first: class A issues, issues that involve safety or regulations, and issues that would make you miss even the week 1 target.

Precondition: the metrics meet the targets **of this gate** (the ones in section 2 of the template), and all class A issues in the MIL (the most serious class; see [how severity is set](run-mil.md#set-the-severity-first)) are closed. If not, write "not recommended for MP" right away. Class B and C issues that are still open go into section 4 of the template, with everything that [carrying an issue through a gate](run-mil.md#two-ways-out-without-closing) requires.

| Highest residual risk | Conclusion | Who agrees |
|---|---|---|
| Low | Ready for MP | The decision maker confirms it when signing the report |
| Medium | Ready for MP with conditions: for each risk, write the temporary action, the owner, the closure criteria and the close date (for a risk that stays for a long time, a review date); you cannot carry forward something the next phase has to validate | **The decision maker accepts each risk in writing, one by one** |
| High | Not recommended for MP; first bring it down to medium or low | If the decision maker does not follow the recommendation, they write down the reason and sign |

- There is only one decision maker. In hardware it is often the customer. See "Conditional exit" in [How to set up stage gates](../explanation/stage-gates.md#4-conditional-exit). **The PM (project manager) writes the recommendation. The PM cannot accept the risk for the decision maker.**
- **Write down every open class B or C issue one by one, however low its residual risk is**: temporary action, owner, planned close date and closure criteria. Put them in section 4 of the template. The decision maker accepts them in writing. See "Carry it through the gate" in [Run a MIL meeting](run-mil.md).
- An acceptance has an end date. If the risk is not closed by then, decide again. It is not extended automatically.

## Example conclusion (ready for MP with conditions)

Falcon line (a fictional project), end of week 5 of the ramp-up, before full output:

> **Conclusion: ready for MP with conditions.** We recommend running at the full output of 600 UPH from week 6, with 1 condition; see the table below.
>
> **Basis**: over the last 7 days, UPH 610 (target 600), yield 99.2% (target 99.0%), OEE 86% (target 85%). Source: MES export, as of 20:00 on Sunday of week 5. All class A issues in the MIL are closed; for the open class B and C issues, see section 4. 3 residual risks: 0 high, 1 medium, 2 low.
>
> | # | Residual risk | Temporary action (in place) | Closure criteria | Owner | Close date | If not closed by then |
> |---|---|---|---|---|---|---|
> | 1 | Only one person can tune the vision program (6, medium) | The vision engineer stays on site; the restore steps are written as an SOP | The second person has handled it on their own twice while the on-site team watched | Vision engineer | Thursday of week 6 | The on-site stay is extended, and the decision maker decides again |
>
> **Risk acceptance**: I understand risk 1 and agree to go to full output with the actions above. Valid until Thursday of week 6.
>
> Decision maker: Customer A's product owner (signature)  Date: Sunday of week 5

OEE = overall equipment effectiveness. MES = manufacturing execution system.

A software release does not need a separate report. Use the "Open issues and risk acceptance" table in the [release readiness checklist](../../software/reference/release-readiness.md).

!!! note "What has a source, and what is this handbook's advice"
    - With a source: 5 levels by 5 levels, the low, moderate and high groups, adapting the criteria, and scores being ranks only. See the footnote.
    - This handbook's advice: what each score from 1 to 5 means, the lines at 15 and 4, counting only actions already in place for the residual risk, and who signs. That guide reads the level from a colored matrix and does not multiply; multiplying is this handbook's simplification.
    - The scores and metrics in the examples are fictional.

## Check yourself

1. The trial run has just ended, and you have to list the risks. Besides the open items in the MIL, where else do you look?
2. What levels are 2×5 and 4×4? Why can you not look only at the score?
3. Training the second person is planned for next week and has not happened yet. When you score the residual risk today, can you score it as if both people could do the job?
4. The highest residual risk is "medium". How do you write the conclusion? Who has to agree? What happens if the risk is not closed by the date?
5. One safety guard is not installed properly. Someone scores it 1×5 = 5 (medium) and suggests "ready for MP with conditions". Do you agree?

??? note "Answers"
    1. Open items from FAT/SAT, unstable trial-run numbers, single points of failure, key people, wear-part life, the supply chain, and high-priority PFMEA entries whose action is not in place.
    2. 10 is medium, 16 is high. The score only sorts the risks; discuss every risk with an impact of 5 on its own.
    3. No. Count only actions that are in place and have evidence.
    4. "Ready for MP with conditions", with temporary actions, owner, closing criteria and date. The decision maker accepts each one in writing. If it is still open on the date, decide again.
    5. No. When personal safety is involved, a score is not a reason to go ahead: fix it until it meets the requirement, and only then talk about MP.

## Next step

Today, copy the open items from the MIL and from FAT and SAT, score them with the site team and quality, and book a time for the decision maker to sign. Use the [mass-production risk report template](../reference/templates/risk-report.md).

[^rio]: US Department of Defense, [Risk, Issue, and Opportunity Management Guide (2023)](https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf): the risk matrix in figure 2-5, the 1–5 levels in tables 2-1 and 2-2 (stated to be ordinal), the "if–then" risk statement, and tailoring the criteria to the program.
