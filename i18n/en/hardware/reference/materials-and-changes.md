---
source: hardware/reference/materials-and-changes.md
source_sha: 4debf49efe0a
description: "Quick reference for materials and changes in NPI: BOM, AVL and ECN terms, substitute parts, EOL, late deliveries, price increases and failed incoming material."
---

# Materials and change management quick reference

In the NPI (New Product Introduction) phase, what most often stops a build (trial production run) from starting on the line is not the equipment. It is **materials** and **changes**.

## Terms

| Term | Meaning |
|---|---|
| BOM | Bill of Materials |
| AVL (Approved Vendor List) | **Who you may buy from** |
| AML (Approved Manufacturer List) | **Whose parts, and which manufacturer part numbers,** you may use[^aml]. Many factories call both lists "AVL", so ask which one is meant first |
| Long-lead parts (long lead time) | Parts whose lead time is longer than the margin in the plan. Order them as soon as the design is frozen; if that is still too late, get written agreement first (including who pays if a design change scraps them), then pre-order or reserve capacity before the freeze |
| ECR (Engineering Change Request) | A **request**: it states the problem and a suggestion. It is not approved yet |
| ECO (Engineering Change Order) | An **order**: after approval, it states what to change and who changes it |
| ECN (Engineering Change Notice) | A **notice**: it tells everyone involved what changed and when it takes effect. Companies split ECO and ECN differently and put them in a different order; some merge them into one form[^eco]. Ask which form means "approved, go ahead". This handbook says ECN for all of them |
| PCN (Product Change Notification) | The original manufacturer's notice of a **change**: the part is still sold, but its process, factory, material or marking has changed |
| PDN (Product Discontinuance Notice) | The original manufacturer's notice that it will **stop making** the part, with the last order date and the last shipping date. Some manufacturers call it an EOL notice |
| EOL | End of Life: the part is no longer made |
| LTB (Last Time Buy) | Before the last order date, you buy all you will need from then on, in one go. A common window: order within 6 months of the notice and take delivery within 12 months. Some manufacturers give 12 + 6 months[^pcn]. Follow the text of the notice |
| IQC | Incoming quality control (incoming inspection) |
| MRB | Material Review Board: decides what to do with nonconforming material (return, sort, rework, accept by concession, scrap) |
| Deviation | Asked for **before the work is done**: the customer agrees in writing that a limited quantity, or work within a limited time, may differ from the specification |
| Waiver (accept by concession) | The nonconformity is found only **after the parts are made or have arrived**, and the customer agrees in writing to accept this batch as it is |

People often mix up deviation and waiver, and some systems simply merge them into one form[^waiver]. You will not go wrong if the form states three things: **which batch, how many parts, and until which day**. Neither one changes the drawing. If you want to work this way from now on, use an ECN.

### Why you buy only from the AVL, even when it is urgent {#why-avl}

The right part number is not enough. The AVL controls **who you buy from**. On the spot market, parts with the same manufacturer and the same part number may have an unclear history. They may be refurbished or fake, and you often cannot tell from the look or the label. If you find out only after soldering, you rework or scrap the whole board.

When it is urgent, look in this order: other sources on the list → stock you can transfer from other projects → only if that is not enough, propose a new source to the customer. A new source must be **approved first and checked for fakes, and only then used on the line**. Do not use it first and do the paperwork later.

## Four questions for putting an ECN in place

This section covers what to do after approval. For what comes before (how to raise the change, how to assess it, who may approve it), follow the five steps in [Manage a change](../../core/how-to/change-control.md). The four questions here belong to its step 4, "set the effective point and tell people".

When the customer issues an ECN, the PM (project manager) must answer at once:

1. **Effective point**: from which build, which serial number, which day does the new revision start?
2. **What happens to old stock**: work in progress, inventory, goods in transit: use them up, rework them or scrap them? Who pays?
3. **Document sync**: were the BOM, drawings, programs, SOPs (standard operating procedures) and inspection standards all updated together?
4. **Traceability**: can you find out which serial numbers are the old revision and which are the new one?

Besides the four questions, confirm two things with the customer before you switch (common practice[^ppap-sup]; the customer's contract and quality requirements decide):

- **Do we need to verify and submit again?** Ask this even when the ECN comes from the customer. If the part was submitted under PPAP (Production Part Approval Process), ask [which level to submit](quality-tools.md#ppap-levels) and who approves it. Until it is approved, do not ship what was made to the new revision.
- **Do we need to tell the customer?** When the change does not come from the customer, for example you change your own process, supplier or production site, or you receive a PCN from the original manufacturer, first check whether the contract and the quality agreement ask for notice or approval. If they do not say, ask the customer, and switch only after you have the answer in writing.

### Filled-in example: a new mid-frame revision on the Falcon line {#ecn-example}

On the first day of the trial run there were a few raised screws (screws not fully seated), caused by burrs in the screw holes of the mid-frame. (The raised screws from bit wear a few days later are a different problem.) In week 2 of the ramp-up, Customer A issues an ECN: the screw holes get a chamfer, and the mid-frame goes from Rev B (the revision after [CR-004](../../core/reference/templates/change-request.md#example) moved a screw hole) to Rev C. The outline and the assembly dimensions stay the same, so the two revisions are interchangeable.

The figures below are for one line only, L2, from a stock count before work starts that day. The line takes in 400 parts/h × 20 h = 8,000 parts per day. Rev C needs 3 days to arrive and be verified, so the line switches at the start of day 4. CM (contract manufacturer) F fills in this table; Equipment maker T fills in the screw-fastening and AOI (automated optical inspection) cells. The table covers only material that is not yet in a finished product: finished products made with Rev B ship as normal and can be traced by serial number. (The numbers are fictional.)

**How much Rev B must be used before the switch**: 8,000 × 3 = 24,000 parts. All 9,600 parts in stock are used, plus 24,000 − 9,600 = 14,400 parts from the goods in transit.

| Where Rev B is | Parts | What to do with them | Who pays |
|---|---|---|---|
| Work in progress (on the line, not finished) | 400 | Finish as normal; AOI checks 100% for raised screws | No extra cost |
| Stock (at the line + in the warehouse) | 9,600 | Use up | No extra cost |
| In transit, can be used before the switch | 14,400 | Use up | No extra cost |
| In transit, cannot be used in time | 8,000 | Put on hold first. After Rev C has run stably for one full day, return them to the mid-frame supplier to add the chamfer, then inspect and receive them again as Rev C | Customer A: 8,000 × RMB 2 = RMB 16,000 |
| **Total** | **32,400** | 24,400 used up, 8,000 reworked | **RMB 16,000** |

| The four questions | The answer this time |
|---|---|
| Effective point | L2, start of day 4. The serial number is written at the loading station, in loading order. The last one at the stock count is L2-044000. Rev B runs up to **L2-068000**; from **L2-068001** it is Rev C |
| Old stock | See the table above. In transit in total: 14,400 + 8,000 = 22,400 parts |
| Document sync | BOM, mid-frame drawing, incoming inspection standard (add the chamfer size), screw-fastening program, AOI program, SOP. The new versions are reviewed in advance and take effect together at the moment of the switch |
| Traceability | From L2-068001 on, the MES (manufacturing execution system) accepts only the Rev C part number and raises an alarm if Rev B is scanned. All Rev B left at the line goes back to the warehouse at the switch. Rev C verification parts use separate trial serial numbers and do not take up regular ones |

Three things that are easy to miss:

- **To see who pays, look at the drawing first.** The Rev B drawing said nothing about burrs or a chamfer, and the supplier made the parts to the drawing. So this is a design change, and Customer A pays. If the drawing had said it and the supplier had not done it, it would be an incoming-material defect, and the supplier would pay. In the end, the contract decides. The hours Equipment maker T needs to verify screw fastening and AOI again with Rev C are also quoted separately as a design change. They are not in the RMB 16,000.
- **The 8,000 parts on hold are your fallback.** If Rev C has a problem right after the switch, they are enough to go back to Rev B for one day.
- **Split "in transit" when you ask**: what has already been shipped, what is finished at the supplier but not shipped, and what has only just been started? Parts you can stop and change at the supplier's factory are the cheapest.

## Changing a part: substitute parts (including "pin-to-pin compatible" parts the original manufacturer recommends after EOL)

**Tell the customer when you change a part, and wait for the customer's written approval before it goes on the line.** This means changing to a different part number, not loading a new reel of the same part.

"Compatible" is only what the original manufacturer says. Before using it on the line, at least:

- **Compare the datasheets item by item**: electrical parameters, package and pad dimensions, temperature range
- **Soldering conditions**: moisture sensitivity level (MSL), maximum reflow temperature, plating on the terminals (lead-free or not). When the MSL goes from 1 to 3, the time allowed after opening the bag goes from unlimited to 168 hours[^msl]. The controls in the warehouse and at the line must change too
- **Environmental rules**: ask the original manufacturer for the RoHS (EU limits on hazardous substances) and REACH (EU chemicals regulation) declarations and the material composition of this exact part number, then check them against the customer's own list of banned substances. Lead-free is only one item; it does not mean RoHS compliant[^rohs]
- **Firmware**: for parts with an ID, registers or an instruction set (flash memory, sensors, power management), the firmware may not recognize the new part even if the pins are the same. Flash memory, for example: a generic driver identifies the chip by the parameter table inside it (SFDP). If that table is incomplete or wrong, the driver must be changed[^flash]. Let a firmware engineer look first, then try the part
- **Marking**: the printed marking, the position of the polarity dot, the direction in the reel and the barcode may all differ. Update the placement program, the AOI part library and the IQC pictures together. Otherwise parts are placed the wrong way around, or good boards are rejected in large numbers
- **Small-batch verification**: function, and reliability if needed; record which serial numbers used which part
- **Written approval from the customer**, then update the AML, AVL and BOM

### At EOL, work out "what do we build with until the process is finished?"

When the notice arrives, start two things at the same time: verify the substitute part, and calculate the LTB quantity.

LTB quantity = use until the substitute part is ready + after-sales spare parts + scrap allowance − stock on hand − ordered but not yet arrived

Example: 20,000 pieces are used per month. Verifying the substitute part and getting the customer's approval takes 5 months. After-sales needs 6,000 pieces. The scrap allowance is 2% of production use. There are 25,000 pieces in stock and none in transit. LTB = 100,000 + 6,000 + 2,000 − 25,000 = **83,000 pieces**. (The numbers are fictional.)

Estimate the "5 months" on the late side: if verification slips, you run out of parts, and after the last order date you cannot buy any more.

Before you order, ask the customer one thing: if the substitute part is approved early and the LTB stock is not used up, who pays for the rest? Put it in an email.

## Material shortage: when a supplier cannot deliver on time

1. First confirm the impact: how big is the shortage, which build does it affect, and is there float (spare time) on the critical path?
2. Work on several options at the same time: ask the supplier to expedite or deliver in batches, use other sources on the AVL (even when it is urgent, do not go around the AVL; see [above](#why-avl)), transfer stock from other projects, or change the build order.
3. Tell the customer early: the current status, the impact, your plan, and what the customer needs to decide.

## A supplier wants a higher price and will stop shipping unless you sign

The contract price is still valid, but the supplier threatens to stop shipping. Common practice is to protect supply first and argue later. On the same day, work out three numbers: how many days your stock will last, how soon a second supplier can deliver, and what one day of line stop costs.

- If the stock lasts until the second supplier delivers: negotiate based on the contract.
- If it does not: sign a temporary price first. Limit it to a period and a quantity, and write that the original contract is still valid and that you keep the right to claim the difference back. Legal reviews it; purchasing and finance approve it.

Either way, do three more things that day. Start the second supplier (if the customer has not approved this part from them, get approval first), or the same thing will happen again. Ask the supplier for proof: how much the raw material went up, and what share of this part's cost it is. And if a build or the price will be affected, tell the customer. For the full steps, see [The supplier raises the price: sign, or no deliveries](../../core/how-to/supplier-price-hike.md).

## Incoming material fails inspection, but the line needs it urgently

Do not release it quietly. A signature from the factory manager cannot replace the customer's either. Go in this order:

1. **Quarantine**: label the whole batch and put it on hold in stock. Also find the parts that are already on the line.
2. **Work out the time**: how many more hours can the line run? Is there good material in another batch or another warehouse?
3. **Call the MRB** and get a decision within a few hours. Four common choices:
    - **100% sorting**: when the defect can be measured and sorted out. Inspect the good parts again before they go to the line.
    - **Rework**: when the parts can be repaired with an approved method. After the repair, inspect them again to the original specification.
    - **Accept by concession**: when the parts cannot be sorted, but the risk has been assessed and is acceptable. If the parts do not meet the customer's specification, you need a written waiver from the customer, with the batch number, quantity and time limit. Record which serial numbers used them.
    - **Return**: when safety or function is affected, or the defect gets worse over time. Stopping the line is better than using them.
4. **Send the supplier a SCAR** (Supplier Corrective Action Request), and ask for a date for replacement parts. For material the customer specified, tell the customer at once, and have the customer push the supplier with you.

!!! warning "Tightened inspection does not save this batch"
    Tightened inspection is one level in the sampling standards: when several batches in a row from the same supplier have problems, **the batches that come later** are sampled under a stricter plan. The common rule: when 2 of 5 or fewer consecutive batches are not accepted, change from normal to tightened[^tighten]. A batch that has already failed does not become acceptable because you sample it again, or sample it more strictly. It can only be sorted, reworked, accepted by concession, or returned.

## Check yourself

1. When an ECN takes effect, there are 2 weeks of work in progress on the line. Which four questions must you answer?
2. The original manufacturer says the part is pin-to-pin compatible. Why must you still verify it?
3. Incoming material fails AQL (acceptance quality limit) inspection, and the line will run out of material soon. What can you do? What must you not do?
4. The supplier says: "Next week's batch will be 0.02 mm out of tolerance. Can you use it?" Do you ask for a deviation or a waiver? What if the error is only measured after the goods arrive?
5. In the example, change the goods in transit to 30,000 parts and leave everything else the same. How many parts must be reworked? Does the total still add up?
6. You are short of one chip. A spot-market dealer says they have the same manufacturer and part number. Can you buy it and use it on the line? In what order do you look for parts?
7. The contract price is still valid, but the supplier will stop shipping unless you sign a price increase. Which three numbers do you work out that day? If you have to sign, how?

[^aml]: For the definitions, see [PTC Windchill Help: AML and AVL](https://support.ptc.com/help/wnc/r12.0.2.0/en/Windchill_Help_Center/SUMA_AmlAvlAbout.html): for one OEM part number, the two lists give the approved manufacturer parts and the approved vendor parts.
[^ppap-sup]: For example, the [Littelfuse supplier PPAP manual](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf) (2021): moving tooling or changing the process, factory or material is not allowed without written permission; without an approved PSW (Part Submission Warrant) you cannot ship, except under interim approval. This is one customer's own rule.
[^eco]: Both versions exist: in the [Arena glossary](https://www.arenasolutions.com/resources/glossary/engineering-change-order-form/), an approved ECO is carried out through an ECN; in [PTC's explanation](https://www.ptc.com/en/blogs/plm/what-is-an-engineering-change-notification), the order is ECR → ECN → ECO.
[^pcn]: The industry standards for these notices are J-STD-046 (changes) and J-STD-048 (discontinuance). For 6 months to order and 12 months to ship, see [Altera's PCN/PDN page](https://www.altera.com/quality/pcn-pdn-adv); for 12 months to order plus 6 more months to receive, see [Texas Instruments: product change notification](https://www.ti.com.cn/quality-reliability/quality/product-change-notification.html). Viewed 2026-12-22.
[^waiver]: The US Department of Defense handbook [MIL-HDBK-61A, section 6.3](https://www.product-lifecycle-management.com/mil-hdbk-61a-6-3.htm) says that a request made during or after manufacture used to be called a waiver. The two follow the same rules and were often confused, so both are now called deviation. A deviation does not change the drawing or other controlled documents.
[^msl]: MSL 1 has no limit; MSL 3 is 168 hours (at up to 30 °C / 60% RH). See [Texas Instruments application note SPRABY1, Table 2-1](https://ti.com/lit/spraby1). Levels follow J-STD-020; storage and baking follow J-STD-033.
[^rohs]: EU RoHS now restricts ten substances, and lead is only one of them. See the [European Commission's RoHS page](https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en). Viewed 2026-12-22.
[^flash]: See the [Linux kernel documentation: SPI NOR framework](https://www.kernel.org/doc/html/v7.1/_sources/driver-api/mtd/spi-nor.rst.txt).
[^tighten]: For the switching rules, see [SQC Online: Switching Rules (ISO 2859-1)](https://www.sqconline.com/switching-rules-iso-2859-1). The 3rd edition of ISO 2859-1 came out in 2026; for the exact numbers, follow the edition named in the contract.
