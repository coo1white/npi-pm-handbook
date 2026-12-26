---
source: hardware/heron/index.md
source_sha: 98b8b445f541
---

# A complete set of project documents: Heron (fictional)

These are the 17 documents of one hardware project, from kickoff to the lessons learned review, all filled in and in agreement with each other. They are for anyone who wants to see what a finished document looks like.

**Start with the first one, the [project charter](charter.md).** The "Document list" has all 17 in date order; read down the list. If you have little time, pick one path under "Read by what you want to learn".

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.
>
> Status: not checked against public sources yet. An AI wrote these documents and another AI checked the numbers and how they fit together. Nobody who works in the field has read them yet. Ask a colleague who knows the work to read them before you use them; for anything about safety, ask a safety engineer first.

- **Try it yourself:** [Practice with Heron](exercises.md), 4 exercises.
- **Download the Excel files:** the [BOM and cost sheet](/assets/downloads/heron-bom-cost-en.xlsx), where you change a unit price and the cost and the break-even quantity follow; and the [GR&R worksheet](/assets/downloads/heron-grr-en.xlsx), where you can put in your own readings.

## The project at a glance

| Item | Details |
|---|---|
| Product | A door-open alarm for commercial freezers. It runs on a battery and sounds when the door has been open for more than 60 seconds |
| Who makes it, and for whom | Manufacturer H designs and builds it. Customer B buys it and installs it. All documents are written by Manufacturer H |
| Dates | 2026-01-05 kickoff, July 20 mass production start, August 28 handover, September 4 lessons learned review |
| Delivery | The first 1,500 units went out on time on July 31. The handover to mass production was 7 days late |
| First pass yield (share of units that pass the first time) | 91.0% in the first trial build, 97.7% in the second, 98.4% in the last week before handover |
| Total unit cost | RMB 35.10, target ≤ RMB 36.00 |
| One-time investment | RMB 418,300, total budget RMB 429,000 |
| Issues and changes | 24 issues, 23 of them closed at handover. 4 engineering changes |

## A few terms first

| Term | Meaning |
|---|---|
| EVT, DVT | Engineering verification and design verification: build a small number of units to see whether the design is good enough |
| PVT1, PVT2 | Two trial builds with the mass production molds and line, 500 units and 300 units |
| G0 to G6 | Stage gates. The project enters the next stage only when the conditions are met. This is called passing the gate, or the stage exit |
| Cavity, insert | The lower housing mold makes 2 parts per shot, and each position is called a cavity. An insert is a small piece of the mold that can be replaced on its own |
| First shots, first articles | First shots are the first parts from a new mold. First articles are the first few parts you measure before the line starts or after the machine is changed over to this mold |
| ST1 to ST7 | The 7 stations: fit the sealing ring, fit the circuit board and battery, close the housing and drive the screws, leak test, functional test, labels and visual inspection, packing |
| GR&R, Ppk | GR&R (gage repeatability and reproducibility) is how much of the tolerance is taken up by gauge error; smaller is better. Ppk (initial process capability) is how far the dimensions stay from the specification limits; larger is better |
| ID numbers | MIL- is an issue, ECN- is a change, DFM- is a comment made before tooling, SC is a special characteristic, DF- is a design failure, PF- is a process failure |

## Document list

All dates are in 2026. Each document contains only what was known on the day it was written. Anything added later is marked with its date. The "How to read" section near the end of each document is commentary and is the exception.

| Document | Written on | Question it answers | Who signs |
|---|---|---|---|
| [Project charter](charter.md) | January 5 | Why do it, what counts as success, how much to spend, when to deliver | Project sponsor; Customer B's representative confirms |
| [Project schedule](schedule.md) | January 9, replanned May 22, note added September 4 | Which day each task happens, and what a delay affects | Project sponsor; Customer B's representative confirms the milestones |
| [DFM review report](dfm.md) | January 23, note added September 4 | What to change before tooling, and who carries the risk of not changing | Customer B's representative |
| [Weekly reports](weekly-reports.md) | May 8 to August 21, 5 reports selected | Is the project green, yellow or red now, and whose help is needed | No signature |
| [Design FMEA (DFMEA)](dfmea.md) | May 22, Rev B, note added September 4 | Where the design may fall short, and what is still not proven | Quality engineer, project manager |
| [Design verification report (DVT)](dvt-report.md) | May 22 | Can the design go into a trial build | Customer B's representative |
| [Leak failure analysis report (FACA)](faca-leak.md) | June 26 | Why units leaked, and what proves it is fixed | Project manager |
| [Measurement system and process capability report](msa-capability.md) | June 26, note added July 2 | Can the gauges be trusted, and are the parts made consistently enough | Project manager |
| [Trial build report](trial-report.md) | June 26 | Can the line and the molds move on to preparation for mass production | Project sponsor |
| [Package the customer approves before mass production (PPAP)](ppap.md) | July 3, approval result added July 15, note added August 28 | What proves we can build to the drawing consistently | Customer B's representative |
| [Bill of materials (BOM) and cost sheet](bom.md) | August 28, Rev D | Which parts are used, what one unit costs, how many units to break even | Project sponsor |
| [Change records (ECN)](ecn.md) | August 28, handover version | What was changed, what it cost, and from which unit on the change applies | Project sponsor |
| [Master issue list (MIL)](mil.md) | August 28, handover version | Which issues came up, and what proves they are closed | The quality engineer checks the evidence; the production supervisor takes over the list |
| [Process FMEA (PFMEA)](pfmea.md) | August 28, Rev D | What can go wrong at each station, and what prevents it | Quality engineer, project manager |
| [Control plan](control-plan.md) | August 28, version 1.3 | What each station controls, and what to do when it is out of limits | Project manager |
| [Ramp-up and handover report](ramp-handover.md) | August 28 | Can it be handed to production, and what is still not finished | Production supervisor |
| [Lessons learned review](retro.md) | September 4 | How much of what was promised was delivered, and which documents to change next time | Project sponsor |

The BOM, change records, issue list, PFMEA and control plan are shown in their version from handover day.

## Read by what you want to learn

- **See how a project moves:** [Charter](charter.md) → [Schedule](schedule.md) → [DFM](dfm.md) → [DVT](dvt-report.md) → [Trial build](trial-report.md) → [PPAP](ppap.md) → [Handover](ramp-handover.md) → [Lessons learned](retro.md).
- **See how one problem is handled.** Follow the 27 units that leaked in the first trial build: [Weekly report](weekly-reports.md) for W23 → [Issue list](mil.md), MIL-013 → [Leak FACA](faca-leak.md) → [Gauges and capability](msa-capability.md) → [Change records](ecn.md), ECN-003 → [Trial build](trial-report.md).
- **See how the quality documents fit together.** Keep your eye on SC1, the seal groove depth: [DFMEA](dfmea.md) → [PFMEA](pfmea.md) → [Control plan](control-plan.md) → [Gauges and capability](msa-capability.md) → [PPAP](ppap.md).

## Which document feeds which

An arrow points to the document that uses the other one. Only the main links are drawn. When you change a document, follow the arrows and check the ones downstream.

```mermaid
flowchart TD
  accTitle: Which Heron document uses which
  accDescr: Each arrow points from a document to the one that uses it. The charter leads to the schedule and the handover report. The schedule and the issue list lead to the weekly reports. DFM leads to the DFMEA and the DVT report. DVT leads to the DFMEA, the trial build and the PPAP. The trial build, the issue list and the measurement report lead to the leak FACA. The FACA leads to the change records and the PFMEA. The change records lead to the BOM and the PPAP. The DFMEA leads to the PFMEA. The PFMEA and the measurement report lead to the control plan. The control plan and the trial build lead to the PPAP, then the handover report, and last the lessons learned review
  charter["Project charter"] --> schedule["Project schedule"]
  schedule --> weekly["Weekly reports"]
  dfm["DFM report"] --> dvt["DVT report"]
  dfm --> dfmea["DFMEA"]
  dvt --> dfmea
  dvt --> trial["Trial build report"]
  trial --> faca["Leak FACA"]
  mil["Issue list"] --> weekly
  mil --> faca
  msa["Measurement and capability report"] --> faca
  faca --> ecn["Change records"]
  ecn --> bom["BOM"]
  dfmea --> pfmea["PFMEA"]
  faca --> pfmea
  pfmea --> cp["Control plan"]
  msa --> cp
  dvt --> ppap["PPAP"]
  trial --> ppap
  ecn --> ppap
  cp --> ppap
  charter --> ramp["Handover report"]
  ppap --> ramp
  ramp --> retro["Lessons learned review"]
```

## How this differs from the blank templates and the Falcon tutorial

- To fill one in yourself, use the [blank templates](../../core/reference/templates/index.md).
- To learn what to do at each step, read the [Falcon tutorial](../tutorial/index.md). Falcon is another fictional project. Don't mix its numbers with Heron's.
- Learn from Heron how much detail to write and how the documents agree. Take the numbers and pass/fail limits from your own customer's requirements.

## Next step

Read the [project charter](charter.md) first and compare: which section is missing from your own kickoff document? Ask your project sponsor today.
