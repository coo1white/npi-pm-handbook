---
source: hardware/reference/materials-and-changes.md
source_sha: 32d9c7780ec2
---

# Materials and change management quick reference

In the NPI (New Product Introduction) phase, what most often stops a build (trial production run) from starting on the line is not the equipment. It is **materials** and **changes**.

## Terms

| Term | Meaning |
|---|---|
| BOM | Bill of Materials |
| AVL (Approved Vendor List) | **Who you may buy from** |
| AML (Approved Manufacturer List) | **Whose parts, and which manufacturer part numbers,** you may use[^aml]. Many factories call both lists "AVL", so ask which one is meant first |
| Long-lead parts (long lead time) | Parts whose lead time is longer than the margin in the plan; they must be ordered, or capacity reserved, before the design is frozen |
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

## Four questions for putting an ECN in place

When the customer issues an ECN, the PM (project manager) must answer at once:

1. **Effective point**: from which build, which serial number, which day does the new revision start?
2. **What happens to old stock**: work in progress, inventory, goods in transit: use them up, rework them or scrap them? Who pays?
3. **Document sync**: were the BOM, drawings, programs, SOPs (standard operating procedures) and inspection standards all updated together?
4. **Traceability**: can you find out which serial numbers are the old revision and which are the new one?

### Filled-in example: a new mid-frame revision on the Falcon line {#ecn-example}

In the trial run there were raised screws (screws not fully seated), caused by burrs in the screw holes of the mid-frame. In week 2 of the ramp-up, Customer A issues an ECN: the screw holes get a chamfer, and the mid-frame goes from Rev A to Rev B. The outline and the assembly dimensions stay the same, so the two revisions are interchangeable.

The figures below are for one line only, L2, from a stock count before work starts that day. The line takes in 400 parts/h × 20 h = 8,000 parts per day. Rev B needs 3 days to arrive and be verified, so the line switches at the start of day 4. CM (contract manufacturer) F fills in this table; Equipment maker T fills in the screw-fastening and AOI (automated optical inspection) cells. (The numbers are fictional.)

**How much Rev A must be used before the switch**: 8,000 × 3 = 24,000 parts. All 9,600 parts in stock are used, plus 24,000 − 9,600 = 14,400 parts from the goods in transit.

| Where Rev A is | Parts | What to do with them | Who pays |
|---|---|---|---|
| Work in progress (on the line, not finished) | 400 | Finish as normal; AOI checks 100% for raised screws | No extra cost |
| Stock (at the line + in the warehouse) | 9,600 | Use up | No extra cost |
| In transit, can be used before the switch | 14,400 | Use up | No extra cost |
| In transit, cannot be used in time | 8,000 | Put on hold first. After Rev B has run stably for one full day, return them to the mid-frame supplier to add the chamfer, then inspect and receive them again as Rev B | Customer A: 8,000 × 2 yuan = 16,000 yuan |
| **Total** | **32,400** | 24,400 used up, 8,000 reworked | **16,000 yuan** |

| The four questions | The answer this time |
|---|---|
| Effective point | L2, start of day 4. The serial number is written at the loading station, in loading order. The last one at the stock count is L2-044000. Rev A runs up to **L2-068000**; from **L2-068001** it is Rev B |
| Old stock | See the table above. In transit in total: 14,400 + 8,000 = 22,400 parts |
| Document sync | BOM, mid-frame drawing, incoming inspection standard (add the chamfer size), screw-fastening program, AOI program, SOP. The new versions are reviewed in advance and take effect together at the moment of the switch |
| Traceability | From L2-068001 on, the MES (manufacturing execution system) accepts only the Rev B part number and raises an alarm if Rev A is scanned. All Rev A left at the line goes back to the warehouse at the switch. Rev B verification parts use separate trial serial numbers and do not take up regular ones |

Three things that are easy to miss:

- **To see who pays, look at the drawing first.** The Rev A drawing said nothing about burrs or a chamfer, and the supplier made the parts to the drawing. So this is a design change, and Customer A pays. If the drawing had said it and the supplier had not done it, it would be an incoming-material defect, and the supplier would pay. In the end, the contract decides. The hours Equipment maker T needs to verify screw fastening and AOI again with Rev B are also quoted separately as a design change. They are not in the 16,000 yuan.
- **The 8,000 parts on hold are your way back.** If Rev B has a problem right after the switch, they are enough to go back to Rev A for one day.
- **Split "in transit" when you ask**: what has already been shipped, what is finished at the supplier but not shipped, and what has only just been started? Parts you can stop and change at the supplier's factory are the cheapest.

## Substitute parts (including "pin-to-pin compatible" parts the original manufacturer recommends after EOL)

"Compatible" is only what the original manufacturer says. Before using it on the line, at least:

- **Compare the datasheets item by item**: electrical parameters, package and pad dimensions, temperature range
- **Soldering conditions**: moisture sensitivity level (MSL), maximum reflow temperature, plating on the terminals (lead-free or not). When the MSL goes from 1 to 3, the time allowed after opening the bag goes from unlimited to 168 hours[^msl]. The controls in the warehouse and at the line must change too
- **Environmental rules**: ask the original manufacturer for the RoHS (EU limits on hazardous substances) and REACH (EU chemicals regulation) declarations and the material composition of this exact part number, then check them against the customer's own list of banned substances. Lead-free is only one item; it does not mean RoHS compliant[^rohs]
- **Firmware**: for parts with an ID, registers or an instruction set (flash memory, sensors, power management), the firmware may not recognize the new part even if the pins are the same. Flash memory, for example: a generic driver identifies the chip by the parameter table inside it (SFDP). If that table is incomplete or wrong, the driver must be changed[^flash]. Let a firmware engineer look first, then try the part
- **Marking**: the printed marking, the position of the polarity dot, the direction in the reel and the barcode may all differ. Update the placement program, the AOI part library and the IQC pictures together. Otherwise parts are placed the wrong way round, or good boards are rejected in large numbers
- **Small-batch verification**: function, and reliability if needed; record which serial numbers used which part
- **Written approval from the customer**, then update the AML, AVL and BOM

### At EOL, work out "what do we build with until the process is finished?"

When the notice arrives, start two things at the same time: verify the substitute part, and calculate the LTB quantity.

LTB quantity = use until the substitute part is ready + after-sales spare parts + scrap allowance − stock on hand − ordered but not yet arrived

Example: 20,000 pieces are used per month. Verifying the substitute part and getting the customer's approval takes 5 months. After-sales needs 6,000 pieces. The scrap allowance is 2% of production use. There are 25,000 pieces in stock and none in transit. LTB = 100,000 + 6,000 + 2,000 − 25,000 = **83,000 pieces**. (The numbers are fictional.)

Before you order, ask the customer one thing: if the substitute part is approved early and the LTB stock is not used up, who pays for the rest? Put it in an email.

## When a supplier cannot deliver on time

1. First confirm the impact: how big is the shortage, which build does it affect, and is there float (spare time) on the critical path?
2. Work on several options at the same time: ask the supplier to expedite or deliver in batches, find alternative sources, transfer stock from other projects, or change the build order.
3. Tell the customer early: the current status, the impact, your plan, and what the customer needs to decide.

## Incoming material fails inspection, but the line needs it urgently

Do not release it quietly. A signature from the factory manager cannot replace the customer's either. Go in this order:

1. **Quarantine**: label the whole batch and block it in stock. Also find the parts that are already on the line.
2. **Work out the time**: how many more hours can the line run? Is there good material in another batch or another warehouse?
3. **Call the MRB** and get a decision within a few hours. Choose one of three:
    - **100% sorting**: when the defect can be measured and sorted out. Inspect the good parts again before they go to the line.
    - **Accept by concession**: when the parts cannot be sorted, but the risk has been assessed and is acceptable. If the parts do not meet the customer's specification, you need a written waiver from the customer, with the batch number, quantity and time limit. Record which serial numbers used them.
    - **Return**: when safety or function is affected, or the defect gets worse over time. Stopping the line is better than using them.
4. **Send the supplier a SCAR** (Supplier Corrective Action Request), and ask for a date for replacement parts. For material the customer specified, tell the customer at once, and have the customer push the supplier with you.

!!! warning "Tightened inspection does not save this batch"
    Tightened inspection is one level in the sampling standards: when several batches in a row from the same supplier have problems, **the batches that come later** are sampled under a stricter plan. The common rule: when 2 out of 5 or fewer batches in a row are not accepted, change from normal to tightened[^tighten]. A batch that has already failed does not become acceptable because you sample it again, or sample it more strictly. It can only be sorted, reworked, accepted by concession, or returned.

## Check yourself

1. When an ECN takes effect, there are 2 weeks of work in progress on the line. Which four questions must you answer?
2. The original manufacturer says the part is pin-to-pin compatible. Why must you still verify it?
3. Incoming material fails AQL (acceptance quality limit) inspection, and the line will run out of material soon. What can you do? What must you not do?
4. The supplier says: "Next week's batch will be 0.02 mm out of tolerance. Can you use it?" Do you ask for a deviation or a waiver? What if the error is only measured after the goods arrive?
5. In the example, change the goods in transit to 30,000 parts and leave everything else the same. How many parts must be reworked? Does the total still add up?

[^aml]: For the definitions, see [PTC Windchill Help: AML and AVL](https://support.ptc.com/help/wnc/r12.0.2.0/en/Windchill_Help_Center/SUMA_AmlAvlAbout.html): for one OEM part number, the two lists give the approved manufacturer parts and the approved vendor parts.
[^eco]: Both versions exist: in the [Arena glossary](https://www.arenasolutions.com/resources/glossary/engineering-change-order-form/), an approved ECO is carried out through an ECN; in [PTC's explanation](https://www.ptc.com/en/blogs/plm/what-is-an-engineering-change-notification), the order is ECR → ECN → ECO.
[^pcn]: The industry standards for these notices are J-STD-046 (changes) and J-STD-048 (discontinuance). For 6 months to order and 12 months to ship, see [Altera's PCN/PDN page](https://www.altera.com/quality/pcn-pdn-adv); for 12 months to order plus 6 more months to receive, see [Texas Instruments: product change notification](https://www.ti.com.cn/quality-reliability/quality/product-change-notification.html). Viewed 2026-12-22.
[^waiver]: The US Department of Defense handbook [MIL-HDBK-61A, section 6.3](https://www.product-lifecycle-management.com/mil-hdbk-61a-6-3.htm) says that a request made during or after manufacture used to be called a waiver. The two follow the same rules and were often confused, so both are now called deviation. A deviation does not change the drawing or other controlled documents.
[^msl]: MSL 1 has no limit; MSL 3 is 168 hours (at up to 30 °C / 60% RH). See [Texas Instruments application note SPRABY1, Table 2-1](https://ti.com/lit/spraby1). Levels follow J-STD-020; storage and baking follow J-STD-033.
[^rohs]: EU RoHS now restricts ten substances, and lead is only one of them. See the [European Commission's RoHS page](https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en). Viewed 2026-12-22.
[^flash]: See the [Linux kernel documentation: SPI NOR framework](https://www.kernel.org/doc/html/v7.1/_sources/driver-api/mtd/spi-nor.rst.txt).
[^tighten]: For the switching rules, see [SQC Online: Switching Rules (ISO 2859-1)](https://www.sqconline.com/switching-rules-iso-2859-1). The 3rd edition of ISO 2859-1 came out in 2026; for the exact numbers, follow the edition named in the contract.
