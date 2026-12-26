---
source: hardware/tutorial/05-trial-run.md
source_sha: 5d3a1e84319e
---

# 5. Trial run validation

**Goal**: follow the customer's build schedule and run with real material, real operators and real shifts, to prove the equipment holds up under mass-production conditions.

## Background: the customer's build schedule

A **build** is a planned trial production run of the customer's product. A consumer-electronics brand usually splits NPI (New Product Introduction) into several phases, roughly Proto → EVT → DVT → PVT → MP (prototype → engineering verification test → design verification test → production validation test → mass production)[^build]. For details, see [How NPI phases line up with equipment delivery](../explanation/npi-phases.md). Ask the customer in which phase the equipment must be on the line. On the Falcon line it was before PVT. Whatever the phase, it must be ready by the customer's build date. **Builds do not wait for anyone.**

## What happened on the Falcon line at this step

On the first day of the PVT build, yield was 94%. Half of the NG (no good) parts were AOI (automated optical inspection) false calls (overkill, also called false rejects). Thirty percent were broken glue beads, and a few were raised screws (screws not fully seated). The customer asked for an NG analysis to be sent every evening before 9 p.m.

## What the PM (project manager) does

1. **Prepare before the build**: spare parts, a shift plan for the debugging staff (ask the customer how many shifts they will run), operator training, and SOPs (standard operating procedures) posted at the stations. Also agree on two things with the customer in writing: when to stop the line, and the ramp-up plan, with UPH (units per hour), yield and OEE (overall equipment effectiveness) targets for each week.
2. **Close the data loop every day**: output, yield, NG Pareto chart, downtime → send to the customer the same evening. For a template and the filled-in report of day 1, see the [trial-run daily NG report](../reference/templates/build-daily-report.md).
3. **Sort the NG parts**: first sort them into "equipment issue / incoming-material issue / operator issue (how the work is done) / false call", then rank the top 3 within each group. Count overkill and escapes (missed defects) separately.
4. **Put issues into the MIL (master issue list)**: every top issue gets an owner and a date, and is covered in the next morning's meeting. If defective parts may get through, do not wait for the meeting: stop the line or hold the suspect parts at once, and tell the customer within 30 minutes. See [Handle an abnormality on the line](../how-to/handle-line-abnormality.md).
5. **Build report**: when the build ends, write a summary: what was achieved, open issues, and the improvement plan for the next phase.
6. **Pass the "start mass production" gate**: when the trial run ends, compare the results with the week 1 target of the ramp-up plan, write the [mass-production risk report](../../core/how-to/mass-production-risk-report.md) and go through the [mass-production readiness checklist](../reference/checklists/mp-readiness.md). The customer's decision maker decides.

## Deliverables

- [ ] Stop rules and ramp-up plan, agreed with the customer
- [ ] Daily build report, every evening
- [ ] Incoming-material abnormality report (with photos and quantities; ask the customer to confirm who is responsible)
- [ ] Operator training records; SOPs posted at the stations
- [ ] Build summary report
- [ ] Mass-production risk report, signed by the decision maker

## How the Falcon line handled it

- AOI overkill: the team collected 300 NG images with the customer's re-check results, adjusted the thresholds and added samples. The overkill rate went down from 3% to 0.5%. At the same time, known defective samples were tested again, and not one escaped. The report states the number of samples and the confidence level; see [how to verify an escape rate](../reference/metrics.md#escape-zero).
- Broken glue beads: FA (failure analysis) found glue residue on the needle tip. Automatic needle wiping was added, once every 200 pieces.
- Raised screws on the first day: caused by burrs in the screw holes of the incoming parts. An incoming-material abnormality report was sent to the customer. These do not count against the equipment's yield.
- Torque NG parts and more raised screws a few days later: this time the incoming parts were good. The screwdriver bit was worn and slipping, and nobody was tracking bit life. The team added a bit-life counter that forces a bit change at 20,000 screws, and a real-time check of the torque curve. Same symptom, different cause; for how to dig down to it, see [Root-cause thinking](../../core/explanation/root-cause-thinking.md). For how to write the report, see the [completed FACA](../../core/reference/templates/faca.md#example) (failure analysis and corrective action).

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the EVT, DVT and PVT phases and their purpose. See the footnote and [How NPI phases line up with equipment delivery](../explanation/npi-phases.md). They are industry habit; no single international standard defines them.
    - This handbook's advice: sorting NG parts into four groups before ranking the top 3, sending the report the same evening, telling the customer within 30 minutes, and comparing the end of the trial run with the week 1 target of the ramp-up plan.
    - The yield, the overkill rate, 300 images, 200 pieces and 20,000 screws are numbers of the Falcon line (a fictional project), not recommended values.

## Check yourself

1. During trial runs, what data must be reported to the customer every day?
2. Into which four groups do you first sort the NG parts? Why count overkill and escapes separately?
3. When you adjust AOI thresholds to reduce overkill, what must you confirm at the same time?

??? note "Answers"
    1. Output, yield, NG Pareto and downtime.
    2. Equipment, incoming material, operator and false call. Overkill costs capacity and money; an escape sends a bad part to the customer.
    3. That escapes have not gone up: test the known bad samples again, and not one may get through.

## Next step

After the trial run, write the risk report and ask the decision maker whether mass production can start. Then read [6. Mass-production ramp-up](06-ramp.md).

[^build]: For the purpose of each phase, see the [Instrumental EVT DVT PVT white paper](https://instrumental.com/wp-content/uploads/2020/10/EVT-DVT-PVT-Whitepaper.pdf): EVT selects the design intended for production, DVT verifies mass-production yield with one production-worthy design, and PVT verifies mass-production yield at mass-production speed.
