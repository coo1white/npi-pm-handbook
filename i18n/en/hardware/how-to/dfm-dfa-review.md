---
source: hardware/how-to/dfm-dfa-review.md
source_sha: 0b5f92ef2be7
---

# Do a DFM/DFA review

- **DFM** (Design for Manufacturing): is the product easy to **make**? Can the parts be machined, located and inspected in a stable way?
- **DFA** (Design for Assembly): is the product easy to **assemble**? Number of parts, assembly direction, how hard each step is.

For an automation equipment maker, the DFM/DFA review asks one question: **can automated equipment make this product in a stable way, at high speed and with high yield?**

**Result**: a DFM report the customer can use to decide "change the product or not".

## Steps

1. **Get all the inputs**: product 3D and 2D drawings (with tolerances), BOM (bill of materials), process flow, incoming material specifications, appearance standards.
2. **Go through the check items for each process step** (see the table below). For each issue, record: a screenshot of the location, a description of the issue, the impact on the equipment (cycle time / yield / cost), a suggestion, and the severity.
3. **Internal review**: mechanical, electrical control, vision and process engineers go through it together and confirm that the issues and suggestions hold up.
4. **Review with the customer**: go through it item by item. The customer decides: "accept the suggestion and change the design" / "do not change it; the equipment side finds a way" / "do not change it; accept the risk". **Record the decision.** You will need it later at acceptance.
5. **Follow up**: when the customer changes the design, update the drawing revision and confirm again that the issue is closed.

## Check items (from the automation point of view)

| Category | What to check |
|---|---|
| Locating datum | Is there a stable locating hole or locating surface? Is it the same datum used for inspection? |
| Tolerance | Are the tolerances of key dimensions within what the equipment can do? After tolerance stack-up, is there still enough margin? |
| Assembly direction | Can parts be assembled from one direction, top-down? How many times must the part be flipped? |
| Picking | Is there a flat surface or feature to pick by suction or to grip? Could picking scratch a cosmetic surface? |
| Mistake-proofing | Is a part symmetrical, so it could go in the wrong way round? Does it have a mistake-proofing feature? |
| Fastening | Can the number and size of screws be made the same? Is a hole so close to an edge that it will deform? |
| Dispensing / welding | Is the glue path continuous? Can vision locate it? Is there enough room for glue overflow? |
| Inspection | Can the camera see the features that must be inspected? Is there enough contrast? |
| Incoming material | Can the incoming packaging (tape and reel, tray, bulk) be loaded automatically? |

## What one item in a DFM report looks like

| # | Location | Issue | Impact | Suggestion | Severity | Customer decision |
|---|---|---|---|---|---|---|
| 3 | Screw hole, right side of mid-frame | Hole center is 1.2 mm from the edge; the edge deforms 0.05 mm during screw fastening | Dispensing position shifts; estimated yield loss 1–2% | Move the hole inward to ≥ 2.0 mm; if that is not possible, add a hold-down fixture to the equipment | High | Design not changed; the equipment side adds a fixture, at the equipment maker's cost |

## Check yourself

1. What does DFM focus on, and what does DFA focus on?
2. What three decisions can the customer make on a DFM issue? Why must they be recorded?
3. From the automation point of view, name at least five categories of DFM check items.
