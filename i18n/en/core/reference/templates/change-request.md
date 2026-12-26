---
source: core/reference/templates/change-request.md
source_sha: e99965f9aa85
---

# Change request template

One change per request, one page at most. The blank template and the change log come first, followed by [completed hardware and software examples](#example). For how to assess a change and who approves it, see [Manage a change](../../how-to/change-control.md).

**How to use it**: the requester fills in section 1; if the request was only verbal, the PM (project manager) fills it in for them. The PM gets sections 2 and 3 filled in. The approver fills in section 4. After approval, fill in section 5 before the work starts, and section 6 when it is done. If there is no impact, write "none"; do not leave it blank.

## Change request

```markdown
# Change Request: [title in one sentence; state the result]

| CR No. | CR-NNN | Date | YYYY-MM-DD |
|---|---|---|---|
| Requested by | | Owner | one person |
| Type | scope / requirements / design / date / acceptance criteria | Urgency | normal / emergency |

## 1. Change
- Now (baseline, with version number):
- Becomes:
- Why:
- What happens if we do not change:

## 2. Impact
| Area | Impact (write "none" if there is none) | Estimated by |
|---|---|---|
| Schedule | __ more days; on / not on the critical path; __ days of buffer left | |
| Cost | Itemized: labor hours, materials, scrap, travel | |
| Quality | Validations to repeat; do the acceptance criteria change? | |
| Risk | New risks; how to go back if it goes wrong | |
| Others | Suppliers, customer, other stations or other lines, users | |

## 3. Options
- A (recommended):
- B:
- Why we recommend A:

## 4. Decision
☐ Approved (option __)  ☐ Rejected  ☐ Postponed; look again on YYYY-MM-DD

Reason / conditions:
Cost: ☐ Charged, quote No. __  ☐ Not charged (actual cost __)  ☐ Not applicable

| Role | Name | Date | Written evidence (email / approval form / minutes) |
|---|---|---|---|
| Our side | | | |
| Customer (if contract scope, dates, price or acceptance criteria change) | | | |

## 5. Effectivity & Notification
- Checks to pass and customer approval to get before the switch:
- Effective point (date / serial number / version):
- What happens to the old version:
- Documents to update, with new version numbers:
- People told (list each one; tick when they reply): ☐   ☐   ☐

## 6. Verification & Closure
- Verification method, data, date:
- Actual extra time and cost:
- Close date / closed by:
```

For an emergency change, add three more lines below section 4:

```markdown
- Verbal approval: who, YYYY-MM-DD HH:MM, phone / in person / message, exact words
- When the work started, and the only things changed:
- Deadline for completing the paperwork, and when it was actually completed:
```

## Change log

One table for the whole project, one row per change. The table below lists the columns from top to bottom; paste it into Excel, copy it again there, then use Paste Special → Transpose to turn the first column into the header row. Record the rejected and postponed ones too.

| Column | Notes | Example |
|---|---|---|
| CR No. | Unique number, never reused | CR-004 |
| Date | The date it was requested | 2026-06-10 |
| Requested by | | Customer A's equipment engineer |
| Change | One sentence: from which version to which version | Left screw hole moves 1.5 mm inward, Rev.A → Rev.B |
| Schedule | External date + buffer | FAT unchanged, buffer −2 days |
| Cost | Also note whether it is charged | RMB 31,000, charged |
| Decision | Approved / rejected / postponed | Approved |
| Approved by | Name and date; the written evidence can be found | Customer A's product owner and our project director, 2026-06-16 |
| Effective from | The effective point | Line 1, from the installation of fixture Rev.B |
| Status | Assessing / waiting for approval / in progress / closed / rejected / postponed | Closed |

FAT = factory acceptance test.

Before each regular meeting, work out two totals:

- **Open changes** (assessing, waiting for approval, in progress): how many there are, and how many days and how much money they add up to. Put this in the [weekly report](weekly-report.md).
- **All changes approved since the project started** (closed ones included): how many days and how much money they add up to, and how much of that is confirmed as chargeable.

For engineering changes in hardware, if the customer has their own ECR / ECN (engineering change request / notice) form, use the customer's form and record only the number and the decision in this table. A small software project can fill in sections 1–4 directly in an Issue and write the decision into the decision log. It does not need a separate file.

## Completed examples { #example }

Both projects are fictional and the numbers are illustrative: Falcon is an automation line, and Kestrel is a small desktop app that shows what AI coding agents cost. The number at the start of each row is the section number in the template. The "Estimated by" column is left out here; write it when you fill in your own. The dates and the buffer in the hardware example follow the [Falcon line plan on the schedule page](../../how-to/build-schedule.md). The example looks at this one change only. It leaves out the late servo motors described on that page.

=== "Hardware"

    Falcon line, the weekly meeting on Wednesday of week 5. Customer A's equipment engineer says: "The screw hole on the left side of the mid-frame has to move 1.5 mm inward. Could you change that while you're at it?" The concept was signed off in week 3. The PM did not agree on the spot, and sent a confirmation email the same day.

    | Field | Content |
    |---|---|
    | Number / requested by | CR-004, requested verbally by Customer A's equipment engineer, recorded by the PM on Wednesday of week 5 |
    | Type / owner | Design, normal change / PM |
    | 1 Now → becomes | Mid-frame drawing Rev.A → Rev.B: the screw hole on the left side moves 1.5 mm inward; nothing else changes |
    | 1 Why | The customer's drop test found cracks at the edge of the hole |
    | 1 If we do not change | The product fails the drop test, and the customer's build stops |
    | 2 Schedule | The fixture must be remade, so integration debug of the fastening station is 2 working days late, on the critical path. FAT stays in week 10; the buffer before FAT drops from 3 days to 1 |
    | 2 Cost | RMB 31,000: drawing and program changes, 5 person-days, 7,500; 2 sets of hold-down fixtures remade, 16,000; rush fee, 3,000; revalidation, 3 person-days, 4,500 |
    | 2 Quality | The DOE (design of experiments) for deformation during fastening must be repeated (the criterion is still < 0.02 mm); the AOI (automated optical inspection) template must be remade |
    | 2 Risk | Only 1 day of buffer is left. If the fixture slips by more than 1 further day, FAT will be delayed |
    | 2 Other people | The fixture supplier; the controls and vision engineers; the customer must supply Rev.B mid-frames by Wednesday of week 9 |
    | 3 Options | **A (recommended)**: remake the fixture now and run FAT on the new version. B: run FAT on the old version and change the fixture on site; it uses no buffer, but the deformation and Cpk (process capability index) tests must be redone on site, it costs more, and the FAT data is no longer valid |
    | 4 Decision | A approved. Customer A's product owner confirmed the date and the quote by email; it is over the PM's authorized budget, so our project director approved it. Tuesday of week 6. Cost: charged, as in the quote |
    | 5 Before the switch | To pass before FAT: the deformation test and the check of the new AOI template. Customer approval: received, see section 4 |
    | 5 Effective point | Line 1: from the installation of fixture Rev.B. The fixtures for the other 3 lines have not been started, so they are made to Rev.B directly. The 2 old sets are labeled "Obsolete" and quarantined |
    | 5 People told | The fixture supplier, the controls and vision engineers, and Customer A have all replied that they received it |
    | 6 Verification | Friday of week 9: 30 Rev.B mid-frames, maximum deformation 0.016 mm, within the criterion; the new AOI template confirmed with golden samples |
    | 6 Close | Tuesday of week 10, before FAT. Drawings, BOM (bill of materials), programs and the fastening SOP are at Rev.B, and the old versions have been taken back. It actually took 2 more working days and RMB 31,000, the same as the estimate |

    The equipment engineer asked for it. The product owner, who has the authority over dates and cost, approved it. The commercial team sent the quote, and the PM gave only the cost breakdown.

=== "Software"

    Kestrel, Tuesday of week 7. A beta user says: "Please add a currency column to the exported CSV. I have two bills in different currencies." The column names and their order are an external interface, and some users already read them with scripts. So this goes through change control.

    | Field | Content |
    |---|---|
    | Number / requested by | CR-006, requested by a beta user, recorded by the PM on Tuesday of week 7 |
    | Type / owner | Requirements, normal change / PM |
    | 1 Now → becomes | Export format v1 → v2: a "Currency" column is added; the names and order of the existing columns do not change |
    | 1 Why | Users who pay in two currencies cannot match the export to their bills |
    | 1 If we do not change | A few users have to match their bills by hand; it does not block the beta |
    | 2 Schedule | 1 task card, 2 days including development and review. The gate out of beta (Friday of week 8) does not change |
    | 2 Cost | No charge to users. The real cost is review time: one other PR does not get reviewed in these two days, so the second batch of empty-state text changes moves to the next round |
    | 2 Quality | Re-run the tests that check the export against the bill; add a test that confirms none of the old columns changed |
    | 2 Risk | Scripts that strictly check the number of columns will fail. During the beta it can be rolled back: that only loses one column, with no data migration. After GA (general availability), once scripts read this column, it can no longer be rolled back |
    | 2 Other people | Beta users who use the export; lines of work that change `export/` have to queue |
    | 3 Options | **A (recommended)**: add it as the last column. B: put it next to the amount; it looks better, but every script that reads columns by position will read the wrong one |
    | 4 Decision | A approved. PM (also the product owner), Wednesday of week 7, written into the decision log |
    | 5 Before the switch | To pass: the test of the export against the bill, and the test that no old column changed. Customer approval: none needed |
    | 5 Effective point | From beta 2. Files exported earlier are not redone |
    | 5 People told | The line of work that changes `export/` has replied; beta users are told in the release notes |
    | 6 Verification | Friday of week 7: the old and new versions exported the same test data, and the old columns match row by row; the user who asked for it could match their bills in both currencies |
    | 6 Close | Monday of week 8. The product definition and the `CHANGELOG` are updated. It actually took 2 days, the same as the estimate |

    In the same week, someone also asked for "team billing". The product definition says this version will not do it. The PM recorded it as CR-007, with the decision "postponed; look at it again when we define the next version", and replied to the person who asked.
