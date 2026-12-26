---
source: hardware/how-to/overseas-site-delivery.md
source_sha: 9a624fe7f272
description: "How to run an overseas equipment site: what to prepare before you leave, four things to do every day, building a local team, and the criteria for leaving."
---

# Overseas site delivery and on-site support

The equipment is shipped to the customer's overseas factory. From installation and acceptance to stable mass production, the PM (project manager) and engineers stay on site for weeks or months. This page covers how to send people out, how to push work forward on site, and when they can come back. For the steps of the site acceptance itself, see [Tutorial 4: Site installation and SAT](../tutorial/04-install-sat.md).

**Result**: people arrive legally and safely; issues on site are visible the same day and someone follows each one; the local team can take over; the on-site team leaves when the exit criteria are met, and after that remote support is enough to keep the line running.

## 1. Before you leave: people, permits, goods, site

| Category | What to confirm |
|---|---|
| People | Who goes, for how long, the rotation plan; at least one person per shift who can fix equipment faults; someone who can talk with the customer in English |
| Permits | Visas and work permits. Short business trips and long on-site stays have different requirements, and each country's rules change often. **Check early with HR or a local agent.** Do not work long term on a business visa. Even for a short trip, the local employer or the customer may have to notify the authorities in advance[^permit] |
| Goods | List of tools, debug computers, spare parts and consumables; items people carry must also be declared at customs (for the limits on temporary import, see section 3 of [Move a production line to an overseas factory](line-transfer.md)) |
| Site | Site conditions (power, air, floor, network, temperature and humidity, cleanliness) confirmed in writing; the customer's site rules, safety training, and how long it takes to get a site access badge |
| Head office | Who at head office supports the site, who to escalate issues to, permissions and approvals for remote login to the equipment |

!!! tip "Prepare the contact list before you leave"
    Have the site contact list (customer PM, production line manager, facilities, IT, warehouse, translator, customs broker) before you leave. If you ask for each one after you arrive, you will waste the first week.

## 2. On site: four things to do every day

1. **Align at the morning meeting**: agree on the day's goals with the customer's production line manager. Use short sentences, write them down, and repeat the conclusion at the end (*So today we'll…, and you'll help us with…*).
2. **Put issues in the MIL**: every issue found on site goes into the [MIL](../../core/how-to/run-mil.md) (Master Issue List) the same day, clearly marked as ours, the customer's or a third party's. When site conditions do not match what was agreed, **always tell the customer in writing**, with a [site condition notice](../reference/templates/site-daily-report.md#scn-example). Do not make verbal promises.
3. **Daily site report**: what was done today, issues and actions, the plan for tomorrow, and what support is needed from the customer. What the customer wants to see most is "what is still missing before the next milestone". Use the [daily site report template](../reference/templates/site-daily-report.md).
4. **Sync with head office**: the team at home schedules meetings around the time difference with the site, so that site issues get support from design, controls and software the same day.

## 3. Working with the local team

1. **Use simple English as the working language**: neither side is a native speaker. Use short sentences, one idea per sentence, and put numbers in writing. Confirm important things by email or message. For sentence patterns, see [English phrases for customer communication](../../core/reference/english-phrases.md) and [Workplace English](../../english/index.md).
2. **Book translators early**: operator training and SOPs (standard operating procedures) often need to be translated into the local language. Translators do not know the equipment, so give them the term list first (see the [Chinese–English glossary](../../core/reference/glossary.md)), and after translation ask the customer's technicians to check it.
3. **Respect local rules**: working hours, overtime limits and holidays follow local labor law and the customer's site rules. Even when you are rushing to meet a milestone, do not make the customer's staff work overtime beyond those limits. When you plan, mark local holidays early (for example, work usually stops for a long time around Tết, the Vietnamese New Year)[^ot].
4. **Give credit to the local team**: when a local technician finds or solves an issue, name them in the meeting. After the on-site team leaves, they are the ones who keep the line running.

## 4. Build a local team that can take over

The on-site team can only leave if someone can take over. Train in levels using the method in [Line training and running a small team](../../core/how-to/team-and-training.md), and also:

- **The skill matrix covers every shift**: for every key skill, at least one local person on each shift can handle it on their own. For a blank table and a filled-in example, see the [skill matrix template](../../core/reference/templates/skill-matrix.md).
- **Localize the documents**: SOPs, the alarm-handling checklist and the routine check sheet have local-language versions, posted next to the equipment.
- **Let local people take the lead**: in the later part of the stay, local technicians lead the work. The on-site team only watches and reviews afterward.

## 5. Exit criteria

Leave the site only by clear criteria. Do not go by feeling, and do not leave just because head office wants people back. Agree on the criteria with the customer, and have them signed.

- [ ] UPH (units per hour), yield and OEE (overall equipment effectiveness) at the contract targets for a number of days in a row (agreed with the customer); **on those days local people handle the alarms**, and the on-site team only watches
- [ ] All class A issues (severity A: they stop the line, are a safety risk, or let a defect escape) in the MIL closed; every class B or C issue still open has a temporary action, an owner (someone who is still in charge after the team leaves), a close date and closure criteria, and the customer has accepted it in writing
- [ ] The skill matrix covers every shift; every key skill is held by at least two people
- [ ] Local-language SOPs, alarm-handling checklist, routine check and maintenance plans released
- [ ] Wear parts and key spare parts in stock on site; the resupply channel is working
- [ ] Remote support method and response times agreed (who answers, how fast they reply, how fast they can be on site)

For the last four items, the evidence is the [handover list](../../core/reference/templates/handover-list.md), signed by the people who take over. It also covers how to hand over accounts and access rights.

## Common traps

- **People arrive, permits do not**: the site access badge or work permit is not ready, and people wait a week in the hotel.
- **Verbal promises on site**: the customer adds a request at short notice, someone says "OK", and after returning home it becomes an argument about cost and responsibility.
- **Only engineers on site**: the PM is not there, nobody gives the customer one consistent answer, and the engineers on site are pulled in every direction.
- **Problems in the first week after leaving**: the local team had only watched, never handled issues on their own. See the case [The on-site team left, and the line stopped](../cases/handover-after-site-exit.md).

## Check yourself

1. What five categories of things must be confirmed before you leave?
2. Site conditions do not match what was agreed. What is the first step?
3. At a minimum, what must the exit criteria include? Who signs them?
4. Why "let local people take the lead", with the on-site team only watching?

??? note "Answers"
    1. People, permits, goods, site, head office.
    2. Tell the customer in writing the same day, with a site condition notice: what was agreed, what you measured, and the impact. Do not make verbal promises.
    3. Targets met for some days in a row with local people handling the alarms; class A issues closed; skills on every shift; local-language documents; spare parts; remote support. Agree on them with the customer; both sides sign.
    4. After you leave, they have to handle it alone. If they have only watched, problems start in the first week.

## Next step

Before the next trip, copy the five lines (people, permits, goods, site, head office). Write one owner and one date on each.

- For the report every day: [daily site report template](../reference/templates/site-daily-report.md)
- For what to hand over when you leave: [handover list](../../core/reference/templates/handover-list.md)

[^permit]: Vietnam as an example: Decree 393/2026/ND-CP took effect on 2026-12-05 and replaced Decree 219 of 2025. Managers, experts and technical workers who work there for no more than 90 days in total in a calendar year do not need a work permit, but the employer must notify the authorities at least 3 working days before the work starts. People who are employed and paid locally still need a permit. See [Baker McKenzie's explanation](https://www.bakermckenzie.com/en/insight/publications/2026/11/vietnam-new-decree-on-foreign-employees) and the [English translation of the decree](https://english.luatvietnam.vn/decree-no-393-2026-nd-cp-dated-october-20-2026-of-the-government-providing-for-foreign-workers-working-in-vietnam-452099-doc1.html) (viewed 2026-12-22). The visa is a separate matter; confirm it separately. Laws change. Follow the rules in force when you leave.
[^ot]: Vietnam as an example: overtime needs the employee's own consent. It may not exceed 50% of normal hours per day, 40 hours per month, or 200 hours per year. Some industries, such as the manufacture of electronics for export, and certain situations may go up to 300 hours per year. See [Article 107 of the Labor Code](https://congbaocdn.chinhphu.vn/180507251028987904/2026/3/5/468971-1772684381_v1_1772690833_signed.pdf), published in Vietnam's official gazette in February 2026, and a [Q&A on the Vietnamese government website, September 2026](https://baochinhphu.vn/xac-dinh-so-gio-lam-them-vuot-quy-dinh-102260828111110724.htm) (both in Vietnamese, viewed 2026-12-22). The 60 hours per month that some people still quote was a temporary COVID-19 measure (Resolution 17/2022/UBTVQH15). It ended on 2023-01-01; see Article 4(2) and the appendix of [Resolution 80/2023/QH15](https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Resolution-80-2023-QH15-continuation-implementation-certain-covid-19-management-policies-561318.aspx) (viewed 2026-12-22). Plan with 40 hours. If the customer says 60 is possible, ask the customer's HR to state the current legal basis in writing; without it, stay at 40. The customer's site rules may be stricter; follow the stricter one.
