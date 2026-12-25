---
source: software/tutorial/01-define.md
source_sha: d49f7457d6c0
---

# 1. Define the product and acceptance criteria

**Goal**: take one sentence, "I want a tool to see how much the agents cost", and turn it into a product definition that is **written clearly and can be used for acceptance**. Every later task card, every review and every stage gate goes back to this document.

The PM (project manager) writes this document personally. It is not handed to an AI agent. An agent can help you find gaps, but "what to build, and what counts as done" is your decision.

## What happened on Kestrel at this step

On day one of the project, the PM had only one sentence: "Build a desktop tool that tells me how much each AI coding agent costs, and whether its work really landed."

The two developers wanted to start right away. They had a point: with three agents running, you can have a working prototype in one afternoon. The PM asked everyone to stop for one day. The reason: that sentence has at least three words that each person understands differently:

- **"Cost"**: from the public price list, or from the real bill? Does the part served from cache count? How do we show flat-rate subscriptions and other plans that are not billed by usage?
- **"Landed"**: does it count when a PR (pull request: changes handed in for review) is opened? When it is merged into the main branch (the official copy of the code)? Only if it is merged and not undone within 7 days?
- **"One session"**: if an agent drops off midway and then reconnects, is that one session or two?

If these three words are not defined, three agents will each make the decision for you, and the three decisions will all be different.

## What the PM does

1. **Write a one-page product definition**: who it is for, what problem it solves, and **what it will not do**. Copy the [product definition template](../reference/product-definition-template.md) and fill it in. Any blank you cannot fill is something you have not thought through yet. Kestrel's won't-do list: no team billing management, no sending session or cost data to any server, no reading of code content (only session metadata and commit records; a commit is one saved set of code changes). The won't-do list matters as much as the list of what you will build. Agents like to "add a little extra while they are at it". The won't-do list is their boundary.
2. **Set the key definitions**: write the three words above as definitions. Each definition must produce a number you can calculate. Kestrel's final definitions:
    - Cost = the usage in the session record × the unit price the user enters in settings. For flat-rate subscribers, show the "equivalent pay-as-you-go cost" and mark it as an estimate.
    - Landed = the commits a session produced enter the main branch within 7 days and are not reverted (undone after the merge). If they came in through a PR, check whether that PR was merged within 7 days[^squash].
    - Session = one agent process, from start to exit. A dropped and reconnected session counts as the same session.
3. **Write acceptance criteria for each feature**: testable (a number, not "a smooth experience"), with a test method and a data source. Write them the same way as stage-gate criteria, see [How to set up stage gates](../../core/explanation/stage-gates.md). For Kestrel's five, open the [completed example](../reference/product-definition-template.md#example) on the template page and look at section 6.
4. **Let review agents look for gaps**: give the definition to one or two read-only AI agents. Their task: "List what is vague, contradictory or missing in this definition. Do not suggest new features." Permissions are not set up yet at this point, so paste the definition into the chat. Do not open the repository to the agent. On Kestrel this found 9 items, and the PM accepted 6 (illustrative numbers). Which ones to accept is the PM's decision.
5. **Set the criteria for two gates**: what must be proved to enter alpha (our own people can start using it), and what must be proved to leave beta (it also holds up for outside users). For the move from alpha to beta in between, list what must be ready. Write all of this now. Do not wait until the work is done.
6. **Set up the basic project files**:
    - Issue board (the software version of the MIL, the master issue list, used the same way as in [Run a MIL meeting and drive issues to closure](../../core/how-to/run-mil.md))
    - Decision log: one line per entry, date + one sentence ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md), in Chinese)
    - First version of `AGENTS.md` in the repository root (the top folder of the project's code): rules written for the agents. Copy the root template from the [AGENTS.md template](../reference/agents-md-template.md). You fill in "Always wait for a person to clearly say so" and "Stop and ask"; ask a developer to fill in the rest
    - `CHANGELOG`: what changed in each version ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md), in Chinese)
7. **Ask the developers to get the repository, CI (continuous integration), and the agents' accounts and permissions ready**{ #before-agents }. Send them the whole page [Get the repository ready before work starts](../how-to/prepare-repo.md) and ask them to follow it. You do not need to know how to configure anything. You do three things: **fill in** one [permission sheet](../how-to/agent-permissions.md#5) for each type of line; watch four demonstrations (the four steps marked ★); and, when they finish, collect the permission sheets with the test records filled in, plus one [line status table](../how-to/run-a-swarm.md#line-table). If anything is missing, do not send out the first agent that writes code.
    - Read-only review agents do not have to wait for everything: once their permission sheet is filled in and tested, you can send them out.
    - The first time work is handed to an agent, a developer does it: gives the card to the agent and watches it run, while you sit next to them and see it once.
8. **Write the first version of the risk register**, with at least three kinds of risk: technical (different agents write session records in different formats, and the formats change), external dependency (there is a queue for both the signing certificate and app store review: apply for the certificate in week 1, and decide which week you will submit for review), and data (session records may hold sensitive information).

## Deliverables

- [ ] One-page product definition (with the won't-do list)
- [ ] Key definitions (cost, landed, session)
- [ ] Acceptance criteria for each feature (with test method and data source)
- [ ] Criteria for two gates, into alpha and out of beta, and the list of what must be ready before beta starts
- [ ] Issue board, decision log, first `AGENTS.md`, `CHANGELOG`; the four demonstrations watched, and a test record on the permission sheet of each type of line
- [ ] Risk register v0.1

## Check yourself

1. Why should an AI agent not write the product definition and acceptance criteria? How can an agent help at this step?
2. If "landed" is not defined, what different implementations might three parallel agents each build?
3. What three things must a good acceptance criterion have?
4. What special role does the won't-do list play for AI agents?

**Next**: [2. Break down tasks and open lines](02-cards-and-lines.md)

On the hardware line, the counterpart is [Kickoff and requirements](../../hardware/tutorial/01-kickoff.md). There too, the acceptance criteria are fixed before work starts. "How is UPH (units per hour) measured?" and "what counts as landed?" are the same kind of question.

[^squash]: Many repositories use squash merge: all the commits in a PR are combined into one before the merge. The original commits [do not appear one by one on the main branch](https://docs.github.com/en/pull-requests/reference/pull-request-merges), so if you only compare commit IDs, all of them would count as not landed.
