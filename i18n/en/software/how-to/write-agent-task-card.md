---
source: software/how-to/write-agent-task-card.md
source_sha: 15039887fd93
---

# Write a task card for an AI agent

A task card is a one-page brief that you give to an AI coding agent. It says **what to do, when the work counts as done, and what the agent must not touch**. One card maps to one line of work, one branch (a separate copy of the code for that work), and in the end one PR (pull request: the changes, handed in for review).

**Result**: the agent does not have to guess what you mean. When it hands the work back, you can compare it with the card and decide in a few minutes whether it is done.

## Why write a card

If you tell a person "fix the export feature", they will ask questions. An agent will not always ask. Where the request is vague, it **makes the decision for you**. Then it quickly and confidently hands back something you did not want. A task card makes those decisions in advance.

Do not count on the tool to ask either. Besides "when to stop and ask", the card must also say **how to stop when nobody answers**: do not guess and carry on. Write in the summary where the work is stuck, what was tried and what the agent suggests, and then end the run.

??? note "Why you cannot rely on the agent to ask (you can skip this)"
    Read 2026-12-22:

    - **It may not know that information is missing.** [One study](https://arxiv.org/abs/2502.13069v3) (ICLR 2026) found that most models find it hard to tell which tasks are clearly specified and which are not. When they do ask, the results get clearly better.
    - **When nobody is online, it may not be able to ask.** In unattended runs, for example, Claude Code [can turn off every prompt that needs a person to answer](https://code.claude.com/docs/en/headless#turn-off-permission-prompts-in-unattended-runs), and the tool for asking questions goes with them.

## Fields every card needs

See the [task card template](../reference/task-card-template.md). At a minimum, a card has:

| Field | What to write | What happens if you write it badly |
|---|---|---|
| Goal | One sentence: whose problem it solves, and what problem | The agent follows the words literally and solves the wrong problem |
| Completion criteria (definition of done) | A few checkable items. Each one can be answered "yes" or "no" | You cannot tell whether it is done. You can only go by feel |
| Do not touch | Folders, interfaces, data formats, CI (continuous integration) configuration, dependencies (outside software packages the product uses) | The agent changes another line's area along the way and causes conflicts |
| Scope | The folder the agent may change (ideally only one) | Changes are spread everywhere, and the PR is hard to review |
| Background links | The related issue, the definitions in the product definition, the rule files, the permission sheet for this type of line | The agent invents its own definitions |
| When to stop and ask | Which situations it must not decide by itself | The agent makes its own choice at a key decision point |
| What to hand back | A PR plus a short summary: what changed, how it was verified (which commands were run and what the results were, or screenshots), what is left, what is uncertain | You have to work backward from the code to see what it did. If it only says "all tests pass", you have to run them again yourself |

## Steps

1. **Start from an issue or a review suggestion** (for the words to send to a review agent, see the [template page](../reference/task-card-template.md#reviewer)). One card solves one thing.
2. **Write the completion criteria first, then the goal.** First ask "how will I accept this?". Then the goal becomes clear by itself. At least one criterion must be something **the agent can run by itself and see whether it passed** (a test, the output of a command, a screenshot compared with the design). Without one, it can only stop when the work "looks done" (the [Claude Code documentation](https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run) gives the same advice). On a bug-fix card, make the first criterion "first add a test that reproduces the problem, see it fail, then make the change; paste the failing output into the summary". Without that output, all you can see later is a green test, and you cannot tell whether it was ever red.
3. **Write what the agent must not touch.** By default, list: the CI configuration, the dependency manifest, the rule files (`AGENTS.md`), folders that other lines are changing, external interfaces and data formats. To change any of these, open a separate card and let a person decide. On the card, add "has to change → stop and ask". This is only a reminder. What really stops an agent is [permissions](agent-permissions.md).
4. **Write the conditions for stopping to ask.** Common ones: one of the completion criteria cannot be met; the problem turns out to be bigger than the card says; the same error remains after a different approach and two retries; the time limit has passed. Do not write limits on spending and on the number of turns only on the card. Ask the developers to **set them in the tool**; see [Control the cost of AI agents](control-agent-cost.md#1).
5. **Link to definitions. Do not copy them.** If the product definition says what counts as "landed" (Kestrel's definition: in the main branch within 7 days, and not reverted), put a link in the card. Do not write the definition again.
6. **Read the card yourself.** Imagine you are a new person on your first day and you only have this card. Can you start? Do you know when the work counts as done?

### Should the agent hand in a plan first?

Most cards do not need one: just do the work. For the kinds below, write "plan first" on the card. The agent first hands in one page only: which files it will change, how it will verify the work, and what it is not sure about. It starts **only after a person agrees**.

- The work changes a data format, an external interface or a dependency: a mistake is hard to undo
- There are two or more reasonable ways to do it, and the choice affects later cards
- The cause is not clear yet, or nobody knows this part of the code well

How to judge (from our experience): **if the direction is wrong, does the whole PR have to be redone?** If yes, look at a plan first. Reading one page is cheaper than sending back a PR. If you can describe the change in one sentence, this extra step only adds one more round of waiting. Before you use it, ask the developers to confirm that the place you assign work from can stop at the plan. For example, the [Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate) can do this for work assigned from the GitHub website, but work assigned from Jira or Linear goes straight to opening a PR (read 2026-12-22).

## Split a big job into several cards

Splitting has only one goal: **for the PR that each card hands back, a person can decide within 15 minutes whether it is done**. If it takes longer than that, the card is too big.

A rough ruler: if you expect more than one or two hundred lines that must be **read line by line**, first think about whether the card can be split again. Files that are generated automatically or deleted completely do not count. If you cannot estimate the number of lines, ask a developer, or look at the size estimate from the review agent.

??? note "Where the 15 minutes and the one or two hundred lines come from (you can skip this)"
    The 15 minutes are this handbook's rule of thumb. We found no study that directly supports the number. Public data that comes close (read 2026-12-22):

    - [Google's review guide](https://google.github.io/eng-practices/review/developer/small-cls.html): 100 lines is usually a reasonable size for one change, and 1,000 lines is usually too large. The same 200 lines can be fine in one file, but too large when spread over 50 files.
    - [SmartBear's study of a team at Cisco](https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/): no more than 200–400 lines at a time, and no more than 500 lines an hour. Faster than that, reviewers find clearly fewer defects. SmartBear sells review tools, and the study looked at code written by people, so use it only as a reference.

    At 500 lines an hour, 15 minutes is about 125 lines, close to Google's 100.

Try these four ways to split, in this order:

1. **Split by folder**: one card changes only one folder. If two folders must change, split the work into two cards and put them in order.
2. **Split by "can be accepted on its own"**: you can check each card's completion criteria right away. If a criterion can only be checked after another card merges, write which one it waits for, and put the card later.
3. **Separate the parts that cannot be rolled back, or that a person must approve**: changes to a data format or an external interface (cannot be rolled back) and changes to a dependency (needs approval) each get their own card, and a person approves each card separately.
4. **Do shared things first**: a function or script that several cards need gets its own card. Merge it first. The later cards then use it.

**A Kestrel example (illustrative)**: Issue #88 is a candidate for the next version: "filter costs by agent type, and remember the last filter". At first it was written as one card. The estimate was that it would change three places, `core/`, `ui/` and `export/`, and also add a field to the local database. The PM (project manager) split it into four cards:

| Card | Scope | Completion criteria (excerpt) | Order |
|---|---|---|---|
| L21 Add a "last filter" field to the local database; the old version can still read it | `core/storage/` | Migration tests pass; the old version reads the new structure without errors | Open now; a person approves it separately |
| L22 Sum costs by agent type | `core/query/` | Each of the three agent types has tests; the sum equals the total without a filter | Open now; L21 and L22 do not wait for each other |
| L23 Let the export filter by the agent type passed to it | `export/` | Existing column names and their order do not change; with no filter passed in, the export is the same as now | After L22 merges |
| L24 Add the filter to the user interface, remember the last choice, and pass the current filter to the export | `ui/` | 2 screenshots; the filter is still there after a restart; the export contains exactly what the current filter shows; the first-use flow does not change | Last card, after L21, L22 and L23 merge |

L24 comes last because it is the card that connects the first three. When you split a job, name the card that is responsible for connecting the parts. Otherwise every card can pass while the whole does not work. L21 is approved separately because it is the only one that cannot simply be rolled back: the old version must be able to read data that the new version has written (see [Ship a release you can roll back](release-and-rollback.md)).

## Check before you send it out

After you write the card, go through the six steps above again. Then look at the points that are easiest to miss:

- [ ] You have calculated the numbers in the completion criteria once yourself
- [ ] The scope is only one folder, plus the test files if tests are kept elsewhere
- [ ] There is a time limit, and the spending limit is set in the tool
- [ ] You have decided whether the agent hands in a plan first
- [ ] No other line is changing this area, and no completion criterion needs another line's result. If one of these is not true, write which line this card "waits for" and put it in the [queue table](run-a-swarm.md#line-table)
- [ ] If several cards only work once they are connected, one card is named for connecting them, and in which file

## A good card and a bad card

!!! failure "Bad card"
    Fix the export feature. The exported data is wrong.

For a good card, see [the completed example on the template page](../reference/task-card-template.md#example). It is the same job, but it says who it is for, when it counts as done, what may be changed, and when to stop and ask.

## Common problems

- **The card keeps getting longer**: if it is much longer than the [completed example](../reference/task-card-template.md#example), it usually holds two things. Split it.
- **All the completion criteria are "did something"**: "changed the export logic" is not a completion criterion. "The export total equals the total in the app" is. Write the result, not the action.
- **Every card repeats the general rules**: put the general rules in `AGENTS.md`. The card only says what is special about this one piece of work. Keep the few lines already filled in on the template: some tools do not read the rule file automatically, so these lines are a safety net.

??? note "Should you use a tool for spec-driven development? (you can skip this)"
    With these tools you write a specification first, and then turn it step by step into a plan, tasks and code (for example, [Spec Kit](https://github.github.com/spec-kit/index.html)). In this handbook's terms, the specification is the product definition, and the "tasks" step is the task card. You have to write both clearly, with or without a tool. A small change does not need the full process: when [one author tried it](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), a small bug grew into 4 user stories and 16 acceptance criteria (an article from October 2025; the tools have changed since).

## Check yourself

1. For which kinds of cards is it worth having the agent hand in a plan, and starting only after a person agrees? What is the test?
2. Why should you write the completion criteria before the goal?
3. What kinds of things should "Do not touch" list by default? Why is writing them on the card not enough?
4. The product definition already has the definition. Should the task card copy it or link to it? Why?
5. One job needs changes in three folders and also a data format change. Which four ways of splitting do you use to turn it into several cards? Why does a person approve the data format card separately?

On the hardware line, the counterpart is the SOP (standard operating procedure): see [Write an SOP (work instruction)](../../hardware/how-to/write-sop.md).
