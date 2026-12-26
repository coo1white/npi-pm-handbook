---
source: core/how-to/scope-statement.md
source_sha: 09b96f3957f7
---

# Write a scope statement

**Result**: one page that says what you do, what you don't do and who does it, and how both sides will know it's finished. The customer and your management have approved it.

<div class="figure" data-figure="scope-boxes" markdown="1">

Fill in all three boxes, also Out. The gray words say what to write.

</div>

A [scope statement](../reference/glossary.md#project_scope_statement) says what is and is not included, and sets the [acceptance criteria](../reference/glossary.md#acceptance_criteria).[^bounds]

If the contract already has a [statement of work](../reference/glossary.md#statement_of_work) (SOW), start from it, and don't contradict it.

## 1 In: list what you hand over

Write deliverables, not activities. "Support the trial build" has no end. "200 units built on the production line, with the test records" does. Number the lines.

## 2 Out: name who does it

Start with the assumptions and exclusions in the quotation. Copy them with the same meaning. How they are written: [read an RFQ](../../hardware/how-to/read-rfq.md). How they reach you: [price the job and hand it over](../../hardware/how-to/quote-and-handover.md).

For each line, add who does it and by when: "Power adapters: the customer, at our dock by November 2."

## 3 Done when: one line two people check the same way

Every deliverable needs clear completion criteria.[^complete] Put five things in the line: **what, how many, measured how, checked by whom, by when**.

| Too loose | Two people would check it the same way |
|---|---|
| Packaging OK | 5 packed cartons pass the drop test in the customer's packaging specification, revision B. Their quality engineer signs the report by November 20 |

**Test the line.** Give one person on each side the same made-up result and ask: "Is this finished?" If the answers differ, rewrite it. For a long specification, link to a [compliance matrix](../../hardware/reference/templates/compliance-matrix.md).

## 4 Find what's missing: walk through every handover

Follow the product from the first drawing to the last spare part. Stop each time something passes between your company, the customer and a supplier. Ask: **who does it, who pays, and by when?**

| Handover | Ask |
|---|---|
| [Customer-supplied parts](../reference/glossary.md#customer_supplied_part) | Who sends them, how many extra, and who replaces bad ones? |
| Test fixtures | Who designs, pays for, owns and repairs them? |
| Packaging | Who designs it, and who tests it? |
| Labels | Who supplies the artwork and the serial numbers? |
| Certification | Who applies, who supplies samples, and whose name is on the certificate? |
| Freight | Where does our delivery end? Who pays import tax? |
| Training | Who trains whom, where, and for how long? |
| Spare parts | Which ones, how many, and until when? |

Contracts differ. One published equipment contract gives the supplier packaging, transport and training, but leaves import tax out.[^terms]

Put each answer into In or Out. No answer yet? Give it an owner and a date, and close it before anyone signs.

## 5 Get it agreed

1. **Review** it line by line with the people who will do the work, then with the customer, for example at the [kickoff meeting](../../english/kickoff-meeting.md).
2. **Ask who can approve.** Name early who will sign off the finished work.[^signoff] An engineer may agree with every line and have no authority to sign.
3. **Get both approvals in writing**, on the same version. Silence isn't approval.
4. **Keep one file**: version, date, both names, one folder both sides can open. Mark older versions as replaced.

From then on, this version is the [baseline](../reference/glossary.md#baseline). Any change to a box goes through [change control](change-control.md). Work added without approval is [scope creep](../reference/glossary.md#scope_creep).[^creep]

## Who decides what

| You decide | You recommend | Someone else approves |
|---|---|---|
| Who reviews the draft, and which open question to chase first | What goes in each box, and the wording | The customer's authorized person: the deliverables and "done when" |
| When the draft goes out for internal review | What to do with work nobody has priced | Your management: anything that adds cost, risk or a promise |

You write and propose the scope. You don't approve it. See [decision rights](../reference/decision-rights.md).

??? note "Example"
    The project, companies, dates and numbers are made up.

    **Scope statement: Marlin, a charging dock for a handheld scanner**
    Version 1.0, September 14, 2026. Based on quotation Q-118, revision B. Manufacturer M builds an existing design for Customer C.

    **In: what M does**

    1. Two functional test fixtures
    2. PVT (production validation test): 200 docks built on the production line
    3. Box and carton, with printed labels
    4. First order: 3,000 docks, delivered to Customer C's warehouse

    **Out: what M doesn't do, and who does it**

    | Work | Who | By when |
    |---|---|---|
    | Power adapters, with 2% extra | Customer C | 204 at M's dock by November 2, and 3,060 by November 30 |
    | Artwork for box and labels | Customer C | Final files by October 12 |
    | Certification of the dock | Customer C and its test lab. M sends 5 docks from the PVT build by November 16 | Certificate by December 11 |
    | Spare docks after the first order | Customer C asks M for a separate quotation | Request by November 30 |

    **Done when**

    | In | Finished when | Checked by | By |
    |---|---|---|---|
    | 1 | Each fixture tests 10 good and 10 known bad docks. All 40 results are right | M's test engineer runs it, C's quality engineer watches | October 30 |
    | 2 | 200 docks built. At least 194 (97%) pass the functional test first time, with no rework | M's quality engineer counts from the test log, C's quality engineer checks the log | November 13 |
    | 3 | On 5 packed cartons, every box and carton label matches C's final artwork and every barcode scans. Then the 5 cartons pass the drop test in C's packaging specification, revision B | C's quality engineer checks the labels and signs the report | November 20 |
    | 4 | 3,000 docks that passed the functional test arrive at the warehouse | C's warehouse counts them and signs the delivery note | December 18 |

    **Prepared by**: M's PM. **Approved by**: C's project director, September 14; M's general manager, September 14.
    **File**: shared project folder, "01 Scope", version 1.0.

    **What the walk found**: the first draft said nothing about certification. Each side thought the other would do it.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | The Out box is empty | Walk through the handovers again, and check the quotation's exclusions |
    | "Support", "assist", "as needed" | Replace it with a deliverable, a number and an end date |
    | The customer starts using it but hasn't signed | Ask for written approval, and list what is still open |

## Check yourself

1. The Out box says "Certification not included". What is missing?
2. "Yield at least 97%, by November 13." Would two people check this the same way?
3. The scope is signed. The customer's engineer asks for one more label on the box. What do you do?

??? note "Answers"
    1. Who does it and by when. Also ask what they need from you, such as samples.
    2. No. It doesn't say how many units, whether reworked units count, which test, or who checks.
    3. Don't say yes on the spot. It goes through change control, and someone with authority approves it in writing.

??? note "Sources, and what is this handbook's advice"
    - From sources: what a scope statement holds; completion criteria for every deliverable; naming early who signs off; what scope creep means; the one contract.
    - This handbook's advice: everything else, including the three boxes, the five things in a "done when" line, the test with two people and the handover list.
    - This page is a reference to help you decide. It isn't legal advice. AI has checked it. No working PM has reviewed it yet.

## Next step

Write only the Out box for your current project. Then ask each company you named: "Do you agree this is yours?"

- Unclear points in the customer's documents: [Q&A list](../../hardware/reference/templates/qa-list.md)
- You joined after the project started: [take over a project](take-over-project.md)

[^bounds]: PMI Educational Foundation, [Project Management Skills for Life](https://www.pmi.org/-/media/pmi/documents/public/pdf/pmief/skills-for-life-english.pdf), 2025, chapter 2.
[^complete]: William Duncan, [Scoping out a scope statement](https://www.pmi.org/learning/library/scope-statements-3399), PM Network, December 1994.
[^terms]: Röchling Automotive, [Equipment Purchase Standard Terms and Conditions](https://roechling.com/fileadmin/downloads/Roechling_Automotive/Purchasing/RA_US_Terms_and_Conditions_Equipment_EN.pdf) (US), revision 2024-12-09, sections 12.01 and 15.01.
[^signoff]: [Project Management Skills for Life](https://www.pmi.org/-/media/pmi/documents/public/pdf/pmief/skills-for-life-english.pdf), 2025, on final sign-off.
[^creep]: Richard Larson and Elizabeth Larson, [Top five causes of scope creep](https://www.pmi.org/learning/library/top-five-causes-scope-creep-6675), PMI Global Congress, 2009.
