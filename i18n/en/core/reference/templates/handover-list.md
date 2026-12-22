---
source: core/reference/templates/handover-list.md
source_sha: 9fef96b916aa
---

# Handover list template

Use it when the project is done and you hand the result over to the customer or to operations, who will run it from then on. **Something is handed over only when the other side has checked it themselves.** "Sent" does not count.

If only the project manager changes, use the handover sheet in [Take over a project midway](../../how-to/take-over-project.md) instead.

SOP = standard operating procedure. MIL = master issue list.

## How to fill it in

1. **One item per row**, with its version or quantity. Nobody can sign for "one set of documents".
2. **Write one person's name as the person who signs**, not a department.
3. **To check an item, the other side does it once**: they restore the backup, follow the SOP from start to finish, count the spare parts. If something has not been checked, do not sign for it. Write the day it will be checked.
4. **List the open issues as they are.** Class A must be closed first. Class B and C go to one person in after-sales service or operations, and the customer agrees in writing (if there is no customer, the decision maker does). See [Two ways out without closing](../../how-to/run-mil.md#two-ways-out-without-closing). The risk, the temporary action and the closure criteria stay in the MIL. Here you copy only the ID.
5. **Everyone gets their own account; do not hand over a shared password.** Once the other side can sign in with their own account, change the old passwords, replace the recovery email address and the keys, and remove the old access. Then try the old account once: it must not work. Never write a password in this list.

If a row does not apply, write "not applicable". Do not leave it empty.

## What to hand over

| Kind | Hardware | Software |
|---|---|---|
| Drawings and documents | Mechanical, electrical and pneumatic drawings; SOPs, alarm handling list, routine check sheets, maintenance plan | Architecture notes, deployment and rollback steps, incident runbook |
| Programs and parameters | Program backup, parameter list | Code repository, build scripts, configuration notes |
| Spare parts | Spare-part list, wear-part life table, contact for new orders | Nothing physical; write when dependencies, certificates and domain names expire |
| People | Training and test records; at least two people for each key skill | On-call schedule, training records |
| Open issues | MIL | Issue board |
| Accounts and access | Admin account of the machine, remote access | Admins of the cloud, the repository, the app store and the monitoring |
| Support | Who to call, how fast they answer, how fast they arrive | Who to call, how fast they answer |

## Blank form

```markdown
# <Project> Handover List    From:       To:       Date:

## 1. Items
| # | Item | Version / quantity | How the other side checked it, and the result | Signed by, date |
|---|---|---|---|---|

## 2. Open issues (details are in the MIL)
| ID / class | Issue | Handed to | Planned close date / valid until | Who agreed in writing, date |
|---|---|---|---|---|

## 3. Accounts and access (no passwords here)
| Account | Owner before | Owner now | Can they sign in themselves? | Old access removed and tested? |
|---|---|---|---|---|

## 4. Who to call from now on
Contact:       Answers within:       On site within:       Support until:

Handed over by (signature):       Received by (signature):
```

## Completed example: Falcon line 1 { #example }

A fictional project. The names, quantities and versions are illustrative. In week 22 (week 6 of the ramp-up), Equipment Maker T hands the line over to CM (contract manufacturer) F.

**1. Items**

| # | Item | Version / quantity | How the other side checked it, and the result | Signed by, date |
|---|---|---|---|---|
| 1 | Mechanical, electrical and pneumatic drawings | Rev. C | Compared 5 places with the machine; all match | Tran, equipment department, Tuesday |
| 2 | Program and parameter backup | V2.3, 2 copies | Restored it once themselves; the machine started and ran | Tran, equipment department, Tuesday |
| 3 | SOPs, alarm handling list, routine check sheets, maintenance plan, in Chinese and the local language | Rev. B | The night shift handled 2 alarms with the list, without asking anyone | Linh, production supervisor, Wednesday |
| 4 | 40 screwdriver bits, 1 booster valve, wear-part life table | As listed | Counted; **5 bits missing**. Delivered on Thursday and counted again | Hoa, warehouse, Thursday |
| 5 | Training and test records | 4 people | Compared with the [skill matrix](skill-matrix.md): every shift is covered, and the second person for the vision program has handled it alone twice | Linh, production supervisor, Thursday |

**2. Open issues**

| ID / class | Issue | Handed to | Planned close date / valid until | Who agreed in writing, date |
|---|---|---|---|---|
| MIL-063 / C | The material rack blocks the light that shows a glue syringe is almost empty | Zhou, after-sales service | Friday of week 25 / Friday of week 26 | Customer A's product owner, Thursday of week 22, by email |

"Risk Acceptance" for MIL-063 looks like this:

> Handed over to after-sales service. Risk: if nobody sees the light, the glue runs out and the line stops for a few minutes; no defects. Agreed by: Customer A's product owner, Thursday of week 22, by email. Valid until: Friday of week 26. Closure criteria: the light is moved above the rack, it can be seen from the operator's position, and both shifts have confirmed it once.

The temporary action is to look at the glue level during the hourly routine check. It goes into the "Containment" field of the MIL.

**3. Accounts and access**

| Account | Owner before | Owner now | Can they sign in themselves? | Old access removed and tested? |
|---|---|---|---|---|
| Machine admin | Controls engineer, Equipment Maker T | Minh, factory IT, with a new account | Yes, Thursday | Yes; the old account is disabled, tested on Thursday |
| Debug account | Controls engineer, Equipment Maker T | Disabled | Not applicable | Yes, tested on Thursday |
| Remote access | Equipment Maker T | Minh, factory IT; switched on only when needed | Yes, Thursday | Yes; normally off |

**4. Who to call from now on**: Zhou, after-sales service. Answers within 30 minutes, on site within 48 hours, until the end of the warranty.

Row 4 is the most useful one: the other side counted, so the 5 missing bits arrived the same week. Otherwise nobody would have noticed until the day a bit had to be changed.
