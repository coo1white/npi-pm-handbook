---
source: core/reference/templates/risk-report.md
source_sha: 5efb5f7d924b
---

# Mass-production risk report template

For how to score, how to conclude and completed examples, see [Write a mass-production risk report](../../how-to/mass-production-risk-report.md).

```markdown
# <project name> Mass Production Risk Assessment

| Date | | Prepared by | | Rev. | A |
|---|---|---|---|---|---|

## 1. Conclusion
☐ Ready for mass production (MP)  ☐ Ready for MP with conditions (see below)  ☐ Not recommended for MP

Basis (one or two sentences; give the source and the time for every number):
Residual risks: __ high, __ medium, __ low

Conditions (risks with a medium residual level, one per row):
| # | Residual risk | Temporary action (in place) | Closure criteria | Owner | Close date | If not closed by then |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

## 2. Current Performance
Data source: ____  As of: ____
| Metric | Target | Last 7 days | Met? |
|---|---|---|---|
| UPH | | | |
| Yield | | | |
| OEE | | | |

## 3. Risk Register
| # | Risk (because … may happen … result …) | Source | Likelihood 1–5 | Impact 1–5 | Risk score | Level | Basis for the scores | Preventive action (in place / planned) | Contingency plan (in place / planned) | Residual: likelihood × impact | Residual level | Owner | Date |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | | | | | |

Sources: open MIL items / open FAT/SAT items / unstable data / single point of failure / reliance on key people / wear parts / supply chain / high-AP PFMEA items with actions not in place
Levels: high ≥ 15, medium 5–14, low ≤ 4 (if the customer has their own standard, use it)
The residual score counts only actions that are in place and have evidence
Sort by residual level, highest first

## 4. Open Issues (from the MIL, as of ____)
| MIL ID | Issue | Severity A/B/C | Temporary action | Owner | Planned close date | Matching risk # |
|---|---|---|---|---|---|---|
| | | | | | | |

## 5. Spare Parts and Wear Parts
| Part No. | Name | Life | Stock on site | Recommended stock |
|---|---|---|---|---|
| | | | | |

## 6. Risk Acceptance and Sign-off
To be filled in by the decision maker (one person):
☐ I agree to proceed according to the conclusion in section 1  ☐ I do not agree; reason: ____
Risks accepted in writing (numbers from section 3): ____  Valid until: ____

| Role | Name | Date |
|---|---|---|
| Prepared by (PM) | | |
| Reviewed by (quality / site) | | |
| Decision maker | | |
```

MIL = master issue list. FAT / SAT = factory / site acceptance test. UPH = units per hour. OEE = overall equipment effectiveness. PM = project manager.
