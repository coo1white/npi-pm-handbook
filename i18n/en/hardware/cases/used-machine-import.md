---
source: hardware/cases/used-machine-import.md
source_sha: d854b144155a
---

# Two old ovens almost keep the whole line at the port

> Tags: line transfer · importing used equipment · comparing the total cost

## Situation

An assembly line for dispensing and curing, 10 machines, moves from China to CM (contract manufacturer) F's factory in Vietnam. There is only one set of equipment, so it must be a hard switch: the last part is made on December 13, 2026, and taking the line apart starts on December 14. It should reach the port on December 24 and be approved to ship on January 21, 2027. The stock is planned for 50 days of stop (including one repeat of requalification) and lasts until February 1. For the method, see section 1 of [Move a production line to an overseas factory](../how-to/line-transfer.md).

At the scope meeting on September 21, all 10 machines are marked "move as a whole machine". The plan has lines for taking apart, sea freight and customs clearance, but **none for "inspection of used equipment"**. Logistics says: "We always did that after arrival."

*People, amounts and dates are fictional. For the rules in Vietnam, follow [the five questions on importing used equipment](../how-to/line-transfer.md#importing-used-equipment-five-questions-to-ask-before-taking-the-line-apart) and the written reply of a local customs broker.*

## Decision

### First, finding it: how the problem showed up 12 weeks before the line was taken apart

The PM (project manager) asked for only one extra thing at the meeting: **a photo of each machine's nameplate**, instead of the asset list.

- The asset list says the two curing ovens are from 2018. The nameplates say **2016**: the list has the year they were booked, not the year they were made.
- The PM sends the photos and the five questions to the customs broker, and has a written reply one week later (September 30). These answers affect the plan:

| Question | The broker's reply | What it means for the plan |
|---|---|---|
| Complete line or single machines? | Single machines. For a complete line you must show that at least 3 factories in OECD (Organisation for Economic Co-operation and Development) countries use the same kind of technology, and this custom line cannot | Each machine is judged by its own age |
| Is any machine too old? | 7 machines fall under tariff code 84.79, limit 20 years; the oldest is from 2014, no problem. The welding machine (2019) and the two curing ovens (2016) fall under Chapter 85, limit 10 years | Age = year of arrival − year of manufacture. An oven that arrives in 2026 is 10 years old, **one that arrives in 2027 is 11** |
| Is an inspection needed? | All 10 machines were made in China, so each one needs an inspection certificate[^cert]. The certificate must say whether the machine was running during the inspection, so it is best to inspect with the power on. If booked now, the certificates come on November 23 | 54 days from booking to certificate, to be placed before the line is taken apart |

What if we had followed the first plan and handled it "after arrival"? The rules do leave one way: register for the inspection first, put the goods into storage, and hand in the certificate within 30 days[^cert]. But this time it would be too late. The inspection is booked on December 18, after the line is taken apart. The goods reach the port on December 24, so the certificate is due by January 23, but it only comes on February 10. Even if customs released the goods that same day, with 10 days of restart and comparison and 7 of requalification the line could ship on February 27 at the earliest. The stock runs out on February 1, so **supply would break for 25 days**. What happens when the certificate is more than 30 days late is one more question for the broker. And if the ship slips into the new year, the two ovens are too old as well.

### Then, doing the math: what to do with the two curing ovens

The other 8 machines move in all three options, so they are left out. Compare only these two:

| In units of RMB 10,000 (7.6 = RMB 76,000) | A: move them | B: have the maker build two new ones, same model | C: buy another model in Vietnam |
|---|---|---|---|
| Equipment | 0 | 48.0 (2 × 24) | 44.0 (2 × 22, tax and delivery included) |
| Packing, shipping | 3.0 | 3.0 | 0 |
| Inspection certificates | 1.6 | 0 | 0 |
| Import duty and tax (the broker's figures) | 0.6 | 4.8 | 0 |
| Installation, temperature profile check | 2.4 | 2.0 | 2.0 |
| New model, so the customer asks for extra reliability tests | 0 | 0 | 8.0 |
| Selling the old ovens | 0 | −2.0 | −2.0 |
| Installed early: the line stops 2 days less, so less stock is needed | 0 | −1.5 | 0 (reliability tests are not finished, so nothing is saved) |
| **Total** | **7.6** | **54.3** | **52.0** |
| When it is ready | Arrives with the line | Built by Dec 7, at the new factory on Dec 17 | Arrives Dec 21, reliability tests done on Jan 14, 2027 |
| Days left before trouble | If the ship is more than **7 days** late, it arrives in the new year | Arrives Dec 17; the line only reaches the port on Dec 24 | **0 days**: requalification starts on January 14 itself |

The RMB 15,000 saved on stock: 2 days × 7,000 parts × 1.1 × RMB 1 per part (overtime, storage, capital).

Stopping the line earlier, so that A arrives before the new year, is not possible this time: the stock is built from September 26 to December 13 and is ready just in time.

If you look only at the totals, A is RMB 467,000 cheaper than B. But A bets that the ship reaches the port by December 31. What if that bet is lost?

- The ovens are too old. Only CM F, which already produces in Vietnam, can apply to the Ministry of Science and Technology for approval. It must explain why it has to be this old machine, and prove that the remaining capacity is at least 85% and the energy use no more than 115% of the design value. The time limits of the steps add up to about 12 working days[^over], but the broker cannot promise that the answer is yes
- If the answer is no, the only way is back to B: order on January 5, 2027, 56 days to build + 10 shipping and customs + 3 installation + 10 comparison + 7 requalification, and the line ships on April 1
- Supply breaks for 58 days × 7,000 parts × RMB 15 per part (price difference for replacement parts, and penalties) = 6.09 million, plus 543,000 for B, **about RMB 6.63 million in total**

**The probability at which A and B cost the same = 467,000 ÷ 6.63 million ≈ 7%.** If the chance of "the ship arrives in the new year, and the approval is refused" is above 7%, do not choose A. The broker says that at the end of the year one ship in four is a week or more late. Even if 60% of applications are approved, 25% × 40% = 10%, which is still too much.

Could we get the approval first and then move? The application needs the inspection certificate, which comes on November 23. Add 12 working days and it is December 9, so we would know the answer only 5 days before taking the line apart. If the answer is no, we have to postpone the line stop and order new ovens, and the whole transfer is about two months late.

B costs RMB 23,000 more than C. C is cheaper, but another model means one more change, and there is not a single day of margin. **We choose B: RMB 23,000 more buys the same model and time.**

## What we did

1. **September 30: book the inspection the day the broker's reply arrives.** It takes 54 days from booking to certificate, so it cannot wait. Book all 10 machines first, and take off any that will not move once that is decided.
2. **October 9: take this table to the customer for approval.** Three sentences in English:

    > *Two curing ovens were built in 2016. If they arrive after December 31, they'll be over the 10-year limit and may not be allowed in. We recommend building two new ones of the same model. It costs about RMB 467,000 more than moving the old ones, and it takes the import risk off the schedule.*

3. **October 12: place the order.** The new ovens do not wait for the line. They ship when they are ready, and are installed in the new factory, with the temperature profile checked, before December 24.
4. **Inspect the other 8 machines**: the inspection is booked for mid-November. At that time, while the line is still running, each one is inspected with the power on. Model, serial number and year on the nameplate, the list and the certificate are compared one by one. The certificates arrive on November 23. For a single machine, no more than 6 months may pass between the certificate and arrival at the port, so there is enough time.
5. **The old ovens stay on the original line until it stops**, and are sold afterward. Building stock is not affected.
6. **Put it on the change list**: the ovens are the same model, but not the same machines. Compare the temperature profiles of the old and new ones with the same profiling board, and show the customer at requalification without being asked.

## Result

- The ship was 12 days late and **reached the port only on January 5, 2027**. Of the 8 machines, the welding machine in Chapter 85 counted as 8 years old, and the limit for the other 7 is 20 years. All got in without trouble. The two old ovens, if they had been on the ship, would have counted as 11.
- Arrival was 12 days later than planned. The customs margin took up 7 of them, which leaves 5. Installing the ovens early saved 2. Approval to ship moved from January 21 to January 24, 3 days late.
- The line was stopped for 41 days in total. The stock was enough for 48 (with option B, we built stock for 2 fewer days), so **7 days were left**. Requalification passed the first time. If it had not, the repeat would have taken 12 days, and there would still have been 5 days without supply.

## Lessons learned

- **Done right**: we asked for photos of the nameplates and did not trust the asset list. Two years found in one photo decided what happened to two machines.
- **Done right**: we did not argue about moving the whole line. We took out the two machines with the problem and did the math for those.
- **What we would do differently**: stop the line two weeks earlier, so that shipping does not cross the new year. Building stock started on September 26 already, so the scope meeting would have to be a month earlier.
- **Do not use the result to prove the decision.** Even if the ship had been on time, B would have been right. What we estimated then was "about 10%, which is above 7%", not "it will be late".
- **Principle**: when you compare total cost, include what it costs if things go wrong. If you compare only the price of the equipment, the cheapest option often hides its risk in the schedule.

## Next step

Today, take a photo of the nameplate of every machine you want to move, and send the photos to a customs broker. Ask for a written answer to five questions: does it go in as a complete line or as single machines, and under which tariff code; is any machine too old; is an inspection needed, and on which day; is the import permanent or temporary; and who is the importer. For the rest of the preparation, tick off the [line transfer checklist](../reference/checklists/line-transfer.md).

[^cert]: Circular 56/2026/TT-BKHCN of Vietnam's Ministry of Science and Technology, Article 9: for a single used machine made in a G7 country or Korea, a consularly legalized confirmation from the original maker is enough. Without one, or for a machine made anywhere else, a certificate from a designated inspection body is needed. If the certificate is not ready, you can register for the inspection, put the goods into storage, and hand it in within 30 days. Article 11 requires the certificate to say whether the machine was running during the inspection. See the [English translation](https://english.luatvietnam.vn/circular-no-56-2026-tt-bkhcn-dated-september-5-2026-of-the-ministry-of-science-and-technology-providing-for-the-import-of-used-machinery-equipment-446926-doc1.html) and the [full text in Vietnamese](https://thutucxuatnhapkhau.vn/thong-tu-56-2026-tt-bkhcn/) (viewed 2026-12-22).
[^over]: Article 10 of the same circular: 2 working days to check that the application is complete, 2 to pass it on, 5 for opinions, 3 for the answer. 12 is the sum of these limits. It does not include time for missing documents or for the post (viewed 2026-12-22).
