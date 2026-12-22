---
source: hardware/how-to/line-transfer.md
source_sha: 30659ec2a7d9
---

# Move a production line to an overseas factory (line transfer)

A line transfer means moving a production line that is already running from one factory to another (often from China to Vietnam, India or Mexico). **After the move, it must perform as well as it did before.** This is different from building a new line. A new line is compared with the specification. A transferred line is compared with **the real performance of the original line**. The customer will compare the UPH (units per hour), yield and Cpk (process capability index) with the original line. If any one of them is worse, you must explain why.

**Result**: on the agreed date, the line in the new factory reaches the baseline of the original line and passes the customer's requalification. The local team can run production on its own. The original line stops as planned, with no break in supply.

## 1. First agree on the scope and the timing

The most common reason line transfers fail is not technical. It is that at the start nobody said clearly "what moves, when the original line stops, and who covers supply during the gap".

1. **What moves**: list every machine, fixture, gauge, program, spare part and consumable. Mark each one "move as a whole machine", "build again" or "buy locally". Whether to move an old machine or build a new one depends on the total cost of shipping, restart and lost production while the line is stopped. For anything you want to move as a whole machine, **first confirm that the destination country lets this used machine in** (the five questions in section 3). If it does not, only the other two choices are left.
2. **Line-stop window**: the day the original line stops, the day the new line ships its first products, and the number of days in between. This gap is covered by **building stock in advance** (build ahead). Work out how much stock with the formula at the end of this section, and have the customer confirm it.
3. **Two lines in parallel, or a hard switch**: if you can, first build a line in the new factory while the original line keeps running, and stop the original line only after the new one passes requalification. This costs more, but supply never breaks. If there is only one set of equipment, you can only do a hard switch, and the stock built ahead is your only insurance.
4. **Customer requalification requirements**: ask clearly what the customer wants to verify (first article, comparison tests, Cpk, reliability, audits), how many samples, how many days, and who signs. Put it in the plan. This is usually the critical path.
5. **Milestones**: freeze the baseline → take the machines apart → shipping and customs clearance → restart on site → comparison verification → customer requalification → ramp-up → original line stops → on-site team leaves.

### How to calculate the stock

> Stock to build = days stopped × daily demand × safety factor + ramp-up shortfall

- **Days stopped**: count from the last part made on the original line to the day the new line is **approved to ship**, not to the day the equipment is installed. Requalification may not pass the first time, so also add the days for "find the cause + do it once more".
- **Safety factor**: covers only swings in demand, and defects and losses in the stock. The days for a repeat are already added separately; do not expect the factor to cover them.
- **Ramp-up shortfall**: output on the new line is low at first. The part of each day's demand it cannot make must also come from stock.

Worked example (fictional; one line moved with a hard switch). First write down four assumptions. Put in your own numbers and calculate again:

- Daily demand 7,000 parts; counted in calendar days, so the line ships and runs on weekends too
- 20 hours of production per day
- Original line: 600 measured good-part UPH (the same as the Falcon line). These are **measured good parts**. Stops and defects are already taken out, so do not multiply by OEE (overall equipment effectiveness) again (see the [worked example](../reference/metrics.md#uph-oee-example))
- After the new line is approved to ship: 300 UPH in week 1, 400 UPH in week 2

| Item | How to calculate | Result |
|---|---|---|
| Days stopped if all goes well | Taking apart 4 + shipping and customs 10 + customs margin 7 + restart and comparison 10 + requalification 7 | 38 days |
| One repeat of requalification | Finding the cause and fixing it 5 + running it again 7 | 12 days |
| Stock for the stop | (38 + 12) × daily demand 7,000 × safety factor 1.1 | 385,000 parts |
| Ramp-up shortfall | Week 1: 300 × 20 = 6,000 parts per day, 1,000 short × 7 days; week 2: 400 × 20 = 8,000 parts per day, no longer short | 7,000 parts |
| **Total** | 385,000 + 7,000 | **392,000 parts** |

Then work backward to check **whether the original line has time to make it**. At full output the original line makes 600 × 20 = 12,000 parts/day. After the 7,000 it must deliver that day, it can put 5,000 parts a day into stock. Building the full amount takes 79 days (392,000 ÷ 5,000 = 78.4, rounded up). So you must start building stock more than 11 weeks before the line stops. If there is not enough time, go back to item 3 and discuss running two lines in parallel.

What happens if you leave no room for a repeat: in [Yield drops 3 points after a line transfer](../cases/yield-drop-after-transfer.md), the stock would last 18 days and requalification was two weeks away. That left a margin of only 4 days. That time it passed on the first try. If it had not, the 12 days for a repeat above would have broken supply.

## 2. Before taking anything apart: freeze the baseline

The baseline is the "contract" of a line transfer. After the move, everything is compared with it. Once the line is taken apart, you can never measure it again.

| What to freeze | How to keep it |
|---|---|
| Performance | UPH, FPY (first pass yield), OEE and a Pareto chart of the main defects (most frequent first) for the last 4 weeks, by shift |
| Process capability | Cpk of key dimensions / key parameters, saved together with the raw data |
| Parameters and programs | Equipment parameter tables; full backups of PLC (programmable logic controller), vision and robot programs, with version numbers and checksums |
| Hardware condition | Photos of every machine (whole machine, key modules, cable routing); records of key dimensions and leveling |
| Golden samples | A set of good parts and typical defective parts (golden sample / limit sample), numbered and sealed, shipped with the equipment |
| Environment | Workshop temperature and humidity, cleanliness, air pressure, voltage, and ambient light at the vision stations. **This is the easiest to miss, and the most likely to cause trouble after the move.** |
| Materials | Model, batch, supplier and storage conditions of consumables such as glue, solder paste, suction nozzles and cutting tools |
| People | The key points of each station, and the "feel" of experienced operators, written into the SOP (standard operating procedure) or recorded on video |

!!! warning "Environmental conditions must be part of the baseline"
    Temperature and humidity in a factory in China and one in Southeast Asia can be very different. Glue curing, dispensing viscosity, static electricity and vision lighting are all affected. If you never measured the environment on the original line and yield drops after the move, you cannot tell whether it is an equipment problem or an environment problem.

    **Before you take the line apart, have the new factory measure the same items** (both the workshop and the consumables warehouse). Put the results side by side with the original line's baseline and the glue specification. Where the gap is large, get local temperature and humidity control, cold storage and light shields ready together with the equipment. Do not wait until yield drops after the restart to add them.

## 3. Taking apart, shipping and customs clearance

1. **Labels**: put a number on every cable, every connector and every module, and take matching photos. When you restart, connect everything back by following them.
2. **Packing**: remove precision modules and pack them separately. Lock the motion axes. Use moisture-proof packing. Add tilt and shock indicator labels. Solid wood crates and pallets must carry the IPPC mark; Vietnam, India and Mexico all require it[^wood].
3. **Customs documents**: the packing list, invoice and equipment list must match the real items one to one, with the same numbers. For the import method and the rules on used equipment, take the five questions below to the customer and a local customs broker **before taking the line apart**. Do not wait until the goods reach the port to ask.
4. **Spare parts go with the shipment**: wear parts, key spare parts and debug tools go with the first shipment, or people carry them (these must be declared at customs too).
5. **Time margin**: for sea freight plus customs clearance, leave at least a week of margin in the plan (a rule of thumb). Add more around the rainy season and public holidays (such as Tết, the Vietnamese New Year).

### Importing used equipment: five questions to ask before taking the line apart

To customs, a line you move is **used equipment**. Some countries limit the age of the machines and require an inspection. The points below help you ask the right questions. They are not legal advice. The rules are as found on 2026-12-22; the written reply of a local customs broker decides.

1. **Does it enter as "a complete production line" or as "single machines"?** What are the tariff codes? In Vietnam, the two follow different conditions: a complete line is judged by remaining capacity and energy use, a single machine by its age[^vn-line].
2. **Is any machine too old?** In Vietnam, a single used machine may generally be no more than 10 years old; for some machinery the limit is 15 or 20 years, depending on the tariff code. Above the limit, only a company that already produces in Vietnam can apply to the Ministry of Science and Technology for approval[^vn-age]. Age = year of arrival − year of manufacture. A machine made in 2016 counts as 10 years old if it arrives in December 2026, but as 11 if it slips to January 2027.
3. **Is an inspection needed? Who does it, where, and when?** For a complete line, Vietnam generally requires the inspection in the exporting country **while the line is still running**[^vn-line]. Once the line is taken apart, it cannot be done. Indian customs usually wants an inspection and valuation report by an engineer abroad to come with the goods[^in], so arrange it before you ship.
4. **Permanent or temporary import?** How is duty paid, how long can the equipment stay, and must it be shipped back later? In Mexico, if the customer imports temporarily under the export-manufacturing program (IMMEX), that does not mean free of duty. Also ask the customs broker whether used machines need a permit in advance[^mx]. An ATA Carnet (a customs document for goods that enter a country temporarily) is **not suitable for moving a production line**: in the convention, the category "professional equipment" clearly leaves out equipment for industrial manufacture[^ata].
5. **Who is the importer, and whose name goes on the certificates?** Do the year of manufacture, model and serial number on the nameplates match the equipment list and the invoice? If a nameplate is worn off, first ask whether the original maker can issue a certificate instead.

Once you have the answers, put the days for inspections and certificates into the plan. The inspection goes **before** taking the line apart.

## 4. Restart on site and comparison verification

Restarting does not mean "it moves when you put it back together". It means **proving it is the same as before**.

1. **Restore by following the labels**: check leveling, air pressure, voltage, temperature and humidity against the baseline first, then power on.
2. **Restore programs and parameters**: restore from the backup, and check the version numbers and checksums. Record every change made on site and put it through change control (see the [materials and change management quick reference](../reference/materials-and-changes.md)).
3. **Golden sample comparison**: measure the same set of golden samples that came with the equipment on the new line, and compare the results with the records from the original line. Run a GR&R (gauge repeatability & reproducibility) study on the measuring equipment to confirm the gauges themselves have not changed.
4. **Small-batch comparison**: run one batch and compare UPH, FPY and Cpk with the baseline item by item. For any item that is worse, break it down: equipment, material, environment or people?
5. **Verify a switch to local materials on its own**: when you switch consumables to a local supplier, do not do it at the same time as the equipment restart. Change one variable at a time, so that if something goes wrong you can tell why. Even when the model has not changed, check the batch, where the consumables were stored after arrival, and whether the time to warm up from cold storage and the time since opening followed the specification.

## 5. Customer requalification and ramp-up

1. Prepare the requalification documents the customer asks for: comparison data, first-article report, Cpk, change list, training records.
2. After requalification passes, ramp up as planned and track the gap to the baseline every day. For how to run the ramp-up, see [Tutorial 6: Mass-production ramp-up](../tutorial/06-ramp.md).
3. Before the original line stops, confirm three things: the new line has met the baseline for a number of days in a row (agreed with the customer); you know how many more days the stock will last; and the customer has agreed and signed.

## 6. Hand over to the local team

In the end, the local team must be able to take over the line. Before the on-site team leaves, check each of the exit criteria in [Overseas site delivery and on-site support](overseas-site-delivery.md).

## Common traps

- **Taking the line apart without a baseline**: after the move, yield is 2 points lower. Nobody can say what changed, so you have to troubleshoot from scratch.
- **Restarting and changing materials at the same time**: the equipment's environment and the materials both changed at once, so when defects appear you cannot tell which one caused them.
- **Taking the line apart before asking about import**: the inspection that had to be done while the line was running is missed, or a machine is too old. The equipment is in pieces and cannot enter the country.
- **Treating customs clearance as the logistics department's job**: the equipment sits at the port for two weeks, the whole plan slips, and the PM (project manager) is the only person the customer will come to.
- **Moving the equipment but not the experience**: the experienced operators' feel for tuning the machines was never written down, so the people on the new line have to learn it all again.

## Related pages

- [Line transfer checklist](../reference/checklists/line-transfer.md)
- Case: [Yield drops 3 points after a line transfer](../cases/yield-drop-after-transfer.md)
- [Write a mass-production risk report](../../core/how-to/mass-production-risk-report.md): a line transfer is itself a risk item; list it on its own

## Check yourself

1. When accepting a transferred line and a newly built line, what is each one compared against?
2. Which part of the baseline is easiest to miss? Why is it especially important when moving to Southeast Asia?
3. Why should a switch to local materials not happen at the same time as the equipment restart?
4. What covers the line-stop window? How do you estimate the amount of stock?

[^wood]: The international standard ISPM 15 requires solid wood packaging to be treated against pests and to carry the IPPC mark. Packaging made entirely of processed wood such as plywood is not included ([original text of the standard](https://www.ippc.int/static/media/files/publication/en/2019/02/ISPM_15_2018_En_WoodPackaging_Post-CPM13_Rev_Annex1and2_Fixed_2019-02-01.pdf)). All three countries are on the US Department of Agriculture's [list of countries that require ISPM 15](https://direct.aphis.usda.gov/plant-exports/wood-packaging-material/export) (viewed 2026-12-22).
[^vn-line]: Circular 56/2026/TT-BKHCN of Vietnam's Ministry of Science and Technology, in force since 2026-09-05; the earlier Decision 18/2019/QD-TTg still applies only in transitional cases (Article 17). For complete production lines, see Article 5: the remaining capacity or efficiency must be at least 85% of the design value, the consumption of energy and materials must be no more than 115% of the design value, and at least 3 factories in OECD (Organisation for Economic Co-operation and Development) countries must be using the same kind of technology. This article sets no age limit. A custom-built line may well fail the "3 factories" condition (our inference), so ask first. The inspection is done in the exporting country while the line is running, and no more than 18 months may pass between the issue of the certificate and the arrival of the goods at the port (Article 11). High-tech enterprises and some others can use a simplified procedure, with the inspection after installation (Article 8); there the certificate is good for no more than 3 months (Article 11). See the [English translation](https://english.luatvietnam.vn/circular-no-56-2026-tt-bkhcn-dated-september-5-2026-of-the-ministry-of-science-and-technology-providing-for-the-import-of-used-machinery-equipment-446926-doc1.html) and the [full text in Vietnamese](https://thutucxuatnhapkhau.vn/thong-tu-56-2026-tt-bkhcn/) (viewed 2026-12-22).
[^vn-age]: Articles 3 and 6 and Appendix I of the same circular; see the [full text in Vietnamese](https://thutucxuatnhapkhau.vn/thong-tu-56-2026-tt-bkhcn/) above. For example, tariff code 84.79 (machines with an individual function, not listed elsewhere) has a limit of 20 years. Electrical equipment in Chapter 85 is not in the appendix, so the 10-year limit applies. For a machine above the limit, a company that already produces in Vietnam can apply in order to keep production going. The machine must have at least 85% of its capacity left, use no more than 115% of the design energy, and have written approval from the Ministry of Science and Technology (Article 10). For a single machine, no more than 6 months may pass between the issue of the inspection certificate and the arrival of the goods at the port (viewed 2026-12-22).
[^in]: India, [Foreign Trade Policy 2023, paragraph 2.31](https://content.dgft.gov.in/Website/Chapter_2_Revised_FTP_v1.2.2.pdf): most used production equipment can be imported freely. But used computers, air conditioners, diesel generators and some electronic products need a license, and refurbished spare parts for equipment need an engineer's proof that at least 80% of their life is left. For the inspection and valuation report, see [Customs Circular 07/2020 (a repost)](http://worldtradescanner.com/07-CBIC%20Circular-05.02.2020.htm). If you cannot get a report from an engineer abroad, an engineer approved by customs can do it after arrival (viewed 2026-12-22).
[^mx]: Companies under IMMEX still pay import duty by tariff code when they import machinery temporarily (for some codes the rate is zero), based on Article 110 of the Customs Law. The article is quoted from [a consulting firm's summary from October 2026](https://calderandvale.com/en/insights/move-production-line-to-mexico). We could not read the original law or the Ministry of Economy's list of used goods that need a permit, so ask the customs broker to confirm by tariff code in writing (viewed 2026-12-22).
[^ata]: [Annex B.2 of the Istanbul Convention](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:21993A0527(01)), Article 1. Countries accept different categories: Vietnam started with [goods for exhibitions](https://diendandoanhnghiep.vn/hanh-trinh-dua-ata-carnet-den-tay-doanh-nghiep-viet-10179621.html) (reported in May 2026); India lists [two categories, exhibitions and professional equipment](https://www.atacarnet.com/india). Ask the customs broker whether the debug tools people carry can use a carnet (viewed 2026-12-22).
