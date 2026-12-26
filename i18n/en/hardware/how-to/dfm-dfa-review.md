---
source: hardware/how-to/dfm-dfa-review.md
source_sha: f79d16d7d068
---

# Do a DFM/DFA review

- **DFM** (Design for Manufacturing): is the product easy to **make**? Can the parts be machined, located and inspected consistently?
- **DFA** (Design for Assembly): is the product easy to **assemble**? This covers the number of parts, the assembly direction and how hard the assembly is.

For an automation equipment maker, the DFM/DFA review asks one question: **can automated equipment make this product reliably, at high speed and with high yield?**

**Result**: a DFM report the customer can use to decide "change the product or not".

## Steps

Before you quote, go through steps 1 and 2 quickly, and write what you find into the assumptions of the quote. After you win the job, do all five steps in full. If you did not raise an issue at quotation, it is hard to ask for money later; see [the common cases of who pays](#who-pays).

1. **Get all the inputs**: product 3D and 2D drawings (with tolerances), BOM (bill of materials), process flow, incoming material specifications, appearance standards. If the customer only shows files on a screen and does not send them, ask for them through the official channel, and list each missing file in the assumptions of the report.
2. **Go through the check items for each process step** (see the "Check items" table below). For each issue, record: a screenshot of the location, a description of the issue, the impact on the equipment (cycle time / yield / cost), a suggestion, and the severity.
3. **Internal review**: mechanical, controls, vision and process engineers go through it together and confirm that the issues and suggestions hold up. The engineering manager and the quality manager must be there too: they decide whether it can be done and whether a risk is acceptable.
4. **Review with the customer**: go through it item by item. The customer decides: "accept the suggestion and change the design" / "do not change it; the equipment side finds a way" / "do not change it; accept the risk". **Record the decision.** You will need it later at acceptance. Discuss the impact on cost and delivery separately; see ["Who pays" below](#who-pays).
5. **Follow up**: each of the three decisions has its own next step:
    - **The design changes**: when the customer changes the design, update the drawing revision and confirm again that the issue is closed.
    - **No change, the equipment side finds a way**: put it on the [issue list (MIL)](../../core/how-to/run-mil.md) with one owner and one date. Close it only when the solution has been tried and works.
    - **No change, accept the risk**: put it in the [risk register](../../core/how-to/risk-register.md). Write who accepted it, who watches it, and the review date. If it happens, move it to the issue list the same day.

## Who does what in the review meeting

The PM runs the meeting, but **the PM does not make the technical decisions**. Agree on the roles before the meeting, so that the loudest voice doesn't decide.

| Role | What they do in the meeting |
|---|---|
| PM (runs it) | Sets the agenda and the time. Goes through the issues one by one. Writes down the conclusion, the owner and the date for each on the spot. For an open one, writes who decides and by when. Sends the minutes the same day |
| Engineering manager | Decides whether the process and the equipment can do it, and which solution to use. Answers for the effect on cycle time and yield |
| Quality manager | Decides whether a quality risk is acceptable, and how the inspection and release standards are set |
| Mechanical, controls, vision and process engineers | Present the issues and the evidence, and make suggestions |
| Customer (in the customer review) | Decides whether to change the design, and whether to accept a risk |

- If engineering and quality disagree, the PM doesn't choose for them. Write down both sides' reasons and costs, and ask their manager or the customer to decide by an agreed date.
- When someone says "OK" in the meeting, the minutes say who agreed to what, and on what conditions. For the format, see [Meeting minutes](../../core/reference/templates/meeting-minutes.md).

## Check items (from the automation point of view)

| Category | What to check |
|---|---|
| Locating datum | Is there a stable locating hole or locating surface? Are the drawing datum, the fixture datum surface and the inspection datum the same? Does the fixture press on a machined surface? |
| Tolerance | Are the tolerances of key dimensions within what the equipment can do? After tolerance stack-up, is there still enough margin? For the method, see [How to calculate tolerance stack-up](#tolerance-stack) |
| Assembly direction | Can parts be assembled from one direction, top-down? How many times must the part be flipped? |
| Picking | Is there a flat surface or feature to pick by suction or to grip? |
| Protecting cosmetic surfaces | Which surfaces are cosmetic (they must be marked on the drawing)? Will suction cups, grippers or fixtures touch them? At which station is the protective film put on, and at which is it peeled off? |
| Material and surface treatment | Which material, and which surface treatment (anodizing, painting, plating)? Will glue stick to it? Will reflections disturb the camera? Do the incoming parts carry oil or mold release agent? |
| Mistake-proofing | Is a part symmetrical, so it could go in the wrong way around? Does it have a mistake-proofing feature? |
| Fastening | Can the number and specification of the screws be standardized? Is a hole so close to an edge that the edge will deform? |
| Dispensing / welding | Is the glue path continuous? Can vision locate it? Is there enough room for glue overflow? |
| Inspection | Can the camera see the features that must be inspected? Is there enough contrast? |
| Code position | Which side is the code on? Can it still be scanned after assembly? Will the fixture, glue or the next part cover it? |
| Static electricity (ESD) | Are there parts sensitive to static? Which stations need grounding, anti-static materials or an ionizing fan? Peeling off film easily creates static |
| Repair and taking apart | After a part is judged NG (no good), can it be taken apart and reworked? Which parts are scrapped when you do? Where parts are glued for good, is there another way to hold them in place? |
| Changeover | Which locating and picking features do later models share with this one? Does a changeover swap only the fixture, or must mechanisms change too? |
| Incoming material | Can the incoming packaging (tape and reel, tray, bulk) be loaded automatically? |

## What one item in a DFM report looks like

| # | Location | Issue | Impact | Suggestion | Severity | Customer decision |
|---|---|---|---|---|---|---|
| 3 | Screw hole, right side of mid-frame | Hole center is 1.2 mm from the edge; the edge deforms 0.05 mm during screw fastening | Dispensing position shifts; estimated yield loss 1–2% | Move the hole inward to ≥ 2.0 mm; if that is not possible, add a hold-down fixture to the equipment | High | Design not changed; the equipment side adds a hold-down fixture, with a DOE (design of experiments) first to verify it. Cost open: we quote by Friday of week 3, and we make the fixture only after both sides confirm in writing |

### Who pays: do not write it down as settled {#who-pays}

The sentence in a DFM report that hurts you most is "at the equipment maker's cost". You wrote the report, so it may count as a promise as soon as you send it. Once the customer signs, it is even harder to take back. "The design will not change" and "who pays" are two decisions. Discuss them separately and record them separately.

Who pays how much depends on the contract and the evidence. Common cases (rules of thumb; the contract decides):

| Case | How it usually goes |
|---|---|
| It was already on the drawing at quotation, and we did not raise it | It is hard to ask for money now; mostly we pay. So do a first DFM check before you quote |
| We raised it at quotation and wrote it into the assumptions of the quote | Negotiate the extra cost based on those assumptions |
| After the quote, the customer changed the drawing or raised the requirements | Treat it as a change: price and delivery are negotiated again together |
| Both sides had a part in it | Agree on a split, or trade it for something else, such as a later delivery date or a follow-up order. Put that in writing too |

Until it is settled, write in the report: "cost open + who quotes + reply by which day". The PM (project manager) should not agree to pay in the meeting. Align with sales and your manager first.

## How to calculate tolerance stack-up {#tolerance-stack}

Every part can be within tolerance and the assembly may still not fit, because errors add up. There are two methods:

- **Worst case**: assume every error is at its worst at the same time, and simply add them. As long as every part is within tolerance and no error source is missing from the list, the assembly will never exceed the result. But it is conservative, and it pushes you to make every part expensively.
- **RSS (Root Sum Square)**: assume errors are sometimes large and sometimes small and partly cancel out. Square them, add them, and take the square root. It is closer to reality in high volume, but it has conditions.

### Worked example: the Falcon line's screw-fastening station

Question: how far apart can the center of the screwdriver bit and the center of the screw hole be at most? Assume samples showed that a screw goes in reliably within ±0.15 mm. We look at one direction only (X). The numbers are examples:

| Error source | Tolerance (mm) | Squared |
|---|---|---|
| Hole position on the incoming part (relative to the locating hole) | ±0.10 | 0.0100 |
| Gap between the fixture's locating pin and the locating hole | ±0.05 | 0.0025 |
| Repeatability of the servo stage | ±0.03 | 0.0009 |
| Wobble of the screwdriver bit | ±0.05 | 0.0025 |
| **Worst case**: simply add | **±0.23** | |
| **RSS**: √0.0159 | **±0.126** | Sum 0.0159 |

Worst case: 0.23 > 0.15, fail. RSS: 0.126 < 0.15, pass. **When the two disagree, you cannot pick the nicer one to report.** Check whether the conditions for RSS are met.

When every item is centered, roughly normally distributed and independent, and its tolerance equals 3σ, the ±0.126 from RSS is also 3σ. On that basis, the chance that one screw is outside ±0.15 in X is about 0.04%. But if the fixture wears on one side after long use and everything shifts by 0.05 mm, the chance goes up to about 0.9%. And that is one screw in one direction. If a product had 4 screws, independent of each other, it would be about 3.4%, and an FPY (first pass yield) of ≥ 99.0% would be impossible.

### When you cannot use RSS

If any of these is true, use worst case, or get measured data first and then calculate[^rss]:

- **Errors shift to one side**: fixture wear, mold dimensions off to one side, thermal expansion. RSS assumes the average is in the middle
- **Items depend on each other**: several dimensions come from the same mold, the same fixture or the same clamping. They shift together and do not cancel out
- **No process data, or the process capability is too low**: the supplier cannot state a Cpk (process capability index), or only removes bad parts by 100% inspection
- **Very few items, or one item is most of the total**: there is not much that can cancel out. In this example, the incoming hole position is 63% of the sum of squares, so you must get its real distribution
- **Even one case out of range is unacceptable**: safety is involved, or the equipment or the product would be damaged
- **Very small quantities**: with only a few machines or a few dozen parts, statistics do not help
- **The customer requires worst case**

This example meets at least two of these: the fixture wears on one side, and the incoming hole position is most of the total. So you cannot release it on the RSS value of 0.126. By worst case it **fails**, and you need a different solution.

### What to do when the result is not good enough

Work on the largest item first. The Falcon line has two options:

- **Ask the customer to tighten the hole position to ±0.05**: worst case 0.18, still a fail; RSS 0.092. Tightening the tolerance alone is not enough, and the part gets more expensive.
- **Add a camera that takes a picture of the hole before fastening and corrects the position**: the two items "incoming hole position" and "fixture gap" are replaced by one vision error (calibration included) of ±0.03, which you must confirm by measuring. Worst case: 0.03 + 0.03 + 0.05 = 0.11, **a pass even in the worst case**. The price is the cost of the camera and the time for the picture, which must fit into the design CT (cycle time) of 5.1 s.

When you write the conclusion into the DFM report, state which method you used and why it may be used.

!!! note "Not every tolerance needs a stack-up"
    A glue bead width of 0.3 ± 0.05 mm is the tolerance of one dimension by itself. No parts add up here. What matters is Cpk (whether the glue width has enough process capability) and GR&R (gage repeatability and reproducibility: how much the readings scatter when the camera measures again, or when someone else measures). See the [metrics quick reference](../reference/metrics.md).

## Check yourself

1. What does DFM focus on, and what does DFA focus on?
2. What three decisions can the customer make on a DFM issue? Why must they be recorded?
3. From the automation point of view, name at least five categories of DFM check items.
4. Worst case fails and RSS passes. How do you decide whether to go ahead?
5. The customer says: "We will not change the design; you find a way on the equipment." What do you write about cost in the DFM report?
6. In the DFM review meeting, the engineering manager says it can be done, and the quality manager says the risk is too high. What does the PM do?

??? note "Answers"
    1. DFM: is the part easy to make, so that it can be machined, located and inspected reliably? DFA: is the product easy to assemble? It looks at the number of parts, the assembly direction and the difficulty.
    2. Accept the suggestion and change the design; do not change it, and the equipment side finds a way; do not change it, and accept the risk. You need it later at acceptance, and cost and delivery depend on it, so write down who decided and when.
    3. For example: locating datum, tolerance, picking, protecting cosmetic surfaces, mistake-proofing. The others are in the "Check items" table.
    4. Check the conditions for RSS first: errors are centered and independent, no item dominates, you have process data, no safety is involved, and the customer does not require worst case. If one fails, use worst case and do not go ahead, or get measured data first.
    5. Write "cost open", who quotes, and by which day you answer. Do not write "at the equipment maker's cost".
    6. Do not choose for them. Write down the reasons and the cost on both sides, and ask their manager or the customer to decide by an agreed date.

## Next step

Take one drawing you are working on and go through the "Check items" table. Write up the issue that hurts yield most, in the format of "What one item in a DFM report looks like".

- Before the review meeting: [technical design review checklist](../reference/checklists/tech-review.md)

[^rss]: For the conditions (centered, independent, enough items with none dominating, tolerance equal to 3σ), see [Scholz, Tolerance Stack Analysis Methods](https://faculty.washington.edu/fscholz/DATAFILES498B2008/TOLSTACK.pdf) (1995, a Boeing research report, on the University of Washington website). It also warns that real results are often not as good as calculated. For the definitions of worst case and RSS, see [PTC Creo Help: Types of Tolerance Stackup](https://support.ptc.com/help/creo/creo_pma/usascii/model_analysis/eztol/types_of_tol_stackup.html). The last three points are engineering experience.
