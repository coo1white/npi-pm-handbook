---
source: hardware/how-to/read-rfq.md
source_sha: 65d445041f0c
---

# Read an RFQ so nothing is missed

**Result**: before you quote, every gap in the RFQ (request for quotation) has been asked, written as an assumption, or excluded. No gap is left silent.

**Every gap goes one of three ways.** A gap is anything that changes the price, the date or the process, and that the RFQ doesn't say clearly. Safety and legal gaps are the exception: if you don't know whether you can make the product safely or legally, take it straight to management before you quote.

<div class="figure" data-figure="rfq-gaps" markdown="1">

Ask the three questions from the top. If safety or law is in doubt, it goes to management. Every other gap ends at 1, 2 or 3.

</div>

## 1 Gather what came

List every file with its revision and date. The quotation must say which versions it is based on.

| What came | What to look for |
|---|---|
| Drawings, 3D files, bill of materials (BOM) | Same revision everywhere? Tolerances, finishes, small notes |
| Specification | Can each requirement be measured? Is the test method given? |
| Volumes | Per year and per month, how fast they grow, for how long |
| Dates | Samples, each build, start of mass production |
| The customer's DFM files (design for manufacturing) | Open points, and process steps the drawings don't show |
| Parts the customer will supply | Which, how many, when, and who pays for bad ones |
| Commercial terms | Delivery place, packaging, payment, tooling ownership |

One contract manufacturer's checklist asks for BOM, drawings, quantities, test requirements, packaging, and whether the customer supplies material.[^checklist] Ask for anything missing now.

## 2 Read it together

Each function sees different gaps. Meet once, and put them all in one list.

| Who reads | Their question |
|---|---|
| Engineering | Can we make it, with which process, machines and fixtures? |
| Quality | How do we prove it's good? What must we measure, record and submit? |
| Purchasing | Which parts are single-source, expensive or slow to arrive? |
| Production and planning | Do we have the people, the space and the machine hours? |

For the design points themselves, see [run a DFM/DFA review](dfm-dfa-review.md).

## 3 Walk the process flow, step by step

A missed station means missed people, a missed machine and a missed fixture. Draw the process flow from goods-in to shipping. At each step, ask:

1. What happens here, and which drawing note or specification line asks for it?
2. Which machine and fixture? Do we have them, and are they free?
3. How many people, and how many seconds?
4. How do we check it? What happens to a bad part?

Then go the other way: find the step for every drawing note. A note without a step is a gap. Easy to forget: incoming inspection, cleaning, drying or curing, programming, labels, testing, rework, packing.

## 4 Send each gap one of three ways

First: "Are we sure we can make it safely and legally?" If not, take it to management before you quote. Don't write it as an assumption or an exclusion. If you are sure: "Is it our work?" If it is: "Can we put a sensible value on it?"

1. **Ask** the customer when you can't. If there is no answer by the quotation date, go to 3. The [Q&A list](../reference/templates/qa-list.md) shows how to word it, and what to do when nobody replies.
2. **Assume** when you can. Write the value as an assumption, price it, and ask the customer at the same time. See step 5.
3. **Exclude** when it isn't your work, or when you asked and got no answer. Write "not included: ___", and who you expect to do it.

## 5 Write assumptions you can use later

An [assumption](../../core/reference/glossary.md#assumption) is something the quotation treats as true without proof. One way to write it is "if this proves false, then the effect is ___".[^assume] For a quotation, use three parts:

| Part | Too weak | Usable |
|---|---|---|
| Condition | "Normal volumes" | "The customer orders at least 10,000 units every month" |
| Value | "Price based on this" | "The unit price uses one line and one shift" |
| What changes if it isn't true | "Price may change" | "Below 10,000, we review the unit price before the next order" |

**Put them in the quotation itself.** Notes in your own files don't bind anyone.

In two public manufacturing contracts, prices or fees can be adjusted when the specification, the projected volumes or the written assumptions change.[^faro][^flex] One also adjusts fees when parts the customer controls arrive late, short or in poor quality.[^flex] That is what these two say, not a general rule. Ask sales or legal what yours allows.

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| What goes on the gap list, who reads what, when answers are due | Which way each gap goes, and the wording | Engineering and quality: if the process can do it |
| When to chase the customer | A later quote date if a big gap is open | Management or sales: what the quotation says, and when it goes out |

In many companies sales leads the quotation. Ask how yours does it.

??? note "Example"
    A fictional handheld sensor, 10,000 units a month. All numbers are made up. The quotation is due on Friday.

    | Gap | Way | What you write |
    |---|---|---|
    | The drawing says "waterproof" but gives no leak limit, and we can't put a sensible value on it | 1 Ask | "What is the largest leak rate you accept, at what pressure? Please reply by Wednesday." |
    | The drawing shows a gasket. The customer's DFM file mentions glue as an option | 2 Assume, and ask | "Price covers one gasket and one sealing station. If glue is added, a curing step is added: 1.00 more per unit, and the first build moves 3 weeks." |
    | Nobody mentions a retail box, and it isn't our work | 3 Exclude | "Not included: retail box and its packing station. Included: trays of 20." |

    The customer hasn't replied by Wednesday evening. Quality looks at similar products and can now give a sensible leak limit, so the first gap goes to 2: an assumption, with the price of the tester it needs, and we keep asking. If quality still had no value on Friday, it would go to 3: "Not included: waterproof test."

    The glue line matters later. See [the example in the next page](quote-and-handover.md).

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | The drawing and the specification disagree | Ask which one wins. Until then, name the one you priced |
    | Only sales has read the RFQ | Hold one reading with all four functions before anyone gives a number |
    | A new revision arrives while you're quoting | Compare it with the old one, and update the file list |

## Check yourself

1. The RFQ gives a yearly volume but no monthly volume. Which way does this gap go?
2. What is wrong with the assumption "Price based on current drawings"?
3. Engineering says there are nine steps. How do you check that none is missing?

??? note "Answers"
    1. Assume, and ask at the same time. The yearly volume divided by 12 is a sensible value. It sets how many lines and people you need, so say what changes if it's different.
    2. It names no revision and doesn't say what happens if the drawings change. Name the files and revisions, and add what will be reviewed.
    3. Find the step for every drawing note and specification line. Then look again for the ones that are easy to forget.

??? note "Sources, and what is this handbook's advice"
    - From sources: reviewing the RFQ and refining the customer's requirements are named steps in a common process list.[^apqc] Also what one checklist asks for, the "if false, then" wording, and what the two contracts say.
    - This handbook's advice: the three ways, the order of the questions, the tables, walking the flow in both directions, the steps that are easy to forget, and the three parts of an assumption.
    - This page is a reference to help you decide. It isn't legal advice. AI has checked it. No working PM has reviewed it yet.

## Next step

Take the RFQ on your desk, draw its process flow, and mark every drawing note that has no step.

- Then: [price the job and hand it over](quote-and-handover.md)
- What is in and out, once you've won: [scope statement](../../core/how-to/scope-statement.md)
- Gaps that could still hurt you: [risk register](../../core/how-to/risk-register.md)

[^checklist]: East West Manufacturing, [RFQ checklist](https://info.ewmfg.com/hubfs/East_West_Manufacturing_RFQ_Checklist.pdf), no date. One company's list.
[^assume]: John Kinser, [Using assumptions effectively](https://www.pmi.org/learning/library/assumptions-based-planning-analyze-techniques-6582), PMI Global Congress, October 2010. The "if, then" form is David Hillson's, quoted there.
[^faro]: [Manufacturing services agreement between FARO Technologies and Sanmina](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/), July 2021, sections 2.1 and 2.3. Price reviews are quarterly, and prices go up only as far as costs really went up.
[^flex]: Flex, [Manufacturing Services Agreement, template](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa), 2022, section 3.4 and Exhibit 1.
[^apqc]: APQC, Process Classification Framework, cross-industry, version 8.0, process 3.5.3, steps 3.5.3.2 and 3.5.3.3, listed on [this APQC page](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/business-entity-revenue-generated-b2b).
