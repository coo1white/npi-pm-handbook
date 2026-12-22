---
source: english/kickoff-meeting.md
source_sha: c633e961698b
description: "English for running the first kickoff meeting: introductions, scope, how each metric is tested, dates, and who approves changes. Phrases and a conversation."
---

# The first kickoff meeting: agree on scope, acceptance, dates and rules on the spot

> Category: project meetings · Added: 2026-12-22

## Situation

It is Tuesday, May 12, 2026, the second day of work on the Falcon line (a fictional project). You are the PM (project manager) at the equipment maker, and you run the first kickoff meeting with the customer. It lasts one hour. On the other side are Dana, the PM at Customer A, and Ken from CM F (the contract manufacturer). On your side is Li Wei, who is responsible for the equipment.

**Before the meeting, put everything you want to agree on one page**, and go through it line by line. The milestones come from [Build a project schedule](../core/how-to/build-schedule.md). The other dates and numbers are illustrative.

| To agree on | What you propose |
|---|---|
| Scope | In: 4 lines (6 stations each), installation, training, connection to the MES (manufacturing execution system). Out: power, air and network work in the building, and changes to the customer's MES |
| Acceptance | UPH (units per hour) ≥ 600: a 4-hour continuous run, stops included, good parts only. FPY (first pass yield) ≥ 99%: 500 real parts; reworked parts do not count as good, and incoming-material defects are listed separately. Cpk (process capability index) ≥ 1.33: 50 parts |
| Milestones for line 1 | DR (design review) May 29 · FAT (factory acceptance test) Jul 17 · shipment Jul 24 · SAT (site acceptance test) Aug 14 · mass production Aug 28 |
| What the customer has to prepare | Site information form May 22 · 500 real parts Jul 3 |
| Approving changes | Ask in the meeting: who can approve, up to how much money, and who approves a change to a milestone |

!!! warning "Do the math with your team before you propose a UPH test"
    At a cycle time of exactly 6 seconds, the first stop already puts you below 600. To reach 600 with stops included and only good parts counted, work backward from an OEE (overall equipment effectiveness) of 85%: the cycle time has to be 6 × 0.85 = 5.1 seconds. See the [worked example](../hardware/reference/metrics.md#uph-oee-example). If you cannot do that, do not propose it in the meeting.

## Goals

- When the meeting ends, every line above has a result: **agreed, or who answers by which day and time**.
- Vague requests (*fast*, *high quality*) have become a number, or an action item with a date.
- You do not say yes on the spot to any new request you hear in the meeting.

## Key phrases

⭐ Learn these 3 sentences first.

### 1. Opening and introductions

| What you want to say | English |
|---|---|
| Introduce yourself | *Hi everyone, I'm [name], your project manager and main contact for this project.* |
| Say what you want from today | *By the end of this meeting, we want to agree on five things: scope, acceptance, dates, contacts, and how we work together.* |
| Introduce your people | *This is Li Wei, who's responsible for the equipment.* |
| Ask the others to introduce themselves | *Could you each tell us your name and what you're responsible for?* |

### 2. Scope: what is in, what is out

| What you want to say | English |
|---|---|
| What is in | *The scope is four lines, with six stations each. It includes installation, training, and the connection to your MES.* |
| What is out | *It doesn't include power, air, or network work in the building, or changes to the MES itself.* |
| Check that nothing is missing | ⭐ *Is anything missing from this list? If it's not on the list, it's not in scope.* |

### 3. How each metric is tested

| What you want to say | English |
|---|---|
| UPH | *For UPH, we'll run the line for four hours, including stops. We only count good parts. The target is 600 an hour, so that's 2,400 good parts.* |
| First pass yield | *For first-pass yield, we'll run 500 real parts. Reworked parts don't count as good. We'll list bad incoming parts separately, and they don't count either way.* |
| Write it down, and both sides sign | *I'll send you the draft by 5 pm on Friday, May 15, factory time. Can we both sign the final version by Friday, June 5?* |

### 4. Dates, and what the customer has to prepare

| What you want to say | English |
|---|---|
| Milestones for line 1 | *For line 1, the design review is on May 29, FAT is on July 17, and SAT is on August 14. Mass production starts on August 28.* |
| Ask for material | ⭐ *To hold the FAT date, we need 500 real parts at our factory by Friday, July 3. Who can own that?* |
| What happens if it is late | *If the parts come late, we can't finish the yield test on time.* |

### 5. Who approves changes, and where issues go

| What you want to say | English |
|---|---|
| Who can approve | ⭐ *Who can approve a change to the cost or the dates?* |
| Only in writing | *We can't start a change without written approval. A chat message or a phone call isn't enough.* |
| Meetings and weekly reports | *Let's meet every Wednesday at 3 pm, factory time, for 30 minutes. I'll send a report every Friday.* |
| Where issues go | *All issues go on one list, the MIL. Each one has one owner and one due date.* |
| Urgent problems | *If it's a safety problem or the line is down, don't wait for the meeting. Call me right away.* |

MIL = master issue list. An urgent problem is the exception to "only in writing": for a line stop or a safety problem, someone with the authority can approve verbally first and complete the paperwork later. See emergency changes in [Manage a change](../core/how-to/change-control.md).

### 6. When you hear a vague request, ask for a number

| The customer says | You ask |
|---|---|
| *We need fast changeover.* | *What's your target in minutes, from the last good part of one model to the first good part of the next?* |
| *It has to be high quality.* | *I agree. So far we have two quality targets: 99% yield and a Cpk of 1.33. Is there anything else you want to measure?* |
| *No scratches, please.* | *At what size does a scratch become a reject? Could you send us a few good and bad samples?* |
| *We need it as soon as possible.* | *What's the latest date that works for you? What happens on that date?* |
| *I don't have a number.* | *No problem. Who can give us one, and by when?* |

Even when you get a number, do not say yes yet: *Thanks. Let me check with the team. I'll get back to you by noon on Friday, factory time.*

## Example conversation

Your lines are in **bold**. The introductions and the scope are done. This starts with the metrics.

> **PM:** **Next is acceptance. For UPH, we'll run the line for four hours, including stops. We only count good parts. The target is 600 an hour, so that's 2,400 good parts. Are you OK with that?**
>
> **Dana:** Yes. But we also need fast changeover.
>
> **PM:** **OK. What's your target in minutes, from the last good part of one model to the first good part of the next?**
>
> **Dana:** Hmm, maybe 30 minutes?
>
> **PM:** **Thanks. I'll write down 30 minutes as your request. Let me check with the team, and I'll get back to you by noon on Friday, factory time. Now the dates. For line 1, FAT is on July 17. To hold that date, we need 500 real parts at our factory by July 3. Who can own that?**
>
> **Dana:** I can. July 3 is fine.
>
> **PM:** **Great. Ken, we also need the site information form: power, air, floor load, and network. Can you send it by 5 pm on Friday, May 22?**
>
> **Ken:** We'll try our best.
>
> **PM:** **Thanks. Is there anything that could make it late?**
>
> **Ken:** I need the network details from IT. Let's say Monday, May 25.
>
> **PM:** **5 pm on May 25 works for us. Dana, who can approve a change to the cost or the dates?**
>
> **Dana:** I can approve up to RMB 10,000 if the dates don't move. For anything else, it's our product owner.
>
> **PM:** **Got it. We can't start a change without written approval, from you or your product owner. Now let me recap. Dana, you'll get us the 500 parts by July 3. Ken, you'll send the site form by 5 pm on May 25. On Friday, I'll get back to you on the changeover time by noon and send the draft acceptance criteria by 5 pm. We'll meet every Wednesday at 3 pm, factory time. Dana, Ken, is that right?**
>
> **Dana and Ken:** Yes, that's right.
>
> **PM:** **Thank you. I'll send the notes today. Please send any corrections by noon on Thursday, factory time.**

Send the [minutes](../core/reference/templates/meeting-minutes.md) within 2 hours after the meeting. Scope, acceptance criteria and who can approve need the customer's written confirmation. No reply does not count as agreement.

## Key terms

| Term | What it means | Notes |
|---|---|---|
| in scope / out of scope | Part of the job / not part of the job | *Training is in scope.* |
| owner, DRI | The one person who is responsible | DRI = *directly responsible individual*, used by some customers |
| changeover time | The time to switch the line to another model | From the last good part of one model to the first good part of the next |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *How to call you?* | *What should I call you?* | *How to …* cannot stand alone as a question. To ask for a name, use *what*. |
| *Who is responsible of the parts?* | *Who's responsible **for** the parts?* | *Responsible* takes *for*. |
| *We will try our best.* | *We'll send it by 5 pm on Monday, May 25.* | Without a date, the other side cannot plan. |

## Practice

??? question "1. The customer says: The machine must be easy to maintain. Ask a question that turns it into a number."
    Possible answer: *Which part do you change most often, and how many minutes should the change take?*

??? question "2. Correct this: How to call you? Are you responsible of the parts?"
    Possible answer: *What should I call you? Are you responsible for the parts?*

## Related pages

- [Kickoff and requirements](../hardware/tutorial/01-kickoff.md): the requirements to break down and the documents to prepare before the meeting
- [FAT day: go through the results item by item](buyoff-meeting.md): on that day, you judge by the test methods agreed here
- [The customer casually says "add one small feature"](customer-change-request.md): how to handle new requests once the scope is agreed
- [Run a customer meeting in English](../core/how-to/english-customer-meeting.md): what to do when you don't understand, people talk at once, or nobody speaks
