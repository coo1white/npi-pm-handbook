---
source: core/reference/templates/risk-report.md
source_sha: b5d21e6481bf
description: "Mass-production risk report template in English: conclusion, current performance, risk register, open issues, spare parts and wear parts, risk acceptance."
---

# Mass-production risk report template

For how to score, how to conclude and completed examples, see [Write a mass-production risk report](../../how-to/mass-production-risk-report.md).

```markdown
# [Project name] Mass Production Risk Assessment

| Date | | Prepared by | | Rev. | A |
|---|---|---|---|---|---|

## 1. Conclusion
This gate: ☐ Start of production (compare with the week 1 target of the ramp-up plan)  ☐ Full output (compare with the contract targets)
☐ Ready for mass production (MP)  ☐ Ready for MP with conditions (see below)  ☐ Not recommended for MP

- Basis (one or two sentences; give the source and the time for every number):
- Residual risks: __ high, __ medium, __ low

Conditions (risks with a medium residual level, one per row; # is the number from section 3):

| # | Residual risk | Temporary action (in place) | Closure criteria | Owner | Close date | If not closed by then |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

## 2. Current Performance
Data source: ____  As of: ____
| Metric | Target of this gate | Last 7 days (if fewer, write how many) | Met? |
|---|---|---|---|
| UPH | | | |
| Yield | | | |
| OEE | | | |

Use the targets and the number of days agreed in advance for this gate. If none were agreed, use the last 7 days; if the line has run for less, write the actual days and units

## 3. Risk Register
| # | Risk (because … may happen … result …) | Source | Likelihood 1–5 | Impact 1–5 | Risk score | Level | Basis for the scores | Preventive action (in place / planned) | Contingency plan (in place / planned) | Residual: likelihood × impact | Residual level | Owner | Date |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | | | | | |

- Sources: open MIL items / open FAT/SAT items / unstable data / single point of failure / reliance on key people / wear parts / supply chain / high-AP PFMEA items with actions not in place
- Levels: high ≥ 15, medium 5–14, low ≤ 4 (if the customer has their own standard, use it)
- The residual score counts only actions that are in place and have evidence
- Sort by residual level, highest first

## 4. Open Issues (from the MIL, as of ____)
| MIL ID | Issue | Severity B/C (close class A first) | Temporary action | Owner | Planned close date | Closure criteria | Matching risk # |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## 5. Spare Parts and Wear Parts
| Part No. | Name | Life | Stock on site | Recommended stock |
|---|---|---|---|---|
| | | | | |

Recommended stock (a rule of thumb): the quantity used up while you wait for a new delivery, rounded up, plus 1. For a part that stops the line when it fails, keep at least 1 even if it is rarely used

## 6. Risk Acceptance and Sign-off
To be filled in by the decision maker (one person):
☐ I agree to proceed according to the conclusion in section 1  ☐ I do not agree; reason: ____
Risks accepted in writing (numbers from section 3): ____  Valid until: ____ (if the dates differ, write one for each risk)
Open issues accepted in writing (MIL IDs from section 4): ____  Valid until: ____

| Role | Name | Date |
|---|---|---|
| Prepared by (PM) | | |
| Reviewed by (quality / site) | | |
| Decision maker | | |
```

MIL = master issue list. FAT / SAT = factory / site acceptance test. UPH = units per hour. OEE = overall equipment effectiveness. PM = project manager.
