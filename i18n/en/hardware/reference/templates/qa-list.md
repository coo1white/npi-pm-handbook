---
source: hardware/reference/templates/qa-list.md
source_sha: a9bbe292c20f
---

# Kickoff Q&A list template

Read the ERS (Equipment Requirement Specification). Put everything that is missing or vague into one table of questions, and ask the customer to answer in writing. That table is the Q&A list.

It comes one step before the [compliance matrix](compliance-matrix.md):

| What to compare | Q&A list | Compliance matrix |
|---|---|---|
| What goes in | What we don't know yet | What we commit to |
| When | Within a few days of getting the ERS, before the quote | First version with the quote; at the DR (design review), go through every open row |
| What it is for | Getting answers | The basis for FAT and SAT (factory and site acceptance tests) |

Answers that affect acceptance or the price must move into the compliance matrix. If they stay in the Q&A list, nobody will look there at acceptance.

## Blank template

```markdown
Project:              ERS version:              Q&A version:
Sent:                 Reply by:

| # | ERS says | Question | If no reply, we assume | Who answers | Answer (exact words + date) | Status → where it went |
|---|---|---|---|---|---|---|
| Q1 | | | | | | |
```

| Column | How to fill it in |
|---|---|
| ERS says | Copy it word for word. If it is missing, write "nothing about …" |
| Question | One thing per row, which one person can answer. Points that define the same metric (like Q2) can share a row |
| If no reply, we assume | Our assumption, plus what changes if it is wrong |
| Who answers | A job title at least, a name if you can. If Customer A can't answer it, write who at CM F can |
| Answer | Copy the exact words. Don't fill in the gaps for the customer. If they answered by phone, email them and enter it only after they confirm |
| Status → where it went | Closed / Partly answered / No reply, and where the answer went |

Once the list is out, never change or reuse a number. New questions go at the end.

## Filled-in example: the Falcon line {#falcon-example}

The ERS arrives in week 1. The [kickoff meeting](../../../english/kickoff-meeting.md) is on Tuesday, and this list goes out on Wednesday. Answers are due on Tuesday of week 2, and the quote on Friday. This is how it looks just before the DR in week 3. (The content is fictional.)

"Row" means the row number in the [compliance matrix](compliance-matrix.md). UPH, Cpk and escape rate are not here: we propose the test method ourselves, write it straight into the matrix, and ask the customer to agree.

| # | ERS says | Question | If no reply, we assume | Who answers | Answer | Status → where it went |
|---|---|---|---|---|---|---|
| Q1 | No tolerance for incoming parts | The 3D model has no tolerances. What is the position tolerance of the screw holes, measured from the locating hole? Please send the 2D drawing. | ±0.10 mm. If it is wider, price and cycle time may change. | Customer A, product engineer | "±0.10 mm. 2D drawing Rev A attached." (week 2) | Closed → row 3 |
| Q2 | Yield 99% | Is this first pass yield (FPY), with out-of-tolerance incoming parts not counted? | Yes to both. | Customer A, quality | "Yes. We judge bad incoming parts together, on the spot." (week 2) | Closed → row 3 |
| Q3 | Nothing about parts for FAT | The yield run at FAT needs 500 real parts. At the kickoff you said they would reach our factory by Friday, July 3 (week 8). Please confirm the date in writing. | July 3. If they come later, the yield and Cpk tests will be late too. | Customer A, project manager | "500 pcs is fine. The date depends on the DVT schedule." (week 2) | **Partly answered**: no date → quantity in row 3, date in the MIL |
| Q4 | Nothing about packaging | How are the parts packed when they reach the line? How many per tray? | Trays, 30 parts each. If parts come loose, we need a new design for the loading station. | CM F, process | "Trays, 30 pcs. Drawing attached." (week 2) | Closed → loading station design |
| Q5 | Nothing about hours per day | How many hours a day do you plan to run the line? | 20 hours. If it is more, there is not enough time for maintenance, and you will need more spare parts. | CM F, production | "20 hours." (week 2) | Closed → maintenance and spare parts plan |
| Q6 | Nothing about changeover | At the kickoff you asked for fast changeover. Which other models will this line run? | None. Fixtures and programs for a new model are quoted separately. | Customer A, project manager | "One model only for this project." (week 2) | Closed → row 10 |
| Q7 | Connect to the factory MES | On what date can we get the MES interface document? | By week 11. If it is late, the MES test is late too. | CM F, IT | Asked three times, no reply | **No reply** → row 7, open |
| Q8 | Site water, power and air in the usual configuration | Is the air pressure at the machine inlet at least 0.50 MPa? | Yes, 0.50 MPa or higher. If it is lower, we need booster valves, which are not in the price. | CM F, facilities | "OK." (week 3) | **Partly answered**: no value → row 8, open |
| Q9 | Nothing about the route into the building | From the dock to the line, how wide and how high is the smallest door? | 2.0 m wide and 2.3 m high. We keep each machine section within 1.8 m wide and 2.1 m high. If the door is smaller, we split the machine into more sections, and price and installation time may change. | CM F, facilities | "2.0 m wide, 2.3 m high. Layout and photos attached." (week 2) | Closed → layout drawing |
| Q10 | Equipment safety to international standards | Which safety requirements are mandatory in the country of installation? Please send us the list. | ISO 12100 and ISO 13849-1 only. Any local requirements are extra cost and time. | Customer A, EHS (environment, health and safety) | "Standards are fine. We are checking the local requirements." (week 3) | **Partly answered**: no list → row 9, needed on the day of the DR |

UPH = units per hour. Cpk = process capability index. DVT = design verification test. MIL = master issue list. MES = manufacturing execution system. CM = contract manufacturer.

### Four rows stayed open, and three of them caused trouble later

- **Q3, no date**: at the kickoff the customer said July 3. When we asked for it in writing, the date was gone. The customer's parts were not there at FAT. The team ran UPH with replica parts, and tested yield and Cpk after the real parts arrived. See [Build and FAT](../../tutorial/03-build-fat.md).
- **Q7, no reply**: the equipment was already on site and the team was still waiting for the interface document. See [that day's site report](site-daily-report.md).
- **Q8, only "OK"**: on site it measured only 0.45 MPa. See the [site condition notice](site-daily-report.md#scn-example).

Q8 was a bad question from the start. If you ask "is it at least 0.50?", "OK" counts as an answer. The [reminder email](#reminder) asked for a number and a photo of the gauge instead, and the reply was still "OK". So don't close a row because someone replied. Close it when the reply **has the number you asked for**.

## Good questions and bad questions

| Bad question | What you get | Good question | Why it is better |
|---|---|---|---|
| Please provide the incoming material specification | A document of dozens of pages, or nothing | What is the position tolerance of the screw holes, measured from the locating hole? If no reply, we assume ±0.10 mm | It asks for one number and says what happens without it |
| How do you calculate yield? | "The usual way" | Is 99% the first pass yield, with out-of-tolerance incoming parts not counted? | You give the answer first. They only say yes or correct one point |
| Is the air pressure on site high enough? | "OK" | What is the lowest pressure during production, in MPa? Please send a photo of the gauge | It asks for a value and proof |
| What do you need for changeover, MES and packaging? | An answer to the easiest one | Three rows, each with its own person | One thing per row, one person to answer |
| Something the ERS already says | The customer thinks you didn't read it | Check the ERS, drawings and attachments first. Ask only what you can't find | It doesn't waste their patience |

A simple rule:

- **Asking about a definition** (how to count, how to judge): write down your version and let them say yes or no.
- **Asking about a fact** (air pressure, door width, tolerance): don't ask a yes/no question. Ask for the value, the unit and proof.

## When nobody replies

1. **Check that you asked the right person.** Customer A's equipment engineer can't answer for the MES at CM F. Start with the smallest question: "Who owns this?"
2. **Send a reminder the day before the deadline: one email per person, with only their question.** Don't send the whole table again. See the [email below](#reminder).
3. **If the deadline passes, call.** Go through the open questions one by one. Right after the call, email what you agreed and ask for a one-line confirmation. Until they confirm, the status stays the same. For how to get firmer with each email, see [The customer is not replying: chase by email](../../../english/follow-up-email.md).
4. **Send the quote on time, with your assumptions.** List every unanswered question under "Assumptions" in the quote. Say that price and delivery must be discussed again if one of them is wrong.
5. **Escalate when you reach the point where you must have the answer.** Anything still open at the DR goes into the [MIL](../../../core/reference/templates/mil.md) with one owner and one date. If it still doesn't move, bring in the managers on both sides.

!!! warning "No reply does not mean yes"
    "If no reply, we assume" only lets your own team keep working. It does not mean the customer agreed. At acceptance, only what the customer confirmed in writing will hold up. Before you quote, ask your commercial team whether the Q&A list is part of the contract, and which document applies if it and the ERS disagree.

### How far an assumption can take you

Every assumption needs an end point. If you get there without an answer, stop and get it. Don't keep guessing. The Falcon line set these:

| Not answered | You can go ahead with | You must have the answer by |
|---|---|---|
| Tolerance, packaging, changeover, door size: they change the concept and the price | The quote | The DR, before the concept is frozen |
| Local mandatory safety requirements | The quote | The day of the DR |
| The date the real parts arrive | The quote and the schedule | The day of the DR; the date goes into the schedule |
| MES interface document | The program on the equipment side | Week 11, before shipping |
| Measured air pressure on site | Design and build | Before shipping |

The air pressure had an end point, but nobody checked it before shipping, and the equipment left anyway. So put each end point in the MIL and in the shipping check as well.

### Reminder email: Monday of week 2 {#reminder}

Q7, Q8 and Q10 had no reply. Three different people had to answer, so three emails went out, each with Customer A's project manager in copy. This is the one for Q8, to the facilities engineer at CM F.

```text
Subject: Please reply by Tue, May 19: air pressure for Line 1 (Q8)

Hi [name],

We need one number from you: what is the lowest air pressure, in MPa,
at the point where Line 1 will connect? Please measure it while the
factory is running, and send a photo of the gauge.

Please reply by 5 pm on Tuesday, May 19, your time. We send the quote
on Friday. The rest of the site information form can wait until Monday,
May 25, as agreed with Ken at the kickoff.

If we don't have the number by Tuesday, we will quote for 0.50 MPa or
higher and say so in the quote. If the real pressure is lower, the
line will need booster valves. They are not in the price.

If this is not your area, who should I ask?

Best regards,
[name]
```

The other two emails also made the question smaller:

| What to compare | First asked for | The reminder asked for |
|---|---|---|
| Q7 | The date of the interface document | Who owns the MES interface: a name and an email address |
| Q10 | The list of local mandatory requirements | The date we can have the list |

People reply when it takes two minutes. Once you have the name and the date, go after the document and the list.

## Check before you send it

- [ ] You looked in the ERS, the drawings and the attachments, and it really isn't there
- [ ] One thing per row, with who answers
- [ ] Every row has your assumption and what changes if it is wrong
- [ ] Questions about facts ask for a value, a unit and proof
- [ ] Questions that affect the price come first. If there are too many, send two batches, starting with what you need for the quote
- [ ] There is a reply date, at least 3 days before the quote is due (rule of thumb)
