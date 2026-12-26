---
source: core/how-to/risk-register.md
source_sha: fce5cd4bab1c
---

# Start a risk register on day one

**Result**: each risk is one clear sentence with one owner. Everyone who needs to know has been told, and a named person has decided what to do.

**Start on the day the RFQ arrives.** Risk is easiest to manage at the beginning of a project.[^early] Your job as PM is to see it early and tell people. You don't have to solve them all.

<div class="figure" data-figure="risk-loop" markdown="1">

Every risk takes four steps. The blue line: look again every week, until the risk can no longer happen.

</div>

## 1 See it: look before it happens

A risk may happen. An issue has already happened.[^rio] Issues go on the [issue list (MIL)](run-mil.md). When a risk comes true, move it there the same day.

| Part of the path | What goes wrong | Earliest place to see it | Who must know | Who decides |
|---|---|---|---|---|
| Win the project | The files are unclear. A process step or a machine is missing from the quote | Reading the RFQ and DFM files | Engineering, purchasing, sales | Management: take the job or not, and at what profit |
| NPI | More steps, so a new machine. Materials or people arrive late | Before each gate, and in the weekly meeting | Customer, all departments, management | Management for money, the customer for the design |
| Approval | A gap in the documents. The customer doesn't approve, so nothing ships | The day the pilot build data comes out | Quality, customer | Customer |
| Delivery | Nobody wants materials bought early. No dock time. Quantities don't match, so nobody pays | When the forecast changes, before the truck leaves, in the customer's system | Planning, purchasing, logistics, finance, sales | Management or sales, with the customer |
| Improvement | A new material or process ships without a new approval | When someone proposes the change | Quality, customer | The customer for the change, management for the price |

## 2 Write it: one sentence, one owner

> Because of **(cause)**, **(event)** may happen, so **(effect)**.

The cause is a fact today. The event is uncertain. The effect is what it does to your date, cost or quality.[^words] Then add:

- **Owner**: one person who watches the risk and acts when needed. Ask them first.
- **First sign ([trigger](../reference/glossary.md#trigger_condition))**: what you'd see if it were starting.
- **Review date**: the next day you look at it.
- **Response**: one of these five.[^five]

| Response | Meaning |
|---|---|
| Avoid | Change the plan so it can't happen |
| Mitigate | Make it less likely, or make the effect smaller |
| Transfer | Another party takes it on, for example through insurance or a warranty |
| Accept | Take no action now, and keep watching |
| Escalate | Pass it up, because it's outside your project or your authority |

Which risk comes first? Use the [rating table](mass-production-risk-report.md). It is worded for a running line. Before that, compare days and money, estimated by the people who do the work. Deal with safety and legal risks first, whatever the score.

## 3 Tell it: the same day

Send the sentence to the people in the table above. Writing it in the register isn't enough. Add what you suggest, what you need and by when. Ask for a reply. Agree with sales or your manager on how to tell the customer.

## 4 Get a decision: a name and a date

Owning a risk means watching it and acting. It doesn't include the right to spend the money. Ask the person who has that right, on [one page](../reference/decision-rights.md), with the last day the answer still helps. Write the decision, name and date in the register.

**Then look again.** One PMI article says weekly or monthly.[^early] We suggest five minutes in the weekly meeting: new risks, first signs, review dates passed. Close a risk when it can no longer happen.

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| What goes in the register, who to tell, when to escalate | The response, and what it costs | Management: money, price, take the job or not |
| When to review | A change to the design or process | The customer: their design, their approval |
| | Moving on with a risk | One named decision maker, [in writing](mass-production-risk-report.md) |

??? note "Example"
    The names, days and numbers are made up.

    An RFQ asks for 120 units an hour. One oven holds 60 units.

    | Step | What happens |
    |---|---|
    | 1 See it | Monday: Ana, the process engineer, finds no glue curing time in the files |
    | 2 Write it | "Because the RFQ gives no curing time, we may need a second oven, so the quote could be $18,000 short and the start three weeks late." Owner: Ana. First sign: the glue data sheet says more than 30 minutes. Review: Wednesday |
    | 3 Tell it | Monday: engineering, purchasing, sales and your manager get the sentence. Sales sends the customer the question |
    | 4 Get a decision | Wednesday: the customer says 60 minutes. One oven now gives 60 units an hour, so the job needs two. You recommend quoting two ovens. Management agrees on Thursday, before the quote goes out |

    At 30 minutes, one oven gives 120 units an hour. The oven takes eight weeks to arrive, and the plan had five. The response is *avoid*: the quote and plan now include it.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | The entry says "supplier delay" | Write the full sentence: cause, event, effect |
    | The owner is a department | Ask for one name, then ask that person |
    | Everyone knew, and nobody decided | Name the decision maker and the last useful day |
    | You escalated it and stopped looking | Keep it until the new owner says yes |

## Check yourself

1. "The feeder jams three times an hour." Risk or issue?
2. What is missing from "Risk: connector shortage. Owner: purchasing"?
3. You own a risk, and the fix costs money. Can you approve it?

??? note "Answers"
    1. An issue. It is happening now.
    2. The cause, the effect, one person's name, the first sign and a review date.
    3. Only inside a limit you have in writing. Otherwise recommend it and ask the person who can approve it.

??? note "Sources, and what is this handbook's advice"
    - From sources: risk is easiest to manage early; the difference between a risk and an issue; cause, event and effect; the five responses; a weekly or monthly review. ISO 31000 also covers identifying, treating, monitoring and communicating risks.[^iso]
    - This handbook's advice: the four-step loop, the table across the five parts, telling people the same day, five minutes a week, and keeping an escalated risk until someone takes it (one source says it is no longer yours to track).[^five]
    - This page is a reference to help you decide. AI has checked it. No working PM has reviewed it yet.

## Next step

Write one risk sentence now, and send it to one person who needs it.

- Find the gaps: [read an RFQ](../../hardware/how-to/read-rfq.md)
- Know your limits: [what a PM can decide](../reference/decision-rights.md)
- Before mass production: [risk report](mass-production-risk-report.md) and its [template](../reference/templates/risk-report.md)

[^early]: Matt Alderton, [Don't leave home without it](https://www.pmi.org/learning/library/project-risk-registers-anticipate-opportunities-4273), PM Network, November 2012.
[^rio]: US Department of Defense, [Risk, Issue, and Opportunity Management Guide](https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf), 2023.
[^words]: David Hillson, [Project risks: causes, risks, effects](https://www.pmi.org/learning/library/project-risks-causes-risks-effects-4663), PM Network, September 2000.
[^five]: Elizabeth Harrin, [5 strategies for dealing with threats](https://www.projectmanagement.com/blog-post/68098/5-strategies-for-dealing-with-threats), ProjectManagement.com, February 2021.
[^iso]: ISO, [ISO 31000: Risk management](https://www.iso.org/iso-31000-risk-management.html), public page. The standard itself is paid, and we haven't read it.
