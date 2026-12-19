---
source: hardware/how-to/line-transfer.md
source_sha: 334b35d7458f
---

# Move a production line to an overseas factory (line transfer)

A line transfer means moving a production line that is already running from one factory to another (often from China to Vietnam, India or Mexico). **After the move, it must perform as well as it did before.** This is different from building a new line. A new line is compared with the specification. A transferred line is compared with **the real performance of the original line**. The customer will compare the UPH (units per hour), yield and CPK (process capability index) with the original line. If any one of them is worse, you must explain why.

**Result**: on the agreed date, the line in the new factory reaches the baseline of the original line and passes the customer's requalification. The local team can run production on its own. The original line stops as planned, with no break in supply.

## 1. First agree the scope and the timing

The most common reason line transfers fail is not technical. It is that at the start nobody said clearly "what moves, when the old line stops, and who covers supply during the gap".

1. **What moves**: list every machine, fixture, gauge, program, spare part and consumable. Mark each one "move as a whole machine", "build again" or "buy locally". Whether to move an old machine or build a new one depends on the total cost of shipping, restart and lost production while the line is stopped.
2. **Line-stop window**: the day the original line stops, the day the new line ships, and the number of days in between. This gap is covered by **building stock in advance** (build ahead). How much stock depends on days stopped × daily demand × a safety factor, and the customer must confirm it.
3. **Two lines in parallel, or a hard switch**: if you can, first build a line in the new factory while the original line keeps running, and stop the original line only after the new one passes requalification. This costs more, but supply never breaks. If there is only one set of equipment, you can only do a hard switch, and the stock built ahead is your only insurance.
4. **Customer requalification requirements**: ask clearly what the customer wants to verify (first article, comparison tests, CPK, reliability, audits), how many samples, how many days, and who signs. Put it in the plan. This is usually the critical path.
5. **Milestones**: freeze the baseline → take the machines apart → shipping and customs clearance → restart on site → comparison verification → customer requalification → ramp-up → original line stops → on-site team leaves.

## 2. Before taking anything apart: freeze the baseline

The baseline is the "contract" of a line transfer. After the move, everything is compared with it. Once the line is taken apart, you can never measure it again.

| What to freeze | How to keep it |
|---|---|
| Performance | UPH, FPY (first pass yield), OEE (overall equipment effectiveness) and the main defect Pareto for the last 4 weeks, by shift |
| Process capability | CPK of key dimensions / key parameters, saved together with the raw data |
| Parameters and programs | Equipment parameter tables; full backups of PLC (programmable logic controller), vision and robot programs, with version numbers and checksums |
| Hardware condition | Photos of every machine (whole machine, key modules, cable routing); records of key dimensions and leveling |
| Golden samples | A set of good parts and typical defective parts (golden sample / limit sample), numbered and sealed, shipped with the equipment |
| Environment | Workshop temperature and humidity, cleanliness, air pressure, voltage. **This is the easiest to miss, and the most likely to cause trouble after the move.** |
| Materials | Model, batch and supplier of consumables such as glue, solder paste, suction nozzles and cutting tools |
| People | The key points of each station, and the "feel" of experienced operators, written into the SOP (standard operating procedure) or recorded on video |

!!! warning "Environmental conditions must be part of the baseline"
    Temperature and humidity in a factory in China and one in Southeast Asia can be very different. Glue curing, dispensing viscosity, static electricity and vision lighting are all affected. If you never measured the environment on the original line and yield drops after the move, you cannot tell whether it is an equipment problem or an environment problem.

## 3. Taking apart, shipping and customs clearance

1. **Labels**: put a number on every cable, every connector and every module, and take matching photos. When you restart, connect everything back by following them.
2. **Packing**: remove precision modules and pack them separately. Lock the motion axes. Use moisture-proof packing. Add tilt and shock indicator labels.
3. **Customs documents**: the packing list, invoice and equipment list must match the real items one to one, with the same numbers. Prepare the import procedures required by local rules (importing whole machines, temporary import and processing trade each have different requirements). **Check with the customer or a local customs broker first.** Do not wait until the goods reach the port to ask.
4. **Spare parts go with the shipment**: wear parts, key spare parts and debug tools go with the first shipment, or people carry them (these must be declared at customs too).
5. **Time margin**: for sea freight plus customs clearance, leave at least one week or more of margin in the plan (a rule of thumb). Add more around the rainy season and public holidays (such as Tết, the Vietnamese New Year).

## 4. Restart on site and comparison verification

Restarting does not mean "it moves when you put it back together". It means **proving it is the same as before**.

1. **Restore by following the labels**: check leveling, air pressure and voltage against the baseline first, then power on.
2. **Restore programs and parameters**: restore from the backup, and check the version numbers and checksums. Record every change made on site and put it through change control (see the [materials and change management quick reference](../reference/materials-and-changes.md)).
3. **Golden sample comparison**: measure the same set of golden samples that came with the equipment on the new line, and compare the results with the records from the original line. Run a Gage R&R (GRR, gauge repeatability and reproducibility) on the measuring equipment to confirm the gauges themselves have not changed.
4. **Small-batch comparison**: run one batch and compare UPH, FPY and CPK with the baseline item by item. For any item that is worse, break it down: equipment, material, environment or people?
5. **Verify a switch to local materials on its own**: when consumables change to a local supplier, do not do it at the same time as the equipment restart. Change one variable at a time, so that if something goes wrong you can tell why.

## 5. Customer requalification and ramp-up

1. Prepare the requalification documents the customer asks for: comparison data, first article report, CPK, change list, training records.
2. After requalification passes, ramp up as planned and track the gap to the baseline every day. For how to run the ramp-up, see [Tutorial 6: Mass-production ramp-up](../tutorial/06-ramp.md).
3. Before the original line stops, confirm: the new line has met the baseline for a number of days in a row (the number agreed with the customer), how many days the stock will still last, and the customer has signed to agree.

## 6. Hand over to the local team

In the end, the local team must be able to take over the line. Before the on-site team leaves, check each of the exit criteria in [Overseas site delivery and on-site support](overseas-site-delivery.md).

## Common traps

- **Taking the line apart without a baseline**: after the move yield is 2 points lower, nobody can say what changed, and you have to search from scratch.
- **Restarting and changing materials at the same time**: the equipment environment and the local materials both changed, and when defects appear you cannot separate the causes.
- **Treating customs clearance as the logistics department's job**: the equipment sits at the port for two weeks, the whole plan slips, and the customer will only look for the PM (project manager).
- **Moving the equipment but not the experience**: the experienced operators' feel for tuning the machines was never written down, so the people on the new line have to learn it all again.

## Related pages

- [Line transfer checklist](../reference/checklists/line-transfer.md)
- Case: [Yield drops 3 points after a line transfer](../cases/yield-drop-after-transfer.md)
- [Mass-production risk report](https://coo1white.github.io/npi-pm-handbook/core/how-to/mass-production-risk-report/) (in Chinese): a line transfer is itself a risk item; list it on its own

## Check yourself

1. When accepting a transferred line and a newly built line, what is each one compared against?
2. Which part of the baseline is easiest to miss? Why is it especially important when moving to Southeast Asia?
3. Why should a switch to local materials not happen at the same time as the equipment restart?
4. What covers the line-stop window? How do you estimate the amount of stock?
