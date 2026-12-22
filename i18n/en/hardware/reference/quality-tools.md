---
source: hardware/reference/quality-tools.md
source_sha: e213928638f0
---

# Quality tools quick reference

The core documents of the APQP system, and the tools used most often to analyze problems on the line. One table to remember what question each one answers.

## The five APQP tools

| Tool | Question it answers | In one sentence |
|---|---|---|
| APQP (Advanced Product Quality Planning) | From kickoff to mass production, in what order is the quality work done? | The whole framework that ties the tools below together |
| FMEA (Failure Mode and Effects Analysis) | What could go wrong? How serious is it? How do we prevent and detect it? | DFMEA looks at the design, PFMEA at the process |
| Control Plan | For each key characteristic: how is it controlled, how is it measured, how often, and what do we do when it goes out of control? | Puts the PFMEA into practice |
| MSA (Measurement System Analysis) | Can we trust the numbers the gauge gives? | Usually GR&R (gauge repeatability & reproducibility) |
| SPC (Statistical Process Control) | Is the process stable? Is its capability good enough? | Control charts + Cpk |
| PPAP (Production Part Approval Process) | How do we prove to the customer that the mass-production process is ready? | Submit evidence by Level 1–5 |

The three work together: **PFMEA finds the risks → the Control Plan sets the control methods → the SOP (standard operating procedure) tells the operator what to do**. If you change one, change the other two as well.

## How FMEA sets priorities

- Each failure mode gets three scores: **S** severity, **O** occurrence, **D** detection (1–10).
- The old way ranks by RPN (Risk Priority Number) = S × O × D. The problem: a safety issue with S = 9 may have a low RPN.
- AIAG-VDA FMEA (2019) uses **AP (Action Priority)** instead: look at S first, then O and D, and sort into three levels: high, medium, low.
- AP does not mean "high S always comes first": S = 9, O = 2, D = 2 is **low** in the AP table, and S = 4, O = 6, D = 6 is **medium**. Low O and D mean the current controls already have the risk in hand.
- This handbook ranks by AP. For any item with S of 9–10 (safety or regulations), even when its AP is low, check that the O and D scores rest on evidence (the current controls really work). Do not score them low on a hunch.
- "S of 9–10 always comes first, whatever the RPN" is the older practice. Some customers still use it; follow the customer's requirement.

## SPC and process capability

- On a control chart, first check whether the process is **stable** (any out-of-control points or trends). Only when it is stable do you calculate **capability** (Cpk). Cpk of an unstable process means nothing.
- Cpk uses within-subgroup variation (short term); Ppk uses total variation (long term). High Cpk and low Ppk → there is drift between subgroups (batches, shifts, changeovers).
- Common requirement: Cpk ≥ 1.33, key characteristics ≥ 1.67. See the [metrics quick reference](metrics.md).

## MSA

- GR&R < 10% is acceptable; 10–30% depends on the use and the cost; > 30% is not acceptable.
- If the gauge fails, all the SPC and Cpk that follow cannot be trusted. Fix the gauge first, then talk about the process.

## Acceptance sampling

- ANSI/ASQ Z1.4 (equivalent to the old MIL-STD-105E) gives the sample size and acceptance number from the lot size, inspection level and AQL (acceptance quality limit).
- **AQL does not guarantee the quality of a lot**: it controls the probability of acceptance. A lot with a defect rate above the AQL can still pass. For key materials, combine it with the supplier's process control and traceability on the line.

## Common tools for analyzing problems

| Tool | When to use it |
|---|---|
| Pareto chart | Many types of defects; find the few that make up most of them first |
| Fishbone diagram (Ishikawa) | List possible causes by 4M1E (man, machine, material, method, environment, plus measurement) |
| 5 Why | Follow the symptom down, level by level, to the system cause |
| Comparison (is / is not) | What is different between good and bad: shift, batch, machine, time |
| DOE (Design of Experiments) | Several factors may interact; find the key factors with as few experiments as possible |
| 8D | The full process for a customer complaint or a major problem; see [Write a FACA report](../../core/how-to/write-faca.md) |

## Check yourself

1. In a PFMEA, an item has S = 9, O = 2, D = 2. Which AP level is it, and what else do you need to check?
2. The SPC chart has no out-of-control points, but Cpk = 0.9. What does that tell you?
3. Can you trust a Cpk measured with a gauge whose GR&R is 35%?
