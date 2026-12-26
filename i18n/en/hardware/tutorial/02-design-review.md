---
source: hardware/tutorial/02-design-review.md
source_sha: 02f37c71a640
---

# 2. Design review and DFM

**Goal**: before you spend money building, answer three questions: **Can it be done? What does it cost? Does the product need to change?**

## What happened on the Falcon line at this step

After the first draft of the concept, the process team found two problems. The screw holes are at the edge of the mid-frame, so the frame deforms during screw fastening, and this moves the dispensing position. And the glue bead that the AOI (automated optical inspection) must check is 0.3 mm ± 0.05 wide, which is right at the limit of the current camera's accuracy. On top of that, the quote was 12% above the customer's budget.

## What the PM (project manager) does

1. **Run the technical design review**: go through the [technical design review checklist](../reference/checklists/tech-review.md) item by item: cycle time allocation (plan every station to the design CT (cycle time) of 5.1 s, not 6 s), accuracy chain (locating → motion → inspection), station layout, changeover, safety, maintenance.
2. **Assess feasibility**: give a conclusion for each key process: "proven solution exists / needs validation (by DOE (design of experiments) or sample builds) / high risk". Put the items that need validation **into the schedule**. Do not wait until FAT (factory acceptance test) to find out.
3. **Give DFM/DFA (design for manufacturing / design for assembly) feedback to the customer**: collect the difficulties caused by the product design (hole positions, locating datums, glue paths) into a DFM report. Make suggestions and let the customer decide whether to change the product. See [Do a DFM/DFA review](../how-to/dfm-dfa-review.md).
4. **Break down the cost**: split it into BOM (bill of materials), outsourced machining, labor hours, travel and on-site work, and risk reserve, and look for places to cut cost. See [Do cost analysis and cost-down](../how-to/cost-down.md).
5. **DR (design review)**: pass the internal review first, then review with the customer. Once the customer signs, the design is frozen. **From then on, every change goes through [change control](../../core/how-to/change-control.md) first.** Once it is approved, issue an ECN (engineering change notice). NASA's systems engineering handbook works the same way: set the baseline at the review, and approve every later change first.[^cm]

## Deliverables

- [ ] Concept description (layout drawing, cycle time allocation table, working principle of the key stations)
- [ ] Feasibility assessment table + validation plan for key processes
- [ ] DFM report (issue, impact, suggestion, customer decision)
- [ ] Cost breakdown table
- [ ] DR meeting minutes and sign-off

## How the Falcon line handled it

- Frame deformation during fastening: changing the order, to dispense first and fasten afterward, was not possible (the glue would contaminate the parts). In the end the team added a **hold-down fixture** that clamps the edge of the mid-frame. A DOE confirmed deformation < 0.02 mm.
- Glue bead inspection: switched to a camera one step higher in resolution, cost +1.5%. This was not added to the quote (it shows up as an overspend at close-out). It went into the risk register and was marked as mitigated.
- Price: fully automatic sorting of NG (no good) parts was replaced with an NG lane where a person re-checks them (the customer agreed), and screw feeding was changed from a robot arm to a vibratory bowl feeder + linear feeder. This brought the price back within budget.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: freeze after the review, and approve a change before making it. See the footnote. For DFM, see [Do a DFM/DFA review](../how-to/dfm-dfa-review.md).
    - This handbook's advice: the three levels of feasibility, how to split the cost, and doing the internal review before the customer review.
    - The bead width, the deformation, and the quote and cost percentages are numbers of the Falcon line (a fictional project).

## Check yourself

1. What are the three levels of conclusion in a feasibility assessment? What should you do with items that "need validation"?
2. Can the PM decide alone to change the product because of a DFM finding? How should the PM move the issue forward?
3. After the DR is signed off, what process must a design change go through? Why?

??? note "Answers"
    1. Proven solution, needs validation, high risk. Put the items that need validation into the schedule; do not wait until FAT to find out.
    2. No. Write a DFM report with the problem, the impact and a suggestion, and let the customer decide.
    3. Change control first, and an ECN only after approval. The signed-off design is a frozen baseline, so the cost of a change must be clear first.

## Next step

Once the DR is signed, freeze the drawings, and ask purchasing to order the long-lead parts within the first week. Then read [3. Build and FAT](03-build-fat.md).

[^cm]: [NASA Systems Engineering Handbook, section 6.5: Configuration Management](https://www.nasa.gov/reference/6-5-configuration-management/): the product baseline is typically set when the Critical Design Review (CDR) is complete. After that, a change is proposed, evaluated and approved before it is made.
