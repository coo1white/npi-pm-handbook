---
source: hardware/reference/smt-inspection.md
source_sha: 10eca954317a
description: "What each SMT and test station can and cannot find, which station should catch which defect, vision inspection on equipment lines, and judgment criteria."
---

# SMT and test stations quick reference

On an electronics assembly line, each inspection step covers one part of the job. (SMT: surface-mount technology.) The question asked most often in interviews and on the line is: **at which station should this defect have been caught? Why was it not caught?**

## What each station can and cannot find

| Station | Full name | Can find | Cannot find |
|---|---|---|---|
| SPI | Solder Paste Inspection | Volume, area, height, offset and bridging of the solder paste after printing (volume and height need 3D SPI) | Solder joint quality after reflow; placement and incoming-material problems |
| AOI | Automated Optical Inspection | On visible joints: insufficient solder, bridging, offset, missing parts, reversed polarity, tombstoning (a part standing up on one end). 3D AOI can measure height, so it sees lifted leads and raised parts better[^aoi3d] | Joints under BGA, QFN and similar parts (light cannot reach them, in 2D or 3D); parts of the wrong value that have no marking |
| AXI | Automated X-ray Inspection | Under BGA/QFN: voids, bridging, insufficient solder; some [head-on-pillow](../../core/reference/glossary.md#head_on_pillow) (HoP, also called HiP) defects | Electrical function. HoP and fine opens are easy to miss: in a 2D view from straight above, HoP often looks the same as a good joint[^hip-2d] |
| ICT | In-Circuit Test | Opens, shorts, component values, orientation of some components (probes touch the test points) | Function and performance of the whole board; nets without a test point; one missing part among many identical parts in parallel (they are measured together as one, and the difference may fall within the tolerance); a reversed electrolytic capacitor on a power supply, unless you add a special sensor[^ict] |
| FCT | Functional Circuit Test | Runs the whole board as designed: functions, communication, power sequencing | Exactly which part or which joint failed (finding it needs FA, failure analysis) |
| Aging / burn-in | — | Early failures (infant mortality): the board runs for a time with power and heat, so that weak parts fail first | Too little design margin (find it in the design phase, with HALT and reliability testing) |

(BGA: ball grid array; QFN: quad flat no-lead. Both have joints underneath the package.)

Points that are easy to get wrong:

- **No solder climbing the side of a QFN does not mean a bad joint.** On a normal QFN the sides are bare copper. They oxidize easily, and nobody guarantees that solder will wet them. The main joints are underneath. If you want AOI to judge from the side, you must choose a **wettable flank** package (with plated sides) when the part is selected[^qfn]. Even then, a good side is only indirect evidence. Open joints and voids underneath still need AXI.
- **HoP means the solder ball touched the paste but did not melt together with it.** A common cause: during reflow, the part or the board warps, the ball lifts off the paste and its surface oxidizes. When it cools and presses back down, it can no longer join. Sometimes it still conducts. Then it passes ICT and FCT, and opens after some time in use[^hip].
- **Even 3D AXI must be checked for escapes.** One comparison ran two boards with 47 HoP joints in total through four 3D AXI machines. The best run missed only 1. The worst, with default thresholds, missed 46. Both the machine and the algorithm thresholds made a big difference[^hip-axi]. Tune with boards that are known to have HoP first, then use the machine on the line.
- **What to do when ICT has no test point**: if the chip supports IEEE 1149.1, use **boundary scan (JTAG)** to test the connections between pins from inside the chip. For prototypes and small batches, use a **flying probe**. It needs no fixture, but it is slow, and it also needs points it can touch[^bscan]. The easiest way is to leave enough test points at the DFM (design for manufacturing) stage.
- **Burn-in is not HASS.** Burn-in is mostly power at a constant temperature. HASS (Highly Accelerated Stress Screen) uses fast temperature changes plus vibration, with stress beyond the specification. Its upper limit must first be found in the design phase with HALT (Highly Accelerated Limit Test, often written "Life Test"). HASS without HALT may damage good boards[^hass].

### Burn-in, HASS, ORT and HALT: which is which { #burn-in-hass-ort-halt }

| Test | When | Which units | Stress | What question it answers |
|---|---|---|---|---|
| HALT | Design phase | A few prototypes, stressed until they fail | Raised step by step, beyond the specification | What fails first? How much margin is there above the specification? |
| Burn-in | Mass production | Every unit, or as agreed with the customer | Within the specification, with power and heat | Will this unit fail after a short time in use? |
| HASS | Mass production | Every unit; when only a sample is tested it is called HASA (A = Audit) | Beyond the specification, but below the limits found in HALT | Does this unit have a manufacturing defect? |
| ORT (Ongoing Reliability Test) | Mass production | A few units picked at random from the line at regular times | The reliability test conditions both sides agreed on | Are the units we make now as reliable as at the start of mass production? |

- **HALT has no "pass" line.** It is done when the weak points are found and fixed. Do not write "HALT passed", and do not use it to work out a lifetime or MTBF (mean time between failures)[^halt]. To prove that the product meets the requirement, use the reliability tests in DVT (design verification test).
- **Burn-in and HASS check single units; ORT checks the process.** If every unit passes burn-in, that does not show that the lifetime of the batch is still as good. If one ORT unit fails, trace the whole batch made in the same period[^ort].

## Defect type vs. station

● mainly relies on this station · ○ may catch it, but do not rely on it alone · — hardly ever catches it

| Defect | SPI | AOI | AXI | ICT | FCT |
|---|---|---|---|---|---|
| Too little paste, paste offset | ● | ○ | ○ | ○ | ○ |
| Missing part, offset, tombstoning | — | ● | ○ | ○ | ○ |
| Reversed polarity, wrong part (with marking) | — | ● | — | ○ | ○ |
| Resistor or capacitor of the wrong value (no marking) | — | — | — | ● | ○ |
| One missing decoupling capacitor among several in parallel | — | ● | ○ | ○ | — |
| Bridged leads (visible) | ○ | ● | ○ | ● | ○ |
| Lifted lead, open joint (visible) | — | ● | ○ | ○ | ○ |
| Bridging under BGA/QFN | ○ | — | ● | ○ | ○ |
| BGA head-on-pillow (HoP, also called HiP) | ○ | — | ● (3D) | ○ | ○ |
| BGA/QFN voids over the limit | — | — | ● | — | — |
| Chip damaged inside, wrong firmware | — | — | — | ○ | ● |
| Fails only after tens of hours in use | — | — | — | — | — |

- This table reflects common setups (a judgment from experience). Before you use it, adjust it to your own board's test points, cameras and programs.
- Where a row has two ●, first look at which station comes **earlier**. The earlier you catch a defect, the cheaper the repair.
- For too little paste and paste offset, ICT and FCT can only catch it when it has already caused an open or a short. For a missing parallel capacitor, the more capacitors there are in parallel, the harder it is for ICT to see.
- None of the five stations catches the last row. It needs burn-in and reliability testing.

## Example: at which station should this defect have been caught?

CM (contract manufacturer) F runs a trial of a main board for an earbud charging case. All 1,000 boards reach FCT, and 12 do not power on. FA cross-sections confirm: on 9 boards, corner balls of the main BGA chip have HoP; on 3 boards, the firmware was never written. (Fictional; the numbers are for illustration.)

**Step 1: ask station by station. Could it catch this? Why did it not?**

| Station | Could it catch this? | Why it did not | Action |
|---|---|---|---|
| Incoming material | Could prevent it | Nobody asked for the BGA's warpage data at high temperature | Ask the original manufacturer for the warpage curve at reflow temperature; check it again when the batch changes |
| SPI | Could warn | Paste volume on the corner pads was only 60% of the target, but the lower limit was 50%, so there was no alarm | Set a separate lower limit of 75% for the corner pads; check the stencil apertures too |
| AOI | No | Light cannot reach under the part | Do not spend effort at this station |
| **AXI** | **Yes, this is where it should be caught** | Sampling only, 5 boards every 2 h, viewed in 2D from straight above; the corner balls looked round | During the trial run, inspect this BGA 100% in 3D. First prove that it catches HoP, with boards confirmed by cross-section |
| ICT | Partly | The nets on those corner balls have no test points, and there was no boundary scan | Add boundary scan now; add test points in the next board revision |
| FCT | Partly | It caught 9 boards | See step 2 |

**Step 2: check whether anything got through.** The 988 boards that passed FCT were all inspected again with 3D X-ray, and the suspect boards were checked again with a CT (computed tomography) scan. That confirmed 4 more boards with HoP: the ball was pressed against the paste and conducted for the time being.

- HoP in total: 9 + 4 = 13 boards, or 1.3%
- FCT escape rate for HoP = 4 ÷ 13 ≈ **31%**. 3D X-ray may miss some too, so this is a lower limit. If you only look at "FCT caught 9 boards", you will think FCT works well for this

**Step 3: write the conclusion in a few short sentences.** "HoP should be caught at AXI. It was not, because we only sampled, and in 2D. We have changed to 100% 3D inspection, raised the lower limit for corner paste to 75%, re-checked the 988 boards, and put 4 on hold."

Inspection can only stop the defects. It does not bring the 1.3% down. To bring it down, change the warpage, the paste volume and the reflow profile, and then see whether the HoP share at AXI drops.

## Vision inspection on equipment lines

Vision inspection in automated equipment (appearance, dimensions, presence, orientation) has the same problem:

- **Overkill** (false reject): a good part is judged NG (no good). It costs capacity and money.
- **Escape**: a defective part is judged OK and **reaches the customer**. Usually required to be 0. But a sample can only prove that the escape rate is below some value: 59 known defective parts with none missed still only means ≤ 5% at 95% confidence (0.95 to the power of 59 ≈ 4.8%). For more, see [how to verify escapes](metrics.md#escape-zero).
- Before tuning parameters, first build a **set of samples known to be good or bad**: golden samples that are confirmed good, known defective parts for each defect type, and limit samples right at the edge of acceptable. After every change, check overkill and escape at the same time. Never accept more escapes to get less overkill. For the full calculation with 50 samples, see the [worked example](worked-examples.md#aoi-agreement).

## Judgment criteria

Whether a solder joint is acceptable is judged by IPC-A-610 (Acceptability of Electronic Assemblies) and the customer's specification, according to the product class (Class 1/2/3). The customer decides the class. See [what the three classes mean](standards.md#ipc-class).

## Check yourself

1. Why can AOI not find head-on-pillow under a BGA? Which station should be used?
2. A board passes ICT but fails FCT. What do you do next to locate the fault?
3. Overkill and escape: which one affects the customer? When you tune a threshold, how do you watch both at the same time?
4. No solder climbs the side of a QFN. Can you judge it NG right away?
5. In the example above, if the re-check had found only 1 board with HoP, what would the FCT escape rate be?

[^aoi3d]: 2D relies on image contrast and color; 3D directly measures height, volume and coplanarity. See [Koh Young: 3D AOI vs 2D AOI](https://kohyoungamerica.com/3d-aoi-vs-2d-aoi-comparison/) (material from an equipment maker).
[^hip-2d]: See this [Circuitnet expert Q&A](https://www.circuitnet.com/experts/76178.html): seen from straight above, a HoP joint can look normal; an angled view shows it more easily.
[^ict]: See the Limitations section of [In-circuit testing](https://en.wikipedia.org/wiki/In-circuit_testing).
[^qfn]: See [Texas Instruments SSZTBN6](https://ti.com/lit/pdf/ssztbn6): bare copper on the sides oxidizes easily and is hard to solder. With plated sides, people can judge by eye, but the joint underneath may still be open, so zero escapes still needs X-ray.
[^hip]: For the causes, and for passing ICT and functional test and failing later, see [IPC APEX paper E7-S15-01](https://www.electronics.org/system/files/technical_resource/E7%26S15_01.pdf).
[^hip-axi]: See [IPC APEX EXPO 2013 paper E2-S19-01](https://www.electronics.org/system/files/technical_resource/E2%26S19_01.pdf). Miss rates ran from 2.13% (1/47) to 97.87% (46/47). The 47 joints were counted on 2D X-ray images, and 45 of them were on the same board; the paper does not say clearly whether every machine tested both boards. The three tomosynthesis machines did better than the one laminography machine. The sample is small and the paper is old; verify new machines again.
[^bscan]: For using boundary scan when there are not enough test points, see [Keysight: Enhancing Board Test Coverage with Boundary-Scan](https://www.keysight.com/blogs/en/tech/bench/2024/08/13/enhancingboardtestcoveragewithboundary-scan); for the bed of nails needing a fixture made for each board, see [Keysight: In-Circuit Test](https://www.keysight.com/blogs/en/tech/educ/2024/in-circuit-test). That a flying probe needs no fixture and is slow per board is common knowledge; the article does not say so directly.
[^hass]: For doing HALT before HASS, see [ESPEC: Performing HASS Testing](https://espec.com/na/chamber_faq/answer/performing_hass_testing); for burn-in staying within the design limits, see [PCBSync: HALT & HASS](https://pcbsync.com/halt-hass-testing/).
[^halt]: For the definitions of HALT, HASS and HASA, see 3.1.4–3.1.6 on the [public page of IEC 62506:2023](https://standards.iteh.ai/catalog/standards/iec/22d810c5-0dd8-4cb9-b4da-f4c424649ca1/iec-62506-2023). It notes that the L is for Limit, and that "Life" was an early mistake. For how HALT differs from DVT, see [ESPEC](https://espec.com/na/chamber_faq/answer/accelerated_reliability_getting_started).
[^ort]: For units picked at random from the line during mass production, see [Ongoing reliability test](https://en.wikipedia.org/wiki/Ongoing_reliability_test). The customer decides how many and how often. Tracing the whole batch is common practice (a rule of thumb).
