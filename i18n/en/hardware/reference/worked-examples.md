---
source: hardware/reference/worked-examples.md
source_sha: 3a61831058e6
---

# Worked quality examples: AOI agreement and a 2×2 DOE

Two examples that go from raw data to a conclusion. Put in your own numbers and follow the same steps. The data are examples for the Falcon line (the fictional project in the [tutorial](../tutorial/index.md)), not a real project. For when to use each tool, and when not to, see the [quality tools quick reference](quality-tools.md).

## 1. Does the AOI judge correctly? { #aoi-agreement }

**Question**: in the end, an AOI (automated optical inspection) station only says OK or NG (no good). There is no reading, so you cannot run GR&R (gage repeatability and reproducibility) on it. (For values it measures, such as the glue bead width, do GR&R separately.) Use **attribute agreement analysis** instead: give it a set of parts known to be good or defective, and see how many it judges correctly.

### Prepare the samples

- This is a first check before FAT (factory acceptance test), not the formal acceptance. 50 parts: 30 good and 20 defective. Put in more defective parts than normal on purpose, and include borderline parts just inside and just outside the limit.
- **The reference judgment must not come from the AOI, and the people who judge must not see the AOI result first.** Measure the glue bead width under a microscope. For broken glue beads and glue overflow, two people judge separately. Where they disagree, use the limit samples signed by the customer.
- Mix up the order of the sample numbers, then run them through the AOI.

### Raw data

| Reference | AOI | Parts | Sample numbers |
|---|---|---|---|
| Good | OK | 27 | 1, 2, 4, 5, 8, 9, 11, 14, 16, 17, 18, 19, 22, 23, 25, 27, 28, 32, 34, 35, 37, 39, 42, 44, 45, 48, 49 |
| Good | **NG (overkill)** | 3 | 15, 21, 24 |
| Broken bead | NG | 8 | 3, 6, 7, 10, 20, 26, 41, 47 |
| Glue overflow | NG | 6 | 12, 13, 31, 40, 43, 46 |
| Glue overflow | **OK (escape)** | 1 | 38 |
| Bead too narrow | NG | 4 | 30, 33, 36, 50 |
| Bead too narrow | **OK (escape)** | 1 | 29 |

Put into a confusion matrix:

| Reference judgment | AOI says OK | AOI says NG | Total |
|---|---|---|---|
| Reference: good | 27 | 3 | 30 |
| Reference: defective | 2 | 18 | 20 |
| Total | 29 | 21 | 50 |

### Calculate four numbers

| Metric | How to calculate | Result |
|---|---|---|
| Agreement | (27 + 18) ÷ 50 | 90% |
| Overkill rate (divide by the good parts) | 3 ÷ 30 | 10% |
| Escape rate (divide by the defective parts) | 2 ÷ 20 | **10%** |
| Kappa (agreement after taking out what happens by chance) | see below | 0.79 |

Kappa takes three steps:

1. Observed agreement Po = 45 ÷ 50 = 0.90
2. Agreement by chance Pe = (30 × 29 + 20 × 21) ÷ 50² = 1,290 ÷ 2,500 = 0.516
3. Kappa = (Po − Pe) ÷ (1 − Pe) = 0.384 ÷ 0.484 = **0.79**

### Draw the conclusion

A common limit: Kappa ≥ 0.75 is good agreement, and 0.90 is better[^kappa]. 0.79 passes the first limit.

**But this AOI must not be released**: it missed 2 of 20 defective parts. Kappa treats overkill and escapes as equally bad, but escapes reach the customer. So **look at the escape rate first, then at Kappa**.

Next steps:

1. Look at the two missed parts, no. 38 (overflow) and no. 29 (too narrow). Is it the lighting, the threshold, or something the algorithm does not cover? All 8 broken beads were caught, so leave those parameters alone for now.
2. After the change, run **all 50 again** and confirm that overkill has not gone up. Then add a set of samples that was not used for tuning, so that the setting does not work only for these 50.
3. Add samples to verify escapes. With 2 missed out of 20, the true escape rate may be as high as 28% at 95% confidence. Even with none missed, you can only say ≤ 14%. To prove ≤ 5% you need at least 59 parts of each defect with none missed; see [how to verify escapes](metrics.md#escape-zero). The Falcon contract asks for ≤ 1%, so FAT uses [299 parts each](templates/compliance-matrix.md) for broken beads and glue overflow.

!!! warning "Three common mistakes"
    - **Only re-checking the parts the AOI judged NG**: this shows only overkill. The escapes are all in the OK pile. Take some parts from the OK pile regularly and have people check them.
    - **Reading the ratio in the sample as the ratio in production**: say there are 10 defective parts in 1,000, and both rates are still 10%. The AOI then judges 108 parts NG. 99 of them are good, and only 9 are really defective. When the people who re-check see that "nine out of ten NG parts are good", it does not mean the AOI is broken.
    - **Comparing the Kappa of samples with different shares of defective parts**: for these 1,000 parts, Kappa is only 0.14, with the same AOI and the same overkill and escape rates[^prev]. When you report Kappa, state how many good and how many defective parts were in the sample.

Here each part was judged only once, so you see only whether the result is correct. For a formal report, let the AOI judge the same set 2–3 times to see whether it agrees with itself. If there is a manual re-check station, test the people in the same way.

## 2. Holding time × pressure: a 2×2 DOE { #doe-2x2 }

**Question**: during ramp-up, most of the remaining NG is glue overflow after pressure holding (see [tutorial step 6](../tutorial/06-ramp.md)). What holding time and pressure give little overflow and still a strong bond? A DOE (design of experiments) answers this.

### Design

| Factor | Low (−) | High (+) |
|---|---|---|
| A: holding time | 15 s | 25 s |
| B: holding pressure | 0.20 MPa | 0.30 MPa |

B is the pressure of the press head on the bonded surface. It is not the air supply pressure of the station (routine check range 0.50–0.60 MPa).

- 2 factors with 2 levels each make 4 combinations. Make 4 parts for each: 16 parts.
- **Look at two results**: overflow width (must be ≤ 0.15 mm) and pull force (must be ≥ 55 N). If you look only at overflow, the answer is always "press less", and then the bond is weak.
- Run the 16 parts in **random order**, and set the parameters again for every part. If you finish one combination before you start the next, the effect of thicker glue or a warmer workshop gets mixed in.
- Before you start, confirm: the gauges passed GR&R, the glue is from one batch, all parts use the same nest, the pull test comes after the same waiting time, and all other parameters are locked.
- The pressure-holding station has 6 nests in parallel. At a CT (cycle time) of 5.1 s, each part may stay at most 30.6 s, so 25 s plus loading and unloading does not slow down the line.

### Raw data

The numbers in brackets show the run order.

| Time | Pressure | Overflow width (mm) | Average | Pull force (N, same parts as on the left) | Average |
|---|---|---|---|---|---|
| 15 s | 0.20 | 0.07 (1), 0.09 (11), 0.08 (12), 0.08 (15) | **0.08** | 51, 54, 52, 51 | **52** |
| 25 s | 0.20 | 0.10 (4), 0.08 (6), 0.10 (10), 0.08 (16) | **0.09** | 62, 65, 61, 64 | **63** |
| 15 s | 0.30 | 0.12 (3), 0.10 (7), 0.11 (8), 0.11 (14) | **0.11** | 60, 63, 61, 60 | **61** |
| 25 s | 0.30 | 0.17 (2), 0.20 (5), 0.18 (9), 0.17 (13) | **0.18** | 66, 64, 67, 67 | **66** |

### Calculate the main effects and the interaction

**Main effect**: how much the average result changes when this factor goes from low to high. **Interaction**: whether the effect of one factor depends on the level of the other. For the overflow width:

| Effect | How to calculate | Overflow width | Pull force |
|---|---|---|---|
| Time A | (0.09 + 0.18) ÷ 2 − (0.08 + 0.11) ÷ 2 | +0.04 mm | +8 N |
| Pressure B | (0.11 + 0.18) ÷ 2 − (0.08 + 0.09) ÷ 2 | +0.06 mm | +6 N |
| Interaction AB | [(0.18 − 0.11) − (0.09 − 0.08)] ÷ 2 | +0.03 mm | −3 N |
| Margin of error (95%) | 2.179 × s ÷ 2 | ± 0.012 mm | ± 1.7 N |

How to get the margin of error: subtract from each part the average of its own group, square the differences and add them up, divide by 12 (16 parts − 4 groups), and take the square root. That is s (0.0108 mm for overflow, 1.53 N for pull force). 2.179 is the t value for 12 degrees of freedom. **Only when an effect is larger than the margin of error can you say with confidence that it is real.** All six are larger here.

### Draw the conclusion

**When there is a clear interaction, do not read the main effects alone. Look at the four combinations**:

- At 0.20 MPa, going from 15 s to 25 s adds only 0.01 mm of overflow, which is within the margin of error (± 0.017 mm).
- At 0.30 MPa, the same 10 s add 0.07 mm.
- If you change only one factor at a time, you guess wrong. From 15 s / 0.20 MPa, more time alone gives +0.01 and more pressure alone gives +0.03, so you expect 0.12 mm for both together. The real result is 0.18 mm, over the limit.

| Combination | Overflow ≤ 0.15 mm | Pull force ≥ 55 N | Conclusion |
|---|---|---|---|
| 15 s / 0.20 MPa | 0.08, pass | 52, **fail** | Weak bond |
| 25 s / 0.20 MPa | 0.09, pass | 63, pass | **Choose this one**: the largest margin of those that pass both |
| 15 s / 0.30 MPa | 0.11, pass | 61, pass | Second choice if the cycle time is too tight; less margin |
| 25 s / 0.30 MPa | 0.18, **fail** | 66, pass | Too much overflow |

Three more steps before it goes into the SOP (standard operating procedure):

1. **Confirmation run**: make another batch at 25 s / 0.20 MPa (for example 30 parts, 5 from each of the 6 nests). The averages must agree with 0.09 mm and 63 N. The average of 4 parts only shows the direction. It cannot prove yield or Cpk (process capability index).
2. **Test the edges**: pressure varies in production. Make a few parts at the upper and lower allowed limits and confirm that they still pass.
3. **Go through change control**: change the parameters, the routine check range, the control plan and the SOP together.

The conclusion is valid only within 15–25 s and 0.20–0.30 MPa. Do not extend it beyond that.

### When to add center points { #center-points }

With two levels you can only draw a straight line, so you cannot see whether there is a curve in the middle. A **center point** is a few more parts with every factor exactly in the middle, here 20 s / 0.25 MPa. 3–5 parts are common[^center].

| Situation | Add them? |
|---|---|
| You want to set a parameter between the two levels | Yes; the middle has not been tested |
| You suspect that the middle is the best or the worst (such as glue amount or temperature) | Yes |
| You are afraid that the process drifts during the experiment | Yes. Spread them over the start, the middle and the end. A large difference means drift |
| You only want to know which factors matter, or you will choose one of the four combinations | Not needed |
| The factor has no middle (two glues, two suppliers) | Not possible for this factor. The other factors can still take their middle values, with a few parts for each glue |

How to read them: say you added 4 center points and their overflow averages 0.095 mm. The average of the four combinations is (0.08 + 0.09 + 0.11 + 0.18) ÷ 4 = 0.115 mm, a difference of 0.020 mm. The margin of error is 2.179 × 0.0108 × √(1/16 + 1/4) ≈ 0.013 mm. 0.020 is larger, so there is a curve in the middle, and you cannot use a straight line to estimate values there. To set a parameter in the middle, test more levels (RSM, response surface methodology).

## Check yourself

1. The Kappa of the AOI is 0.79. Why can it still not be released?
2. Why can you not calculate the escape rate if you only re-check the parts the AOI judged NG?
3. In the DOE above, which combination would you choose if you looked only at overflow and did not measure the pull force? What would be wrong with it?
4. Time and pressure have a clear interaction. Why can you not simply report "every 10 s more adds 0.04 mm of overflow"?

[^kappa]: [Minitab: What is kappa?](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/attribute-agreement-analysis/kappa-statistics-and-kendall-s-coefficients/), which cites the AIAG MSA manual, 4th edition: at least 0.75 means good agreement, and larger values such as 0.90 are better. The customer's requirement decides.
[^prev]: With the same agreement, Kappa gets lower as the two groups become more unequal in size; see the [University at Buffalo course page: Effect of "Prevalence" on Kappa](https://www.acsu.buffalo.edu/~wdmccall/os512d/KappaBaseRate2.html).
[^center]: [NIST handbook 5.3.3.7](https://itl.nist.gov/div898/handbook/pri/section3/pri337.htm): usually 3–5 runs, to see whether the process is stable and whether there is a curve. Have some at the start and at the end, spread the others evenly, and leave them out of the random order.
