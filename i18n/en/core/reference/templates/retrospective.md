---
source: core/reference/templates/retrospective.md
source_sha: 60b11f0be4ec
---

# Project review report template

Write it when the project is done and the team is still together. **Keep it to one page.** There is only one test: when the next project starts, will people read the document you changed?

DR = design review. FAT / SAT = factory / site acceptance test. SOP = standard operating procedure.

## How to fill it in

1. **Look up the numbers before the meeting**, and give the source of each one. Do not work from memory in the meeting.
2. **The root cause says what the process was missing**, not who was wrong. "The supplier was late" is a symptom. "Nobody asked whether to order in advance" is something you can fix.
3. **"What to do next time" is one action + one person + a date.** "Improve communication" does not count.
4. **It is finished only when it is in a standard document**, such as a checklist, an SOP, a design standard or the quotation model. After the change, write the file name and the version. If there is no document to change, write "none" and the reason.
5. Write 5 points at most: the most expensive ones, and the ones most likely to happen again. The points that explain an overrun or a delay must add up to the whole of it.

## Blank form

```markdown
# <Project> Review    Date:       Led by:       Present:
Conclusion in one sentence:

## 1. Target and actual
| Item | Target | Actual | Source |
|---|---|---|---|
| Key milestones | | | |
| Quality / performance | | | |
| Cost | | | |
| Scope (what was added or cut) | | | |

## 2. What went well and should stay
| What we did | Evidence | Which standard document it went into, version |
|---|---|---|

## 3. What went wrong, and what to change
| Result | Root cause (what the process was missing) | What to do next time | Who, by when | Which standard document it went into, version |
|---|---|---|---|---|

All documents in sections 2 and 3 checked: by whom, on which day
```

## Completed example: Falcon line { #example }

A fictional project. The people and the document versions are illustrative. The meeting is in week 23, and the check is on Friday of week 25. Weeks are project weeks, as in the [tutorial](../../../hardware/tutorial/index.md).

**Conclusion in one sentence**: all metrics met their targets; FAT and full output were each 1 week late, SAT was on time, and the cost was 4% over.

**1. Target and actual**

| Item | Target | Actual | Source |
|---|---|---|---|
| FAT / SAT | Week 10 / 14 | Week 11 / 14 | Signed acceptance reports |
| Full output | Week 4 of the ramp-up | Week 5 of the ramp-up | Ramp-up weekly reports |
| UPH (units per hour) / yield / OEE (overall equipment effectiveness) | 600 / 99.0% / 85% | 610 / 99.2% / 86% | MES (manufacturing execution system) data, week 5 of the ramp-up |
| Cost | 100% | 104%: camera 1.5%, 2 extra weeks on site 2.5% | Final cost report from finance |

**2. What went well and should stay**

| What we did | Evidence | Which standard document it went into |
|---|---|---|
| When we changed the AOI (automated optical inspection) threshold, we also tested the known defective samples again | False rejects fell from 3% to 0.5%, and no known defect escaped | AOI Tuning SOP, Rev. B |

**3. What went wrong, and what to change**

| Result | Root cause | What to do next time | Who, by when | Which standard document it went into |
|---|---|---|---|---|
| FAT 1 week late: the lead time of the servo motors went from 4 to 6 weeks | The DR checklist only asked whether long-lead items were identified, not whether to order them in advance | Assess each item before the DR, and write down whether to place an advance order | Liu, purchasing, Friday of week 24 | DR Checklist, Rev. D |
| The air pressure did not match, and we found out only on site | The customer answered "it complies", and we took that as confirmation | Before shipping, get the measured values for power, air, grounding, network and cleanliness from the customer in writing | He, site manager, Wednesday of week 24 | Site Readiness List, Rev. C |
| Full output 1 week late: the vibratory bowl feeder jammed. This is the first extra week on site | FAT had no long feeding test | Add an 8-hour continuous feeding test to FAT | Li, mechanical lead, Friday of week 24 | FAT Checklist, Rev. E |
| We watched the line for 1 more week after full output. This is the second extra week on site | The quotation covered the site only until full output | Quote the days after full output separately; if the customer does not want them, write that they are not included | Zhao, sales, Wednesday of week 25 | Quotation Model, V8 |
| The camera upgrade was not in the quotation | The inspection was at the limit of its accuracy, and the quotation had no reserve | Quote a separate upgrade budget for this kind of inspection | Zhao, sales, Wednesday of week 25 | Quotation Model, V8 |

On Friday of week 25 the PM (project manager) opened every document: all 5 are updated and released.

## How it differs from the 5-line postmortem

| | When to write it | What to write |
|---|---|---|
| 5-line postmortem (software), [FACA report](faca.md) (failure analysis and corrective action, hardware) | **Once per incident**, without waiting for the end of the project | The cause and the actions for one thing |
| This report | **Once, at the end of the project** | Targets, results and improvements for the whole project. For an incident, write one line with the conclusion and a link to its report |

Software projects use this form too. The "standard document" is then `AGENTS.md`, a CI (continuous integration) check or the decision log, and the version is the commit ID. See the [software review](../../../software/tutorial/07-retro.md).

In the version for the customer, take out the cost and who does what inside your team.
