---
source: hardware/reference/templates/compliance-matrix.md
source_sha: 887c3b5fa43b
---

# ERS compliance matrix template

The customer sends an ERS (Equipment Requirement Specification). The equipment maker replies to it line by line: can we do it, and how will we verify it? This table is the compliance matrix. Once both sides confirm it, FAT and SAT (factory and site acceptance tests) are judged against it. If the ERS is unclear, ask first with a [Q&A list](qa-list.md).

## Blank template

One row for each ERS item. Use it in a spreadsheet, with the seven column names as the header row.

```markdown
| Project | | ERS version | | Version of this table | | Date | |
|---|---|---|---|---|---|---|---|

| # | ERS text (clause no.) | Reply | Explanation | How to verify | Customer's answer | Status |
|---|---|---|---|---|---|---|
| 1 | | Comply / Partially comply / Do not comply | | | | Closed / Open: who, by when, gives what |

Confirmed by both sides: Equipment maker ________  Customer ________  Date ________
```

| Column | How to fill it in |
|---|---|
| ERS text | Copy it word for word. If something is not in the ERS but affects acceptance or the price, add a row for it and write "not in the ERS" |
| Reply | One of three; see the next table |
| Explanation | How you count it, conditions, how far off you are, an alternative |
| How to verify | Where (FAT / SAT / ramp-up), how long or how many parts, and what counts as a pass |
| Customer's answer | What the customer said, with the date. If there is no answer, write "no answer yet". Do not leave it empty |
| Status | Closed only when the customer has agreed in writing **and** the way to verify is settled. Email counts as writing; a phone call does not |

| Reply | When to use it | What the explanation must say |
|---|---|---|
| Comply | You can meet the requirement. If the text is unclear, write out how you read it | How we understand it |
| Partially comply | You can meet only part of it, or the customer must do something first | How far off, or what the condition is |
| Do not comply | You cannot do it, or cannot prove it | What you can reach, and an alternative |

## Filled-in example: the Falcon line

The Falcon line is the fictional project in this handbook's [tutorial](../../tutorial/index.md). This is the version just before the DR (design review) in week 3, 10 rows of it. The numbers are fictional.

| # | ERS text | Reply | Explanation | How to verify | Customer's answer | Status |
|---|---|---|---|---|---|---|
| 1 | UPH 600 | Comply | Counted as **measured good parts**, not from the theoretical CT. Design CT ≤ 5.1 s | At FAT and at SAT, run with material for 4 h without a break, ≥ 2,400 good parts. FAT may use replica parts; SAT uses real parts. Stops and slow refilling count in the time. Time when the customer has not brought material to the line does not | Agreed (week 2) | Closed |
| 2 | OEE ≥ 85% | Comply | Theoretical CT is 5.1 s. Parts that pass only after rework do not count as good | One week in a row by shift during ramp-up, not at FAT | Agreed (week 2) | Closed |
| 3 | Yield 99% | Partially comply | Counted as FPY. Condition: incoming material meets the drawing tolerances; out-of-tolerance parts do not count | Put in 500 real parts at FAT; after bad incoming parts are taken out, ≥ 99.0% pass the first time. Both sides judge bad incoming parts on the spot and list them separately | Agreed; the customer supplies the 500 parts (week 2) | Closed |
| 4 | Screw torque Cpk ≥ 1.33 | Comply | The two screwdriver bits are calculated separately, and each must pass | 50 parts in a row per bit at FAT, 125 at SAT; no picking of parts; raw data attached | Agreed (week 2) | Closed |
| 5 | Inspect glue bead width 0.3 ± 0.05 mm | Comply | The first camera was right at its accuracy limit. We switched to a camera one grade higher. The extra 1.5% of cost is ours and is not charged | GR&R at FAT, < 10% of the tolerance | Agreed (week 3) | Closed |
| 6 | AOI escape rate 0 | Do not comply | A limited sample cannot prove 0. We propose instead: escape rate ≤ 1% at 95% confidence | 299 known defective parts each for broken beads and glue overflow, 0 missed | Agreed to the change. Defective samples before FAT (week 3) | Open: Customer A, by week 8, sample list and quantity |
| 7 | Connect to the factory MES | Partially comply | The equipment uploads results and parameters by barcode. Condition: we get the interface document by week 11 | At SAT, take 50 parts; records on the machine and in the MES match. Disconnect for 10 min and reconnect: no data lost or duplicated | The interface is decided by CM F's IT; no answer yet | Open: CM F, by week 11, interface document |
| 8 | Site water, power and air in the usual configuration | Partially comply | Condition: air pressure at the machine inlet ≥ 0.50 MPa. Below that, the screw-fastening, dispensing and pressure-holding stations cannot meet the specification | The customer gives measured values in writing before shipping; we measure again before SAT starts | "OK" (week 3), no value given | Open: CM F, before shipping, measured value at the inlet |
| 9 | Equipment safety to international standards | Partially comply | Risk assessment by ISO 12100, safety functions calculated by ISO 13849-1. Condition: the customer tells us the mandatory requirements in the country of installation | Risk assessment report and calculation handed over at FAT; emergency stops, light curtains and door locks tested one by one | Standards agreed; local requirements to be checked (week 3) | Open: Customer A, on the day of DR, list of local mandatory requirements |
| 10 | Changeover is not in the ERS | Partially comply | The price covers only this one mid-frame. Fixtures and programs for later models are quoted as changes | Nothing to verify | Agreed; this project runs one model only (week 2) | Closed |

UPH = units per hour. CT = cycle time. OEE = overall equipment effectiveness. FPY = first pass yield. Cpk = process capability index. GR&R = gage repeatability and reproducibility. AOI = automated optical inspection. Escape = a defective part judged OK. MES = manufacturing execution system. CM = contract manufacturer.

### What is good about each row

1. **UPH**: it settles in one go whether 600 means good parts or all parts, how long the run is, and whether stops count. 4 h × 600 = 2,400 parts, so there is nothing to argue about on the day. It also names the material: the customer supplies only 500 real parts, and those are used up in less than an hour.
2. **OEE**: it says at which phase it is verified. A 4-hour run cannot prove OEE.
3. **Yield**: the condition is in the table, so bad incoming material is not counted against the equipment. Example: with 3 bad incoming parts, you count 497. At least 493 must pass the first time (99.2%). With 492 it is 98.99%, a fail.
4. **Cpk**: it states how many parts, no picking, and each bit on its own. If you write only "Cpk ≥ 1.33", each side calculates in its own way. [The fewer parts, the less accurate the result](../metrics.md): 1.33 measured on 50 parts only guarantees a true value of at least 1.10. There are only 500 real parts at FAT, so start with 50 and go up to 125 at SAT.
5. **Glue bead width**: it does not only say "we can inspect it". It also says how you prove the measurement is right, and who pays for the extra cost. (This 1.5% later became part of our overspend; see [Close-out and review](../../tutorial/07-closeout.md).)
6. **Escape rate**: it openly says "do not comply", and offers a target that can be proved. If you write "comply", one missed part at FAT breaks the contract. For where 299 comes from, see [how to verify escapes](../metrics.md#escape-zero).
7. **MES**: the condition has a date. If the document is late, it is clear who held up the schedule.
8. **Air pressure**: the customer only said "OK" and gave no value, so it is **not closed**. This is the row that caught the Falcon line later. The equipment shipped before anyone got the value, and on site it was only 0.45 MPa; see [Site installation and SAT](../../tutorial/04-install-sat.md).
9. **Safety**: "international standards" is too vague. It is replaced by named standards and the documents to hand over.
10. **Changeover**: things that are not in the ERS get a row too. Without it, the customer will think they are included in the price.

## How to use it

- **Check it before you send it**: if every row says "comply", you probably did not read carefully. For each "comply", ask: how do we verify it?
- **At the DR**: go through every open row, set an owner and a date, and move it to the [MIL (master issue list)](../../../core/reference/templates/mil.md). If a row affects the concept or the price, do not freeze the concept until it is closed.
- **Before FAT/SAT**: move the "How to verify" column into the [FAT/SAT acceptance checklist](../checklists/buyoff.md). Do not change the numbers. Write the results into the [acceptance report](buyoff-report.md).
- **After signing**: to change the ERS or a reply, follow the [change process](../../../core/how-to/change-control.md). Raise the version of the table and keep the old one.
