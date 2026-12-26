---
source: core/how-to/get-others-to-deliver.md
source_sha: ff5bfa2b0478
---

# Get people who don't report to you to deliver

**Result**: one person has said yes to one thing on one date, because it helps you both. You know when you'll check, and who decides if it can't be done.

**Start with what you both want.** You can't control what other people think, and you'll never agree on everything. Find the part you share, agree on that, and leave the rest as it is. Negotiators call this [interest-based bargaining](../reference/glossary.md#interest_based_bargaining): talk about what each side needs, not about who gets their way.[^interest]

<div class="figure" data-figure="exchange" markdown="1">

Start the talk in the middle. The gray words are one example: a quality lead and a PM.

</div>

| Who | What they want | What I want | What we both want: start here |
|---|---|---|---|
| Process engineer | To fix Line 2's yield first | A reflow profile by Thursday | A pilot build that works the first time, with no rework for anyone |
| Quality lead | No bad part leaves the plant | To ship today | A shipment the customer keeps |
| Customer's buyer | To spend less | A price we can live on | Parts on time, fewer defects, less rework. That also saves money both sides can share |

The three rows are examples. Yours will differ, so ask.

## 1 What I want: say it in one sentence

**Do this first.** "I need ___ from ___ by ___, because without it ___ on ___." If you can't fill every gap, don't ask yet. Add how you'll both know the result is good enough. "It's urgent" says none of this.

## 2 What they want: ask one person

**Find the owner.** A person, not a department. Several people can do the work (Responsible), but only one answers for it (Accountable).[^raci] Find out who sets that person's priorities. That is usually their own manager (functional manager), not you.

**Ask one question**, face to face or by phone: "Is something stopping this, or is it just not first on your list?" The answer is usually one of three.

| What you hear | What it means | What you do |
|---|---|---|
| "I'm missing the drawing, the part, the data" | They can't | Get it for them. Say when they'll have it |
| "I have three other jobs" | It isn't first | Ask to see the list. Find out which job could move, and who owns that job |
| "This won't work" or "This isn't mine" | They don't agree | Ask why. Change the request, or find the right owner together |

## 3 What we both want: agree there

Open with the shared part: "Neither of us wants this build to come back next week." Then offer something that makes their yes easier. Influence often works as an exchange of things each side values.[^exchange] A PM usually has some without a budget: early information, test parts on time, help with a report, a clear order of work, credit in front of their manager.

**Agree on who, what and when**, and send it in two lines the same day. "Soon" is not a date.

## 4 Hold it: check, then close the loop

Agree on a check when you agree on the date. Put it where there is still time to fix something. Look at the work, don't ask "is it going well?" If it isn't on track, go back to step 2: what they want may have changed.

When it's done, compare it with step 1, say thank you, and tell the person and their manager what it made possible. People remember a request that ended in silence.

## No agreement? Get a decision

Sometimes there isn't enough you both want, or neither of you can change the order. Then the two of you can't settle it. Escalate the problem, not the person.[^escalate]

- **When**: at the time limit your team has set. The [issue list page](run-mil.md) has one for each severity. Go earlier if waiting would cost you the date.
- **Who**: the lowest manager who is above both teams. Tell your own manager first, then the owner, before you go. Companies do this differently, so check how yours does it.[^escalate]
- **Bring**: one table. The jobs competing for this person, what happens if each one slips, and the order you recommend.
- **Come back with**: a decision, a name and a date. Being heard isn't the end.

With a customer or supplier, know your other option before you talk. Negotiators call it the [BATNA](../reference/glossary.md#batna) (best alternative to a negotiated agreement): what you'll do if there's no deal.[^interest] Walking away, or accepting a loss, is your management's decision.

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| What to ask for, when to check, when to escalate | Which job goes first, extra people, overtime | The owner's manager: who does the job, and who replaces them.[^line] Their people's priorities too, in most companies |
| What help you give from your own time | A favor that costs your company money | Your management, before you promise anything |

Limits differ from company to company. Ask for yours in writing.

??? note "Example"
    The names, days and numbers are made up.

    The PVT build (production validation test) starts on Monday. Board C needs a reflow profile. Wei, a process engineer, hasn't started. Wei doesn't report to you.

    | Step | What happens |
    |---|---|
    | 1 What I want | "I need the approved reflow profile for board C from Wei by 5 pm on Thursday, because without it we can't build the first five boards on Friday." |
    | 2 What they want | Wei: "Line 2's yield comes first, and I have no board to measure on." Two reasons. The manufacturing engineering manager sets Wei's priorities |
    | 3 What we both want | You: "If the profile is wrong on Monday, we'll both be doing rework." Wei agrees. You bring a spare board by noon on Wednesday. You ask the owner of the Line 2 problem if Wei can have Thursday morning, and get a yes. Then you tell the manufacturing engineering manager, who agrees to the swap |
    | Agreed | "Wei: approved profile for board C, Thursday 5 pm. We look at the first curve on Thursday at 11." |
    | 4 Hold it | Thursday, 11:00: one zone is too hot. Six hours are left, and Wei needs one more run. You keep the board and the oven free. Approved at 4:30 pm. On Friday, you tell Wei and Wei's manager that the first five boards passed |

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | You argue about who is right | Go back to the overlap: "What do we both need to happen?" |
    | "Soon", "I'll try", "we're following up" | Ask for a day and a time, and what could stop it |
    | The owner is a team | Ask for one name, then ask that person |
    | You find out on the due date | You had no check. Agree on one next time you agree on a date |
    | The date has moved twice | Stop taking new dates. Go back to step 2, then get a decision |
    | They hear about the escalation from their own manager | Tell them first, every time |
    | You promised something that wasn't yours to give | Say so the same day, and take it to whoever can approve it |

## From practice, not a rule

- **Start before you need anything.** Our advice is to help first and ask later. Visit the line, answer questions quickly, finish what you owe.
- **It has to last for both sides.** That goes for the price too: see [price the job and hand it over](../../hardware/how-to/quote-and-handover.md).

This is experience. We found no study that measures it in manufacturing.

Help between teams and companies is work your company knows about. A personal gift or benefit is something else, and never part of the exchange. See [spot a gray area](../../hardware/how-to/grey-areas.md).

## Check yourself

1. The quality department has agreed to update the control plan by Friday. What is missing?
2. An engineer says: "I'm on three other jobs." Why doesn't "but mine is urgent" help?
3. A customer's engineer asks for a free test run. It would help the relationship. Can you say yes?

??? note "Answers"
    1. One person who has said yes, what "updated" means, and a check before Friday.
    2. The engineer probably can't change the order. Look at the list together, find a job that can move, and talk to its owner. If nobody will move, ask the manager above both teams to decide.
    3. Not on your own if it costs your company money. Recommend it, with the cost and the reason, and get approval in writing before you promise it.

??? note "Sources, and what is this handbook's advice"
    - From sources: one accountable person for each task; interests, not positions, and the BATNA; influence as an exchange; escalate the problem and not the person; choosing and replacing people is the functional manager's job.
    - This handbook's advice: the four steps, the three columns, the one question, the three answers, going to the lowest shared manager, the table to bring, and where to put the check.
    - This page is a reference to help you decide. AI has checked it. No working PM has reviewed it yet.

## Next step

Pick the one item on your list that is most overdue, and write its sentence now.

- Practice the talk: [another team says nobody is free](../../scenes/no-capacity.md), [the owner doesn't reply](../../scenes/no-reply.md)
- Say it in English: [escalate an issue](../../english/escalate-an-issue.md)
- Keep track of it: [issue list (MIL)](run-mil.md)

[^interest]: Program on Negotiation at Harvard Law School, [Principled negotiation: focus on interests to create value](https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/), November 2026.
[^raci]: [PMI: RACI](https://www.pmi.org/blog/stakeholder-management-raci), July 2026.
[^exchange]: Allan Cohen and David Bradford, [The Influence Model](https://depts.washington.edu/edgh/namibia-lio/files/influence_article_j_org_excellence.pdf), Journal of Organizational Excellence, Winter 2005.
[^escalate]: Neal Whitten, [Escalate is not a dirty word](https://www.pmi.org/learning/library/escalate-not-dirty-word-3637), PM Network, June 1997.
[^line]: Derrick Richardson, [Stay in your lane](https://www.pmi.org/learning/library/boundaries-project-managers-never-cross-11821), PM Network, December 2019.
