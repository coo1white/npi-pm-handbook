---
source: hardware/cases/8d-rejected-twice.md
source_sha: cf19c0bb93ad
description: "Case: Customer A rejects an 8D on broken glue beads twice. What the first two got wrong, and why agreeing on the verification first got the third one closed."
---

# An 8D is rejected twice

> Tags: mass production · 8D · customer communication

(8D = Eight Disciplines, a problem-solving report in eight steps, D1 to D8. In this case: D3 = containment, D4 = root cause, D5 = choosing the actions, D6 = putting them in place and verifying them, D7 = preventing recurrence.)

## Situation

A dispensing line for tablet mid-frames, in month 3 of mass production. Customer A's incoming inspection finds broken glue beads: 8 parts in a batch of 5,000 (0.16%), all broken at the same corner. The line has AOI (automated optical inspection) and inspects every part. All 8 had been judged OK.

"We" are the factory that makes this mid-frame assembly. Our PM submits the 8D to Customer A. (The situation and the numbers are fictional.)

The customer's SQE (supplier quality engineer) asks for an 8D within 5 working days.

Containment (stopping more defective parts from getting out) starts the same day. All 5,000 parts at the customer are inspected again. In our stock of 2,000, people check the corner and pick out 3. On the line, people re-check every part.

The occurrence cause (why the defect was made) is found the next day: after a glue syringe is changed, there are air bubbles in the glue, and the bead breaks at the corner. All 8 parts were among the first 20 after a syringe change. This line uses small syringes, and one lasts about 500 parts. This batch had 10 changes, and 5 of them produced broken beads.

## Decision

The root cause was right, and the report was still rejected twice.

**After the first rejection**, there were two ways to go on:

1. Fix exactly the points the customer named, and send it again the same day
2. Call first and ask: what evidence do you need to see before you can close this?

The team chose 1, because the deadline had already arrived. The second version was rejected as well, for new reasons.

**After the second rejection** the team chose 2. Every guess at what the customer wants costs one more round. This is even more true for verification. If you test first and send it, and the sample is too small, the work is wasted. If you agree on the method first, you do it only once.

## What we did

### Version 1: sent on day 5, rejected on day 6

> *Your AOI checks every unit. Why did it pass these eight? Also, training is not a corrective action.*

| What was rejected | Version 1 said | Version 2 said |
|---|---|---|
| D4 gave no escape cause (why the defect was not caught) | "Root cause: air bubbles in the glue after a syringe change; the bead breaks at the corner." | Added: "Escape cause: the AOI inspection area does not cover 3 mm at the corner, so a break there cannot be detected." |
| D5 offered only training | "Action: retrain operators to purge glue after a change." | "Action: after a syringe change the machine purges glue by itself and cannot start before that; the AOI inspection area now covers the whole bead." |

### Version 2: sent on day 8, rejected on day 10

> *You ran 500 units after the fix. How many syringe changes is that? And what about the lots we already have?*

| What was rejected | Version 2 said | Why the customer did not accept it |
|---|---|---|
| D6: sample too small | "Trial run of 500 parts after the action, 0 broken beads." | 500 parts include only 1 syringe change. Before, 5 out of 10 changes had the problem. **Even if you change nothing, there is a 50% chance of seeing 0** |
| D6 did not prove that AOI finds the defect | "Tested with 5 samples with broken beads; all detected." | 0 missed out of 5 only means that the escape rate is no more than about 45% (95% confidence, 1 − 0.05^(1/5)) |
| D3 contained only one batch | "The 2,000 parts in stock are 100% inspected." | It says nothing about batches shipped earlier |
| D7 did not say why the inspection area missed the corner | "Inspection area corrected." | That fixes it once. The next time the glue path changes, it will miss again |

### Version 3: agree on the verification first, then do it

On day 11 the PM (project manager) and the SQE have a 20-minute call about one thing only:

> *Before we run anything, can we agree on what would close this? We propose 59 syringe changes with zero broken beads, and 59 known-bad parts with zero escapes. That would show, with 95% confidence, that both rates are no more than 5%. Would you accept that?*

The customer agrees, and adds one point: we must list the batches already shipped. Then four things happen at the same time:

1. **Verify the purge (pushing out the first glue, with its air bubbles): count syringe changes, not parts.** Beads break only after a change, so one change is one sample. 59 changes, the first 20 parts checked each time, 0 broken beads. 59 × 500 = 29,500 parts, about 49 hours at 600 parts an hour. With two shifts, 20 hours a day in total, it took 3 days.
2. **Verify AOI**: 59 samples with broken beads at the corner, with gaps of different lengths, 0 missed. A larger inspection area may reject good parts, so 500 good parts are run too: 2 false rejects (0.4%).
3. **Complete the containment**: the glue path on this line changed two weeks earlier, and the inspection area was not changed with it. The stored images show the whole bead. So the stored images of the 24 other batches shipped since then, 120,000 parts, are judged again with the new inspection area. That finds 180 parts (0.15%, close to the 0.16% in the complaint). The customer gets the serial numbers, and the parts are picked out and replaced.
4. **Trace it back to the system**: when the glue path changed, the change form had no line "does the vision program need to change?", so nobody thought of it. The form gets that line. From now on, after any change to the glue path or the vision program, these 59 samples are tested again, and the line is released only if 0 are missed. The other 3 lines use the same glue syringes, so they get the automatic purge first. They were also going to change their glue path next week. That change now waits until the inspection area is changed and tested together with it.

The number 59 comes from the [zero-failure table in the metrics quick reference](../reference/metrics.md#escape-zero): 59 times without a problem means, at 95% confidence, that the problem rate is no more than 5%.

How D6 reads in version 3:

| Version 2 | Version 3 |
|---|---|
| "Trial run of 500 parts after the action, 0 broken beads. The action works." | "Before the action: 10 syringe changes, broken beads after 5 of them. After the action: 59 syringe changes, broken beads after 0. At 95% confidence, no more than 5% of syringe changes produce broken beads. Raw records attached." |

## Result

- Version 3 goes out on day 15, and the customer closes it on day 16. That is 11 days later than the 5 days asked for. The verification itself took only 3 of them.
- In the next 8 weeks the customer finds 0 broken beads. The manual re-check ends after closure.
- The customer does not lower our supplier score, but asks one question in the monthly meeting: why did the first version not mention AOI?

## Lessons learned

- **Done right**: containment on the first day; stopping after the second rejection to agree on the criteria instead of sending version 3 at once; telling the customer about the 180 parts already shipped.
- **What we would do differently**: check the first version against the four questions below before sending it. If verification is not finished on day 5, send what we have on time, and state which method D6 will use and when it will be done. Do not use data from 500 parts to fill the gap.
- **Principle**: with the right root cause, an 8D is only half done. The other half is **proving that the defect will not reach the customer again**. What counts as proof must be agreed with the customer first.

Ask yourself before you send an 8D:

1. **Why was it not stopped?** Explain every check: AOI, final inspection, outgoing sampling.
2. **If you cross out the word "training", what is left of the action?**
3. **If nothing had been changed, how likely would this verification result be?** If it is quite likely, the sample is too small, or you counted the wrong thing.
4. **Where else are parts like this?** In process, in stock, in transit, in the customer's warehouse, and on other lines.

## Next step

Take the 8D you are about to send and check it against the four questions above. If it was rejected before, go through the customer's reasons one by one and write which section holds the evidence for each. For the eight steps, see [Run an 8D](../../core/how-to/run-8d.md).
