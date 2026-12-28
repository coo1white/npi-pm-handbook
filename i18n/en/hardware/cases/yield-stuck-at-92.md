---
source: hardware/cases/yield-stuck-at-92.md
source_sha: 8d4a7037c038
---

# Yield stuck at 92%

> Tags: ramp-up · pushing yield · R4 R10 ([what the R numbers mean](index.md))

## Situation

A line that assembles and inspects watch back covers was in its second week of ramp-up. For 5 days in a row, yield stayed at about 92%. The target was 98.5%. The customer asked about it at every morning meeting. The team had spent a week adjusting parameters. Sometimes yield got a little better, sometimes worse. People started to blame each other: the equipment team said the incoming material was bad, and the quality team said the equipment was not stable.

(The situation and the numbers are rewritten or fictional.)

## Decision

Possible options:

1. Keep adjusting parameters (the team had been doing this, and it was not converging).
2. Ask the customer to try a different batch of incoming material (this might help, but it could look like we were pushing the blame onto them).
3. **Stop, and first break down the NG (no good) data.**

We chose 3. The reason: a week of parameter changes had not converged. That meant we still did not know where the problem was. More changes would only mean looking for a pattern in noise. The price: yield would not move while we sorted the data, and the customer would still ask about it every morning.

## What we did

1. We took the NG parts from the past 5 days (about 960 out of about 12,000 parts produced) and broke them down again by **station × defect type × shift × material batch**. Then we made a Pareto chart.
2. We found that 8% of all parts were NG, and 5.1% of all parts were NG because AOI (automated optical inspection) flagged them for "lamination offset". But when people re-checked those parts by hand, 70% of them were good. In other words, this was **overkill** (good parts rejected as bad). Broken down:
    - Overkill: 5.1% × 70% ≈ 3.6%.
    - Real defects: real offset, 5.1% × 30% ≈ 1.5%, plus other defects, 2.9%. Together about 4.4%.
    - So the real yield was about 95.6%, not 92%. But it was still about 3 points below the 98.5% target. **In the biggest NG item, 70% of the parts were good, so tuning parameters to fix it could never converge. But overkill was less than half of all the NG, so fixing the AOI alone was not enough either.**
3. The cause of the overkill: AOI used the edge of the product as its locating datum (the reference it measures from). The incoming parts had burrs on the edge. The camera took the burr as the edge, so the offset measurement was shifted.
4. We agreed with the customer to use the locating holes on the product as the vision datum instead. (In the customer's drawing, the locating holes have a tighter tolerance.)
5. **Missed at the time, found only in the review: check the products that the old datum had passed.** With the wrong datum, parts with real offset may also have been judged OK. Once the datum was changed, we should have held and labeled the stock that the old datum had judged OK, and retested samples from it and from the shipped batches. If any were missed, the customer must be told.
6. We made a new Pareto chart for the 4.4% of real defects. The top three were real offset, glue overflow and insufficient hold pressure. For real offset, we checked the positioning at the lamination station. For glue overflow and insufficient hold pressure, we ran a DOE (design of experiments) each.
7. Every day, we reported "real yield" and "AOI yield" to the customer as two separate numbers, and stated which of the two the 98.5% target refers to.

## Result

- After one week, AOI overkill went down from 3.6% to 0.4%. We checked with known defective samples, and there were no escapes (defective parts passed as good).
- After two weeks, real yield was 98.8% (real defects went down from 4.4% to 1.2%). With overkill at 0.4%, AOI yield was about 98.4%. By real yield, the 98.5% target was met. By AOI yield, it was still 0.1 points short. That is why the definition must be written down first.
- The customer's feedback: "Finally we can see that you know where the problem is."

## Lessons learned

- **What we did right**: we broke down the data before changing anything. We separated overkill from real defects, so the team stopped blaming each other.
- **What we would do differently**: at FAT (factory acceptance test), we should have checked the AOI datum with the customer's real incoming material, not with sample parts we machined ourselves. Our sample parts had no burrs.
- **One more step we missed**: with the wrong datum, parts with real offset may also have been judged OK. After changing the datum, take samples from stock and shipped batches that the old datum had judged OK, and test them again. If any were missed, tell the customer.
- **Principle**: when yield does not converge, first doubt the data you are looking at. Then doubt the equipment.
