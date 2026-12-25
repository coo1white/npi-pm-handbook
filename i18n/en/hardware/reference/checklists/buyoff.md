---
source: hardware/reference/checklists/buyoff.md
source_sha: 3e3b26df7598
description: "FAT/SAT acceptance checklist for automation equipment. Agree on times, quantities and targets with the customer first; every item needs evidence."
---

# FAT/SAT acceptance checklist

The FAT (factory acceptance test) is done at the equipment maker's factory. The SAT (site acceptance test) is done at the customer's site. The check items are mostly the same. Items marked "SAT" are done only on site.

**[Download the Excel version](/assets/downloads/buyoff-checklist-en.xlsx)**: in English, so you can use it directly with the customer. Fill in the measured values, and the sheet judges pass or fail. Failed items go on the `Open items` sheet, and the last sheet, `Conclusion`, tells you whether you can sign. It prints on A4 landscape and includes a Falcon example. If your own team reads Chinese, there is also a [Chinese and English version](/assets/downloads/buyoff-checklist.xlsx) with the same items and rules.

**How to use it**:

- Fill in the times, quantities and targets in the blanks together with the customer, and sign them, **before** the acceptance. Do not test first and set the targets later.
- Every item needs evidence: a report, raw data, photos or a video. If you cannot show it, do not tick it. Put it on the open-issue list.
- Do not start the performance run until the whole safety section has passed.
- **Passing the FAT does not mean you can skip the SAT.** Taking the equipment apart and shipping it can damage parts and put leveling and alignment out. Power, air, temperature, humidity, material and network on site also differ from the factory. Only the SAT can test these[^sat]. If you want to test fewer items, agree in writing beforehand which FAT data the customer accepts as is. The safety section must be tested again on site.

**How it links to the schedule, the calculator and the MIL**{ #link }

The numbers in the acceptance checklist come from the schedule and the calculator. Failed items go into the MIL (master issue list). This is the handbook's own convention; if the customer has other rules, follow those. First, where each number comes from:

| Cell in the acceptance checklist | Where to copy it from | Do not mix it up |
|---|---|---|
| Next step date | The forecast date in the [schedule](../../../core/reference/templates/schedule.md): shipping for FAT, mass production for SAT | If the schedule changes, check this cell and the planned close dates of the open items again |
| UPH (units per hour) | "Good-part UPH" on sheet 3 of the [calculator](/assets/downloads/line-metrics-calculator-en.xlsx). For the planned production time, enter the minutes of this run | First take out the stops on the customer's side, under the [rules signed before the run](../../how-to/run-buyoff-test.md). Sheet 1 is an estimate, not a measurement |
| Yield | Whole line: parts good the first time ÷ (parts put in − incoming parts that both sides judged bad) | Do not use the RTY (rolled throughput yield, all stations multiplied) from sheet 2. For the same run, the two are normally almost equal. If RTY is much lower, the same part has probably failed at several stations. Find out why before you report |
| Cpk (process capability index) | Cpk on sheet 4 of the calculator | Not Ppk. If a subgroup is outside the control limits, find the cause first, then measure again |
| GR&R (gage repeatability and reproducibility) | "Share of tolerance" or "Share of total variation" on sheet 6 of the [calculator](/assets/downloads/line-metrics-calculator-en.xlsx). For the method, see the [quality tools quick reference](../quality-tools.md#grr-example) | Agree before the test which of the two you use. The same data can pass one and fail the other |
| OEE (overall equipment effectiveness; at SAT or in ramp-up) | Sheet 3 of the calculator. Add up the numbers of all the shifts and fill it in once | Do not average the OEE of the shifts |

For SAT, the next step date is the mass-production date, not the trial-run date: the trial run is there to finish the missing tests and close the open items. If an open item would cause defects or mixed batches on the first day of the trial run, give it a separate close date before the trial run.

**"Not tested" also counts as not passed.** Example: you have not tested whether the MES (manufacturing execution system) data is sent again after a network outage, because the customer's IT has not given you a time yet. Enter NG (no good) as the result, write "not tested" and the reason in the notes, and add it to the open items. If you leave the cell empty, you cannot sign. If you enter N/A, the sheet treats the item as not applicable, and nobody remembers it once the report is signed.

For a failed item, first check whether the [MIL](../../../core/reference/templates/mil.md) already has the same issue. If it was closed, reopen it. If it is not there, open a new entry. The fields match like this (MIL column names as in the template):

| Open item | MIL |
|---|---|
| Open item, and how far off it is (start with the MIL number and class, such as "MIL-012 (class B)") | ID, Severity, Description |
| What to do until it is closed | Containment (temporary action) |
| Action | Corrective Action (permanent action) |
| Planned close date | Current Due. If the MIL had an earlier date, add 1 to Due Changes |
| Risk if it stays open, closure criteria, risk accepted by | All in Risk Acceptance |
| Actual close date | Do not copy it into Closed Date; that is the day the MIL entry itself closes. If the open item closes earlier, write its date in Evidence |

- **A failed Cpk on a safety or regulatory dimension may not be carried forward.** In Excel, put it under "Other items" with a number that starts with S or E. Only then will the sheet block it.
- **After signing, update only the MIL every day.** Save the signed copy as a PDF and do not change it again. Put retest results in a separate copy. To change a planned close date, first get written consent from the customer who signed, then change both tables together.
- **When a retest meets the target**: fix something first, then retest. Repeating the test until it passes, with nothing changed, does not count. In the checklist, change the measured value, and in the evidence cell write the old value, what you changed and the retest date. In the open item, fill in the actual close date. In the MIL, fill in the closure evidence.
- **The two do not always close on the same day**: the open item closes by the closure criteria both sides signed. The MIL entry also needs [all four conditions](../../../core/how-to/run-mil.md), for example the routine check sheet is updated too. If the MIL entry closes later, move its current due date back, add 1 to the number of due-date changes, and give the reason: "open item closed, waiting for ...". Keep temporary actions that stop defects, such as 100% inspection or quarantine, until the MIL entry closes. A "do not ship" hold is lifted when the open item closes.
- **For mass production, look at the MIL, not at the open items**: even if every open item is closed, you cannot start while a class A issue is still open in the MIL.

**Preparation**

- [ ] Internal pre-acceptance passed; data on target
- [ ] Acceptance procedure (test method, running time, sample size, judgment criteria) signed by the customer
- [ ] Acceptance material has arrived, enough for yield, Cpk (process capability index) and escapes; good parts and known defective parts numbered separately
- [ ] Measuring tools within their calibration period; bias of the inspection stations checked with a reference part; GR&R (gage repeatability and reproducibility) done
- [ ] **Software versions frozen**: the version numbers and parameters of the PLC (programmable logic controller), touch screen, robots, vision and host computer listed in one table, signed by both sides. If any of them changes during acceptance, record why, and test the affected items again

**Appearance**

- [ ] No scratches or rust on the outside; all general labels (nameplates, wire numbers, air tube numbers) in place
- [ ] **All safety labels in place**: emergency stops, warnings and so on, checked one by one against the list in the risk assessment. A missing or unreadable label is a fail: fix it on the spot before you go on

**Safety** (for the editions and uses of the standards, see the [industry standards quick reference](../standards.md))

- [ ] **Risk assessment report**: done to ISO 12100, written for this machine and not a general template; covers the risks of changeover, clearing jams and repair; states how each residual risk is handled
- [ ] **Safety function calculation**: emergency stop, light curtains, door locks and two-hand start listed one by one, each with the required Performance Level (PL) and the calculated PL under ISO 13849-1; the calculated PL is not lower than the required one
- [ ] **Emergency stop test**: with the machine running, press each emergency stop button once; all dangerous motion stops. After the button is released, the machine does not move by itself; it needs a separate start. Record each button
- [ ] **Light curtain and door lock test**: with the machine running, block each light curtain once and open each door once; all dangerous motion stops. After that, the machine does not move by itself and starts only after a manual reset. If it is designed to reset automatically, the risk assessment must say why that is acceptable
- [ ] **Stopping time and safety distance**: at light curtain and two-hand start stations, at the highest speed and the largest load, measure the time from trigger to the stop of the dangerous motion __ times (often 10; see [how to measure it](../machine-safety.md#stopping-time)). Use the longest time to calculate the minimum distance under ISO 13855. Distance measured on site ____ ≥ calculated distance ____. For the calculation, see the [machine safety quick reference](../machine-safety.md#distance)
- [ ] No safety circuit is bypassed; light curtain muting (the curtain is ignored for a short time while material passes) is used only where the safety function calculation lists it; all temporary bypasses from debugging removed
- [ ] Grounding and insulation have measured values (IEC 60204-1), not just "pass"

**Export to the EU** (fill in only if the equipment will be installed in the EU. Decide these at kickoff; at acceptance you only check them)

- [ ] Which regulation applies is confirmed in writing: from 2027-01-20, equipment placed on the EU market for the first time follows the Machinery Regulation (EU) 2023/1230; before that date, it follows the old Machinery Directive 2006/42/EC[^eu-date]. The FAT date is not the date of placing on the market. The person responsible for EU compliance at the party that acts as the "manufacturer" confirms in writing which day counts
- [ ] The contract states who the "manufacturer" of the complete line is. When several machines are connected and controlled as one unit, the whole line also counts as one machine[^eu-line]. Collecting only the documents of each single machine is not enough. If the customer connects the machines into a line for its own use, the customer may be the manufacturer
- [ ] The manufacturer has delivered everything: technical documentation (with the risk assessment), declaration of conformity (in the form the applicable law asks for), CE marking, and instructions in the language the Member State concerned requires[^eu-doc]

**Function**

- [ ] Each station's functions demonstrated item by item against the ERS (equipment requirement specification)
- [ ] Alarms: each alarm on the alarm list triggered; code and text match the list
- [ ] NG (no good) sorting: __ known NG parts mixed in; all of them go to the NG outlet
- [ ] Changeover demonstrated (if required): done __ times, ≤ __ min each; the first article after each changeover is good
- [ ] **Recovery after a power cut**: make a backup first, then cut the power once and the air once while the machine is running. After recovery, the machine does not move by itself; parts in process can be told apart as good or bad, or are all quarantined; parameters and existing data are not lost
- [ ] **Data storage**: take __ parts; the barcode finds the results, key parameters and images, and they match the real part. The machine can store __ days of data and gives an alarm when it is almost full
- [ ] MES (manufacturing execution system) connection (SAT): take __ parts; the records on the machine and in the MES match. Disconnect the network for __ min and reconnect: the data is sent afterward, with nothing lost and nothing duplicated
- [ ] **Accounts and patches on the equipment computers**: default passwords changed; separate accounts for operator, engineer and administrator; a list of operating system versions and the date of the last patch; remote access normally off, opened only with the customer's approval. Signed by the customer's IT

**Performance**

- [ ] **Stop categories**: agreed before the run which stops count against the equipment (failures, jams, late refills) and which do not (plant air or power loss, material the warehouse did not bring to the line, customer systems); start time, end time and cause of every stop recorded, signed by both sides the same day. For how to write the rules and settle disputes, see [Run the 4-hour acceptance test](../../how-to/run-buyoff-test.md)
- [ ] UPH (units per hour): continuous run with material for __ h (4 h on the Falcon line), good parts ÷ actual hours = ____, target ≥ ____. Stops are part of the time and may not be taken out. Only for stops that the item above excludes does the clock pause, and the time is made up afterwards
- [ ] Part feeding (vibratory bowl feeders and similar): continuous run with material for __ h (8 h suggested, a rule of thumb); jams counted separately ____, limit ____. A 4-hour run that looks only at UPH does not show frequent jams; see [what the Falcon line learned](../../../core/reference/templates/retrospective.md#example)
- [ ] OEE (overall equipment effectiveness; at SAT or in ramp-up): counted by shift over __ shifts in a row, result ____, target ≥ ____. Use the design CT (cycle time) as the theoretical CT. A UPH run of a few hours cannot replace OEE; for the method, see the [metrics quick reference](../metrics.md)
- [ ] Yield: ____ parts put in, ____ passed the first time, ____ good after rework; bad incoming material listed separately, judged by both sides on the spot
- [ ] Cpk: for each key dimension / parameter, __ consecutive parts (often ≥ 30, a rule of thumb), without picking parts; separate results for each position or nozzle; result ____, target ≥ ____, raw data attached
- [ ] GR&R (inspection stations): __ parts × __ people × __ times (often 10 × 3 × 3, a rule of thumb); state whether it is a share of the tolerance or of the total variation; target ≤ ____%, result ____
- [ ] AOI (automated optical inspection) overkill (good parts judged NG): ____ good parts, ____ judged NG
- [ ] AOI escapes (defective parts judged OK): for each defect type, ____ known defective parts, ____ missed. Example: 59 parts with 0 missed only means an escape rate ≤ 5% at 95% confidence. Do not write "escapes are 0"

**Documents**

- [ ] Operation manual, maintenance manual, electrical drawings, pneumatic drawings
- [ ] Safety documents: risk assessment report, safety function calculation, records of the measured stopping times
- [ ] SOPs (standard operating procedures), routine check sheets
- [ ] Spare parts list, wear-part life table
- [ ] Backups of programs and parameters; versions match the frozen table; **restored on the machine once**

**Conclusion**

- [ ] Open-issue list (each item has an owner, a close date, closure criteria and a temporary action until it is closed, and the customer has accepted it in writing; if production is not affected, write "not needed" as the temporary action); a safety item may not pass as an open issue
- [ ] Acceptance report filled in, with numbers that agree with each other (see the [acceptance report template](../templates/buyoff-report.md)), and signed by the customer

[^sat]: See [Control.com: How to Perform a Site Acceptance Test](https://control.com/technical-articles/how-to-perform-a-site-acceptance-test/).
[^eu-date]: [European Commission page on machinery](https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en). The 2026 amendment ((EU) 2026/1744, about artificial intelligence) did not change this date; see [IBF's summary of the amendments](https://www.ibf-solutions.com/en/seminars-and-news/news/amendments-for-the-machinery-regulation-eu-2023/1230) (viewed 2026-12-22). An old machine already on the market may also have to go through the process again as a new machine after a major modification.
[^eu-line]: [(EU) 2023/1230](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1230), Article 3(1)(d); whoever makes machinery and puts it into service for its own use is also a manufacturer, see Article 3(18)(b) (viewed 2026-12-22).
[^eu-doc]: For what the manufacturer must do, see the [summary by the European Agency for Safety and Health at Work](https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery); the instructions must be in a language the users can easily understand, and the Member State concerned decides which language that is, see Article 10(7) of the [regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1230). Have the person responsible for compliance there confirm the language in writing before the contract is signed. High-risk machines also need a third-party assessment; ask the person responsible for compliance whether yours is one (viewed 2026-12-22).
