---
source: hardware/cases/fa-conclusion-overturned.md
source_sha: fa4fb1716b17
---

# An FA conclusion is overturned

> Tags: trial run · FACA · root-cause thinking · R5 ([what the R numbers mean](index.md))

## Situation

During PVT (Production Validation Test), the customer reported missing screws in a batch of products: 18 out of 3,000 parts (0.6%). The on-site engineer gave a conclusion the same day: "The operator did not place the part fully in position, so the machine drove the screw into nothing." The FACA (failure analysis and corrective action) draft was already written. The action was "more training". The PM (project manager) had to send the report to the customer the next morning.

(The situation and the numbers are rewritten or fictional.)

## Decision

The PM could sign and send it right away (time was short, and the on-site engineer was experienced). Or the PM could check the evidence first.

Reading the draft, the PM saw two things that did not fit:

1. If the part was not in position, the machine's in-position sensor should have raised an alarm. Why was there no alarm?
2. All the missing-screw defects happened within the same 3 hours. If the operator was the problem, why were there none before or after?

A report the PM signs goes straight to the customer. If the conclusion is wrong, the action is wrong, and the problem will happen again. And next time the customer will not trust our reports. The PM decided to delay by half a day and personally check the evidence on the line.

## What we did

1. **Containment first**: we quarantined the whole unshipped part of the batch and inspected 100% of it. Two pallets had already shipped. We told the customer about them before they asked, and agreed on a time to go and check them at the customer's site.
2. We pulled the machine logs for those 3 hours. The in-position sensor signal was normal. The screw-fastening motion did run. But the torque curve was **a flat line**: the screw never arrived.
3. We checked the screw feeder. A deformed screw was stuck in the feed tube, and the tube was blocked on and off. When it was blocked, the machine was "fastening" air. That is why 18 parts were missed here and there, not every part.
4. Why was there no alarm? The machine only checked "screw-fastening motion finished". It did not check "does the torque curve have a rising part".
5. Why did it recover after 3 hours? An operator heard an odd noise and tapped the tube a few times. The jam shook loose. The operator did not report it.
6. We rewrote the FACA:
    - Occurrence cause (why the defect happened): deformed screws were mixed into incoming material, and they blocked the feed tube.
    - Escape cause (why the defect was not caught): the machine did not check the torque curve, so an empty drive was judged OK.
    - Actions: check for a rising part in the torque curve (no rise = NG (no good), with an alarm); add a screw-present sensor at the feed outlet; report the bad incoming material to the customer.
7. In the report to the customer, we added a short note: "Our first judgment was an operator problem. After further log analysis, we corrected it: a deformed screw blocked the feed tube, and the machine did not detect the empty drives. The evidence is below."

## Result

- The customer accepted the report and spoke positively about how we corrected the conclusion.
- After the actions were in place, the same problem did not come back (0 recurrences).
- We rolled the fix out to similar equipment: the machines on two other screw-fastening projects also got the torque-curve check.

## Lessons learned

- **What we did right**: we tested the conclusion with evidence, not with experience. We said openly that the conclusion had been corrected.
- **What we would do differently**: first give the customer the containment results on time, and write "still being verified" for the root cause. We would also add one more action: for an odd noise or a jam, stop the machine and report it. This goes into the alarm-handling checklist.
- **Principle**: when "the operator did not do it right" shows up as a root cause, always ask one more question: **why did the system let them get it wrong without an alarm?**
- **The PM's role**: the PM may not know the technology better than the engineers. But the PM is the last check: every conclusion must point to evidence.
