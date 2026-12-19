---
source: hardware/explanation/npi-phases.md
source_sha: 879050b57a12
---

# How NPI phases line up with equipment delivery

## Two timelines

A consumer-electronics brand develops its product on one timeline. The equipment maker delivers its equipment on another. The hard part of the PM's (project manager's) job is to make the two timelines **mesh**: the equipment must be ready before the customer's build that needs it, while the customer's product design is still changing.

| Phase at the brand / CM (contract manufacturer) | What is being validated | What the equipment maker is usually doing |
|---|---|---|
| Proto (prototype) | Can the concept be built at all? | Receives the RFQ (request for quotation), assesses feasibility, gives early DFM (design for manufacturing) feedback |
| EVT (Engineering Verification Test) | Does the design meet the functional requirements? | Concept and DR (design review), DOE (design of experiments) on key processes; the product design will still change |
| DVT (Design Verification Test) | Does the design meet the full specification, including reliability? | Builds and debugs the equipment, runs FAT (factory acceptance test); some equipment starts going onto the line to support builds |
| PVT (Production Validation Test) | Can the mass-production process and equipment produce stably? | SAT (site acceptance test) and trial runs; the equipment must be validated under mass-production conditions |
| MP / Ramp (mass production / ramp-up) | Output ramps up to the planned capacity | Ramp-up support, pushing yield and OEE (overall equipment effectiveness), handover |

!!! note
    Brands name and divide their phases a little differently. Some split a phase into P1/P2; some add an EVT2. But the logic is the same everywhere: first validate the design, then validate production.

## Why this is hard

1. **The design keeps changing, but the equipment must be built first.** Building equipment often takes 8–12 weeks, and the customer's product may still change during DVT. So the DR must find out "which parts depend closely on the product" (fixtures, vision programs) and design them to be **quick to swap**. Parts that do not depend on the product (frame, motion platform) are built first.
2. **Build dates do not wait.** A customer build involves hundreds or thousands of suppliers. If one piece of equipment is late, the build will not be delayed for it. If the equipment is not ready, the customer will use manual work or another supplier's solution for now, and your order for the next phase is at risk.
3. **Acceptance criteria change by phase.** In DVT, the equipment may only need to "produce good parts". UPH (units per hour) and CPK (process capability index) targets usually come in PVT. The PM must agree with the customer on **the acceptance target for each phase**, so the equipment is not judged by mass-production standards too early.

## What this means for the equipment maker's PM

- Plan backward from the customer's build dates. Do not plan forward from "how fast we can finish".
- Make the product-specific parts modular and swappable, so you can respond quickly when an ECN (engineering change notice) arrives.
- Before each phase ends, confirm the next phase's targets and acceptance criteria with the customer **in writing**.
