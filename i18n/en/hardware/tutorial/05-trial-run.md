---
source: hardware/tutorial/05-trial-run.md
source_sha: c5841f6cbe73
---

# 5. Trial run validation

**Goal**: follow the customer's build schedule and run with real material, real operators and real shifts, to prove the equipment holds up under mass-production conditions.

## Background: the customer's build schedule

A consumer-electronics brand usually splits NPI (New Product Introduction) into several phases, roughly Proto → EVT → DVT → PVT → MP (prototype → engineering verification test → design verification test → production validation test → mass production). For details, see [How NPI phases line up with equipment delivery](../explanation/npi-phases.md). The equipment maker's equipment usually goes onto the line in the DVT or PVT phase, and it must be ready by the customer's build date. **Builds do not wait for anyone.**

## What happened on the Falcon line at this step

On the first day of the PVT build, yield was 94%. Half of the NG (no good) parts were AOI (automated optical inspection) false calls (false rejects, also called overkill). Thirty percent were broken glue beads, and a few were raised screws (screws not fully seated). The customer asked for an NG analysis to be sent every evening before 9 p.m.

## What the PM does

1. **Prepare before the build**: spare parts, a shift plan for the debugging staff (trial runs often run two shifts), operator training, and SOPs (standard operating procedures) posted at the stations.
2. **Close the data loop every day**: output, yield, NG Pareto chart, downtime → send to the customer the same evening.
3. **Sort the NG**: first sort into "equipment issue / incoming material issue / operator method issue / false call", then rank the top 3 within each group. Count false rejects (overkill) and missed defects (escapes) separately.
4. **Put issues into the MIL (Master Issue List)**: every top issue gets an owner and a date, and is covered in the next morning's meeting.
5. **Build report**: when the build ends, write a summary: what was achieved, open issues, and the improvement plan for the next phase.

## How the Falcon line handled it

- AOI false rejects: the team collected 300 NG images with the customer's re-inspection results, adjusted the thresholds and added samples. The false reject rate went down from 3% to 0.5%. At the same time, known defective samples were used to confirm that missed defects stayed at 0.
- Broken glue beads: FA (failure analysis) found glue residue on the needle tip. Automatic needle wiping was added, once every 200 pieces.
- Raised screws: caused by burrs in the screw holes of the incoming parts. An incoming-material abnormality report was sent to the customer. These do not count against the equipment's yield.

## Check yourself

1. During trial runs, what data must be reported to the customer every day?
2. Into which four groups do you first sort the NG? Why count false rejects and missed defects separately?
3. When you adjust AOI thresholds to reduce false rejects, what must you confirm at the same time?
