---
source: hardware/reference/checklists/buyoff.md
source_sha: 9ba9f0539567
description: "FAT/SAT acceptance checklist for automation equipment. Agree on times, quantities and targets with the customer first; every item needs evidence."
---

# FAT/SAT acceptance checklist

The FAT (factory acceptance test) is done at the equipment maker's factory. The SAT (site acceptance test) is done at the customer's site. The check items are mostly the same. Items marked "SAT" are done only on site.

**How to use it**:

- Fill in the times, quantities and targets in the blanks together with the customer, and sign them, **before** the acceptance. Do not test first and set the targets later.
- Every item needs evidence: a report, raw data, photos or a video. If you cannot show it, do not tick it. Put it on the open-issue list.
- Do not start the performance run until the whole safety section has passed.
- **Passing the FAT does not mean you can skip the SAT.** Taking the equipment apart and shipping it can damage parts and put leveling and alignment out. Power, air, temperature, humidity, material and network on site also differ from the factory. Only the SAT can test these[^sat]. If you want to test fewer items, agree in writing beforehand which FAT data the customer accepts as is. The safety section must be tested again on site.

**Preparation**

- [ ] Internal pre-acceptance passed; data on target
- [ ] Acceptance procedure (test method, running time, sample size, judgment criteria) signed by the customer
- [ ] Acceptance material has arrived, enough for yield, Cpk (process capability index) and escapes; good parts and known defective parts numbered separately
- [ ] Measuring tools within their calibration period; bias of the inspection stations checked with a reference part; GR&R (gauge repeatability & reproducibility) done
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

- [ ] **Stop categories**: agreed before the run which stops count against the equipment (failures, jams) and which do not (waiting for material, customer systems); start time, end time and cause of every stop recorded, signed by both sides the same day. For how to write the rules and settle disputes, see [Run the 4-hour acceptance test](../../how-to/run-buyoff-test.md)
- [ ] UPH (units per hour): continuous run with material for __ h (4 h on the Falcon line), good parts ÷ actual hours = ____, target ≥ ____. Stops are part of the time and may not be taken out; whether waiting for material is taken out follows the agreement in the item above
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
