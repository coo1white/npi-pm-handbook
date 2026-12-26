---
source: hardware/explanation/npi-phases.md
source_sha: 903c3eb48d0b
description: "How Proto, EVT, DVT, PVT and MP at the brand line up with the equipment maker's delivery: what must be ready for which build, and why the two are hard to match."
---

# How NPI phases line up with equipment delivery

## Two timelines: what happens in EVT, DVT and PVT { #two-timelines }

A consumer-electronics brand develops its product on one timeline. The equipment maker delivers its equipment on another. The hard part of the PM's (project manager's) job is to make the two timelines **mesh**: the equipment must be ready before the customer's build (trial production run) that needs it, while the customer's product design is still changing.

| Phase at the brand / CM (contract manufacturer) | What is being validated | What the equipment maker is usually doing |
|---|---|---|
| Proto (prototype) | Can the concept be built at all? | Receives the RFQ (request for quotation), assesses feasibility, gives early DFM (design for manufacturing) feedback |
| EVT (Engineering Verification Test) | Does the design meet the functional requirements? Choose one design that can be mass-produced | Concept and DR (design review), DOE (design of experiments) on key processes; the product design will still change |
| DVT (Design Verification Test) | Does the design meet the full specification, including reliability? The parts now come from mass-production molds | Builds and debugs the equipment, runs FAT (factory acceptance test); some equipment starts going onto the line to support builds |
| PVT (Production Validation Test) | Can the mass-production process and equipment produce stably at mass-production speed? | SAT (site acceptance test), best finished before PVT starts and passed before PVT ends at the latest; support for the trial run, with the equipment validated under mass-production conditions |
| MP / Ramp (mass production / ramp-up) | Output ramps up to the planned capacity | Ramp-up support, pushing yield and OEE (overall equipment effectiveness), handover |

!!! note
    These phase names are industry habit. We found no international standard that defines them. Brands differ a little: some split a phase into P1/P2, and some add an EVT2. For the V, some write "Verification", and some write "Validation" in all three names[^names]. The logic is the same everywhere: first validate the design, then validate production.

    **With every new customer, ask for their own phase definitions and exit criteria first.** Do not reuse the ones from your last customer.

## How many units in each phase, and what state the fixtures are in

The equipment maker must ask about two things first. **How many units** decides whether this build uses manual fixtures or the automation line. **The state of the parts and fixtures** decides whether the data measured now counts.

| Phase | Typical size[^formlabs] | High-volume consumer electronics[^instrumental] | State of the parts and fixtures |
|---|---|---|---|
| EVT | 20–50 units | 100–1,000 units | Parts may come from soft tooling (cheap trial molds with a short life). Functional test stations must already be in place and collecting data |
| DVT | 50–200 units; big projects go above 1,000 | 300–2,000 units | Parts come from hard tooling, the molds for mass production. Test stations have their upper and lower limits set, and you start to look at real yield |
| PVT | 500 units or more, or at least 5% of the first mass-production run | 1,000–20,000 units | Molds and design no longer change. Fixtures and test stations must be validated before the build starts. The units made are meant to be sold |

The right column is a few times to a few tens of times bigger than the left one, mainly because the products sell in different volumes (our inference). **Do not plan with the numbers in this table. Ask the customer for the number of units and the date of each build.**

## Why this is hard

1. **The design keeps changing, but the equipment must be built first.** For a 3C (consumer electronics) assembly line, it often takes 8–12 weeks from the design freeze (DR) to FAT (a rule of thumb; other industries take longer: some equipment makers say custom assembly equipment for medical or automotive customers takes from 35 to more than 40 weeks from design to completion[^leadtime]). And the customer's product may still change during DVT. So the DR must identify which parts depend closely on the product (fixtures, vision programs) and design them to be **quick to swap**. Parts that do not depend on the product (machine frame, motion platform) are built first.
2. **Build dates do not wait.** A customer build involves hundreds or thousands of suppliers. If one piece of equipment is late, the build will not be delayed for it. If the equipment is not ready, the customer will use manual work or another supplier's solution for now, and your order for the next phase is at risk.
3. **Acceptance criteria change by phase.** In DVT, the equipment may only need to "produce good parts". UPH (units per hour) and Cpk (process capability index) targets apply only from PVT. Before each phase ends, the PM must confirm **the acceptance target for the next phase with the customer in writing**, so the equipment is not judged by mass-production standards too early.

## Example: the two timelines of the Falcon line

The equipment maker's milestones come from the [tutorial](../tutorial/index.md). The customer's column is an illustration worked out from them. "Week N" for a milestone means the end of that week.

| Project week | Customer's product | Equipment maker T | Where the two sides mesh |
|---|---|---|---|
| Weeks 1–3 | EVT | Breaks down the requirements, makes the concept, **DR in week 3** | Hole positions and glue path of the mid-frame may still change, so fixtures and vision programs are designed to be swapped, and the machine frame is frozen first |
| Weeks 4–10 | DVT | Orders long-lead parts, assembles, debugs, **FAT in week 10** | FAT needs the customer's real mid-frames. If they are not there yet, run UPH with replica parts first, and add yield and Cpk when the real parts arrive |
| Weeks 11–14 | End of DVT, preparing material for PVT | **Ships in week 11**, installs the line, **SAT in week 14** | If SAT does not pass, PVT can only use a manual line for the time being |
| Weeks 15–16 | PVT | Supports the trial run, delivers an NG (no good) analysis every day | The first time that real material, real operators and real shifts all come together |
| From the end of week 16 | **Mass production in week 16**, full output within 6 weeks (week 17 = ramp-up week 1) | Ramp-up support, handover | From 300 UPH up to 600 UPH |

**Plan backward from the customer's build date to see whether the schedule is tight** (if you only plan forward from "how fast we can finish", you cannot see whether you will make that date):

1. PVT starts at the beginning of week 15, so SAT must be done by week 14.
2. FAT to SAT takes 4 weeks (1 week to ship out, 3 weeks for transport and installation), so FAT must be done by week 10.
3. DR is in week 3. That leaves only 10 − 3 = **7 weeks** for building and debugging, even less than the usual 8–12 weeks.

At the usual 8–12 weeks, FAT would fall in weeks 11–15 and SAT in weeks 15–19, which is 1–5 weeks later than PVT needs. So on this line, the long-lead parts must be ordered in the first week after DR, and single stations are pre-assembled and debugged before all the parts have arrived.

What really happened: the lead time of the servo motors went from 4 to 6 weeks, and FAT slipped to week 11. Building took 8 weeks. The PVT date did not move. The lost week could only come out of shipping and installation: 4 weeks were squeezed into 3, and SAT was still in week 14. **Equipment can be late. The customer's build will not wait.** On the day you know you will be late, tell the customer the impact and how you will catch up. For how to do it, see the case [A UPH gap one week before acceptance](../cases/uph-gap-before-buyoff.md).

## Next step

Ask the customer for the date and the number of units of each build. Count back from each date, and write the latest day for SAT, FAT and DR.

- How to set the dates and where to put the buffer: [build a project schedule](../../core/how-to/build-schedule.md)

[^formlabs]: For the number of units and the state of molds and fixtures, see [Formlabs: From POC to EVT, DVT, PVT, and Mass Production](https://formlabs.com/blog/validation-testing-product-development-poc-evt-dvt-pvt-mp/).
[^instrumental]: For the number of units, soft and hard tooling, and the requirements for test stations, see the [Instrumental: EVT DVT PVT Whitepaper (PDF)](https://instrumental.com/wp-content/uploads/2020/10/EVT-DVT-PVT-Whitepaper.pdf). It does not say what volume these numbers are for; "high volume" is our inference from the numbers and its example schedule.
[^names]: For "Validation" in all three names, see the [Instrumental online handbook](https://instrumental.com/build-better-handbook/evt-dvt-pvt). For names differing between organizations, with some using "Verification", see [Autodesk](https://www.autodesk.com/products/fusion-360/blog/learn-what-to-test-during-evt-dvt-and-pvt-which-results-to-document-and-how-connected-design-workflows-support-the-move-into-production/).
[^leadtime]: About 35 weeks for a medical device project and at least 40 weeks for a car headlamp assembly system: these are statements by two equipment makers in [Assembly Magazine (2020-09)](https://www.assemblymag.com/articles/95848-automated-assembly-systems-trimming-the-timeline). The same article also has examples cut to 8–18 weeks.
