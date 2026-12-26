---
source: hardware/reference/templates/sop.md
source_sha: b542fb6eccc1
description: "One-page SOP (work instruction) template to post at the station."
---

# SOP (work instruction) template

One A4 page, landscape, posted at the station. The example is the **manual mode** of the Falcon line's screw-fastening station, used for rework and for adding parts by hand: a person loads the part and starts with both hands. In automatic mode the line moves the parts in and out and nobody reaches in; that needs its own SOP. Falcon is a fictional project. The document number, air pressure, bit life and line-stop criteria in the form belong to it: after you copy the form, replace each one with your own. (WI = work instruction; NG = no good.)

```markdown
| Document no. | WI-FALCON-ST2-01 | Revision | A1 | Effective date | |
|---|---|---|---|---|---|
| Station | ST2 screw fastening | Product | Mid-frame assembly | Mode / cycle time | Manual mode, no cycle time set |

## Before work
- Protective equipment: anti-static wrist strap, gloves
- Routine check: air pressure 0.5–0.6 MPa, life counter of each screwdriver bit < 20,000 screws, torque setting matches the parameter table (____ ± ____ N·m)

## Work steps
| Step | Action | Picture | Quality key point | Safety key point |
|---|---|---|---|---|
| 1 | Place the product in the fixture | (photo) | Notch to the left, pressed against the locating pins | |
| 2 | Press the start buttons with both hands | (photo) | | Press and hold both at the same time; let go only after the clamping and fastening motions stop |
| 3 | Check that the screen shows OK | (photo) | If it shows NG, take the part out and put it in the red NG box | |
| 4 | Take the product out and put it on the conveyor to the next station | (photo) | Do not stack | Reach in only after the screwdriver bits are back in their home position |

## Abnormality handling
- Someone could get hurt: press the emergency stop at once and call the shift lead; restart only after the person responsible for safety (name ____) agrees
- Line-stop criteria reached (3 NG parts in a row, or 5 NG parts in total within 1 hour, not necessarily in a row, counting only the same defect at the same station; if you agreed something else with the customer, write that here): press Stop and call a technician; hold and tag every part made since the last good check, including parts already sent to the next station; restart only after quality and production (names ____, ____) both agree
- Alarm "Torque out of limits": see item 3 of the abnormality handling SOP

## Sign-off
| Prepared by | Reviewed (process) | Reviewed (quality) | Approved (production) |
|---|---|---|---|
```

## Notes for filling it in

- **For a station that runs with the line, use the design CT (cycle time)**: on the Falcon line, write ≤ 5.1 s (including loading and unloading), not 3600 ÷ 600 = 6 s. If every part takes the full 6 s, any stop at all means the line cannot reach 600 good parts per hour.
- **Write torque and air pressure as "value + tolerance + unit"**. Copy them from the parameter table; do not fill them in from experience. If the SOP and the parameter sheet give different values, stop and ask the process team first.
- **Write the safety points for the safety devices the machine really has**, and do not mix them in one sentence[^1]:

| Safety device | How it protects people | What to write in the SOP |
|---|---|---|
| Two-hand start | Both hands are on the buttons, so they are not in the danger zone. It protects only the person pressing the buttons | Press and hold both at the same time; let go only after the motion stops. Other people nearby must keep their hands out |
| Safety light curtain | When a hand or body blocks the light beams, the machine stops. It stops for anyone who reaches in from this side | Do not reach through the light curtain while the machine is moving; do not use the light curtain as a stop button; do not bypass or cover it |

If the machine has both, write two separate points. For two-hand start, also ask which type it is: "moves only while you hold" or "press once and it runs". With the second type, the machine is still moving after you let go, so write "do not reach in before the motion stops".

## Next step

Ask someone who has never worked at this station to follow the sheet. Fix every place where they get stuck. Then get process, quality and production to sign. Before the effective date, train the operators on every shift on the new version and record who was trained. On that date, collect the old version and post the new one.

- How to write each step: [write an SOP](../../how-to/write-sop.md)

[^1]: [OSHA Machine Guarding eTool: Devices](https://www.osha.gov/etools/machine-guarding/introduction/devices). A two-hand control must be held with both hands the whole time, and it protects only the operator. A light curtain also protects other people nearby, but it works only on machines that can be stopped.
