---
source: core/reference/templates/handover-list.md
source_sha: f83dba4272c9
---

# Handover list template

Use this when the project is done and you hand things over to the customer or to operations. **The handover is finished only when the other side has checked each item themselves.** "Sent" does not count.

If your on-site team is about to leave, meet the [exit criteria](../../../hardware/how-to/overseas-site-delivery.md) first. This list is the evidence for the criteria about the local team being able to take over. If only the project manager changes, use the handover sheet in [Take over a project midway](../../how-to/take-over-project.md). This list is for the people who will run things from now on.

MIL = master issue list. SOP = standard operating procedure. PM = project manager.

## How to fill it in

1. **One item per row**, with its version or quantity. Nobody can sign for "one set of documents". If something does not apply, write "not applicable". Do not leave it blank.
2. **The receiver is one person's name**, not a department.
3. **The check is that they do it themselves**: restore the backup once, follow the SOP once, count the spare parts. If something has not been checked, nobody signs for it; write the day it will be checked. Restore a backup only while the line is stopped, and save a copy of the current version first.
4. **For open issues, copy the numbers from the MIL.** Do not keep a second list. Class A issues must be closed first. Class B and C issues go to one person in after-sales (in software, operations). Write the temporary action, the closure criteria, the valid-until date and the risk in the [MIL](mil.md), and get the customer's written agreement. See "Two ways out without closing" in [Run a MIL meeting](../../how-to/run-mil.md). Issues marked Won't Fix are not handed over; what would reopen them stays in the MIL.
5. **No passwords, keys or verification codes on the list, and none by email or chat.** The list has only the account name and who owns it. For how to change them, see [How to hand over accounts](#accounts).

## What to hand over

| Type | Hardware | Software |
|---|---|---|
| Drawings and documents | Mechanical, electrical and pneumatic drawings; SOPs, alarm-handling checklist, routine check sheet, maintenance plan | Architecture notes, deployment and rollback steps, incident runbook |
| Programs and parameters | Program backups, parameter tables | Code repository, build scripts, configuration notes |
| Spare parts | Spare parts list, wear-part life table, contact for reordering | Nothing physical; write when certificates, domain names and paid services expire |
| People | Training and test records | On-call schedule, training records |
| Accounts and access | Equipment administrator account, remote connection | Administrators of the cloud, the repository, the app store and monitoring |
| Open issues | MIL; after-sales keeps updating it | Issue board; operations keeps updating it |
| Support | Who to contact, how fast they reply, how fast they are on site | Who to contact, how fast they reply |

Where each type goes in the blank table below: the first four go in section 1, "Items". Open issues go in section 2, accounts and access in section 3, and support in section 4.

## How to hand over accounts { #accounts }

Follow this order, so that you never end up with both sides locked out:

1. **Give the other side accounts of their own.** Do not share an account if you can avoid it. Have at least two administrators, so that one person on leave does not lock everyone out.
2. **If an account has to be shared** (the equipment administrator, for example), the receiver types in the new password and saves it in their own company's password vault. Nobody on your side looks at it.
3. **Change the recovery methods**: the recovery email, the phone number and the two-factor sign-in all move to the other side. If you change only the password, the previous owner can still get back in.
4. **Create new keys.** Once the new ones are in use, revoke the old ones. Never pass on an old key.
5. **Take back your own access only after the other side has signed in successfully.** Try the old account once to confirm that it is refused.

If you need remote support later, the other side opens access for that one time, closes it afterwards, and keeps a record.

## Blank table

```markdown
# <project name> Handover List

| Handed over by | | Received by | | Date | |
|---|---|---|---|---|---|

## 1. Items
| Item | Version / quantity | How the receiver checked it, and the result | Signed by, date |
|---|---|---|---|

## 2. Open Issues (copied from the MIL, as of ____)
| MIL ID / severity, issue | Handed over to | Planned close date / valid until | Customer's written agreement (who, date; if there is no customer, the decision maker) |
|---|---|---|---|

☐ For every issue, the temporary action, closure criteria and risk are complete in the MIL

## 3. Accounts and Access (no passwords, no keys)
| Account | Previous owner → new owner | Who changed the password / key, date | Old access removed: how it was tested |
|---|---|---|---|

## 4. Support
Contact:        Reply within:        On site within:        Support ends on:

Handed over by (signature, date):        Received by (signature, date):
```

## Completed example: Falcon line 1 { #example }

A fictional project; the names, quantities and versions are illustrative. It is week 22 (ramp-up week 6), just before the on-site team leaves. Equipment maker T hands over to CM F (the contract manufacturer).

**1. Items**

| Item | Version / quantity | How the receiver checked it, and the result | Signed by, date |
|---|---|---|---|
| Mechanical, electrical and pneumatic drawings | Rev. C | Checked 5 places on the drawings against the actual machine; all match | Tran, equipment, Tuesday |
| Program and parameter backup | V2.3, 2 copies | Restored it themselves while the line was stopped; the machine started and ran | Tran, equipment, Tuesday |
| SOPs, alarm-handling checklist, routine check sheet, maintenance plan, in Chinese and the local language | Rev. B | The night shift cleared 2 alarms with the checklist and asked nobody | Linh, line supervisor, Wednesday |
| Screwdriver bits, booster valve; spare parts list, wear-part life table, contact for reordering | 40 bits, 1 valve; 1 copy each | Counted: **5 bits missing**. Delivered on Thursday and counted again | Hoa, warehouse, Thursday |
| Training and test records | 4 people | Checked against the [skill matrix](skill-matrix.md): every shift is covered, and every key skill is held by at least two people. The second person who can adjust the vision program has handled it alone twice | Linh, line supervisor, Thursday |

**2. Open issues** (copied from the MIL, as of Thursday, week 22)

| MIL ID / severity, issue | Handed over to | Planned close date / valid until | Customer's written agreement |
|---|---|---|---|
| MIL-063 / C, the "glue cartridge almost empty" light is hidden behind the material rack | Zhou, after-sales | Friday, week 25 / Friday, week 26 | Customer A's product owner, Thursday of week 22, by email |

The full entry in the MIL:

> Temporary action: check how much glue is left at every hourly routine check.
>
> Risk acceptance: carried through close-out. Risk: if nobody sees the light, the new cartridge is not ready and the line stops for a few minutes; no defects escape. Agreed by: Customer A's product owner, Thursday of week 22, by email. Valid until: Friday of week 26. Closure criteria: the light is moved above the material rack and can be seen from the operator's position; both shifts confirm it once each.

**3. Accounts and access**

| Account | Previous owner → new owner | Who changed the password, date | Old access removed: how it was tested |
|---|---|---|---|
| Equipment administrator | T's controls engineer → Minh, factory IT; backup: Tran, equipment | Minh typed it in, Thursday | The controls engineer tried the old password and was refused |
| Debug account | T's controls engineer → disabled | Not applicable | Tried to sign in on Thursday; refused |
| Remote connection | T's controls engineer → Minh, factory IT; opened only when needed | Minh, Thursday | Normally closed; tried once from T's office, no connection |

**4. Support**: Zhou, after-sales. Replies within 30 minutes, on site within 48 hours, until the warranty ends (on the list, write the actual date from the contract).

On Friday, T's PM and F's equipment manager sign.

The row about the screwdriver bits is the most useful one. Because the receiver counted, the 5 missing bits were delivered the same week. Otherwise nobody would have noticed until the day a bit had to be changed.
