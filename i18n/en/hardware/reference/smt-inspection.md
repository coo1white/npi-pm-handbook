---
source: hardware/reference/smt-inspection.md
source_sha: 1650e6212a31
---

# SMT and test stations quick reference

On an electronics assembly line, each inspection step covers one part of the job. (SMT: surface-mount technology.) The question asked most often in interviews and on the line is: **at which station should this defect have been caught? Why was it not caught?**

## What each station can and cannot find

| Station | Full name | Can find | Cannot find |
|---|---|---|---|
| SPI | Solder Paste Inspection | Volume, area, height, offset and bridging of the solder paste after printing | Solder joint quality after reflow |
| AOI | Automated Optical Inspection | On visible joints: insufficient solder, bridging, offset, missing parts, reversed polarity, tombstoning | Joints under BGA, QFN and similar parts (light cannot reach them) |
| AXI | Automated X-ray Inspection | Under BGA/QFN: voids, bridging, head-in-pillow, insufficient solder | Electrical function; some HiP (head-in-pillow) is also hard to judge |
| ICT | In-Circuit Test | Opens, shorts, component values, orientation (probes touch the test points) | Function and performance; nets the test points do not reach |
| FCT | Functional Test | Runs the whole board as designed: functions, communication, power sequencing | Exactly which part or which joint failed (finding it needs FA, failure analysis) |
| Aging / burn-in | — | Early failures (infant mortality) | Design margin problems need reliability testing |

(BGA: ball grid array; QFN: quad flat no-lead. Both have joints underneath the package.)

## Vision inspection on equipment lines

Vision inspection in automated equipment (appearance, dimensions, presence, orientation) has the same problem:

- **Overkill** (false reject): a good part is judged NG (no good). It costs capacity and money.
- **Escape**: a defective part is judged OK and **reaches the customer**. Usually required to be 0.
- Before tuning parameters, first build a **set of samples known to be good or bad** (golden sample / limit sample). After every change, check overkill and escape at the same time. Never trade escapes for less overkill.

## Judgment criteria

Whether a solder joint is acceptable is judged by IPC-A-610 (Acceptability of Electronic Assemblies) and the customer's specification, according to the product class (Class 1/2/3). See the [industry standards quick reference](standards.md).

## Check yourself

1. Why can AOI not find head-in-pillow under a BGA? Which station should be used?
2. A board passes ICT but fails FCT. How do you locate the fault next?
3. Overkill and escape: which one affects the customer? When you tune a threshold, how do you watch both at the same time?
