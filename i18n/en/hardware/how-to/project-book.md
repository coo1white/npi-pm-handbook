---
source: hardware/how-to/project-book.md
source_sha: 92ca91d18685
description: "Keep money, agreements, delivery, customer and people of a project in one book. When one part changes, check the other four. With a worked example and an Excel template."
---

# One project, one book: when one part changes, check the other four

**Result**: when the customer changes something, you can say the same day who pays, what the agreement says, how many arrive on which day, the least the customer needs, and who decides.

**Write each number and each date in one place. When one part changes, check the other four.** When something gets missed, someone often knew about it. That person just didn't think of what else it touches.

<div class="figure" data-figure="project-book" markdown="1">

The bar at the bottom is the part that changed. The four boxes above it are the parts to check. The numbers are made up.

</div>

## What goes into the five parts

One line for each thing, with one owner and one date.

| Part | What it holds | What to ask here when another part changes |
|---|---|---|
| **Money** | [Quotation](../../core/reference/glossary.md#quotation), cost, price reduction, extra cost, unpaid [invoices](../../core/reference/glossary.md#invoice), [excess and obsolete](../../core/reference/glossary.md#excess_and_obsolete) parts | Who pays? How much more? |
| **Agreements** | Contract clauses, [assumptions](../../core/reference/glossary.md#assumption) and [exclusions](../../core/reference/glossary.md#exclusion) of the quotation, [material authorization](../../core/reference/glossary.md#material_authorization), spoken changes | What do the contract and the quotation say? Is it in writing? |
| **Delivery** | [Forecast](../../core/reference/glossary.md#forecast), orders, [last time buy](../../core/reference/glossary.md#last_time_buy), [end of life](../../core/reference/glossary.md#end_of_life) | Which day, how many? Can parts and the line keep up? |
| **Customer** | Requests, [complaints](../../core/reference/glossary.md#complaint), satisfaction scores, promises from the [quarterly business review](../../core/reference/glossary.md#quarterly_business_review) (QBR) | Why do they want it? What is the least they need? |
| **People** | Who to ask about what, who can decide, how fast they answer, who stands in | Who to ask? Who decides? Who needs to know? |

Not sure where something goes? Look at what matters most about it. An amount goes under Money, a delivery date under Delivery. One phone call may need several lines, but write each number only once; everywhere else, give its ID.

## Example: the customer wants it two weeks earlier {#example}

A made-up desk lamp. On March 1 the customer asks to move 2,400 units from April 12 to March 29. That goes under Delivery. Then you go through the parts:

| Part | What you find | The line you write |
|---|---|---|
| **Customer** | The promotion moved up. The least they need is 1,600 | C-001: answered on March 3, closed |
| **Delivery** | 1,600 can ship on March 29, the other 800 on April 5 | D-003, D-004: wait for the updated order; until then it stays April 12 |
| **Money** | Two deliveries need a second truck: RMB 2,000 | M-006: who pays is not agreed yet |
| **Agreements** | The quotation says that whoever asks for extra freight pays. The customer agreed to two deliveries, only on the phone, and has not agreed to pay | A-004, and A-006: not in writing |
| **People** | Planning schedules, purchasing chases parts, management approves the cost, the customer's purchasing updates the order and decides on the freight | P-005, P-006, P-002, P-010 |

**Looking at delivery alone, quantities and dates are set, and it looks done. Only after all five parts do you see two gaps: nobody has accepted the RMB 2,000, and the customer has agreed to nothing in writing.** One email can ask for both; see [the email for an earlier delivery](../../english/business-pull-in.md). The gaps close only when the written answer comes.

Last, add one line under Changes: what it was, what it is now, who asked, what you found in each part, and who decided. Fill in all five: write "None" if a part is not affected, and leave it empty if you haven't asked yet.

## How to use it every week

1. **Look at what is late.** For each line past its date and not closed, ask the owner, then write the next date. The payment due date of an invoice never changes; write separately when you will ask again.
2. **Look at changes that are not fully checked.** Ask about the empty part today.
3. **Look at what has no agreed payer, or is not in writing.** Both get harder to settle the longer you wait.
4. **When something is done, check that it worked.** Only then set it to Closed, and don't delete it. If it didn't work, or it comes back, use the same line: set it to Open again, with the next step and the next date.

**Start with your most difficult project only.** On the first day, fill in three things: unpaid invoices, the next shipment, and what the customer changed in a call last week. It is one file for each project; there is no summary across projects.

## Download {#download}

| What you need | Take this |
|---|---|
| For daily use | **[Blank Excel template](/assets/downloads/project-book-en.xlsx)**: drop-down lists, days overdue and margin worked out for you, no macros. Click a column header to see what goes in |
| A filled-in one first | [Excel example](/assets/downloads/project-book-example-en.xlsx): the desk lamp above |
| Another tool | [Converter page](/assets/downloads/project-book-en.html): once downloaded, it opens without internet. Open your file, save it as Excel, CSV, Markdown or a web page |
| For an AI | Save as Markdown from the converter page. The file says what each column allows, so an AI can read it and write it back, and you can turn it into Excel again |

For colleagues who read Chinese there is a [Chinese version](/assets/downloads/project-book.xlsx), with both languages in every column name. The IDs are the same.

**Company data stays in the company's own systems.** The book holds costs and margins. Don't send it to the customer, and don't put it into your own Notion, your own cloud drive, or an AI that your company has not approved. What you get here is an empty form and a made-up example.

### What gets lost when you change tools

What you typed stays the same in all four forms. We compared the example field by field, there and back, and no field was lost. What goes missing is what the spreadsheet does for you:

| Move to | Still there | Gone |
|---|---|---|
| CSV, Notion | All content, with the calculated numbers as they were | Formulas no longer calculate. In Notion, set list columns to Select. Importing again adds new rows; it doesn't update the old ones[^notion] |
| Markdown | All content, and what each list allows | Formulas no longer calculate; the file says which day the numbers are from |
| Web page | All content, worked out again for the day you open it | You can't edit in the page |

For Notion we only prepared the files by Notion's own instructions. We have not tried the import in Notion. After importing, check the date and amount columns first.

**Only one counts.** Pick one tool as the original; the others are copies to look at. If people edit two of them, it is no longer one book.

## What stays out

These have a form of their own. The book gives only a number:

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
| Which lines are in the book, who to ask and when, when to answer the customer | Who should pay the extra cost, which gap to close first | Management: price, extra cost. Planning: the schedule. Quality: release. The person with authority to sign: agreements |

Authority differs by company; see [what a PM can decide](../../core/reference/decision-rights.md).

## Check yourself

1. The customer's June forecast drops from 9,600 to 7,200. You corrected the number. Where else do you look?
2. The customer says on the phone, "We'll pay the freight." Can you close that line?
3. A colleague wants to send this book to the customer so that both sides see the same thing. Is that all right?

??? note "Answers"
    1. In all four. Money: was the price based on 9,600, and will parts be left over? Agreements: what does the assumption say, and who carries the authorized material? Customer: why did it drop, and what about the months after? People: tell planning and purchasing, and ask management whether to reopen the price.
    2. No. Write it under Agreements, set Written to No, and send an email the same day asking them to confirm.
    3. No, it holds costs and margins. Send the customer a separate list of dates and open items.

??? note "What has a source, and what is this handbook's advice"
    - With a source: how importing into Notion works.
    - Our advice: the five parts, checking the other four, what to look at each week, and what stays out. It sums up the business PM pages of this handbook in one table. It is not a standard, and we found no study that measured it.
    - This page is only a reference to help you decide, not legal advice. Written by AI and checked by another AI; no working PM has read it yet.

## Next step

Open the blank template, write down one thing the customer changed in a call last week, and check all five parts.

- How to take anything the customer raises: [business PM, three steps](business-pm.md)
- A bigger change that needs a formal assessment: [change control](../../core/how-to/change-control.md)
- The owner doesn't report to you: [get people who don't report to you to deliver](../../core/how-to/get-others-to-deliver.md)

[^notion]: Notion, [Import data into Notion](https://www.notion.com/help/import-data-into-notion), read December 2026. It says that each CSV column becomes a property, that an import can't create formulas or relations, and that importing again adds rows and doesn't update existing ones.
