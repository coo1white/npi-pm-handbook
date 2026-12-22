---
source: hardware/reference/machine-safety.md
source_sha: 2953ba3b304b
---

# Machine safety acceptance quick reference

"It stops when you block the light curtain" does not mean it is safe. At acceptance, look at three things: the risk assessment report, the safety function calculation, and the record of the measured stopping times. The numbers in all three must agree.

!!! danger "No safety engineer has reviewed this page. Ask your factory's safety engineer before you act on it"
    AI compiled this page. It does not replace an assessment by a safety engineer.

    The formulas come from public summaries by component makers and consultants. **They have not been checked against the text of the standards, which costs money.** They only help you read the equipment maker's documents and ask the right questions. Do not use them to design or release a machine. The safety conclusion is signed by a qualified safety engineer, based on the text of the standards, local law and the customer's factory rules. **If you are not sure about any point, stop and ask the safety engineer. Do not work it out yourself.**

To tick items off one by one, use the [FAT/SAT acceptance checklist](checklists/buyoff.md). For the current edition of each standard, see the [industry standards quick reference](standards.md#machine-safety).

## Which documents the PM asks for, and from whom

| Document | Ask | When | What to look at first |
|---|---|---|---|
| Risk assessment report | Safety engineer of the equipment maker | First version at the design review, updated before FAT (factory acceptance test) | Is it about this machine? Does it cover clearing jams, changeover and maintenance? |
| Safety function calculation | Electrical engineer of the equipment maker | Required PL set at the design review; final before FAT | One line per safety function: required PL and calculated PL; the second is not lower than the first |
| Safety distance calculation | Safety or electrical engineer of the equipment maker | With estimates during design; calculated again with measured values at FAT | Which edition of ISO 13855? Is the stopping time estimated or measured? |
| Record of the measured stopping times | Equipment maker, or a third party that measures | Once at FAT; again at SAT (site acceptance test) if anything changed after the move, air pressure included | Raw data, speed and load during the test, calibration date of the instrument |
| Manuals and certificates of light curtains and safety relays | Equipment maker passes on the component maker's documents | With the drawings | Resolution and response time of the light curtain, and any extra distance it needs |
| Local law and factory rules | The customer's EHS (environment, health and safety) manager | Kickoff | Is anything stricter than the international standards? Get it in writing |

The "When" column is common practice. The contract decides.

## Risk assessment: first ask "how could it hurt someone?"

A risk assessment follows ISO 12100. It comes before you choose light curtains or door locks. When you read the report, every risk must answer four questions:

1. Who can get hurt, and while doing what? Operation, clearing jams, changeover and maintenance are listed separately
2. How bad would the injury be, how often are people exposed, and could they get out of the way?
3. What measure reduces the risk?
4. What risk is left, and how do the operators learn about it?

## PL: how reliable a safety circuit is { #pl }

The Performance Level (PL) says how reliable **one safety function** is, from a to e, with e the highest. "The whole machine is PL d" means nothing. Ask "which PL does this light curtain have for stopping this cylinder?"

The risk assessment first sets the required level, PLr. It looks at three factors: how severe the injury is (S), how often people are exposed (F), and whether they can avoid it (P). After the design, the actual PL is calculated. **The actual PL must be ≥ PLr**[^pl].

| PL | Average probability of a dangerous failure per hour[^pl] |
|---|---|
| a | ≥ 10⁻⁵, < 10⁻⁴ |
| b | ≥ 3 × 10⁻⁶, < 10⁻⁵ |
| c | ≥ 10⁻⁶, < 3 × 10⁻⁶ |
| d | ≥ 10⁻⁷, < 10⁻⁶ |
| e | ≥ 10⁻⁸, < 10⁻⁷ |

A common misunderstanding: a light curtain rated PL e does not make the safety function PL e. The light curtain, the safety relay or safety PLC, and the contactor or valve that cuts the power are calculated together. The calculation also needs more than the probability in the table above: the structure (Category), the mean time to dangerous failure (MTTF<sub>D</sub>), the diagnostic coverage (DC) and common cause failures (CCF)[^pl]. If one of them is missing from the report, ask the safety engineer why.

## What each of three devices protects against { #devices }

| Device | Protects | Does not protect |
|---|---|---|
| Safety light curtain | Someone reaches or walks in; the machine stops before the hand gets to the danger point | Useless on a machine that cannot stop in time; no protection when the machine itself has a mechanical failure[^osha]; does not hold back flying parts |
| Two-hand start | The person at the buttons; both hands are busy and cannot reach in | Anyone else nearby; some have no protection against tricks, so if an arm or an object holds one button down, one hand is enough to start[^osha]; if one press starts a full cycle, the machine is still moving after the hands let go |
| Emergency stop | When something has gone wrong or is about to, anyone can stop the machine | Someone has to press it. It is an additional measure and **cannot replace** light curtains, door locks and guards[^estop] |

When the emergency stop is released, the machine must not start by itself. It needs a separate start command[^estop]. To test them one by one on site, use the safety section of the [acceptance checklist](checklists/buyoff.md).

## How to calculate the safety distance of a light curtain { #distance }

The safety distance (separation distance) is the shortest allowed distance from the light curtain to the danger point. The idea is one sentence: **the hand must need longer to reach the danger point than the machine needs to stop**.

The formula in ISO 13855:2024[^formula]:

**S = K × T + D<sub>DS</sub> + Z**

| Symbol | What it is | Value |
|---|---|---|
| S | Safety distance, mm | At least 100 mm |
| K | Speed of the hand or the person | Start with 2,000 mm/s. If the result is above 500 mm, you may calculate again with 1,600 mm/s, but if that gives less than 500 mm, use 500 mm |
| T | Total time from blocking the light curtain until the dangerous motion stops, s | May be calculated during design; **acceptance uses the measured value**, plus a tolerance. It covers the light curtain, the control circuit and the mechanics |
| D<sub>DS</sub> | How far the hand has already reached in before the light curtain sees it, mm | The largest of three values: through the light curtain (D<sub>DT</sub>), over it (D<sub>DO</sub>), under it (D<sub>DU</sub>) |
| Z | Extra distance for measurement error, brake wear and so on, mm | From the component manual; the safety engineer decides |

When the hand reaches straight **through** a vertical light curtain, D<sub>DT</sub> depends on the resolution d<sub>e</sub>[^ddt]:

| Resolution d<sub>e</sub> | D<sub>DT</sub> |
|---|---|
| 14 mm | 0 |
| above 14, up to 40 mm | 8 × (d<sub>e</sub> − 14) |
| above 40, up to 55 mm | 208 + 12 × (d<sub>e</sub> − 40) |
| above 55, up to 120 mm | 850 mm |

D<sub>DO</sub>, for reaching over the top, comes from a table in the standard and can be up to 1,200 mm. If the light curtain is mounted too low, it is much larger than D<sub>DT</sub>. D<sub>DU</sub>, for reaching underneath, must be looked up too: if there is a gap between the lower edge and the table and a hand fits through it, D<sub>DU</sub> may be larger than D<sub>DT</sub>[^ddt].

### Example: the clearing opening of the Falcon pressure-holding station { #example }

The numbers are fictional (the Falcon line is the project in the [tutorial](../tutorial/index.md)). Vertical light curtain, the hand reaches in from the front, resolution 30 mm, measured distance to the danger point 450 mm. The stopping time was measured 10 times: longest 0.235 s, plus a tolerance of 0.015 s, so T = 0.25 s. Z is 20 mm. We assume that the light curtain is high enough, that there is **no gap** between its lower edge and the table, and that the safety engineer has confirmed from the tables that D<sub>DO</sub> and D<sub>DU</sub> are not larger than D<sub>DT</sub>.

1. D<sub>DS</sub> = 8 × (30 − 14) = 128 mm
2. First with 2,000: S = 2,000 × 0.25 + 128 + 20 = 648 mm, above 500
3. Again with 1,600: S = 1,600 × 0.25 + 128 + 20 = **548 mm**
4. The real distance is only 450 mm: **fail**, 98 mm short. The test "it stops when you block it" would still pass

| Change | New result | OK at 450 mm? |
|---|---|---|
| Move the light curtain out to ≥ 548 mm | The same | It has to move. After that, confirm that nobody can stand between the light curtain and the machine |
| Use a resolution of 14 mm (also confirm that D<sub>DO</sub> and D<sub>DU</sub> are 0) | 520 with 2,000; 420 with 1,600, so use 500 | No, still 50 mm short |
| Shorten the stopping time to T = 0.15 s | 2,000 × 0.15 + 128 + 20 = 448 mm; not above 500, so no second calculation | By the formula, yes, but 2 mm is no real margin. And 0.15 s counts only after it has been measured |

### Two-hand start needs a distance too

If the buttons are too close to the danger point, the hand gets there first after letting go. In the 2024 edition, the extra distance for two-hand buttons **without a shroud** went from 250 mm to 550 mm[^twohand]. So when you receive a calculation, first check which edition it uses.

## How to measure the stopping time { #stopping-time }

1. **Find the worst case**: highest speed, largest load, triggered at the point of the stroke where the dangerous motion is fastest
2. **Start timing when the light curtain is blocked**, and stop when the dangerous motion has stopped completely, not when the motor loses power. If the instrument starts from the output signal of the light curtain, add the response time of the light curtain. For a two-hand start, begin timing when the buttons are released (our inference)
3. **Measure 10 times and use the longest**[^stop], not the average
4. **Measure each dangerous motion separately**: with two cylinders behind one light curtain, measure both
5. **Calculate the distance again** and compare it with the distance measured on site. Put both numbers in the report
6. **Set the date of the next test**: brakes wear, and stopping gets slower. Guards are usually checked once a year[^stop]; measure the stopping time again at the same time. After any change to speed, load, brakes, air circuit, air pressure or safety program, measure again at once. How fast a cylinder stops depends on the air pressure (our inference). On the Falcon line, the pressure on site was different from the factory and a booster valve was added, so SAT needs a new measurement

Use an instrument made for measuring stopping times. A phone video or PLC (programmable logic controller) time stamps only help to find problems. They are not evidence for acceptance (common practice).

## Stop first in these cases { #stop-signs }

- The stopping time in the calculation is "from experience" or "from the component manual", with no measurement
- The position of the light curtain was chosen for looks or space, and there is no calculation
- There is a PL, but not for which safety function, or what the PLr is
- Cylinders or servos were made faster to raise UPH (units per hour), and the stopping time was not measured again
- A safety circuit is bypassed, and someone says "we'll remove it after debugging"

If you see any of these, the machine does not go into the performance test. Ask the safety engineer for a written conclusion.

[^pl]: For the probability ranges, see [SICK: What are performance levels?](https://www.sick.com/us/en/w/blog-safety-standard-performance-levels/) and Figure 3.2 of the German [IFA Report 2/2017e](https://publikationen.dguv.de/widgets/pdf/download/article/4150). (The upper limits of c and d in SICK's web table look like a misprint, so this page follows the IFA report.) For PL ≥ PLr, see Figure 4.1 of the same report. For S, F and P, and for the four inputs of the calculation, see [Pilz: EN ISO 13849-1](https://www.pilz.com/en-INT/support/law-standards-norms/functional-safety/en-iso-13849-1/index.html). Viewed 2026-12-22, like the other sources on this page.
[^osha]: [OSHA Machine Guarding eTool: Devices](https://www.osha.gov/etools/machine-guarding/introduction/devices): light-operated devices only work on machines that can be stopped, and they do not protect against mechanical failure; some two-hand controls can be worked with one hand by using an arm or an object.
[^estop]: That an emergency stop is an additional measure and does not replace guarding is in [Leuze: Emergency stop](https://www.leuze.com/en-us/index.php/navigation/d1b3383b3d694042ac8d8eb0557d7cc8) and in section 4.1 of the [public sample of ISO 13850:2006](https://cdn.standards.iteh.ai/samples/13178/13a8daf1760e484b87e07e3a408f3bf6/ISO-13850-2006.pdf) (an old edition; the current one is from 2015). The same section says that a start command has no effect until the manual reset.
[^formula]: [Pilz: EN ISO 13855](https://www.pilz.com/en-IE/support/law-standards-norms/iso-standards/efficiency-guards/en-iso-13855) (the formula, how to choose K, the minimum of 100 mm, what T and Z contain); [Leuze: calculation for a frontal approach](https://www.leuze.com/en-au/navigation/01993da1a26a7b1b978fd45fee026108) (the largest of the three values). The standard applies only to people aged 14 and over and does not cover running, jumping or falling; see the [ISO website](https://www.iso.org/standard/80590.html).
[^ddt]: [Leuze: comparison of the old and new ISO 13855 (in French)](https://files.leuze.com/shopware/media/8a/51/6a/1785836435/Leuze_WP%20Nouvelle%20version%20de%20la%20norme%20ISO%2013855%20FR.pdf); for 0 at 14 mm, see the table in the [German version](https://files.leuze.com/shopware/media/7e/57/23/1785836347/Leuze_Normennderung%20ISO%2013855%20DE.pdf). These are summaries by a component maker. For a real calculation, the text of the standard decides.
[^twohand]: [IBF: New edition of standards for safeguards](https://www.ibf-solutions.com/en/seminars-and-news/news/new-edition-of-standards-for-safeguards); Leuze's comparison of the two editions says the same.
[^stop]: [Pilz: Overrun measurement](https://www.pilz.com/en-IE/support/lexicon/articles/231033): block the light curtain at the highest speed, 10 times in a row, and set the distance from the worst result; regular checks are usually once a year.
