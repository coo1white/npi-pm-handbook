---
source: core/how-to/mass-production-risk-report.md
source_sha: 706152caed67
---

# Write a mass-production risk report

**Result**: before MP (mass production), the customer and management clearly understand **what risks remain, how big they are, how to prevent them, and what to do if one happens**.

## Steps

1. **List the risks.** Look in these sources: open items in the MIL (master issue list), open items from FAT/SAT (factory / site acceptance test), unstable metrics in trial-run data, single points of failure, reliance on key people, wear-part life, and the supply chain.
2. **Assess.** Score each risk for **likelihood** and **impact** (1–5 each). Multiply them to get the risk score. You can also use the RPN (risk priority number) from FMEA (failure mode and effects analysis): severity × occurrence × detection.
3. **Set actions.** Every high risk must have a preventive action + a contingency plan.
4. **Set an owner and a follow-up date.**
5. **Conclusion.** Give a clear recommendation: ready for MP / ready for MP with conditions (list them) / not recommended for MP.

## Risk matrix

| Likelihood \ Impact | 1 Minor | 3 Moderate | 5 Severe |
|---|---|---|---|
| **5 Very likely** | Medium | High | High |
| **3 Possible** | Low | Medium | High |
| **1 Unlikely** | Low | Low | Medium |

## Example entries

| Risk | Likelihood | Impact | Level | Prevention | Contingency | Owner |
|---|---|---|---|---|---|---|
| AOI camera is a single point of failure and stops the whole line | 2 | 5 | Medium | Check the camera status every day; keep one spare camera on site | Swap in the spare within 30 minutes; switch to the manual visual inspection SOP | Vision engineer |
| Screwdriver bit life is unstable; torque NG rises | 3 | 3 | Medium | Bit-life counter forces a change at 20,000 cycles | Real-time torque-curve check rejects bad units automatically | Field engineer |
| Only one engineer can tune the vision program | 4 | 4 | High | Train and test a second person this month | Remote support channel | PM |

AOI = automated optical inspection. NG = no good (a failed unit).

For the template, see the [mass-production risk report template](../reference/templates/risk-report.md).

## Check yourself

1. Where do you look for mass-production risks? Name at least five sources.
2. Which three scores are multiplied to get the RPN in FMEA?
3. What are the three possible conclusions of a risk report?
