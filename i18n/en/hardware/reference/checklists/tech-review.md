---
source: hardware/reference/checklists/tech-review.md
source_sha: 55d22e9df666
---

# Technical design review checklist

**Requirements**

- [ ] Every item of the ERS (equipment requirement specification) has a reply (meets / partly meets / does not meet)
- [ ] Definitions and test methods for the acceptance criteria (UPH (units per hour), yield, Cpk (process capability index), GR&R (gauge repeatability & reproducibility), OEE (overall equipment effectiveness)) are clear
- [ ] Incoming material specifications and tolerances confirmed

**Cycle time**

- [ ] Design CT (cycle time) worked back from OEE: 3600 ÷ contract good-part UPH × contract OEE. Falcon line: 3600 ÷ 600 × 85% = 5.1 s, 15% shorter than the takt time of 6.0 s; see the [worked example](../metrics.md#uph-oee-example)
- [ ] Cycle time allocation table: every station's CT ≤ design CT. The margin for stops and material changes is already in the design CT (an OEE target of 85–90% leaves 10–15%); do not subtract it again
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

- [ ] Layout drawing confirmed; dimensions fit the space on site
- [ ] Loading and unloading method and material supply route make sense
- [ ] Enough space for operation and maintenance; wear parts such as suction cups, screwdriver bits and glue valves can be changed without taking mechanisms apart

**Changeover and expansion**

- [ ] Changeover time and method defined
- [ ] Compatibility with later product models considered

**Safety**

- [ ] Risk assessment report available (ISO 12100); every danger point has a protective measure
- [ ] Safety light curtains, door locks, emergency stops, two-hand start and similar designed in; the required Performance Level (PL) and the light curtain safety distance are calculated
- [ ] Meets the customer's safety specifications and local regulations. For what each standard covers and which edition is current, see the [industry standards quick reference](../standards.md#machine-safety)

**Software and data**

- [ ] MES (manufacturing execution system) / traceability connection method confirmed
- [ ] Every scanning station can read the code: its position, whether it is covered after assembly, and what happens when it cannot be read
- [ ] How data (parameters, results, images) is stored, and for how long, confirmed

**Cost and delivery**

- [ ] Cost breakdown within budget, or the difference explained
- [ ] Long-lead parts identified
