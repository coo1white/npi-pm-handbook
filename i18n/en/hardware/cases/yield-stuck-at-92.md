---
source: hardware/cases/yield-stuck-at-92.md
source_sha: 73e516633fae
---

# Yield stuck at 92%

> Tags: ramp-up · pushing yield · R4 R10

## Situation

A line that assembles and inspects watch back covers was in its second week of ramp-up. For 5 days in a row, yield stayed at about 92%. The target was 98.5%. The customer asked about it at every morning meeting. The team had spent a week adjusting parameters. Sometimes yield got a little better, sometimes worse. People started to blame each other: the equipment team said the incoming material was bad, and the quality team said the equipment was not stable.

## Decision

Possible options:

1. Keep adjusting parameters (the team had been doing this, and it was not converging).
2. Ask the customer to try a different batch of incoming material (this might help, but it could look like we were pushing the blame onto them).
3. **Stop, and first break down the NG (no good) data.**

We chose 3. The reason: a week of parameter changes had not converged. That meant we still did not know where the problem was. More changes would only mean looking for a pattern in noise.

## What we did

1. We took the NG data from the past 5 days, about 12,000 parts, and split it again by **station × defect type × shift × material batch**. Then we made a Pareto chart.
2. We found that of the 8% NG, 5.1% was AOI (automated optical inspection) calling "lamination offset". But when people re-checked those parts by hand, 70% of them were good. In other words, this was **overkill** (good parts rejected as bad). The real defects were only about 2.9%.
3. The cause of the overkill: AOI used the edge of the product as its locating datum. The incoming parts had burrs on the edge. The camera took the burr as the edge, so the offset measurement was shifted.
4. We confirmed with the customer to use the locating holes on the product as the vision datum instead. (In the customer's drawing, the locating holes have a tighter tolerance.)
5. For the remaining 2.9% of real defects, we made a Pareto chart. We ran a DOE (design of experiments) for each of the top two items: glue overflow and insufficient hold pressure.
6. Every day, we reported "real yield" and "AOI yield" to the customer as two separate numbers.

## Result

- After one week, AOI overkill went down from 3.6% to 0.4%. We checked escapes (bad parts passed as good) with known defect samples: zero.
- After two weeks, real yield was 98.8%.
- The customer's feedback: "Finally we can see that you know where the problem is."

## Lessons learned

- **What we did right**: we broke down the data before changing anything. We separated overkill from real defects, so the team stopped blaming each other.
- **What we would do differently**: at FAT (factory acceptance test), we should have checked the AOI datum with the customer's real incoming material, not with sample parts we machined ourselves. Our sample parts had no burrs.
- **Principle**: when yield does not converge, first doubt the data you are looking at. Then doubt the equipment.
