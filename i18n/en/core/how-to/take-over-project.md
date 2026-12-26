---
source: core/how-to/take-over-project.md
source_sha: 39bf4693762e
---

# Take over a project midway

In the first two weeks after you take over, **find out the real status first, and only then touch the plan**[^inherit]. Whatever the previous PM (project manager) says, and whatever the weekly report says, counts as "not verified" until you see the evidence.

**Result**: after two weeks, your boss has three things: a one-page status, the three biggest risks, and reconfirmed dates. The customer gets a version without your internal staffing and costs. Two weeks is this handbook's suggestion. For a small project, make it shorter.

This page is about a change of project manager. For handing equipment over to the customer's local team, see [The on-site team left, and the line stopped](../../hardware/cases/handover-after-site-exit.md) and use the [handover list](../reference/templates/handover-list.md).

## What to deliver in two weeks

| When | What to do | What to deliver |
|---|---|---|
| Day 1 | Hold the handover meeting; walk the site; get the files and the system access; ask what is due within these two weeks | A first draft of the handover sheet; one notice that says who to contact from which day |
| Week 1 | Check the status; talk once with each key team member and with the customer | **A one-page status**, with each line marked verified or not |
| Week 2 | Rank the risks; ask the people doing the work to re-estimate the remaining time | **The three biggest risks**; **reconfirmed dates**, to your boss first and then to the customer |

The existing meetings and [weekly reports](../reference/templates/weekly-report.md) go on as usual.

## Ask before you take over

**Ask your boss**:

1. Why is the PM changing?
2. Dates, cost, quality: which one can give way the least?
3. What can I approve, and up to how much money?
4. Does the customer know? Who tells them?
5. Until which day can the previous PM help, and how much time per day?

**Ask the previous PM**:

| What to ask | You have a clear answer when you hold |
|---|---|
| Which versions of the specification, the plan and the acceptance criteria are valid now? | The files, the version numbers, and the email in which the customer confirmed them |
| Which dates fall in the next four weeks? Which one are you least sure about? | The dates, and one sentence on why |
| Which issues are open? Which ones worry you most? | The latest [MIL](run-mil.md) (master issue list) |
| Which changes are waiting for approval? | The number, who has to approve it, and which version you work to until then |
| What did you promise verbally to the customer, the suppliers or the team? | What was promised, to whom, on which day, and who approved it. If there is nothing, have them say "nothing" out loud |
| How much money is spent? What is ordered but not yet paid? | Records from finance or purchasing |
| What can only one person do? | The name and the task |

## Check the status: look at evidence, not conclusions

This is not about distrusting the previous PM, who may also have heard it from someone else. Check what is on the critical path first, and then what is marked "done".

| What you hear | Hardware: go and look at | Software: go and look at |
|---|---|---|
| "Debugging is finished" | Stand next to the machine, watch it run continuously, and time the cycle yourself | Fetch the latest main branch, install it on a clean machine and run it |
| "Everything is ordered" | Order numbers; ask the suppliers directly for the delivery dates; count what has arrived in the warehouse | Signing certificate, store review: log in and read the status and the submission date |
| "Most issues are closed" | Pick 5 closed issues and look at the verification data | Pick 5 closed issues and look at the merge records and the tests |
| "The customer agreed" | The written reply, and whether the person who replied has the authority to approve | Same as on the left |
| "90% done" | Which items are left, who does them, how many days each | Which task cards are left, who does them, how many days each |

- Picking 5 is this handbook's suggestion, and it only finds problems that are widespread. If 30% of the issues do not match, 5 picks have an 83% chance of hitting one. If only 10% do not match, the chance is 41% (treating each pick as independent: 1 − 0.7⁵ and 1 − 0.9⁵). So if even 1 does not match, check every class A issue and everything on the critical path again. If all 5 match, still do not write "all verified".
- If you cannot go to the site, set up a video call and ask them to run it for you live. Do not accept a recording.
- If something does not match, go back to the previous PM first. Then write down both versions and the evidence. For how to write it, see [Make progress reports verifiable](../../software/how-to/verifiable-progress-report.md).

## What the previous PM promised the customer verbally

To the customer, it was your company that made the promise, not one person. So **do not deny it, and do not commit to it on the spot**. Ask what was promised and on which day, agree on the day and time you will reply, and then go and check.

| What you find | What to do |
|---|---|
| It was promised, and someone with the authority approved it | Honor it. Send a written confirmation the same day and put it in the plan |
| It was discussed, but nobody approved it | Tell your boss the same day and ask someone with the authority to decide. Do nothing until then |
| There is no record, and it is not in the scope | First agree with your boss on what to say, and then handle it as a [change](change-control.md) |

If work on it has already started, first find out how far it has gone and how much it has cost, and report all of it together. Even if you cannot find out, reply at the time you agreed: say what is still missing and on which day you will reply next. For how to say it in English, see [Taking over a project midway: the first call with the customer](../../english/take-over-a-project.md), which uses the same project.

## When to change the plan

**In the first two weeks, leave these alone**: external dates, who does what, the technical approach, regular meetings and forms. You do not know yet why they are the way they are.

**Three things cannot wait**:

- There is a safety risk, the line is stopped, or user data is going wrong: stop the damage first.
- Anything due within these two weeks: placing an order, making a payment, submitting for review.
- A date you already know you cannot keep: tell your boss the same day, and tell the customer early that "this date is at risk, and you will have a new date by [day]". Do not give a new date you have not calculated.

**You can change the plan when all three are true**:

1. You have seen evidence for everything on the critical path.
2. The remaining time was re-estimated by the people who do the work.
3. Someone with the authority agrees. For a delay, change the forecast date first. Changing the baseline goes through change control.

For how to calculate the dates again, see [Build a project schedule](build-schedule.md). Try to tell the customer everything at once: the new date, the reason, and the catch-up actions. If you change it every week, the customer stops believing you.

## The handover meeting: 60 minutes

The previous PM, you, your boss and the technical lead attend. The customer does not. The time split is this handbook's suggestion.

| Minutes | Content |
|---|---|
| 0–20 | The previous PM explains the status and the dates in the next four weeks |
| 20–35 | Go through the open issues and the changes waiting for approval: only class A, overdue, and the ones the previous PM worries about most |
| 35–45 | Verbal promises: ask about the customer, the suppliers and the team, one group at a time |
| 45–55 | The technical lead and your boss add to it; write down where the versions differ, and check after the meeting |
| 55–60 | Read back: who makes the calls from which day, until when the previous PM helps, who checks what |

**On any given day, only one person makes the calls.** If both of you can say yes to the customer during the handover, the customer will end up with two different answers.

### A completed handover sheet

A fictional project: assembly equipment with a leak-test station. The previous PM, Tom, works on it until October 16, a Friday. The numbers are illustrative.

| Field | Content (as of Oct 16) | Verified? |
|---|---|---|
| Who makes the calls | Tom until Oct 16; the new PM from Oct 19 | Yes, in the boss's notice of Oct 12 |
| Valid versions | Specification Rev.C; plan version 3, FAT (factory acceptance test) on Nov 5 | Yes, confirmed in the customer's email of Sep 8 |
| Status | Tom: "Debugging is finished. The leak-test station just needs a bit more tuning." | **Does not match.** Seen on site on Oct 13: 5 of 6 stations run continuously; the leak tester rejected 3 of 20 good parts |
| Open issues | 11, of which 0 class A and 2 overdue | Yes, exported on Oct 16 |
| Changes waiting for approval | CR-006: the customer's housing is revised, and the leak-test fixture has to change with it. Waiting for the customer's approval; until then, work to Rev.C | Yes, the request email of Oct 8 |
| Verbal promises | One extra training day, free of charge. In the handover meeting Tom said "nothing". The customer brought it up on Oct 14, and Tom remembered only when asked again | Yes: discussed, but nobody approved it. Reported to the boss; reply to the customer by noon on Oct 20 |
| Money | About 70% of the budget is used; 2 orders placed but not paid | **No.** Finance gives the numbers by Oct 20 |
| Only one person can do it | Only Li, the controls engineer, can change the leak-test program | Yes, asked Li |
| Handed over by / received by | Tom / the new PM, Oct 16 | — |

A software project uses the same table. Under "Valid versions", write the product definition and the released version number. Under "Status", write what works when you install the main branch. Under "Changes waiting for approval", write the Issues without a decision and the unmerged PRs (pull requests). For what to read in the first week, see the end of the [software tutorial home page](../../software/tutorial/index.md).

### The page you deliver after two weeks (internal version)

> **Status (Oct 23): 🟡 At risk.** 5 stations run continuously. The leak-test station still rejects good parts.
>
> **The three biggest risks**
>
> 1. The root cause of the false rejects at the leak tester is not known, and FAT may fail. Li gives the root cause by Oct 26.
> 2. The customer has not approved CR-006, so the new fixture cannot be ordered. If it is not approved by Oct 26, the fixture will not arrive before FAT, and we will need a second acceptance test. We need the boss to call them and push.
> 3. Only Li can change the leak-test program. If Li takes leave, it stops. Teach a second person by Oct 28.
>
> **Dates**: internal pre-acceptance moves from Oct 23 to Oct 28. FAT stays on Nov 5, and the buffer before it drops from 5 days to 2. Li re-estimated the time, and the boss agreed on Oct 23.

## If the previous PM has left and cannot be reached

1. **Ask your boss to try to arrange one call**, even if it is only 30 minutes. Ask only about verbal promises and the biggest worries.
2. **Find the records that are left**: emails, meeting minutes, the MIL, the change log, purchase orders. Ask your boss or IT to give you access under company rules. Do not use the previous PM's account and password.
3. **Ask the people around**: the technical lead, purchasing, the commercial team, the site. Ask two people about the same thing. If the answers differ, look at the evidence.
4. **Work backward from what exists**: what the machine can run, what is in the warehouse, what is on the main branch. That is the real status.
5. **Ask the customer**: "What was agreed by phone or in person? Could you send me a list?" Treat what you get as "to be verified". Receiving it does not mean you agree to it.
6. **Check the accounts early**: equipment passwords, program backups, code repositories, domain names, certificates. If any of them is only in the previous PM's own name, ask IT to move it to the company.

If you cannot find something out, write "not known; who will check, by which day". Do not guess to fill the gap.

## If there was no handover: the documents were never complete

Sometimes there is no previous PM to ask. The equipment supplier installed the machines, left, and gave you no files. Or the customer explained the process flow in a meeting and did not send the source file afterward. Do not wait for complete documents before you start. **Put together what you can confirm, ask people with the authority to confirm it, and turn it into controlled documents.**

1. **Ask through the proper channel**: in the meeting, ask them to send the file afterward. The same day, send an email that lists which files you need, which version, by which day, and what for. If they cannot give you the original, ask for a version they can release, or offer to draw it yourselves and have them confirm it. Follow the NDA (non-disclosure agreement). Do not secretly take photos or screenshots of what the customer shows on the screen. If you asked and still cannot get it, write it down as a risk.
2. **Work backward from the site**: walk the line from loading to packing. At each station, write down what is done, with which equipment and fixtures, what is checked, and where rejects go. A machine that runs, the materials in the warehouse and the forms the operators use are all evidence.
3. **Make a draft first, and mark the sources**: mark what is verified and what is not, as in the completed handover sheet above. For each step in the flowchart, write "customer file", "seen on site" or "heard verbally". Anything you only heard counts as "to be verified".
4. **Ask engineering and quality to confirm**: the engineering manager confirms the process steps and the equipment. The quality manager confirms the inspection points and the release criteria. The draft counts only after they sign it.
5. **Send it to the customer to confirm**: send it with a version number, and ask the customer to reply in writing with "confirmed" or with what to change. After that it is under change control, and every change gets a new version.

The same goes for software projects. When there are no documents, work backward from what runs on the main branch, the settings in production and the ticket history. Draw the modules and the flows, and ask the technical lead to confirm them.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: finding out the status first, talking to the team and the sponsor, and not rushing to change things. See the footnote. The chances for 5 picks are calculated.
    - This handbook's advice: the two weeks, the three things to deliver, the questions for your boss and the previous PM, the 60-minute handover meeting, and when you may change the plan.
    - The example with Tom and the leak tester is fictional.

## Check yourself

1. It is day 3, and your boss asks you to give the customer a new plan. How do you answer?
2. The previous PM says, "All the materials are ordered." What do you go and look at?
3. The customer says: "Your previous PM promised us two extra sets of fixtures for free." You have never heard of it. What do you say on the spot? You then find that it was discussed but never approved. What do you do?
4. The previous PM says, "Most issues are closed." You pick 5, and 1 of them has no verification data. What do you do next?
5. In an online meeting, the customer shows the process flow on the screen, but does not send the file afterward. How do you get a flowchart you can use?

??? note "Answers"
    Question 1: do not give a new date yet. Tell your boss which items are not verified and on which day you can give it (the end of week 2). Whatever is due within these two weeks goes on as planned. If you are already sure that a date cannot be kept, say so the same day, and agree on which day you will give the new one.

    Question 2: the order numbers. Ask the supplier directly for the delivery dates, and count what has arrived in the warehouse.

    Question 3: do not say yes, and do not say no. Ask on which day it was discussed and whether there is an email, and agree on the day and time you will reply. When you find that nobody approved it: tell your boss the same day, ask someone with the authority to decide, do nothing until then, and reply to the customer at the time you agreed.

    Question 4: check again every closed class A issue and every closed issue on the critical path. If something does not match, ask the previous PM first, and write down both versions and the evidence.

    Question 5: send an email the same day that says which file you need, which version, and by which day. If you cannot get it, go to the site, walk the line and draw a draft, and mark the source of each step. Ask the engineering manager and the quality manager to confirm it, and then send it to the customer for written confirmation.

## Next step

Book one hour with the previous PM today. Go through the table of questions, and mark each answer as verified or not.

- How to take over the open issues: [run a MIL meeting](run-mil.md)

[^inherit]: [PMI: Midstream Maneuver, on inheriting a project](https://www.pmi.org/learning/library/inheriting-project-careful-research-smooth-transition-11824): read the charter and the documents to see where things stand; gather information from the team, the sponsor and other stakeholders; before a change, ask whether it will really help, because keeping things as they are can be quicker.
