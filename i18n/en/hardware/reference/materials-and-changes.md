---
source: hardware/reference/materials-and-changes.md
source_sha: 45748838041c
description: "What to do first when a drawing changes, a part must be replaced, a part is discontinued, parts are short, or incoming material fails, and who approves it."
---

# Materials and change management quick reference

**Result**: when something goes wrong with a part, one table tells you what to do first today, what not to do, and who approves it.

| What happened | Do first today | Don't | Who approves |
|---|---|---|---|
| **[1 Incoming reject](#incoming-reject)**: the line needs the parts urgently | Put the whole lot on hold, find what is already on the line, and call the MRB (material review board) | Sample again until the lot passes | The MRB; if the parts miss the customer's specification, the customer too, in writing |
| **[2 Drawing change](#four-questions-for-putting-an-ecn-in-place)**: the customer issues an ECN (engineering change notice) | Set the first unit that uses the new revision, and count the old stock | Swap parts or files before the effective point is set | The customer confirms the effective point, and who pays for the old stock |
| **[3 Part substitution](#changing-a-part)**: you want to use another part number | Compare the datasheets item by item, and tell the customer at the same time | Use it on the line only because the manufacturer says "compatible" | The customer, in writing |
| **[4 End of life](#at-eol)**: the manufacturer stops making the part | Find the last order date, work out how many to buy, and start verifying a substitute | Look for a substitute only when the stock is nearly gone | The customer approves the substitute; management approves the money for the extra stock |
| **[5 Shortage](#material-shortage)**: the supplier will be late | Work out how many are missing and how long the stock lasts, then try several ways at once | Buy from a source nobody has approved and do the paperwork later | The customer approves a new source; whoever may approve the money approves the expedite cost |

"Who approves" in the table is the common split. Your company's rules and the customer's contract come first. For what the PM (project manager) can decide alone, see [who decides what](#who-decides).

## 1 Incoming reject: the material fails, but the line needs it {#incoming-reject}

<span id="incoming-material-fails-inspection-but-the-line-needs-it-urgently"></span>Do not release it quietly. A signature from the factory manager cannot replace the customer's either. Do two things first, then call the MRB:

1. **Quarantine**: label the whole lot and put it on hold in stock. Also find the parts that are already on the line.
2. **Work out the time**: how many more hours can the line run? Is there good material in another lot or another warehouse?

The MRB decides within a few hours. Ask three questions, from the top down:

<div class="figure" data-figure="reject-flow" markdown="1">

Ask about the risk only when the parts can't be sorted or reworked. If safety or function is affected, the risk is not acceptable. The "use as is" box: parts that miss the customer's specification stay off the line until the customer has agreed in writing.

</div>

| Decision | When to use it | What comes after | Who approves |
|---|---|---|---|
| **Sort** | The defect can be measured and sorted out | Check 100%, then inspect the good parts again before they go to the line | MRB |
| **Rework** | The parts can fully meet the specification, with an approved method | Inspect again to the original specification | MRB, and the customer if they require it |
| **Use as is** (accept by concession) | The parts can't be sorted or reworked, but the risk has been assessed and is acceptable | Record which serial numbers used them | MRB; if the parts miss the customer's specification, the customer agrees in writing |
| **Return** | Safety or function is affected, or the defect gets worse over time | Ask for a replacement date. Stopping the line is better than using them | MRB |

- **If the parts can only be made usable and still don't fully meet the specification, that is repair, not rework. Treat it like "use as is".** The automotive rule asks for the customer's authorization before you use parts as they are or repair them.[^si] Others write it down too: one sensor maker allows no repair without the customer's approval first,[^kavlico] and at one NASA center the MRB must approve repair and use as is, and the customer must agree when the parts depart from the customer's requirements.[^nasa]
- **One lot can get more than one decision.** The good parts you sorted out go to the line first. For the rest, go on with the second question.
- **Send the supplier a SCAR** (Supplier Corrective Action Request), and ask for a date for replacement parts. For material the customer specified, tell the customer at once, and have the customer push the supplier with you.

!!! warning "Tightened inspection does not save this lot"
    Tightened inspection is one level in the sampling standards: when several lots in a row from the same supplier have problems, **the lots that come later** are sampled under a stricter plan. The common rule: when 2 of 5 or fewer consecutive lots are not accepted, change from normal to tightened.[^tighten] A lot that has already failed does not become acceptable because you sample it again, or sample it more strictly. It can only be sorted, reworked, accepted by concession, or returned.

### Three things on the form the customer agrees to {#waiver}

The form states **which lot, how many parts, and until which day**. When the quantity is used up or the day has passed, ask again.

| Form | When you ask |
|---|---|
| Deviation (ISO 9000: deviation permit) | **Before the work is done**: the supplier says the next lot will be out of tolerance, and the customer agrees that a limited quantity, or work within a limited time, may differ from the specification |
| Waiver (ISO 9000: concession) | The nonconformity is found only **after the parts are made or have arrived**, and the customer agrees to accept this lot as it is |

People often mix up the two words, and some systems simply merge them into one form.[^waiver] Neither one changes the drawing. If you want to work this way from now on, use an ECN.

??? note "Example: a lot of brackets fails, and the line has parts for 10 hours"
    The numbers are fictional. Incoming quality control (IQC) samples a lot of 2,000 brackets, finds the hole position out of tolerance, and rejects the lot. The good parts at the line last 10 hours.

    | Question | Answer | Result |
    |---|---|---|
    | Can we sort it? | Yes. With a gauge, one person checks 200 per hour, so 2 people need 5 hours | 1,700 are good. Inspect them again, then use them |
    | Can rework bring the other 300 into specification? | No. A hole in the wrong place can't be moved | Go on to the next question |
    | Is the risk acceptable? | 150 are only 0.02 mm out. Engineering has checked that they fit and work | Ask the customer for a waiver: this lot, 150 parts, until the end of the month. They stay on hold until it is approved |
    | | The other 150 don't fit | Return them, send a SCAR, and ask for a replacement date |

## 2 Drawing change: four questions for putting an ECN in place {#four-questions-for-putting-an-ecn-in-place}

This section covers what to do after approval. For what comes before (how to raise the change, how to assess it, who may approve it), follow the five steps in [Manage a change](../../core/how-to/change-control.md). The four questions here belong to its step 4, "set the effective point and tell people".

When the customer issues an ECN, the PM must answer at once:

1. **Effective point**: from which build, which serial number, which day does the new revision start?
2. **What happens to old stock**: work in process, inventory, goods in transit: use them up, rework them or scrap them? Who pays?
3. **Document sync**: were the BOM (bill of materials), drawings, programs, SOPs (standard operating procedures) and inspection standards all updated together?
4. **Traceability**: can you find out which serial numbers are the old revision and which are the new one?

Besides the four questions, confirm two things with the customer before you switch (common practice[^ppap-sup]; the customer's contract and quality requirements decide):

- **Do we need to verify and submit again?** Ask this even when the ECN comes from the customer. If the part was submitted under PPAP (Production Part Approval Process), ask [which level to submit](quality-tools.md#ppap-levels) and who approves it. Until it is approved, do not ship what was made to the new revision.
- **Do we need to tell the customer?** When the change does not come from the customer, for example you change your own process, supplier or production site, or you receive a change notice (PCN) from the original manufacturer, first check whether the contract and the quality agreement ask for notice or approval. If they do not say, ask the customer, and switch only after you have the answer in writing.

### Filled-in example: a new mid-frame revision on the Falcon line {#ecn-example}

The mid-frame goes from Rev B to Rev C. Before the switch there are 32,400 old parts: 24,400 are used up, 8,000 are reworked, and the customer pays RMB 16,000. (The numbers are fictional.)

??? note "Example: how the four questions are answered, and where every old part goes"
    On the first day of the trial run there were a few raised screws (screws not fully seated), caused by burrs in the screw holes of the mid-frame. (The raised screws from bit wear a few days later are a different problem.) In week 2 of the ramp-up, Customer A issues an ECN: the screw holes get a chamfer, and the mid-frame goes from Rev B (the revision after [CR-004](../../core/reference/templates/change-request.md#example) moved a screw hole) to Rev C. The outline and the assembly dimensions stay the same, so the two revisions are interchangeable.

    The figures below are for one line only, L2, from a stock count before work starts that day. The line takes in 400 parts/h × 20 h = 8,000 parts per day. Rev C needs 3 days to arrive and be verified, so the line switches at the start of day 4. CM (contract manufacturer) F fills in this table; Equipment maker T fills in the screw-fastening and AOI (automated optical inspection) cells. The table covers only material that is not yet in a finished product: finished products made with Rev B ship as normal and can be traced by serial number. (The numbers are fictional.)

    **How much Rev B must be used before the switch**: 8,000 × 3 = 24,000 parts. All 9,600 parts in stock are used, plus 24,000 − 9,600 = 14,400 parts from the goods in transit.

    | Where Rev B is | Parts | What to do with them | Who pays |
    |---|---|---|---|
    | Work in process (on the line, not finished) | 400 | Finish as normal; AOI checks 100% for raised screws | No extra cost |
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

## 3 Part substitution: change to another part number {#changing-a-part}

<span id="changing-a-part-substitute-parts-including-pin-to-pin-compatible-parts-the-original-manufacturer-recommends-after-eol"></span>**Tell the customer when you change a part, and wait for the customer's written approval before it goes on the line.** This means a different part number, including a "pin-to-pin compatible" part that the original manufacturer recommends after end of life. A new reel of the same part does not count.

"Compatible" is only what the original manufacturer says. Before you use the part on the line, check at least these:

| Compare | What to check | Who checks |
|---|---|---|
| Datasheet | Electrical parameters, package and pad dimensions, temperature range, item by item | Design engineering |
| Soldering conditions | Moisture sensitivity level (MSL), maximum reflow temperature, plating on the terminals (lead-free or not). When the MSL goes from 1 to 3, the time allowed after opening the bag goes from unlimited to 168 hours,[^msl] so the controls in the warehouse and at the line must change too | Process engineering |
| Environmental rules | Ask the original manufacturer for the RoHS (EU limits on hazardous substances) and REACH (EU chemicals regulation) declarations and the material composition of this exact part number, then check them against the customer's own list of banned substances. Lead-free is only one item; it does not mean RoHS compliant[^rohs] | Quality or environmental compliance |
| Firmware | For parts with an ID, registers or an instruction set (flash memory, sensors, power management), the firmware may not recognize the new part even if the pins are the same. Flash memory, for example: a generic driver identifies the chip by the parameter table inside it (SFDP). If that table is incomplete or wrong, the driver must be changed.[^flash] Let a firmware engineer look first, then try the part | Firmware |
| Marking | The printed marking, the position of the polarity dot, the direction in the reel and the barcode may all differ. Update the placement program, the AOI part library and the IQC pictures together. Otherwise parts are placed the wrong way around, or good boards are rejected in large numbers | Process engineering and IQC |
| Small-batch verification | Function always, reliability if needed. Record which serial numbers used which part | Quality and test |

When all of this has passed, get the **customer's written approval**, update the AML, AVL and BOM, and only then use the part on the line. The column "who checks" is this handbook's advice; companies split the work differently.

## 4 End of life: what do we build with until the process is finished? {#at-eol}

<span id="at-eol-work-out-what-do-we-build-with-until-the-process-is-finished"></span>When the notice arrives, start two things at the same time: verify the substitute part (section 3 above), and work out the last time buy (LTB). A common window is 6 months after the notice to order and 12 months to take delivery. Some manufacturers give 12 + 6 months.[^pcn] Follow the text of the notice.

**LTB quantity = use until the substitute part is ready + after-sales spare parts + scrap allowance − stock on hand − ordered but not yet arrived**

Estimate "until the substitute part is ready" on the late side: if verification slips, you run out of parts, and after the last order date you cannot buy any more.

Before you order, ask the customer one thing: if the substitute part is approved early and the LTB stock is not used up, who pays for the rest? Put it in an email. If the customer does not agree to pay, take the amount to management for a decision. See [Plan materials before there is an order](../how-to/plan-materials.md).

??? note "Example: work out an LTB"
    The numbers are fictional. 20,000 pieces are used per month. Verifying the substitute part and getting the customer's approval takes 5 months. After-sales needs 6,000 pieces. The scrap allowance is 2% of production use. There are 25,000 pieces in stock and none in transit.

    LTB = 100,000 + 6,000 + 2,000 − 25,000 = **83,000 pieces**.

## 5 Shortage: when a supplier cannot deliver on time {#material-shortage}

<span id="material-shortage-when-a-supplier-cannot-deliver-on-time"></span>

1. First confirm the impact: how big is the shortage, which build does it affect, and is there float (spare time) on the critical path?
2. Work on several options at the same time: ask the supplier to expedite or deliver in batches, use other sources on the AVL (approved vendor list), transfer stock from other projects, or change the build order.
3. Tell the customer early: the current status, the impact, your plan, and what the customer needs to decide.

For what to say on the phone, see [The supplier says the parts will be one week late](../../english/supplier-delay.md).

<span id="a-supplier-wants-a-higher-price-and-will-stop-shipping-unless-you-sign"></span>If the parts are not late, but the supplier wants a higher price before it delivers: on the same day, work out three numbers: how many days your stock will last, how soon a second supplier can deliver, and what one day of line stop costs. If the stock does not last until the second supplier delivers, sign a temporary price first, limited in time and quantity, approved by purchasing and finance. For the steps, see [The supplier wants a higher price: sign, or no deliveries](../../core/how-to/supplier-price-hike.md).

### Why you buy only from the AVL, even when it is urgent {#why-avl}

The right part number is not enough. The AVL controls **who you buy from**. On the spot market, parts with the same manufacturer and the same part number may have an unclear history. They may be refurbished or fake, and you often cannot tell from the look or the label. If you find out only after soldering, you rework or scrap the whole board.

When it is urgent, look in this order: other sources on the list → stock you can transfer from other projects → only if that is not enough, propose a new source to the customer. A new source must be **approved first and checked for fakes, and only then used on the line**. Do not use it first and do the paperwork later.

## Who decides what {#who-decides}

| You decide | You recommend | Someone else decides |
|---|---|---|
| What to check first today, who meets, and when you need an answer | When to switch, and what to do with old stock | The customer: a substitute part, a new source, and parts outside the specification |
| When to tell the customer, and which options you bring | How many to buy in an LTB, and whether to expedite | The MRB: what happens to rejected parts. Management: money the company pays itself |

A PM can't release rejected parts alone. See [Who decides: stop, release, or use as is](quality-decisions.md).

## Terms that are easy to mix up {#terms}

| Term | How to tell them apart |
|---|---|
| AVL and AML | The AVL (Approved Vendor List) is about **who you may buy from**. The AML (Approved Manufacturer List) is about **whose parts, and which manufacturer part numbers,** you may use.[^aml] Many factories call both lists "AVL", so ask which one is meant first |
| ECR, ECO and ECN | An ECR is a **request** and is not approved yet. An ECO is an **order**: after approval, it states what to change and who changes it. An ECN is a **notice**: it tells everyone involved what changed and when it takes effect. Companies split ECO and ECN differently and put them in a different order; some merge them into one form.[^eco] Ask which form means "approved, go ahead". This handbook says ECN for all of them |
| PCN and PDN | PCN (Product Change Notification): the part is still sold, but its process, factory, material or marking **has changed**. PDN (Product Discontinuance Notice): the manufacturer **will stop making** the part; it gives the last order date and the last shipping date. Some manufacturers call it an EOL (end of life) notice |
| Long-lead parts | Parts whose lead time is longer than the margin in the plan. Order them as soon as the design is frozen. If that is still too late, get written agreement first (including who pays if a design change scraps them), then pre-order or reserve capacity before the freeze. See [Plan materials before there is an order](../how-to/plan-materials.md) |

For other words, see the [glossary](../../core/reference/glossary.md).

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | "Use it now, we'll do the form later" | Stop. Once the parts are built in, you can't take them back. If the customer says no, the whole build is reworked or scrapped |
    | The BOM and the drawing are updated, but the screw-fastening program is still the old one | Before the line starts, check the revision of every file, as in question 3 of the four |
    | 3,000 parts are approved, and 2,900 are already used | Ask for a larger quantity today. Until it is approved, wait for the new parts |

## Check yourself {#check-yourself}

1. When an ECN takes effect, there are 2 weeks of work in process on the line. Which four questions must you answer?
2. The original manufacturer says the part is pin-to-pin compatible. Why must you still verify it?
3. Incoming material fails the sampling inspection, and the line will run out of material soon. What can you do? What must you not do?
4. The supplier says: "Next week's lot will be 0.02 mm out of tolerance. Can you use it?" Do you ask for a deviation or a waiver? What if the error is only measured after the goods arrive?
5. In the Falcon example, change the goods in transit to 30,000 parts and leave everything else the same. How many parts must be reworked? Does the total still add up?
6. You are short of one chip. A spot-market dealer says they have the same manufacturer and part number. Can you buy it and use it on the line? In what order do you look for parts?
7. The contract price is still valid, but the supplier will stop shipping unless you sign a price increase. Which three numbers do you work out that day? If you have to sign, how?

??? note "Answers"
    1. Effective point: from which serial number does the new revision start? Old stock: these 2 weeks of work in process, plus inventory and goods in transit: use up, rework or scrap, and who pays? Files: were the BOM, drawings, programs, SOPs and inspection standards all changed together? Traceability: which serial numbers are the old revision, and can you find them?
    2. "Compatible" is only what the original manufacturer says. With the same pins, the soldering conditions, environmental declarations, firmware and marking may still differ. You also need a small-batch trial and the customer's written approval before the part goes on the line.
    3. You can: put the whole lot on hold, look for other lots, call the MRB, and sort or rework and then inspect again. Use the parts as they are only after the risk is assessed and the customer agrees in writing. You must not: release it quietly, use the factory manager's signature in place of the customer's, or sample again and hope.
    4. Not made yet: ask for a deviation. Found after arrival: ask for a waiver. Both state which lot, how many parts, and until which day.
    5. Rework 30,000 − 14,400 = 15,600 parts. The total is 400 + 9,600 + 30,000 = 40,000. Used up 24,400, reworked 15,600: together 40,000, so it adds up.
    6. No. First look at other sources on the list, then at stock you can transfer from other projects. Only if both are not enough, propose the dealer to the customer. Use the parts only after the dealer is approved and the parts are checked for fakes.
    7. How many days the stock lasts, how soon a second supplier can deliver, and what one day of line stop costs. If the stock does not last until then, sign a temporary price: limited in time and quantity, stating that the original contract is still valid and that you keep the right to claim the difference back. Legal reviews it, purchasing and finance approve it, and you start the second supplier the same day.

??? note "Sources, and what is this handbook's advice"
    - From sources: the definitions of AML and AVL; the two orders of ECR, ECO and ECN; the time limits in end of life notices; the time limits for moisture sensitivity levels; how many substances RoHS restricts; how a flash driver identifies a chip; what deviation and waiver mean; who approves repair and use as is; the rule for tightened inspection. A customer manual or a company procedure stands for that one company. It is not a general rule.
    - This handbook's advice: the main table, the four questions for an ECN, what to check for a substitute and who checks it, the LTB formula, the order in which to look for parts, and the three questions for a rejected lot.
    - All three examples are fictional. AI has checked this page. No working PM has reviewed it yet.

## Next step

Today, replace the column "Who approves" in the main table with names: who to call for each of the five, and who on the night shift. Send it to quality and purchasing to confirm. If they agree, put it up next to the issue list. For the quality names, see [Who decides: stop, release, or use as is](quality-decisions.md).

[^aml]: For the definitions, see [PTC Windchill Help: AML and AVL](https://support.ptc.com/help/wnc/r12.0.2.0/en/Windchill_Help_Center/SUMA_AmlAvlAbout.html): for one OEM part number, the two lists give the approved manufacturer parts and the approved vendor parts.
[^ppap-sup]: For example, the [Littelfuse supplier PPAP manual](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf) (2021): moving tooling or changing the process, factory or material is not allowed without written permission; without an approved PSW (Part Submission Warrant) you cannot ship, except under interim approval. This is one customer's own rule.
[^eco]: Both versions exist: in the [Arena glossary](https://www.arenasolutions.com/resources/glossary/engineering-change-order-form/), an approved ECO is carried out through an ECN; in [PTC's explanation](https://www.ptc.com/en/blogs/plm/what-is-an-engineering-change-notification), the order is ECR → ECN → ECO.
[^pcn]: The industry standards for these notices are J-STD-046 (changes) and J-STD-048 (discontinuance). For 6 months to order and 12 months to ship, see [Altera's PCN/PDN page](https://www.altera.com/quality/pcn-pdn-adv); for 12 months to order plus 6 more months to receive, see [Texas Instruments: product change notification](https://www.ti.com.cn/quality-reliability/quality/product-change-notification.html). Viewed 2026-12-22.
[^waiver]: The US Department of Defense handbook [MIL-HDBK-61A, section 6.3](https://www.product-lifecycle-management.com/mil-hdbk-61a-6-3.htm) says that a request made during or after manufacture used to be called a waiver. The two follow the same rules and were often confused, so both are now called deviation. A deviation does not change the drawing or other controlled documents.
[^msl]: MSL 1 has no limit; MSL 3 is 168 hours (at up to 30 °C / 60% RH). See [Texas Instruments application note SPRABY1, Table 2-1](https://ti.com/lit/spraby1). Levels follow J-STD-020; storage and baking follow J-STD-033.
[^rohs]: EU RoHS now restricts ten substances, and lead is only one of them. See the [European Commission's RoHS page](https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en). Viewed 2026-12-22.
[^flash]: See the [Linux kernel documentation: SPI NOR framework](https://www.kernel.org/doc/html/v7.1/_sources/driver-api/mtd/spi-nor.rst.txt).
[^tighten]: For the switching rules, see [SQC Online: Switching Rules (ISO 2859-1)](https://www.sqconline.com/switching-rules-iso-2859-1). The [3rd edition](https://www.iso.org/standard/85464.html) of ISO 2859-1 came out in January 2026; for the exact numbers, follow the edition named in the contract.
[^si]: IATF 16949, clause 8.7.1.1, as given in no. 9 of the [Sanctioned Interpretations](https://www.iatfglobaloversight.org/wp/wp-content/uploads/2024/11/IATF-16949-SIs-Nov-2024.pdf) that IATF publishes. This is our own summary.
[^kavlico]: Kavlico (Sensata), [Control of Nonconforming Product, AP0413](https://www.sensata.com/sites/default/files/a/kavlico-control-non-conforming-product-manual-ap0413.pdf), 2023-06, section 5.6.4. This is one company's procedure.
[^nasa]: NASA Marshall Space Flight Center, [Material Review System](https://dml.msfc.nasa.gov/documents/20124/34213/MSFC+Material+Review+System-With+Change+1+%286-29-22%29_REV_I-1_20220629154912.pdf), 2022, sections 5.1.1.1 and 5.2.2.1. This is one organization's procedure. We read the 2022 version in 2026-12.
