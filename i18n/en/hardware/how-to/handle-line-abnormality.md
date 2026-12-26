---
source: hardware/how-to/handle-line-abnormality.md
source_sha: a52028f530e6
---

# Handle an abnormality on the line: line stop, yield drop, customer complaint

Use this page when yield on the line suddenly drops, the equipment stops again and again, or the customer complains about defects.

**Result**: stop the damage in the shortest time, find the cause, make sure the problem does not happen again, and keep the customer informed.

## Steps: stop the damage first, then find the cause, then prevent it from coming back

```mermaid
flowchart TD
  accTitle: How to handle a problem on the line
  accDescr: When you find an abnormality, first ask: could someone get hurt? If yes, stop that station or machine at once and tell the person responsible for safety. Restart only after that person agrees. Whatever the answer, go on and ask: could defective parts get out? If yes, stop the line or quarantine the suspect parts, then tell the customer and the team within 30 minutes. If no, ask: has the line stopped, or is shipment affected? If yes, also tell the customer and the team within 30 minutes. If no, tell the team, put it in the daily report, keep producing and watch. If it starts with a customer complaint, skip the last two questions: answer the customer within one hour and quarantine the suspect parts. After that, every case follows the same path: collect data on 5M1E change points → temporary action, restart production → root-cause analysis, FACA → permanent action, verify and standardize → close in MIL
  A[Abnormality found] --> S{Could someone<br>get hurt?}
  S -- Yes --> H[Stop that station or machine at once<br>restart only if the person<br>responsible for safety agrees]
  S -- No --> B{Could defective parts<br>get out?}
  H --> B
  B -- Yes --> C[Stop the line or quarantine<br>suspect parts]
  B -- No --> D{Line stopped<br>or shipment affected?}
  C --> E[Tell the customer and the team<br>within 30 minutes]
  D -- Yes --> E
  D -- No --> K[Tell the team, put it in the daily report<br>keep producing and watch]
  E --> F[Change points → temporary action → root cause → prevention<br>see steps 3–6]
  K --> F
  T[Customer complaint] --> U[Answer the customer within one hour<br>quarantine suspect parts]
  U --> F
```

**If it starts with a customer complaint, start here.** Assume that defective parts have already reached the customer, so there is no need to ask whether they could get out:

- **Who takes it**: the customer quality engineer (CQE, see [Who's who in quality](../reference/quality-roles.md)). If there is no such role, the PM names one person, and only that person speaks to the customer.
- **What to do first**: answer the customer within one hour. Say that you got it, what you are doing, and when the next update comes. Tell the internal team at the same time. If someone could get hurt, do not wait for the hour: ask the customer at once to stop using it. Quarantine the suspect parts at the customer, in transit, in stock and in process; for the method, see [How to identify the suspect parts](#suspect-parts). If the line is still making the same defect, stop it.
- **The rest is the same**: go on with steps 3–6. If the customer asks for an 8D report, follow [Run an 8D](../../core/how-to/run-8d.md).

**If you found the problem yourself, start with step 1:**

1. **Decide whether to stop the line**: if someone could get hurt, stop that station or machine at once. If defective parts could get out, stop the line or quarantine first (for which parts, see [below](#suspect-parts)). Agree on the line-stop criteria with the customer in advance, and write down four cases:
    - Someone could get hurt: do not count defects. Stop at once. If someone is already hurt, help them and call the emergency number first. Then tell the person responsible for safety, and restart only after that person agrees. The 4 hours for class A in the [MIL](../../core/how-to/run-mil.md) (master issue list) do not apply
    - Sudden failure: 3 parts in a row with the same defect at the same station
    - Slow decline: 5 parts in total within 1 hour (not necessarily in a row) with the same defect at the same station
    - Defects you cannot see: a key parameter is outside its routine-check range (such as air pressure or torque). AOI (automated optical inspection) cannot see this kind of defect. By the time you see defective parts, it is too late.

    Follow the case where someone could get hurt even if you have not agreed on it with the customer. The 3 in a row and the 5 in 1 hour are this handbook's example. They come from shop-floor experience and are not public standards. In practice, follow what you agreed with the customer; the numbers can be adjusted by station. See ["Rules" that are not standards](../reference/standards.md#house-rules).

    **Count only the same defect at the same station.** When the same defect keeps coming, there is most likely one cause behind it, and it is worth stopping to look for it. 1 part with glue overflow plus 2 parts with a missing screw is not 3 in a row: quarantine and record them as usual, and count each defect separately.

    **Before you agree on the numbers, try them with your normal figures, so that the line does not stop all day.** Example: 600 parts per hour, and one kind of defect at one station is normally 0.1%. That is about 0.6 parts per hour, so 5 parts means it has clearly got worse. If you mixed all the defects of the whole line together, a line with an FPY (first pass yield) of 99.2% would normally have about 5 defective parts every hour. On average it would stop after little more than an hour.

    Three more points often cause arguments. Agree on them with the customer too, and write them into the line-stop criteria: whether incoming-material defects count, whether AOI false calls are taken out, and which process step a defect belongs to when a later station finds it.

2. **Notify within 30 minutes** of finding the problem (this handbook's suggestion; follow what you agreed with the customer) if any one of these three is true: defective parts could get out, the line has stopped (a jam cleared in a few minutes does not count), or shipment is affected. Tell the customer's production line manager and your internal team. For anything else, tell the internal team first and put it in that day's report. State clearly: what you see, how far the impact reaches, what you have already done, and when the next update will come.

    Customers set different time limits. Some want to be told "promptly" when you find a problem yourself, and give no number of hours. Some want a first response within 24 hours of their problem report. These are two different clocks.[^notify] Ask at kickoff, and write it into the line-stop criteria.

3. **Find the change points** (5M1E; called 4M1E when measurement is not listed separately; the same six groups as on a fishbone diagram[^sixm]): what changed before and after the abnormality?
    - People (the "man" in 5M1E): shift change, new operators
    - Machine: repair, part replacement, parameter changes, program updates
    - Material: new batch, new supplier
    - Method: SOP (standard operating procedure) change, process parameter adjustment
    - Environment: temperature and humidity, air pressure, voltage
    - Measurement: calibration of inspection equipment, change in judgment criteria
4. **Use a temporary action to restart production**: for example, roll back parameters, switch back to the old material batch, or add 100% inspection. Do a first-article check before you restart. Agree on the restart conditions in advance, just like the line-stop criteria. Quality and production decide on the restart together, plus the customer if the line-stop agreement says so. If you stopped because someone could get hurt, the person responsible for safety must agree too. See [Who decides](../reference/quality-decisions.md).
5. **Root-cause analysis and permanent action**: put it in the MIL and use the method in [Write a FACA report](../../core/how-to/write-faca.md) (FACA: failure analysis and corrective action). **End the temporary action from step 4, such as the 100% inspection, only when the permanent action is verified and the customer agrees.** Customers may have their own rule for this, so ask first.
6. **Standardize**: update routine check sheets and SOPs and add mistake-proofing, so the same kind of problem does not happen again.

!!! warning "Two red lines"
    - **Do not hide it**: the customer will find out sooner or later. If you tell them yourself, it is "handling an abnormality". If they discover it, it is "a trust problem".
    - **Do not draw conclusions without data**: with pressure on site, it is easy to guess. Say first: "Right now we suspect X, and we are checking it."

## Example: air pressure drops at the Falcon line's pressure-holding station

Week 6 of ramp-up, line 2, about 10 parts per minute (600 per hour). The pressure-holding station gets its air through a booster valve. The routine-check range is 0.50–0.60 MPa, checked once an hour.

| Time | What was done |
|---|---|
| 09:00 | Routine check normal, 0.53 MPa |
| 10:00 | **Found**: routine check shows 0.42 MPa, below the lower limit |
| 10:03 | **Line stopped**. Low pressure weakens the glue bond, and AOI cannot see it, so the team did not wait for defective parts to appear |
| 10:12 | **Quarantined**: 626 parts identified with the method below |
| 10:20 | **Notified**: phoned the customer's production line manager and the internal team, 20 minutes after the problem was found |
| 10:25 | Sent the first email in English, with the serial number list attached |
| 10:50 | Looked for change points: the machine records show the pressure fell below 0.50 from 09:22. The booster valve was leaking (machine) |
| 11:20 | Shut off the air, released the pressure and fitted the spare booster valve. Pressure back to 0.53; first-article check passed |
| 11:30 | Restarted production after the customer agreed, and sent the second email. The line was stopped for 87 minutes, about 870 parts not made |

### How to identify the suspect parts {#suspect-parts}

The principle: find where the defect began and where it ended, and quarantine everything in process, in stock and in transit[^contain]. In practice:

1. **Start from the last time the check was confirmed good** (09:00), not from the time the problem was found (10:00). End at the line stop (10:03).
2. **Search serial numbers by the time they went through the pressure-holding station**, not by packing time. Do not quarantine only the parts close at hand.
3. **Cross-check against output**: 63 minutes × 10 parts = 630 parts. The system found 626, so the numbers match. A big gap means you have missed some.
4. **Know where every single part is**: 14 on the line + 432 in the finished-goods area + 180 already passed to the customer's next process = 626.
5. **Quarantine wide first, then narrow it down with evidence**: the pressure only dropped at 09:22. After the customer had seen the records, the 218 parts made before that were released (the 180 already handed over were made before 09:18, so all of them are in this group). The other 408 stay in quarantine. They do not ship until quality and the customer have decided how to test them and what to do with them.

### The first email to the customer

Send it even if you have not found the cause yet. State clearly what you do not know.

```text
Subject: Falcon Line 2 stopped – low air pressure at pressure-holding station, 626 units affected

Hi [Name],

We stopped Line 2 at 10:03 today. At the 10:00 check, air pressure at the
pressure-holding station was 0.42 MPa. The lower limit is 0.50 MPa.

Affected: 626 units that went through this station between 09:00 (last good
check) and 10:03. Low pressure can weaken the glue bond, and AOI can't detect that.

Done so far: The line is stopped and 446 units are on hold at Line 2.

What we need from you: 180 units have already moved to your next process.
Please put them on hold now. The serial number list is attached.

Not confirmed yet: the root cause, and whether any units are actually bad.
We suspect the booster valve and are checking it now.

Next update: by 11:30 today, even if we don't have the full answer.

Best regards,
[Your name]
```

### Afterward

- Occurrence cause (why it happened): the booster valve leaked. Action: replace the booster valve at fixed intervals, and replace the spare that was used right away.
- Escape cause (why it was not caught): the machine recorded the pressure but raised no alarm when it was low. Action: below 0.50 MPa, the machine stops by itself and raises an alarm.
- **The routine-check interval decides how many parts you may have to quarantine**: with one check an hour, the worst case is about 600 parts, plus those made in the few minutes between finding the problem and stopping the line.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: examples of customers' notification times, the six groups of change points, and how far a quarantine must reach. See the footnotes.
    - This handbook's advice: the four line-stop cases with "3 parts" and "5 parts", restarting only after the person responsible for safety agrees, the 30 minutes, answering a complaint within one hour, when the temporary action may end, starting the quarantine from the last good check, "most likely one cause" for the same defect, and the three points that cause arguments. For the 3 parts and 5 parts, see ["Rules" that are not standards](../reference/standards.md#house-rules).
    - The pressure-holding station example is fictional.

## Check yourself

1. What does 5M1E stand for? Why do you look for change points first when handling an abnormality?
2. When you notify the customer of an abnormality, what four things must you state clearly?
3. Why should you agree on the line-stop criteria with the customer in advance? Why count only the same defect at the same station?
4. When you identify the suspect parts, why do you start from the last time the check was confirmed good?
5. The guard door on a station does not close fully, and a hand can reach in. There is not one defective part. Do you stop? Who must agree before it restarts?

??? note "Answers"
    1. Man, machine, material, method, environment and measurement. Most abnormalities follow a change, so compare before and after first.
    2. What you see, how much is affected, what you have done, and when the next update comes.
    3. So that nobody argues at the moment of the stop. The same defect usually has the same cause; if you mix defects, the line stops every day.
    4. Everything made between that check and the moment you found the problem may be bad. For what was made before it, you have evidence that it is good.
    5. Someone could get hurt, so stop at once. Do not count defects and do not wait 4 hours. Restart only after quality, production and the person responsible for safety all agree, plus the customer if the line-stop agreement says so.

## Next step

If the line is making defects now: stop the line or isolate the parts now, mark off everything that is suspect, tell the customer within 30 minutes, and then write the issue into the [MIL](../../core/how-to/run-mil.md). For the English wording, see [The line has just stopped](../../english/line-stop-notice.md). If the line is fine: arrange a talk with the customer today, agree on the line-stop criteria and write them down.

[^notify]: Two public supplier manuals: [L3Harris QA-01.1](https://www.l3harris.com/sites/default/files/2023-04/Supplier%20Quality%20Manual%20QA-01.1.pdf), section 2.4.7, asks suppliers to notify "promptly" when a nonconformance may affect delivered items, with traceability information to locate them, and gives no number of hours. [Nexteer's supplier containment requirements](https://www.nexteer.com/wp-content/uploads/Supplier_Containment-1.pdf), section 6.1, ask for a first response within 24 hours of receiving the problem report. Each is one customer's own rule.
[^sixm]: [ASQ: Fishbone diagram](https://asq.org/quality-resources/fishbone) lists six groups: Manpower, Machinery, Materials, Methods, Measurement and Mother Nature (environment).
[^contain]: [Nexteer's supplier containment requirements](https://www.nexteer.com/wp-content/uploads/Supplier_Containment-1.pdf), section 6.1: find the break points where the nonconformance began and ended, and quarantine all affected or possibly affected parts in process, in stock and in transit. This is one automotive supplier's rule.
