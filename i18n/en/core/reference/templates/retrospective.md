---
source: core/reference/templates/retrospective.md
source_sha: 7f165a0ee39f
---

# Project review report template

Write it when the project is done and the team is still together. **One page at most.** There is only one test: when the next project starts, will people read the document you changed?

## How to fill it in

1. **Look up the numbers before the meeting**, and write the source of each one. Do not rely on memory in the meeting.
2. **The root cause says what the process was missing**, not who made the mistake. "The supplier was late" is only what you saw. Ask one more question: "Why did we not find out earlier?" Keep asking until you can name the document to change.
3. **"Next time" is one action + one person + a date.** "Communicate better" does not count.
4. **It is finished only when it is in a standard document**, such as a checklist, an SOP (standard operating procedure), a design standard or the quoting model. After the change, write the document name, the version and the item number, so that anyone can open it and find that sentence. If there is no document to change, write "none" and the reason.
5. Write 5 items at most (a rule of thumb): the most expensive ones, and the ones most likely to happen again. Every number in section 1 that missed its target needs an item in section 3 that explains it.
6. **Before you send it to the customer, save a separate version** without the cost and the internal owners.

## Blank table

```markdown
# <project name> Project Review Report

| Date | | Led by | | Attendees | |
|---|---|---|---|---|---|

Conclusion in one sentence:

## 1. Goal vs Actual
| Item | Goal | Actual | Data source |
|---|---|---|---|
| Key milestones | | | |
| Quality / performance | | | |
| Cost | | | |
| Scope (what was added or cut) | | | |

## 2. Keep (what went well)
| What we did | Evidence | Written into (document, version, item no.) |
|---|---|---|

## 3. Improve (what went badly, and what to do next time; copy this block for each item, 5 at most)
### 3.1 <the result, with a number>
- Root cause (what the process was missing):
- Next time:
- Owner, by which date:
- Written into (document, version, item no.):

Opened every document in sections 2 and 3 and checked it: who, date
```

## Completed example: the Falcon line { #example }

A fictional project; the people, document versions and item numbers are illustrative. The meeting was in week 23, and the check was on Friday of week 25. Dates are in project weeks, the same as in the [tutorial](../../../hardware/tutorial/index.md).

FAT / SAT = factory / site acceptance test. DR = design review. UPH = units per hour. OEE = overall equipment effectiveness. MES = manufacturing execution system. CR = change request. AOI = automated optical inspection. PM = project manager.

**Conclusion in one sentence**: all line metrics met their targets; FAT was 1 week late, and SAT caught up; full output came 1 week late, and the cost was 4% over.

**1. Goal vs actual**

| Item | Goal | Actual | Data source |
|---|---|---|---|
| FAT / SAT | Week 10 / 14 | Week 11 / 14 | Signed acceptance reports |
| Full output | Ramp-up week 4 (week 20) | Ramp-up week 5 (week 21) | Weekly ramp-up reports |
| UPH / yield / OEE | 600 / 99.0% / 85% | 610 / 99.2% / 86% | MES data, ramp-up week 5 |
| Cost | 100% | 104%: camera 1.5%, 2 extra weeks on site 2.5% | Final cost sheet from finance |
| Scope | The concept signed at the DR | 2 changes added: hole position on the mid-frame (CR-004) and the booster valve (CR-005), both paid by the customer | [Change log](change-request.md) |

**2. What went well: keep it**

| What we did | Evidence | Written into |
|---|---|---|
| Whenever we adjusted the AOI threshold, we also tested the known defective samples again | Overkill fell from 3% to 0.5%, and not one known defect escaped (see the build report for the number of samples) | *AOI Debug SOP*, Rev. B, step 6 |

**3. What went badly: what to do next time**

**3.1 FAT 1 week late: the lead time of the servo motors went from 4 to 6 weeks**

- Root cause: the DR checklist only asked whether the long-lead parts had been identified. It did not ask whether to order them before the DR, so the order was placed only after the DR was signed
- Next time: before the DR, write for each long-lead part its lead time, what happens if it is 2 weeks late, and whether to pre-order it
- Owner: Liu, purchasing, by Friday of week 24
- Written into: *DR Checklist*, Rev. D, item 31

**3.2 Air pressure was only 0.45 MPa (0.5 needed), and we found out only on site**

- Root cause: the site preparation checklist accepted "meets the requirement" as an answer from the customer. It did not ask for a number
- Next time: before shipping, get the customer's measured values for power, air, floor, network and cleanliness in writing. If one is missing, do not ship
- Owner: He, site manager, by Wednesday of week 24
- Written into: *Site Preparation Checklist*, Rev. C, item 5

**3.3 Full output 1 week late: the vibratory bowl feeder jammed 12 times per shift**

- Root cause: FAT ran for only 4 hours and looked only at the overall UPH. Nobody counted the jams separately
- Next time: add an 8-hour test with continuous material feed to FAT, and count the jams separately; more than 2 is a fail
- Owner: Li, mechanical team lead, by Friday of week 24
- Written into: *FAT Checklist*, Rev. E, item 18

**3.4 Cost 4% over: camera 1.5%, 2 extra weeks on site 2.5%**

- Root cause: of the 2 extra weeks, 1 came from the late full output (see 3.3). The other was spent watching the line after full output, and the quote did not include it. The quoting model also had no line for "inspection accuracy at the edge of its limit"
- Next time: add two lines to the quoting model: a separate upgrade budget for inspection items at the edge of the accuracy limit, and 1 week of watching the line after full output
- Owner: Zhao, commercial manager, by Wednesday of week 25
- Written into: *Quoting Model*, V8, the "Vision" and "On site" sheets

On Friday of week 25, the PM opened every document and checked: all 5 are updated and released.

## How this differs from the 5-line postmortem

| Document | When to write it | What it covers |
|---|---|---|
| 5-line postmortem (software), [FACA](faca.md) (failure analysis and corrective action; hardware) | **Once for each incident**, without waiting for close-out. For level 1 and level 2 software incidents, within 24 hours after service is restored | The cause and the actions for one incident |
| This report | **Once, at the end of the project** | Goals, actual results and improvements for the whole project. For an incident, write only one line with the conclusion and a link to the original report |

Software projects use the same report. Instead of "standard document", think of `AGENTS.md`, a CI (continuous integration) check or a decision record. Instead of "version", write the commit ID. See [Review](../../../software/tutorial/07-retro.md) on the software line. For how to write the 5 lines, see the completed example in [Handle a production incident](../../../software/how-to/handle-incident.md).

## Next step

Three days before the review meeting, look up the numbers for section 1 and write the source of each. Two weeks after it, open each document and check that the sentence is really there.
