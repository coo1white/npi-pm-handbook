---
source: hardware/how-to/handle-line-abnormality.md
source_sha: 845e1aa129d5
---

# Handle an abnormality on the line: line stop, yield drop, customer complaint

Use this page when yield on the line suddenly drops, the equipment stops again and again, or the customer complains about defects.

**Result**: stop the damage in the shortest time, find the cause, make sure the problem does not happen again, and keep the customer informed.

## Steps: stop the damage first, then find the cause, then prevent it from coming back

```mermaid
flowchart TD
  accTitle: How to handle a problem on the line
  accDescr: When you find an abnormality, first ask: could defective parts get out? If yes, stop the line or quarantine the suspect parts, then tell the customer and the team within 30 minutes. If no, ask: has the line stopped, or is shipment affected? If yes, also tell the customer and the team within 30 minutes. If no, tell the team, put it in the daily report, keep producing and watch. After that, every case follows the same path: collect data on 5M1E change points → temporary action, restart production → root-cause analysis, FACA → permanent action, verify and standardize → close in MIL
  A[Abnormality found] --> B{Could defective parts<br>get out?}
  B -- Yes --> C[Stop the line or quarantine<br>suspect parts]
  B -- No --> D{Line stopped<br>or shipment affected?}
  C --> E[Tell the customer and the team<br>within 30 minutes]
  D -- Yes --> E
  D -- No --> K[Tell the team, put it in the daily report<br>keep producing and watch]
  E --> F[Change points → temporary action → root cause → prevention<br>see steps 3–6]
  K --> F
```

1. **Decide whether to stop the line**: if defective parts could get out, stop the line or quarantine first (for which parts, see [below](#suspect-parts)). Agree on the line-stop criteria with the customer in advance, and write down three cases:
    - Sudden failure: 3 parts in a row with the same defect at the same station
    - Slow decline: 5 parts in total within 1 hour (not necessarily in a row) with the same defect at the same station
    - Defects you cannot see: a key parameter is outside its routine-check range (such as air pressure or torque). AOI (automated optical inspection) cannot see this kind of defect. By the time you see defective parts, it is too late.

    The first two are this handbook's example. They come from shop-floor experience and are not public standards. In practice, follow what you agreed with the customer; the numbers can be adjusted by station. See ["Rules" that are not standards](../reference/standards.md#house-rules).

    **Count only the same defect at the same station.** When the same defect keeps coming, there is most likely one cause behind it, and it is worth stopping to look for it. 1 part with glue overflow plus 2 parts with a missing screw is not 3 in a row: quarantine and record them as usual, and count each defect separately.

    **Before you agree on the numbers, try them with your normal figures, so that the line does not stop all day.** Example: 600 parts per hour, and one kind of defect at one station is normally 0.1%. That is about 0.6 parts per hour, so 5 parts means it has clearly got worse. If you mixed all the defects of the whole line together, a line with an FPY (first pass yield) of 99.2% would normally have about 5 defective parts every hour. On average it would stop after little more than an hour.

    Three more points often cause arguments. Agree on them with the customer too, and write them into the line-stop criteria: whether incoming-material defects count, whether AOI false calls are taken out, and which process step a defect belongs to when a later station finds it.

2. **Notify within 30 minutes** of finding the problem if any one of these three is true: defective parts could get out, the line has stopped (a jam cleared in a few minutes does not count), or shipment is affected. Tell the customer's production line manager and your internal team. For anything else, tell the internal team first and put it in that day's report. State clearly: what you see, how far the impact reaches, what you have already done, and when the next update will come.
3. **Find the change points** (5M1E; called 4M1E when measurement is not listed separately): what changed before and after the abnormality?
    - People (the "man" in 5M1E): shift change, new operators
    - Machine: repair, part replacement, parameter changes, program updates
    - Material: new batch, new supplier
    - Method: SOP (standard operating procedure) change, process parameter adjustment
    - Environment: temperature and humidity, air pressure, voltage
    - Measurement: calibration of inspection equipment, change in judgment criteria
4. **Use a temporary action to restart production**: for example, roll back parameters, switch back to the old material batch, or add 100% inspection. Do a first-article check before you restart. Agree on the restart conditions in advance, just like the line-stop criteria.
5. **Root-cause analysis and permanent action**: put it in the MIL (master issue list) and use the method in [Write a FACA report](../../core/how-to/write-faca.md) (FACA: failure analysis and corrective action).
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

## Check yourself

1. What does 5M1E stand for? Why do you look for change points first when handling an abnormality?
2. When you notify the customer of an abnormality, what four things must you state clearly?
3. Why should you agree on the line-stop criteria with the customer in advance? Why count only the same defect at the same station?
4. When you identify the suspect parts, why do you start from the last time the check was confirmed good?
