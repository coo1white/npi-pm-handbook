---
source: hardware/reference/checklists/tech-review.md
source_sha: cf6b198f391f
---

# Technical design review checklist

Go through it before the DR (design review). For every item, you must be able to point to the document that shows it. If you cannot, do not tick it. Put every item without a tick on the [issue list (MIL)](../../../core/how-to/run-mil.md), with one owner and a date. Do not freeze the design while an open item can still change the design or the price.

**Requirements**

- [ ] Every item of the ERS (equipment requirement specification) has a reply (meets / partly meets / does not meet)
- [ ] Definitions and test methods for the acceptance criteria (UPH (units per hour), yield, Cpk (process capability index), GR&R (gage repeatability and reproducibility), OEE (overall equipment effectiveness)) are clear
- [ ] Incoming material specifications and tolerances have a source: a written reply from the customer, or a drawing revision

**Cycle time**

- [ ] Design CT (cycle time) worked back from OEE: 3600 ÷ contract good-part UPH × contract OEE. Falcon line: 3600 ÷ 600 × 85% = 5.1 s, 15% shorter than the takt time of 6.0 s; see the [worked example](../metrics.md#uph-oee-example)
- [ ] Cycle time allocation table: every station's CT ≤ design CT. The margin for stops, material changes, slow running and defects is already in the design CT (a contract OEE of 85% leaves 15%); do not subtract it again
- [ ] The contract OEE has a basis: measured values from a similar line, or a figure from the customer. 85% is often called "world class", and most factories are closer to 60%[^wcoee]. Do not use 85% as a default
- [ ] Bottleneck station identified, with a plan to speed it up or run stations in parallel

**Accuracy**

- [ ] Accuracy chain (locating → motion → inspection) calculated for key dimensions; states whether worst case or RSS (root sum square) was used and why it may be used, see [tolerance stack-up](../../how-to/dfm-dfa-review.md#tolerance-stack)
- [ ] Drawing datum, fixture datum surface and inspection datum are the same; where they are not, the difference is in the accuracy chain
- [ ] Items where accuracy is borderline have a DOE (design of experiments) or sample-build verification plan

**Process**

- [ ] New or unfamiliar processes marked, with a verification plan
- [ ] Material and surface treatment confirmed; sample results for glue adhesion and camera images available
- [ ] Cosmetic surfaces marked; places touched by suction cups, grippers and fixtures are protected
- [ ] For parts sensitive to static: grounding, anti-static materials and ionizing fans are in the concept
- [ ] DFM (design for manufacturing) issues fed back to the customer, with decisions; who pays for added fixtures and cameras is agreed, or marked as open with a reply date

**Layout and ergonomics**

- [ ] Layout drawing sent to the customer, who has confirmed in writing that it fits; doors, columns, air pressure and power on site have measured values, or the drawing says who will give them and by when
- [ ] Loading, unloading and the material supply route are on the layout drawing, with how often material is refilled and how much each time
- [ ] Space for operation and maintenance is dimensioned on the layout drawing; wear parts such as suction cups, screwdriver bits and glue valves can be changed without taking mechanisms apart

**Changeover and expansion**

- [ ] If the line changes over: time, steps and parts to change are written down. If not: the customer has confirmed in writing that it runs one model only
- [ ] For later product models, a list shows what can be shared and what must change; if there are none, write "none"

**Safety**

- [ ] Risk assessment report available ([ISO 12100](../standards.md#machine-safety)); every danger point has a protective measure
- [ ] Safety light curtains, door locks, emergency stops, two-hand start and similar designed in; the required Performance Level (PL) and the light curtain safety distance are calculated
- [ ] Meets the customer's safety specifications and local regulations. For what each standard covers and which edition is current, see the [industry standards quick reference](../standards.md#machine-safety)

**Software and data**

- [ ] MES (manufacturing execution system) / traceability interface document received, or the concept says who will give it and by when
- [ ] Every scanning station can read the code: its position, whether it is covered after assembly, and what happens when it cannot be read
- [ ] Where data (parameters, results, images) is stored, and for how long, is written into the design

**Cost and delivery**

- [ ] Cost breakdown within budget, or the difference explained
- [ ] Long-lead parts listed with lead time, latest order date and who orders them. For each part: what happens if it is 2 weeks late, and whether to order it before the DR (design review)

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the 85% and 60% OEE figures (see the footnote). For tolerance stack-up, static protection ([ESD](../standards.md#esd)) and machine safety, the sources are on the linked pages.
    - This handbook's advice: all the other items. They are questions to ask in the review, not clauses of a standard.
    - 600 UPH, 85% and 5.1 s are contract values of the Falcon line (a fictional project).

[^wcoee]: [OEE.com: World-Class OEE](https://oee.com/world-class-oee): the 85% comes from Seiichi Nakajima's 1984 book and applies to discrete manufacturing. Most manufacturing companies are closer to 60%, and no single target suits every company.
