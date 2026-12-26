---
source: core/how-to/change-control.md
source_sha: 94506669fd0a
---

# Manage a change

Change control is one rule: **before you change something that is already confirmed, make the impact clear, get written approval from someone with the authority, and only then do the work**. The purpose is not to change less. It is to know the price of every change.

**Result**: at any time you can answer three questions: which version is valid now, what has changed, and who approved each change.

Has the customer just asked for a change verbally? Read [When the customer asks for a change verbally](#verbal) first. Once you have replied, start from the top.

## First: what counts as a change

A baseline is the version that both sides have confirmed and frozen: the specification, the design concept, the plan, the acceptance criteria. **Changing the baseline is a change. Anything not yet confirmed can be changed freely.**

| What changes | Hardware example | Software example |
|---|---|---|
| Scope | Add a barcode-scanning station | Add a "team billing" feature |
| Requirements | UPH (units per hour) goes from 600 to 700 | From desktop only to mobile as well |
| Design | A signed-off concept switches to a different vision solution | A data format already agreed needs a new field |
| Dates | FAT (factory acceptance test) moves one week earlier | GA (general availability) moves one week later |
| Acceptance criteria | Yield no longer counts incoming-material defects | Cold start (the time to open the app when it is not running) relaxed from ≤ 2 s to ≤ 3 s |

The last two are the easiest to miss. No drawing or code has to change, and often one sentence is enough to change them. Above all, do not change acceptance criteria just before a gate to fit the data you have. See [How to set up stage gates](../explanation/stage-gates.md).

Two cases do not count as changing the baseline:

- **The work was done wrong and must be brought back to the baseline.** This is an issue; it goes into the [MIL](run-mil.md) (Master Issue List). If the fix itself needs a different baseline, open a change as well.
- **You depart from the specification only for a limited quantity or time.** Use a deviation, which also needs the customer's written approval. See [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md).

## Decide how much process it needs

If every little thing goes through the full process, people will work around it. Use three levels:

| Level | When | What to do |
|---|---|---|
| No process needed | All five conditions below are met | Do it as usual, and keep the everyday record (parameter log, PR (pull request)) |
| Normal change | At least one condition is not met | Follow the five steps below |
| Emergency change | The loss keeps growing if you do not change it right now | Get verbal approval and do it first, then complete the paperwork (see below) |

**A small change needs no process only if it meets all five conditions**:

1. It does not change a confirmed specification, an external interface or the acceptance criteria
2. It does not move a date you have committed to outside the team
3. It costs nothing extra, or stays within the budget you were authorized to use in advance (if nobody has told you your limit, treat it as 0)
4. It does not affect work that other people are doing
5. If it goes wrong, you can change it back right away

Examples: fine-tuning a parameter within the range already validated during debug; fixing a typo on a screen. If you are not sure, treat it as a normal change.

Two exceptions always need the process, however small they are: a change that you must report to the customer under the contract or the customer's rules; and a change made after the mass-production parameters are locked, or during a line transfer.

## Five steps

Request, assess the impact, approve, set the effective point and tell people, verify and close.

### 1. Request: put it on one page

Anyone can request a change. Use the [change request template](../reference/templates/change-request.md) and fill in three lines first: **what it is now (which baseline version), what it should become, and why**. Give it a number and enter it in the change log.

### 2. Impact assessment: ask about all five areas

The PM (project manager) leads. The people who will really do the work make the estimates. Do not estimate for them.

| Area | Questions to answer |
|---|---|
| Schedule | How many more days? Is it on the critical path (the chain of tasks that sets the end date)? How much buffer is left? (See [Build a project schedule](build-schedule.md)) |
| Cost | How much more? Does finished work have to be scrapped or reworked? |
| Quality | Which validations that already passed must be repeated? Do the acceptance criteria still hold? |
| Risk | What new risks does it bring? If it goes wrong, can you go back? |
| Other people | Whose work does it affect: suppliers, the customer's line, other stations, other lines, downstream users? |

Add two more things, so that the approver has a real choice: **what happens if you do not change**, and **at least two options**, with the one you recommend. If an area has no impact, write "none". Do not leave it blank, or nobody can tell "no impact" from "nobody thought about it".

### 3. Approval: who approves which change, in writing { #3-approval-by-the-person-with-the-authority-in-writing }

Decide who can approve what when the project starts. An example is below. Set the limits for your own project:

| What it affects | Who approves (illustrative) |
|---|---|
| No milestone moves, and the cost is within the PM's authorized budget | PM |
| An internal milestone moves, or the cost is over the PM's budget | The PM's manager or the product owner |
| Contract scope, external dates or price | The person authorized to sign for the customer + the person authorized to sign for us |
| Acceptance criteria | The party responsible for acceptance. The people doing the work cannot approve this themselves |

- If one change falls in several rows, the people in every one of those rows must approve it.
- There are only three possible decisions: **approved / rejected / postponed (write the date you will look at it again)**. If you reject it, still give the requester a reason.
- On a large project, a CCB (Change Control Board) reviews changes together on a regular schedule. On a small project, one decision maker is enough.
- "In writing" means an email, an approval in a system, a signature, or a confirmation in the minutes that names the person. If all you have is an "OK" in a chat, follow it up with a confirmation email.
- An AI agent can draft the assessment. It cannot approve. See [How people and AI agents split the work](../explanation/humans-and-agents.md).

### 4. Set the effective point and tell people

Approved does not mean in effect. **Verify first, then switch**: the new version starts only when every verification that step 2 said to repeat has passed, and any new customer approval you need (such as [PPAP](../reference/glossary.md#production_part_approval_process), the production part approval process) is there in writing. Until then, hold everything made with the new version: do not ship or release it.

Before the work starts, write down:

- **Where the new version starts**: which day, which serial number, which version. Say what happens to the old ones made before that point.
- **Which documents change with it**: specification, plan, acceptance criteria, task cards, SOP (standard operating procedure). Raise the version number of the baseline.
- **Who to tell**: everyone listed under "Other people" in the assessment. Ask each of them to reply that they have received it.

For how to put it in place in hardware, see the [four questions for putting an ECN (engineering change notice) in place](../../hardware/reference/materials-and-changes.md#four-questions-for-putting-an-ecn-in-place). For software, see [Ship a release you can roll back](../../software/how-to/release-and-rollback.md).

### 5. Verify and close

You need all three before you close:

- The change is **in place**, and nobody uses the old version anymore
- There is **verification data**: check once more after the switch that the change does what it should, and that nothing that worked before is broken
- The documents and the baseline are **updated**, and the change log shows the close date

Also record the time and money it really took. Your next estimate will be better.

## Emergency changes: act first, complete the paperwork later

What comes later is **the paperwork, not the approval**. Someone with the authority must still agree before the work starts. A sentence on the phone counts.

To use the emergency route, meet all of these:

- The loss keeps growing if you do not change it right now: the line is stopped, there is a safety risk, or user data is going wrong
- Someone with the authority has agreed verbally, and you have noted **who, at what time, and in what words**
- You change only what you must to stop the damage, and nothing else goes in with it
- You know how to go back if it goes wrong

Afterward, complete the request, the impact assessment and the written confirmation within the agreed time (for example 24 hours, a rule of thumb). If the assessment shows that the impact is bigger than you thought, decide again: keep it, modify it or go back.

**Hold the units made with the urgent change**: record which unit is the first one of the new version, keep them apart, tag them, and do not ship them. When you complete the impact assessment, list the verifications to repeat. Release the units only when all of them have passed and, if the customer has to approve, the approval is there. If a verification fails, treat these units as nonconforming parts.

"The customer is pushing" or "we have to make the date" is not an emergency change. It is a normal change with faster approval.

**Rolling software back to the previous version**: if the conditions were approved before the release, act as soon as they are met, with no second approval. This does not cover restoring data from a backup, which still needs a person to say so. See [Release a version and be able to roll back](../../software/how-to/release-and-rollback.md). For a case the plan does not cover, the incident lead decides on the spot and writes down the reason.

## When the customer asks for a change verbally { #verbal }

Do not agree on the spot, and do not refuse on the spot.

1. **Repeat it back**: "You'd like us to change A to B. Is that correct?" For more wording, see [Clarifying and pushing back](../reference/english-phrases.md#clarifying-and-pushing-back) in the English phrases for customer communication. For the whole conversation and the email that asks for approval, see [The customer casually says "add one small feature"](../../english/customer-change-request.md).
2. **Give a time for your answer**: "We'll assess the time and cost and get back to you by noon on Thursday." If the customer is in another time zone, say whose time you mean.
3. **Send a confirmation email the same day**, with the owners on both sides copied:

    > In today's meeting you mentioned that you would like to change "A" to "B". We are assessing the impact on dates, cost and validation, and will reply by noon on Thursday. **Until we have written confirmation, we will continue with the current version, Rev.A.** If we have misunderstood, please let us know by 18:00 today.

4. **Find out whether this person has the authority to approve.** What an on-site engineer asks for is a real need. It does not mean the customer has agreed to move the date or pay more.
5. Open a change request and follow the five steps above.

No reply to your email does not mean yes. Follow up. Until there is a decision, keep working to the current version.

!!! warning "The most expensive sentence is “It's a small change, just do it while you're there”"
    Ten of these add up to scope creep: the dates are the same, the money is the same, there is a lot more work, and no document can explain where it came from.

## The baseline and the change log

- **There is only one baseline**, with a version number and a date. When an approved change reaches its effective point, raise the version. Keep the old version; do not overwrite it.
- The schedule works the same way. A delay changes only the **forecast date**. The baseline date changes only after a change is approved. Otherwise you are "on plan" every week, and nobody can see how late you are.
- **The change log** has one row per change, and **rejected and postponed changes are recorded too**. When someone brings the idea up again two months later, you can find out why it was not done. For the columns, see the [change request template](../reference/templates/change-request.md#change-log).
- Go through the open changes in the weekly meeting, and put the total impact in days and money into the weekly report. Each change looks small on its own. You see the size only when you add them up.

## Talking about money: how far the PM goes

Changes that nobody charges for eat the margin (see [The cost structure of an equipment project](../../hardware/explanation/cost-structure.md)). The PM **makes the facts clear and leaves the price to the person authorized to quote**.

| The PM does | The PM does not |
|---|---|
| State whether the work is within the original scope, and point to the line in the baseline | Quote a price on the spot, or say "no charge" on the spot |
| Give the breakdown of labor hours, materials, scrap and travel | Interpret the contract terms alone |
| Put the date and the cost in the same request, to be approved together | Agree to the date first and leave the cost "for later" |
| Hold back the chargeable part until there is written confirmation | Place orders or start work on a verbal yes |

- First find out the reason. If the customer changed the requirement, you can usually talk about cost. If we made the mistake, we pay for it. If the original wording was not clear, give the correspondence from that time to the commercial team to negotiate.
- If you decide not to charge, still go through a request. Write the real cost and "no charge this time", so that the customer knows it is a concession.
- The contract decides. Some contracts set the written form for changes, a time limit for claiming the cost, or a duty to keep working while the price is discussed. Ask the commercial or legal team about this when the project starts.
- The law is another reason to write it down clearly. Under Article 544 of China's Civil Code, if what the parties agreed about a change to the contract is unclear, the contract is **presumed not to have been changed** ([full text](https://www.stats.gov.cn/gk/tjfg/xgfxfg/202503/t20250312_1958939.html), in Chinese). A contract with an overseas customer may be under another country's law. This is not legal advice.

## Completed examples

The [change request template page](../reference/templates/change-request.md#example) has two completed requests, written through all five steps to the close:

- **Hardware, CR-004**: on the Falcon line (a fictional automation line), the customer asks verbally to move a screw hole on the mid-frame 1.5 mm inward. FAT stays the same, the buffer drops from 3 days to 1, and it costs an extra RMB 31,000.
- **Software, CR-006**: for Kestrel (a fictional small desktop app that shows what AI coding agents cost), a beta user wants one more column in the exported CSV. It takes only 2 days, but it changes an external interface, so it goes through change control.

## Common traps

- **Assessing only your own part**: The mechanical engineer says "one hole, half a day", and forgets the program, the AOI (automated optical inspection) template and the revalidation.
- **Five changes in one request**: one is rejected and all of them get stuck. If they can be approved separately, write them separately.

## Check yourself

1. Which of these two has to go through change control, and why? (a) During debug, you fine-tune a parameter within the range that is already validated. (b) The customer says, "Let's not count incoming-material defects in the yield." No drawing or code has to change.
2. The customer asks for a design change verbally in a meeting. What do you do that same day? Which version do you work to until you have written confirmation?
3. The mechanical engineer says: "It's one hole. Half a day." Before you send it for approval, which other areas do you still have to ask about?
4. The change was approved. A week later you find that the supplier is still machining to the old drawing. Which step was missed? What must that step write down?
5. In an emergency change you "act first and complete it later". What is it that you complete later? What can never come later?

??? note "Answers"
    1. (b) does: it changes the acceptance criteria, so the party responsible for acceptance has to approve it. (a) does not, as long as it meets all five conditions; keep the parameter log. If the parameters are already locked, or a line transfer is under way, even a tiny change needs the process.
    2. Repeat it back, give a time for your answer, and send a confirmation email the same day. Until you have written confirmation, work to the current version.
    3. Time, cost, quality, risk and other people: for example the program, the AOI (automated optical inspection) template and repeating the verification.
    4. Step 4. It must say from where the new version is used, which documents change with it, and who is told; and each of them must confirm.
    5. The paperwork: the request, the impact assessment and the written confirmation. Approval by the person with authority can never come later.

For how the change terms of the two lines match one to one, see [Changes and materials](../reference/crosswalk.md#changes-and-materials) in the hardware and software crosswalk.

## Next step

Today, write a change that somebody only asked for verbally into a request, give it a number, and send it to the person who approves, with the date by which you need an answer. Use the [change request template](../reference/templates/change-request.md).
