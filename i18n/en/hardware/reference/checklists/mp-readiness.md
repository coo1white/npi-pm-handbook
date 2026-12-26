---
source: hardware/reference/checklists/mp-readiness.md
source_sha: 851873ea3523
---

# Mass-production readiness checklist

Each item needs evidence: a report, a record or a signature. "Somebody said so" does not get a tick. **Go through the list twice**:

- **Before mass production starts (the start of ramp-up)**: compare the metrics with the week 1 targets of the ramp-up plan. Items marked "full output" may still be open, but write them into the [mass-production risk report](../../../core/how-to/mass-production-risk-report.md), with who covers for them and the day they will be done.
- **Before full output (the end of ramp-up)**: compare the metrics with the contract targets. Items marked "full output" must now be ticked too. Write anything still missing into the risk report, in the same way as above. **Before you leave the site, every item must be ticked.**

**Equipment**

- [ ] UPH (units per hour), yield and OEE (overall equipment effectiveness) at the target for this round for __ days in a row, counted by shift; the targets and the number of days were agreed with the customer in advance
- [ ] Stop records sorted by category; the top 5 causes each have an action and an owner; "other / cause unknown" is no more than __% of the stop time
- [ ] All class A issues (severity A: they stop the line, are a safety risk, or let a defect escape) in the MIL (master issue list) closed; every class B or C issue still open has a temporary action, an owner, a close date and closure criteria, the decision maker has accepted the risk in writing, and the customer agrees where it affects them (see "carried through the gate" in [Run a MIL meeting](../../../core/how-to/run-mil.md))
- [ ] Program versions and parameters running on site match the frozen table from acceptance; every difference has a change record
- [ ] Parameters are locked and change only through change control. Changing one needs a personal login, and the record shows who changed what, and when

**Safety**

- [ ] If mechanics, programs or layout changed after SAT (site acceptance test), the affected emergency stops, light curtains, door locks and safety distances were tested again
- [ ] Emergency stops, light curtains and door locks are on the routine check sheet, with how often, who and how
- [ ] No safety device is bypassed or removed (walk the whole site and take photos)

**People**

- [ ] Operators passed training and assessment; the skill matrix covers every shift
- [ ] The customer's technicians can handle common alarms and daily maintenance (full output)
- [ ] The customer's technicians have done one recovery after a power cut on their own and handled the parts in process correctly (full output)
- [ ] Every key skill held by at least two people (full output)

**Data and accounts**

- [ ] Equipment data and programs backed up regularly, every __, and restored from a backup once
- [ ] Debug accounts, shared passwords and remote connections from the project withdrawn; the administrator account handed over to the customer (full output)
- [ ] Agreed with the customer's IT who installs patches on the equipment computers, how often, and how the result is verified

**Documents**

- [ ] SOPs (standard operating procedures), routine check sheets and maintenance plans released; walk the line and check that the versions posted at the stations are the latest
- [ ] Abnormality handling process and contact list posted at the line; the night and weekend phone numbers have been called and they work
- [ ] Mass-production risk report signed off

**Materials and spare parts**

- [ ] Wear parts and key spare parts counted on site; quantities are at or above the reorder point or number of spares in the spare parts list ([how to set them](../../how-to/plan-spare-parts.md))
- [ ] Incoming inspection standards signed and released; the gauges are in place

**Support**

- [ ] On-site / remote support plan confirmed in writing: who, until when, and who to call at night
- [ ] After-sales response time written in the contract or an email: how soon you reply, and how soon someone is on site

!!! note "What has a source, and what is this handbook's advice"
    - With a source: **which areas to check**. The US Department of Defense's manufacturing readiness levels (MRL) also look at process capability, quality management, manufacturing personnel, facilities and materials[^mrl]. A production readiness review (PRR) also looks at tooling and test equipment, personnel development and certification, process documents, suppliers and inventory[^prr]. **Testing safety devices again**: one light curtain maker's checklist asks for a test at every power-up, shift change, and tooling or machine change[^safe]. For mechanical power presses, the UK asks for a test within the first 4 hours of every working period, and after setting or adjusting the tools when a guard was disturbed[^hse].
    - This handbook's advice: the individual items, going through the list twice, the top 5 stop causes, and at least two people for each key skill. The items are not copied from a standard. If the customer has their own checklist, use it.

[^mrl]: [US GAO report GAO-10-439](https://www.gao.gov/new.items/d10439.pdf), table 2: the threads of manufacturing readiness. They were made for defense purchasing; we borrow only the categories.
[^prr]: [AcqNotes: Production Readiness Review](https://acqnotes.com/acqNote/production-readiness-review), a website that explains defense purchasing, not an official text.
[^safe]: [Daily checkout procedure for the Banner S4B light curtain (on Turck's website)](https://www.turck.de/attachment/S4B_Daily_Checkout_230288_gb.pdf). Follow the manual of the light curtain you use.
[^hse]: [UK HSE, INDG316](https://www.hse.gov.uk/pubns/indg316.pdf). It covers mechanical power presses and press brakes, not hydraulic presses.
