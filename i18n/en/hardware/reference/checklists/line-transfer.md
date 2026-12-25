---
source: hardware/reference/checklists/line-transfer.md
source_sha: 222ca52e767f
---

# Line transfer checklist

When moving a production line to another factory, tick the items stage by stage. For the steps and the reasons, see [Move a production line to an overseas factory](../../how-to/line-transfer.md).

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
