---
source: hardware/reference/quality-tools.md
source_sha: de7c14239dd9
description: "Quick reference for APQP, FMEA, MSA, SPC and PPAP, process capability, acceptance sampling and problem-analysis tools, with worked examples."
---

# Quality tools quick reference

The core quality tools of the automotive industry (3C (consumer electronics) customers often cite them too), and the tools used most often to analyze problems on the line. The table shows which question each one answers. If you only need the acceptance limits, the tables in each section are enough. The three worked examples are for people using these tools for the first time; you can skip them.

## The quality core tools (often called the "five core tools") { #core-tools }

The "five core tools" are APQP, FMEA, MSA, SPC and PPAP. The control plan used to be part of the APQP manual. Since 2024 it is a separate manual, and AIAG (Automotive Industry Action Group) now lists six[^core]. That is why the table has six rows.

| Tool | Question it answers | In one sentence |
|---|---|---|
| APQP (Advanced Product Quality Planning) | From kickoff to improvement after mass production starts, in what order is the quality work done? | The whole framework that ties the tools below together |
| FMEA (Failure Mode and Effects Analysis) | What could go wrong? How serious is it? How do we prevent and detect it? | DFMEA (design FMEA) looks at the design, PFMEA (process FMEA) at the process |
| [Control Plan](../../core/reference/glossary.md#control_plan) | For each product and process characteristic we must control: how is it controlled, how is it measured, how often, and what do we do when it goes out of control? | Puts the PFMEA into practice. [Special characteristics](../../core/reference/glossary.md#special_characteristic) are marked and get more control |
| MSA (Measurement System Analysis) | Can we trust the numbers the gauge gives? | Usually GR&R (gage repeatability and reproducibility) |
| SPC (Statistical Process Control) | Is the process stable? Is its capability good enough? | Control charts + process capability indices (Cpk / Ppk: how well the process stays inside the specification limits; higher is better) |
| PPAP (Production Part Approval Process) | How do we prove to the customer that the mass-production process is ready? | Submit evidence for the level the customer asks for (Level 1–5). For what each level includes, see the [table below](#ppap-levels) |

Three of these documents work together: **PFMEA finds the risks → the Control Plan sets the control methods → the SOP (standard operating procedure) tells the operator what to do**. If you change one, check the other two, and change them together where needed.

You do not write a Control Plan only once. Common practice is to update it with each phase: **prototype → pre-launch → production**. Each version has its own checks and frequency. Early in mass production, customers often ask for a period of tighter control ([Safe Launch](../../core/reference/glossary.md#safe_launch)): more measurements and more inspection. Before it starts, write down which data you will look at, and after how many days or parts without a problem you can stop. Otherwise the tighter control tends to go on forever.[^cp]

### What to submit at each PPAP level {#ppap-levels}

The default is Level 3, unless the customer asks for something else.[^ppap]

| Level | What the customer gets |
|---|---|
| Level 1 | Only the PSW (Part Submission Warrant); for appearance parts, often an appearance approval report as well |
| Level 2 | PSW, sample parts, some of the supporting data |
| Level 3 | PSW, sample parts, complete supporting data |
| Level 4 | PSW and other items the customer names |
| Level 5 | The same as Level 3 (PSW, sample parts, complete supporting data), but kept ready at the supplier's factory, where the customer comes to review them |

**The level decides how much the customer sees, not how much work you do.** Even at Level 1, you generally still finish and keep the FMEA, the Control Plan and the measurement data, because the customer may ask for them at any time. For exactly what to keep, see the customer's PPAP requirements.

### What to do when capability is below target before you submit

Common practice is to report it as it is, not to make the numbers fit[^ppap-sup]:

1. **Tell the customer before you submit.** Do not let them find it in the report.
2. **Report the actual number**, with the raw data. If you corrected any reading, state who checked the correction. If a correction turns a fail into a pass, ask the customer to confirm it in writing.
3. **Contain it first**: inspect this dimension 100%, or block it with mistake-proofing, and write that into a temporary Control Plan.
4. **Give an improvement plan**: cause, action, owner, and the day you will take new samples and calculate again.
5. **Let the customer decide**: full approval, interim approval with a limit on time and quantity (some customers never give it), or reject and resubmit. Until the customer approves, do not ship as mass production. If a dimension related to safety or regulations is below target, it cannot be released with conditions.

## How FMEA sets priorities

- Each failure mode gets three scores: **S** severity, **O** occurrence, **D** detection. All go from 1 to 10, and **higher is worse**. D is the easiest to get backward: 10 means you can hardly detect it, 1 means you will almost certainly detect it.
- The old way ranks by RPN (Risk Priority Number) = S × O × D. The problem: the three numbers count equally, so RPN hides what is serious. 8×6×2 and 4×4×6 both give 96, but look them up under AP (next point): the first is **high**, the second **low**.
- AIAG-VDA FMEA (the 2019 edition from AIAG and VDA, the US and German automotive industry groups) uses **AP (Action Priority)** instead: look at S first, then O and D. You look the three scores up in the AP table (not on this page; the source is in the footnote); you do not multiply them. The result is high, medium or low. What each level asks for[^ap]:
    - **High**: you must define an action, or write down why the current controls are enough.
    - **Medium**: you should define an action, or write down why the current controls are enough. "Medium" does not mean you can ignore it.
    - **Low**: you may define an action; it is not required.
    - If the customer has its own rules, follow those.
- AP does not mean "high S always comes first": S = 9, O = 2, D = 2 is **low** in the AP table, and S = 4, O = 6, D = 6 is **medium**. Low O and D mean the team believes the current controls are enough. That belief needs evidence; see the next point.
- This handbook ranks by AP. For any item with S of 9–10 (safety or regulations), even when its AP is low, check that the O and D scores rest on evidence (the current controls really work). Do not give low scores based only on a feeling.
- "S of 9–10 always comes first, whatever the RPN" is the older practice. Some customers still use it; follow the customer's requirement.

## SPC and process capability (Cp, Cpk) {#spc-and-process-capability}

- On a control chart, first check whether the process is **stable** (any out-of-control points or trends). Only when it is stable do you calculate **capability** (Cpk). Cpk of an unstable process means nothing. Look for the special cause first (something out of the ordinary, such as a wrong setting or a bad batch). If the customer needs to see the current state, report Ppk, not Cpk.[^dqs]
- **Control limits are not specification limits.** Control limits are calculated from process data and show whether the process has changed. Specification limits come from the drawing and show whether a single part is good. A point on an averages chart is the mean of a subgroup (a few parts measured together at one time), so do not compare it with the specification limits.[^limits]
- Control limits are usually center line ± 3σ (σ, sigma, is the standard deviation: how widely the values spread). This σ belongs to the statistic on the chart, not to single parts: with 5 parts per subgroup, the σ of the mean is about the single-part σ ÷ √5.[^limits] Do not narrow the limits by hand to get an earlier alarm. Recalculate them only from new, stable data.
- **Agree on the out-of-control rules before you look at the chart.** Sources differ: for points in a row on one side of the center line, some use 7, some 8, some 9. The more rules you add, the more false alarms you get. Choose the rules with the customer and write them into the Control Plan.[^rules]
- **Do not delete an outlier because it looks bad.** Look for the cause first: if you still have the part, measure it again, then check the measurement record, the machine and the material. Only when you have proved a measuring or recording mistake may you correct it, and you must state which number you changed and why. If you cannot find a cause, treat it as real variation and keep it in the data. Measuring a few more parts to replace it, or measuring several times and choosing the best-looking set, is the same as deleting data. For the full conditions, see [How to hand over data honestly](../../core/how-to/write-faca.md#honest-data).
- Common requirement (rule of thumb): Cpk ≥ 1.33, special characteristics ≥ 1.67. Where 1.67 applies differs by customer[^cap], so follow what the customer has written. See the [metrics quick reference](metrics.md).

**The name Cpk is the same, but the old and new manuals calculate it differently.** Within-subgroup variation looks only at the differences between the few parts in one subgroup. Total variation puts all parts together, so it includes the differences between batches and shifts.

| Index | Old: AIAG 2nd edition (2005) | New: AIAG-VDA (2026)[^spc] |
|---|---|---|
| Cpk (process capability index) | Within-subgroup variation (short term) | Total variation; only when the process is stable |
| Ppk (process performance index) | Total variation (long term) | Total variation; when the process is unstable or not yet verified |
| Cwk | This name does not exist | Within-subgroup variation, the same as the old Cpk. For internal analysis only, not for reporting |

- **Wherever this handbook and the question bank do not say which one, Cpk follows the old manual (within-subgroup variation).** The customer decides when to switch. If the customer names the new manual, use the new one.
- The "New" column comes from the public review draft. A published review of the final edition says the same[^spc-qd]. The final edition is a paid document; the edition your customer holds decides.
- Do not write only "Cpk 1.45" in a report. State **which edition, which variation, and how many parts**.
- If the within-subgroup index is clearly high and the total-variation index is low → there is drift between subgroups. Check batches, shifts and changeovers.

### Worked example: one set of data, two conclusions { #cpk-example }

A screw-fastening station, torque specification 0.60 ± 0.06 N·m (0.54–0.66). Each time a new box of screws is opened, 5 parts in a row are measured (example data, not from the Falcon line):

| Screws | Torque of the 5 parts (N·m) | Mean | Range |
|---|---|---|---|
| Box 1 | 0.584, 0.612, 0.608, 0.605, 0.609 | 0.6036 | 0.028 |
| Box 2 | 0.600, 0.612, 0.643, 0.615, 0.600 | 0.6140 | 0.043 |
| Box 3 | 0.602, 0.575, 0.590, 0.606, 0.597 | 0.5940 | 0.031 |
| Box 4 | 0.587, 0.588, 0.581, 0.592, 0.578 | 0.5852 | 0.014 |
| Box 5 | 0.589, 0.621, 0.628, 0.616, 0.612 | 0.6132 | 0.039 |

1. The overall mean is 0.602, closer to the upper limit: 0.66 − 0.602 = 0.058.
2. Within-subgroup σ = mean range ÷ d₂ = 0.031 ÷ 2.326 = 0.0133 (d₂ = 2.326 for 5 parts per subgroup). Index = 0.058 ÷ (3 × 0.0133) = **1.45**.
3. Total σ = the standard deviation of all 25 parts together = 0.0164. Index = 0.058 ÷ (3 × 0.0164) = **1.18**.

If the requirement is 1.33, the old manual gives Cpk 1.45, which passes. The new method gives 1.18, which fails. The gap comes from the differences between boxes: the mean of box 4 is 0.585, and that of box 2 is 0.614. The next step is to check the screw batches. Leave the screwdriver alone for now.

Note that the control chart alone gives no alarm: the control limits for the means are 0.602 ± 0.577 × 0.031, or 0.584–0.620, and all five subgroups are inside.

25 parts are only enough to show the method. For an initial process study, the new manual asks for at least 25 subgroups and 125 parts in total.[^spc-qd]

## MSA and GR&R {#msa}

To know whether you can trust the numbers from a gauge, look at GR&R first: how large is the measurement error? **When you report it, state what it is a share of.** For the same gauge, a different formula gives a different result. The limits are rules of thumb; the customer's requirement decides[^grr]:

| What you look at | When you use it | Formula | Acceptable | Not acceptable |
|---|---|---|---|---|
| Share of the tolerance (%Tolerance) | To judge whether parts are good | 6 × measurement σ ÷ width of the tolerance band | < 10% | > 30% |
| Share of the total variation (%Study Variation) | To watch process variation: SPC, Cpk | Measurement σ ÷ total σ | < 10% | > 30% |
| Share of the variance (%Contribution) | Some software reports this one | Share of the total variation, squared | < 1% | > 9% |
| ndc (number of distinct categories) | To see how many groups the gauge can sort the product into | 1.41 × part σ ÷ measurement σ, decimals dropped | ≥ 5 | < 5 |

Measurement σ is the standard deviation that comes from the gauge and the people. Total σ also includes the real differences between parts. Between the two limits, the use and the cost decide.

- **Do not read %Contribution as a share of the tolerance**: 9% of the variance is 30% of the total variation. It is not "below 10%, so it passes".
- **The parts must cover the real variation of mass production.** If you pick only good parts, or parts from only one shift, they are too much alike. The share of the total variation then comes out too high and ndc too low, and the gauge may not be to blame. Measure in random order, and do not let people see the earlier result.
- **An automatic machine has no "operator"**: use fixtures, cavities or machines in place of people, and load the part again before each measurement. With only one machine and one cavity, report repeatability only, and say so.
- A judgment that is only OK / NG, with no reading (such as the final judgment of an AOI), cannot go through GR&R. Use attribute agreement analysis instead; see the [worked example](worked-examples.md#aoi-agreement).
- If the gauge fails, do not draw conclusions from the SPC and Cpk results that follow. Fix the gauge first, then talk about the process. Random error in the readings adds to the variation, so Cpk usually comes out **too low**: with a centered process, a true Cpk of 1.33 and a gauge at 35% of the tolerance, you measure about 1.21.
- **Passing GR&R does not mean the gauge reads correctly.** GR&R only shows how much the readings scatter. It cannot show that all of them are too high or too low; that takes calibration. When all the readings are shifted, Cpk may come out too low or too high. Too high is the dangerous case, because defective parts get released. See [below](#bias).

### Worked example: good enough to judge parts, not good enough for SPC { #grr-example }

An AOI (automated optical inspection) station measures the glue bead width, specification 0.30 ± 0.05 mm, so the tolerance band is 0.10 mm wide. (The numbers are fictional. This is the same gauge as in the [metrics quick reference](metrics.md).)

| Item | How to work it out | Result |
|---|---|---|
| Repeatability | σ when one person measures again and again on one machine | 0.00125 mm |
| Reproducibility | σ from changing the person or the machine | 0.00100 mm |
| Measurement σ | √(0.00125² + 0.00100²) | 0.0016 mm |
| Total σ | All the variation you measured | 0.0050 mm |
| Share of the tolerance | 6 × 0.0016 ÷ 0.10 | 9.6% |
| Share of the total variation | 0.0016 ÷ 0.0050 | 32% |
| Share of the variance | 0.32² | 10.2% |
| ndc | Part σ = √(0.0050² − 0.0016²) ≈ 0.0047; 1.41 × 0.0047 ÷ 0.0016 ≈ 4.1 | 4 |

Conclusion: at 9.6% of the tolerance, you can use it to judge pass / fail. At 32% of the total variation, with an ndc of only 4, do not use it for SPC or Cpk as it is. Repeatability is larger than reproducibility, so improve the single machine first (lighting, focus, clamping), then look at changing people and machines.

### GR&R passed, but three things are still unchecked { #bias }

GR&R only shows **how much the readings scatter when you measure again, or when someone else measures**. It cannot show that all of them are off in one direction. A measurement system needs five checks[^five]:

| What to check | The question it answers | How to check |
|---|---|---|
| Repeatability | One person measures again and again: how much do the readings scatter? | GR&R |
| Reproducibility | Another person or another machine: how big is the difference? | GR&R |
| Bias | How far is the average from the true value? | Measure a reference part with a known true value about 10 times (a rule of thumb) and take the average. This is mainly what calibration checks |
| Linearity | Is the bias the same for small and large sizes? | Take 5 or more reference parts from small to large that cover the range you measure, measure each more than once, and compare the bias |
| Stability | Do the readings drift over the weeks? | Measure the same set of reference parts (two or more) every day for about a month, and plot them over time |

Example: an AOI station measures the glue bead width, specification 0.30 ± 0.05 mm. GR&R is 9.6% of the tolerance, so it passes. A reference part with a true value of 0.300 mm is measured 10 times. The average is 0.312 mm, so the bias is +0.012 mm. A good part of 0.345 mm reads 0.357 and is rejected: **overkill**. A defective part of 0.242 mm reads 0.254 and is accepted: **an escape**. (The numbers are fictional.)

- If every size is off by +0.012, one calibration offset fixes it. If small sizes are off by less and large sizes by more, a fixed offset is not enough: calibrate again over the whole range.
- After you move a machine, change a lens or a light, or change the algorithm, check the bias first and then run GR&R.

### A gauge fails calibration: what about parts already released? {#out-of-calibration}

A good replacement gauge only protects the parts from now on. You must also trace the parts that were judged with the old one. Common practice:

1. **Stop using it**: label the gauge and put it aside. Do not adjust it yet. Record how far off it is and in which direction. Once you adjust it, the evidence is gone.
2. **Set the range**: if you do not know when it started to drift, count from **the last day it was proven good**. If a routine check in between proves it was still right on some day, you can count from that day.
3. **Check the impact**: compare the error with the specification. Example: the lower torque limit is 1.00 N·m and the gauge reads 8% high. A reading of 1.00 is really 1.00 ÷ 1.08 ≈ 0.93 N·m. So every part that was judged OK with a reading from 1.00 to 1.08 is suspect. If the error can only turn good parts into rejects, nothing got out, but recover the parts that were wrongly rejected. If the specification has both an upper and a lower limit, check both ends.
4. **Act by location**: hold the parts in the factory and in transit first, and measure them again with a good gauge. For parts already with the customer, follow [Handle an abnormality on the line](../how-to/handle-line-abnormality.md) and **tell the customer within 30 minutes**: quantity, batch numbers, what you see, and the time of your next update. Do not wait for the new measurements.
5. **Keep records and prevent it from coming back**: write down the range you traced and why. Find out why the gauge drifted, then decide whether to calibrate more often or add a check every shift.

So the more often you check, the fewer parts you have to trace when something goes wrong. With a check every shift, you trace one shift at most. With only one calibration a year, you may have to trace a whole year.

## First articles and samples: words that are easy to mix up { #first-article-samples }

**"First article" is used in two ways.** When a customer asks for an FAI (First Article Inspection) report, first ask which kind they mean, in what format, and how many parts:

- **Aerospace FAI (to AS9102)**: on the first production run, every requirement of the drawing and specification is checked, one by one, on set forms. Later, when the design, process, source, tooling or location changes, or after a two-year stop in production, the affected part is done again[^fai].
- **First article on an electronics assembly line**: for a new product, a new revision or a process change, you measure item by item. Many factories also do it at every changeover, to look for wrong parts, missing parts, reversed polarity and a few key dimensions[^first-board]. A pass only means that this one setup is right. Whether a dimension drifts later is a job for patrol inspection and SPC.

**There are four kinds of samples**, and they cannot replace each other:

| Sample | What it is | What it is for | Common mistake |
|---|---|---|---|
| Golden sample | A real part that both sides have signed as good | To confirm that the inspection program and fixture pass a good part; to compare a new line with the old one | Calibrating a gauge with it |
| Limit sample (also called a boundary sample) | A real part that marks the boundary, mostly for appearance[^limit]. Usually it is one that is only just acceptable (OK limit); some factories also seal one that is only just not acceptable (NG limit) | To judge the boundary: anything worse than the OK limit is rejected | The label does not say which one it is, so it is judged the wrong way round; or it is taken as a standard good part to copy |
| Known defective part | A real part for each type of defect | To confirm that the inspection catches it, and to work out the escape rate | Choosing only obvious defects, so you never learn that borderline ones escape |
| Calibration standard (gauge block, ring gauge and so on) | Has a calibrated value with an uncertainty, and can be traced to a higher standard[^trace] | To calibrate gauges and check how far off the readings are | Using a product part that has no calibrated value (a golden sample, for example) instead |

Golden samples and limit samples fade and wear. Write the approver, the date, the expiry date and the drawing revision on the label. Check them again when they expire, and sign new ones when the drawing changes.

## Acceptance sampling

- ANSI/ASQ Z1.4 gives the sample size and acceptance number from the lot size, inspection level (how large the sample is for a given lot size) and AQL (acceptance quality limit). Its basic tables come from the US military standard MIL-STD-105E (withdrawn in 1995), but the switching rules and some other parts have changed, so **do not cite the two as the same standard**.[^z14]
- It is made for **a series of lots that keep coming**, and you must use it together with the switching rules: when incoming quality gets worse, change to tightened inspection. If you only look up one table and never switch, you are using half of it.
- **AQL does not guarantee the quality of a lot**: it controls the probability of acceptance. A lot with a defect rate above the AQL can still pass. For key materials, combine it with the supplier's process control and traceability on the line.

### Worked example: about 3 times the AQL, and more than half the lots still pass { #aql-example }

A lot of 2,000 parts, general inspection level II, AQL 0.65%, normal inspection. From the table: sample 125 parts; accept with ≤ 2 defective parts, reject with ≥ 3.[^z14]

| Actual defect rate in the lot | Defective parts in the lot | Probability of acceptance |
|---|---|---|
| 0.65% (equal to the AQL) | 13 | 96% |
| 1% | 20 | 87% |
| 2% | 40 | **54%** |
| 3% | 60 | 26% |
| 5% | 100 | 4% |

- Method: take 125 parts out of 2,000 without putting them back, and add up the probabilities of finding 0, 1 and 2 defective parts (hypergeometric distribution).
- More than half the lots with a 2% defect rate pass. When such a lot passes, the sample has found 2 defective parts at most, so at least 38 go to the line.
- So "passed sampling inspection" only means there was not enough reason to reject the lot. Do not write "the defect rate of this lot is ≤ 0.65%".

## Common tools for analyzing problems

| Tool | When to use it |
|---|---|
| Pareto chart | Many types of defects; find the few that make up most of them first |
| Fishbone diagram (Ishikawa) | List possible causes by 5M1E (people, machine, material, method, measurement, environment); when measurement is not listed separately, it is called 4M1E |
| 5 Whys | Follow the symptom down, level by level, to the system cause |
| Comparison (is / is not) | What is different between good and bad: shift, batch, machine, time |
| DOE (Design of Experiments) | Several factors may interact; find the key factors with fewer experiments; see the [2×2 example](worked-examples.md#doe-2x2) |
| 8D (Eight Disciplines) | The full process for a customer complaint or a major problem; see [Write a FACA report](../../core/how-to/write-faca.md) |

The Pareto chart and the fishbone diagram are also among the [seven basic quality tools](../../core/reference/glossary.md#seven_basic_quality_tools): classic lists include stratification, while newer lists usually have the flowchart in its place.[^seven]

### When not to use them { #when-not }

- **5 Whys: when several causes act together, do not use it alone.** It follows one line at a time, and a different group of people may reach a different answer.[^why] First list all possible causes with a fishbone diagram, then ask the questions for each line that has evidence. Every "why" needs data or a real part. If you stop at "the operator was careless", you have not finished.
- **Is / is not: when there is nothing "good" to compare with, do not use it.** If the yield of a new line has been 92% on every machine and every shift since day one, there is no difference to compare. Sort the defects with a Pareto chart instead. And if nobody checked the "is not" column on the line, and it was filled in from memory, you cannot trust the differences either.
- **DOE: three cases where you should wait.** The gauge has not passed GR&R; the process is still drifting; or the cause is already clear and one change can prove it. In the first two, you take noise for the effect of a factor[^doe]. In the third, you waste material and machine time. In the torque example above, comparing with another box of screws is enough.

## Check yourself

1. In a PFMEA, an item has S = 9, O = 2, D = 2. Which AP level is it, and what else do you need to check?
2. The SPC chart has no out-of-control points, but Cpk = 0.9. What does that tell you?
3. Can you trust a Cpk measured with a gauge whose GR&R is 35% of the total variation? If GR&R is only 8%, are the readings surely correct?
4. The lower torque limit is 2.00 N·m, and calibration shows that the gauge reads 5% high. Among the parts already judged OK, which are suspect? From which day do you trace?
5. There is one outlier in 32 readings for Cpk. When may you correct it?

[^core]: [AIAG: Quality Core Tools](https://www.aiag.org/expertise-areas/quality/quality-core-tools) lists APQP, CP, PPAP, FMEA, MSA and SPC.
[^ppap]: For what each level includes, see [Plex: guide to PPAP](https://plex.rockwellautomation.com/en-us/knowledge-articles/mes/guide-production-part-approval-process-ppap.html). This is a software company's explanation. The AIAG PPAP manual is a paid document, and we have not checked its text. For the appearance approval report, and for keeping the items you do not submit, see the [Prestolite supplier PPAP handbook](https://www.prestolite.com/wp-content/uploads/2024/01/Prestolite-Supplier-PPAP-Handbook-Rev-D.pdf); this is one customer's own rule.
[^ppap-sup]: For example, the [Littelfuse supplier PPAP manual](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf) (2021): when capability is below target, submit a corrective action plan and a revised Control Plan, usually with 100% inspection until the target is met; interim approval is limited by time or quantity. The Prestolite handbook above says it does not give interim approval. For other customers, follow their own manual.
[^cp]: For the three versions (prototype, pre-launch, production), and Safe Launch as part of the pre-launch and production plans, see [Quality Magazine: the AIAG Control Plan manual](https://qualitymag.com/articles/98156-the-aiag-control-plan-manual). Write the exit criteria first; 90 days with no problems at the customer is typical, see the [AIAG presentation](https://www.aiag.org/docs/default-source/quality-/new-aiag-apqp-cp-what-you-need-to-know-to-be-ready.pdf). Neither is the text of the manual itself.
[^ap]: For what the three levels ask for, and which level the scores on this page get, see [Relyence: FMEA Action Priority](https://relyence.com/help/user-guide/fmea-ap.html). This is a software company's explanation. The AIAG-VDA manual is a paid document, and we have not checked its text. This page uses four cells: S 9–10, O 2–3, D 2–4 is low; S 7–8, O 6–7, D 2–4 is high; S 4–6, O 6–7, D 5–6 is medium; S 4–6, O 4–5, D 5–6 is low.
[^dqs]: See [DQS: release of the AIAG-VDA SPC manual, 1st edition](https://www.dqsglobal.com/en/explore/blog/release-of-aiag-vda-spc-manual-1st-edition): Cp and Cpk are only for statistically stable processes; when the chart shows special causes, use Pp and Ppk. This is an article by a certification body, not the manual itself.
[^limits]: For not confusing the two kinds of limits, see section 7.5 of the review draft below. For σ being the standard deviation of the statistic on the chart, see the [NIST handbook, 6.3.2](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm). For dividing by √n for a mean, see [6.3.2.1](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm).
[^rules]: For 8 points, see the [NIST handbook, 6.3.2](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm): when the process has not changed, the 3σ rule alone gives a false alarm about once in 371 points, and with three more rules it is about once in 92. For 9 points, see the [Minitab help page](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/control-charts/supporting-topics/basics/using-tests-for-special-causes/). For 7 points, see section 7.5 of the review draft below. Viewed 2026-12-22.
[^cap]: Two public supplier manuals already differ. [One](https://vault.enerpac.com/m/1292da057532182f/original/Enerpac_Supplier_PPAP_Manual.pdf): 1.67 for safety characteristics and 1.33 for the rest, as Cpk or Ppk. [The other](https://www.prestolite.com/wp-content/uploads/2024/01/Prestolite-Supplier-PPAP-Handbook-Rev-D.pdf): 1.67 in the initial study before mass production, then Ppk ≥ 1.33 in production.
[^spc]: [AIAG-VDA SPC review draft](https://vda-qmc.de/wp-content/uploads/2026/01/AIAG-VDA-SPC-Yellow-Volume.pdf): section 7.2 (Cpk and Ppk use the same formula; the difference is whether the process is stable) and section 7.8.2.5 (Cwk, and the fact that AIAG's 2nd edition calls it Cpk). The manual came out in July 2026; see the [VDA press release](https://www.vda.de/en/press/press-releases/2026/230701_PM_International_cooperation_for_enhanced_quality_VDA_and_AIAG_publish_joint_standard).
[^spc-qd]: [Quality Digest: A Capability Index Has to Be Earned](https://www.qualitydigest.com/inside/improvement-tools-article/capability-index-has-be-earned-121026.html), a review of the published AIAG-VDA manual: today's Cpk is like the Ppk of the 2nd edition plus "the process is stable"; the Cpk of the 2nd edition is now called Cwk and is only for diagnosis; an initial process study (Pp / Ppk) needs at least 25 subgroups and 125 parts.
[^five]: The NIST/SEMATECH handbook lists four: repeatability, reproducibility, stability and bias; see [2.4.1](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm). It treats linearity as one source of bias; see [2.4.5](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc45.htm). Here it has its own row. For the number of reference parts and how to measure them, see [2.4.5.2 on linearity](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc452.htm) and [2.4.5.3 on drift](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc453.htm).
[^grr]: For 10% / 30%, the 1% / 9% limits for %Contribution, and ndc ≥ 5, see [Minitab: Is my measurement system acceptable?](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/); for why the limits cannot be used alone, see the [AIAG note quoted by SPC for Excel](https://www.spcforexcel.com/knowledge/measurement-systems-analysis/acceptance-criteria-for-MSA).
[^fai]: We have not read AS9102 itself (it is a paid standard). This follows [Lockheed Martin's FAI guide for suppliers (2022-07)](https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/documents/suppliers/rms/rms-quality-fai-July-2022.pdf), which cites section 4.6 of AS9102.
[^first-board]: For new products and after changes, see [Venture](https://www.venture-mfg.com/first-article-inspection-in-electronics-manufacturing/); for checking the first board after a changeover, see [I-Connect007](https://iconnect007.com/article/43481/spend-less-time-at-first-board-inspection/43484/smt).
[^limit]: For golden sample vs. limit sample, expiry and re-checking, see [PCBSync: Golden Sample](https://pcbsync.com/golden-sample-electronics/); for approval by both sides and an update at least once a year, see [IPQC's explanation](https://www.ipqcco.com/blog/what-is-limit-sample-thorough-explanation-of-necessity-creation-method-and-operation-points).
[^trace]: For the definitions of calibration and metrological traceability, see [NIST](https://www.nist.gov/metrology/metrological-traceability-frequently-asked-questions-and-nist-policy).
[^seven]: [ASQ: Seven Basic Quality Tools](https://asq.org/quality-resources/seven-basic-quality-tools).
[^why]: [The problem with '5 whys' (Card, BMJ Quality & Safety, 2017)](https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full)
[^doe]: The NIST handbook reminds you to check the gauges first and to watch for process drift during the experiment; see [What are the steps of DOE?](https://itl.nist.gov/div898/handbook/pri/section1/pri13.htm)
[^z14]: For the relation to the US military standard, see this [ASTM article](https://www.astm.org/news/preservation-of-the-military-standards-for-acceptance-sampling); for series of lots and the switching rules, see the [Z1.4 page in the ASQ store](https://asq.org/quality-press/display-item?item=T1164); for the table values in the example (code letter K, 125 parts, accept 2, reject 3), see [AQL Chart](https://aqlchart.com/). For a real inspection, use the original tables of the standard named in the contract.
