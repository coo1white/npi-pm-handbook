---
source: hardware/reference/checklists/line-transfer.md
source_sha: b4d21070ce12
---

# Line transfer checklist

When moving a production line to another factory, tick the items stage by stage. Do not start the next stage before every item in this one is ticked. Put what is missing on the [issue list (MIL)](../../../core/how-to/run-mil.md), with one owner and a date. For the steps and the reasons, see [Move a production line to an overseas factory](../../how-to/line-transfer.md).

**Scope and plan**

- [ ] Equipment, fixtures, gauges, programs, spare parts and consumables listed item by item; each marked "move as a whole machine / build again / buy locally"
- [ ] Customer told in writing about the change of production site, and written agreement received; for parts under PPAP (Production Part Approval Process), it is clear whether to submit again, at which level, and who approves
- [ ] The date the original line stops, the date the new line ships its first products, and the number of days stopped confirmed with the customer
- [ ] Stock built in advance = days stopped (including one repeat of requalification) × daily demand × safety factor + ramp-up shortfall; confirmed by the customer
- [ ] Worked out how many extra parts per day the original line can make (use measured good-part UPH; do not multiply by OEE again); the start date for building stock is in the plan (use the [schedule template](../templates/transfer-schedule.md))
- [ ] Asked whether the used equipment can be imported: complete line or single machines, tariff codes, machine age, inspection, import method (permanent or temporary); the customs broker's written reply received
- [ ] Decided between two lines in parallel and a hard switch; the reason written into the plan
- [ ] Customer requalification items, number of samples, duration and who signs are clear and in the plan
- [ ] Local holidays, rainy season and customs clearance time marked in the plan

**Baseline freeze (before taking anything apart)**

- [ ] UPH (units per hour), FPY (first pass yield), OEE (overall equipment effectiveness) and defect Pareto (by shift) for the last 4 weeks archived
- [ ] Cpk (process capability index) and raw data of key parameters / key dimensions archived
- [ ] All programs and parameters backed up, with version numbers and checksums recorded
- [ ] Whole machine, modules and cable routing of every machine photographed; leveling and key dimensions recorded
- [ ] Golden samples (known good), limit samples (right at the edge of acceptable) and typical defective parts numbered and sealed; they travel with the equipment
- [ ] Workshop temperature and humidity, cleanliness, air pressure, voltage, and ambient light at the vision stations recorded
- [ ] Same items measured in the new factory's workshop and consumables warehouse, and compared with the baseline and the glue specification; actions for the gaps ready together with the equipment
- [ ] Consumable models, batches, suppliers and storage conditions recorded
- [ ] Any import inspection that must be done while the line is running completed before taking the line apart
- [ ] Working know-how of key stations written into SOPs (standard operating procedures) or recorded on video

**Taking apart, shipping and customs clearance**

- [ ] Hard switch (stop first, then move): stock has reached the agreed quantity, and the customer has agreed to the line-stop day in writing, before anything is taken apart
- [ ] All cables, connectors and modules numbered and photographed to match
- [ ] Precision modules packed separately; motion axes locked; moisture-proof packing; tilt and shock labels attached
- [ ] Solid wood crates and pallets carry the IPPC mark
- [ ] Packing list, invoice and equipment list match the numbers on the actual items; year of manufacture, model and serial number on the nameplates match
- [ ] Import method and customs documents confirmed with the customer or a local customs broker; inspection certificates still valid on arrival at the port
- [ ] Wear parts, key spare parts and debug tools go with the first shipment or are carried by the team, and are declared at customs

**Restart and comparison verification**

- [ ] Leveling, air pressure, voltage, temperature and humidity checked against the baseline before powering on
- [ ] Programs and parameters restored from backup; version numbers and checksums checked
- [ ] Every change made on site recorded and put through change control
- [ ] Golden samples measured again on the new line; results compared with the original line
- [ ] Bias of the gauges checked with a reference part, and GR&R (gage repeatability and reproducibility) passed
- [ ] Small-batch UPH, FPY and Cpk compared with the baseline item by item; every gap has a cause and an action
- [ ] Switch to local materials verified on its own, not at the same time as the restart
- [ ] Consumables in the new factory meet the specification: batch, storage conditions, warm-up time and time since opening

**Requalification, line stop and handover**

- [ ] Customer requalification documents complete (comparison data, first article, Cpk, change list, training records); signed by the customer
- [ ] New line met the baseline for the agreed number of days in a row; if two lines ran in parallel, the customer's written agreement to stop the original line received
- [ ] Local team's skill matrix covers every shift; every key skill held by at least two people
- [ ] Local-language SOPs, alarm-handling checklist, routine check and maintenance plans released
- [ ] Every exit criterion met (see [Overseas site delivery and on-site support](../../how-to/overseas-site-delivery.md))

!!! note "What has a source, and what is this handbook's advice"
    - With a source: **telling the customer in writing before you change the production site**. For example, L3Harris asks for a written plan at least 60 days ahead[^notice60]. **Some customers must also approve first**: Littelfuse does not allow a move without written authorization[^auth]. Raw material inventory and safety stock[^stock], and good and bad samples[^sample], are each mentioned in one article on moving production. The formula for building finished stock in advance is this handbook's own. For importing used machines, the IPPC mark on wood and customs, the sources are in the footnotes of [Move a production line to an overseas factory](../../how-to/line-transfer.md).
    - This handbook's advice: all the other items, including the 4-week baseline, the formula for building stock, restarting the line before switching to local materials, and at least two people for each key skill.

[^notice60]: [L3Harris supplier quality manual QA-01.1](https://www.l3harris.com/sites/default/files/2023-04/Supplier%20Quality%20Manual%20QA-01.1.pdf), section 2.2.4.2 (relocation). Under section 2.2.4.3, moving work between plants also needs written approval first.
[^auth]: [Littelfuse supplier PPAP handbook](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf) (2021): a plant move is a change that needs approval first. Each of the two is one customer's own rule.
[^stock]: [Plante Moran: 12 key factors for successful production transfer](https://www.plantemoran.com/explore-our-thinking/insight/2021/06/12-key-factors-for-successful-production-transfer): have raw material inventory and safety stock in place during the transfer.
[^sample]: [Renaud Anjoran: 45-point checklist for transferring production](https://www.globalsources.com/knowledge/how-to-plan-for-transferring-production-to-a-new-factory-45-point-checklist): the list asks whether the new factory can get examples of "good" and "not good" samples from the start, and how many pieces the pilot run needs to confirm that everything is ready.
