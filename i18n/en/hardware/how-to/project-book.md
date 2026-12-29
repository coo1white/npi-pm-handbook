---
source: hardware/how-to/project-book.md
source_sha: 9c8b86597f16
description: "Track costs, contract terms, delivery, customer issues, and contacts of a project in one place, each with a next step and a due date. With a worked example and an Excel template."
---

# Project tracker: when one area changes, check the other four

**Result**: when the customer changes something, you can say the same day who pays, what the contract says, how many ship on what date, the least the customer needs, and who decides.

**Write each number and each date in one place. When one area changes, check the other four.** When something gets missed, someone often knew about it. They just didn't think of what else it touches.

<div class="figure" data-figure="project-book" markdown="1">

The bar at the bottom is the area that changed. The four boxes above it are the areas to check. The numbers are fictional.

</div>

## What goes into the five areas

One line for each item, with a next step, one owner, and one due date. A next step names a thing and a person: "Get the parts date from Ken." If the person to ask today is not the owner, write the name under Who to ask.

| Area | What it holds | What to ask here when another area changes |
|---|---|---|
| **Costs** | [Quotation](../../core/reference/glossary.md#quotation), cost, price reduction, extra cost, unpaid [invoices](../../core/reference/glossary.md#invoice), [excess and obsolete](../../core/reference/glossary.md#excess_and_obsolete) parts | Who pays? How much more? |
| **Contract terms** | Contract clauses, [assumptions](../../core/reference/glossary.md#assumption) and [exclusions](../../core/reference/glossary.md#exclusion) of the quotation, [material authorization](../../core/reference/glossary.md#material_authorization), verbal changes | What do the contract and the quotation say? Is it in writing? |
| **Delivery** | [Forecast](../../core/reference/glossary.md#forecast), orders, [last time buy](../../core/reference/glossary.md#last_time_buy), [end of life](../../core/reference/glossary.md#end_of_life) | What date, how many? Can parts and the line keep up? |
| **Customer** | Requests, [complaints](../../core/reference/glossary.md#complaint), satisfaction scores, promises from the [quarterly business review](../../core/reference/glossary.md#quarterly_business_review) (QBR) | Why do they want it? What is the least they need? |
| **Contacts** | Who to ask about what, their department, who can decide, how fast they answer, who stands in | Who to ask? Who decides? Who needs to know? |

Not sure where something goes? Look at what matters most about it. An amount goes under Costs, a delivery date under Delivery. One phone call may need several lines, but write each number only once; everywhere else, give its ID.

## Example: the customer wants it two weeks earlier {#example}

A fictional desk lamp. On Mar 1 the customer asks to move 2,400 units from Apr 12 to Mar 29. That goes under Delivery. Then you go through the other areas:

| Area | What you find | The line you write |
|---|---|---|
| **Customer** | The promotion moved up. The least they need is 1,600 | C-001: answered on Mar 3, closed |
| **Delivery** | 1,600 can ship on Mar 29, the other 800 on Apr 5 | D-003, D-004: wait for the updated order; until then the date stays Apr 12 |
| **Costs** | Two deliveries need a second truck: $2,000 | M-006: who pays is TBD |
| **Contract terms** | The quotation says that whoever asks for an extra truck pays. The customer agreed to two deliveries, only on the phone, and has not agreed to pay | A-004, and A-006: verbal only |
| **Contacts** | Planning schedules, purchasing expedites the parts, management approves the cost, the customer's planner approves the freight, and the customer's purchasing updates the order | P-005, P-006, P-002, P-009, P-010 |

**Looking at delivery alone, quantities and dates are set, and it looks done. Only after all five areas do you see two gaps: nobody has accepted the $2,000, and the customer has agreed to nothing in writing.** One email can ask for both; see [the email for an earlier delivery](../../english/business-pull-in.md). The gaps close only when the written answer comes.

Last, add one line under Changes: before and after, who asked, what you found in each area, and who decided. Fill in all five: write "None" if an area is not affected, and leave it empty if you haven't asked yet.

## How to use it every week

1. **Look at what is overdue.** For each line past its date and not closed, settle a next step and a new due date with the owner. Overdue counts follow-up dates, not invoice due dates. The payment due date of an invoice never changes; write separately when you will follow up.
2. **Look at changes that are not fully checked.** Ask about the empty area today.
3. **Look at who pays: TBD, and at what is verbal only.** Both get harder to settle the longer you wait.
4. **When something is done, check that it worked.** Only then set it to Closed, and don't delete it. If it didn't work, or it comes back, use the same line: set it to Open again, with a next step and a new due date.

**Start with your most difficult project only.** On the first day, fill in three things: unpaid invoices, the next shipment, and what the customer changed in a call last week. It is one file for each project; there is no summary across projects.

## Download {#download}

| What you need | Take this |
|---|---|
| For daily use | **[Blank Excel template](/assets/downloads/project-book-en.xlsx)**: drop-down lists, days overdue and margin calculated for you, no macros. Click a column header to see what goes in |
| A filled-in one first | [Excel example](/assets/downloads/project-book-example-en.xlsx): the desk lamp above |
| A web page, or another tool | [Sample tracker](/assets/downloads/project-book-en.html): what needs action stands on top, overdue items first. Open your own file and it is sorted the same way; save it as Excel, CSV, Markdown, or a web page. Once downloaded, it works without internet |
| For an AI | Save as Markdown from that page. The file says what each column allows, so an AI can read it and write it back, and you can turn it into Excel again |

For colleagues who read Chinese there is a [Chinese version](/assets/downloads/project-book.xlsx), with both languages in every column name. The IDs are the same. Files you downloaded before still open; save one once and it gets the names used today.

**Company data stays in the company's own systems.** The tracker holds costs and margins. Don't send it to the customer, and don't put it into your own Notion, your own cloud drive, or an AI that your company has not approved. What you get here is an empty form and a fictional example.

### What gets lost when you change tools

What you typed stays the same in all four forms. We compared the example field by field, there and back, and no field was lost. What goes missing is what the spreadsheet does for you:

| Move to | Still there | Gone |
|---|---|---|
| CSV, Notion | All content, with the calculated numbers as they were | Formulas no longer calculate. In Notion, set list columns to Select. Importing again adds new rows; it doesn't update the old ones[^notion] |
| Markdown | All content, and what each list allows | Formulas no longer calculate; the file says which day the numbers are from |
| Web page | All content, calculated again for the day you open it | You can't edit in the page |

For Notion we only prepared the files by Notion's own instructions. We have not tried the import in Notion. After importing, check the date and amount columns first.

**Only one counts.** Pick one tool as the original; the others are copies to look at. If people edit two of them, the numbers stop matching.

## What stays out

These have a form of their own. The tracker gives only a number:

| What | Where it goes |
|---|---|
| Cause and actions for a defect | [Issue list (MIL)](../../core/reference/templates/mil.md), [8D](../../core/how-to/run-8d.md) |
| The full assessment of one change | [Change request](../../core/reference/templates/change-request.md) |
| Tasks and milestones | [Project schedule](../../core/reference/templates/schedule.md) |
| Risks that have not happened yet | [Risk register](../../core/how-to/risk-register.md) |
| How the cost is built up | [Price the job](quote-and-handover.md) |
| How much each line makes in a week | [Plan production](plan-production.md) |

## Who can decide what

| You decide | You recommend | Someone else decides |
|---|---|---|
| Which lines are in the tracker, who to ask and when, when to answer the customer | Who should pay the extra cost, which gap to close first | Management: price, extra cost. Planning: the schedule. Quality: release. The person with authority to sign: agreements |

Authority differs by company; see [what a PM can decide](../../core/reference/decision-rights.md).

## Check yourself

1. The customer's June forecast drops from 9,600 to 7,200. You corrected the number. Where else do you look?
2. The customer says on the phone, "We'll pay the freight." Can you close that line?
3. A colleague wants to send this tracker to the customer so that both sides see the same thing. Is that all right?

??? note "Answers"
    1. In all four. Costs: was the price based on 9,600, and will parts be left over? Contract terms: what does the assumption say, and who carries the authorized material? Customer: why did it drop, and what about the months after? Contacts: tell planning and purchasing, and ask management whether to reopen the price.
    2. No. Write it under Contract terms, set Written to No, and send an email the same day asking them to confirm.
    3. No, it holds costs and margins. Send the customer a separate list of dates and open items.

??? note "What has a source, and what is this handbook's advice"
    - With a source: how importing into Notion works.
    - Our advice: the five areas, checking the other four, what to look at each week, and what stays out. It sums up the business PM pages of this handbook in one table. It is not a standard, and we found no study that measured it.
    - This page is only a reference to help you decide, not legal advice. Written by AI and checked by another AI; no working PM has read it yet.

## Next step

Open the blank template, write down one thing the customer changed in a call last week, and check all five areas.

- How to take anything the customer raises: [business PM, three steps](business-pm.md)
- A bigger change that needs a formal assessment: [change control](../../core/how-to/change-control.md)
- The owner doesn't report to you: [get people who don't report to you to deliver](../../core/how-to/get-others-to-deliver.md)

[^notion]: Notion, [Import data into Notion](https://www.notion.com/help/import-data-into-notion), read December 2026. It says that each CSV column becomes a property, that an import can't create formulas or relations, and that importing again adds rows and doesn't update existing ones.
