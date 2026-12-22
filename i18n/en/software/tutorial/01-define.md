---
source: software/tutorial/01-define.md
source_sha: 808468250668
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
    - Landed = the commits a session produced enter the main branch within 7 days and are not reverted (undone after the merge). For a squash merge (all the commits in a PR are combined into one), check whether the PR they belong to was merged within 7 days. The original commits [do not appear one by one on the main branch](https://docs.github.com/en/pull-requests/reference/pull-request-merges), so if you only compare commit IDs, all of them would count as not landed.
    - Session = one agent process, from start to exit. A dropped and reconnected session counts as the same session.
3. **Write acceptance criteria for each feature**: testable, with a test method and a data source. Write them the same way as stage-gate exit criteria. See [How to set up stage gates](../../core/explanation/stage-gates.md).
4. **Let review agents look for gaps**: give the definition to one or two read-only AI agents. Their task: "List what is vague, contradictory or missing in this definition. Do not suggest new features." On Kestrel this found 9 items, and the PM accepted 6 (illustrative numbers). Which ones to accept is the PM's decision.
5. **Set the criteria for the first two stage gates**: what must be proved before entering alpha (the internal trial), and what must be proved by the end of beta (the external trial). Write them now. Do not wait until the work is done.
6. **Set up the basic project files**:
    - Issue board (the software version of the master issue list, used the same way as in [Run a MIL meeting and close issues](../../core/how-to/run-mil.md))
    - Decision log: one line per entry, date + one sentence ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md), in Chinese)
    - First version of `AGENTS.md` in the repository root (the top folder of the project's code): rules written for the agents. See [How people and AI agents split the work](../../core/explanation/humans-and-agents.md)
    - `CHANGELOG`: what changed in each version ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md), in Chinese)
7. **First version of the risk list**: at least three kinds — technical risk (different agents write session records in different formats, and the formats change), external dependency risk (there is a queue for both the installer signing certificate and app store review), and data risk (session records may hold sensitive information).

## Kestrel's acceptance criteria (excerpt, illustrative numbers)

| Feature | Acceptance criterion | Test method | Data source |
|---|---|---|---|
| Cost calculation | Compared with the user's real bill, monthly error ≤ 3% | 3 internal users each provide one month's bill; compare month by month | Bills exported by users + Kestrel export |
| Landed check | Sample 50 sessions; agreement between human judgment and Kestrel's judgment ≥ 95% | Two people label independently, then compare with the tool's result | Sample list (with the sampling date) |
| First use | A new user, without reading the docs, sees their first cost record within 10 minutes | 5 first-time users, screen recording with a timer; at least 4 of them make it | Trial records |
| Startup | Cold start ≤ 2 s | Lowest-spec machine, median of 20 runs | Test script output |
| Privacy | No outgoing network requests while running, with only three exceptions: checking PR status, checking for updates, and crash reports. None of them carries session content, and each can be turned off | Capture network traffic for 1 hour | Traffic capture log |

## Deliverables

- [ ] One-page product definition (with the won't-do list)
- [ ] Key definitions (cost, landed, session)
- [ ] Acceptance criteria for each feature (with test method and data source)
- [ ] Criteria for two stage gates: what must be proved before alpha, and by the end of beta
- [ ] Issue board, decision log, first `AGENTS.md`, `CHANGELOG`
- [ ] Risk list v0.1

## Where it most often goes wrong

!!! warning "Common traps"
    - **Letting an agent write the product definition**: the agent writes quickly and covers everything, but it does not know who your users are or what you are willing to give up. The definition is the PM's judgment. The agent only helps you find gaps.
    - **Starting before the definitions are set**: the prototype is ready in one afternoon. Then you spend two weeks arguing about what "landed" really means, and the prototype is rewritten.
    - **Acceptance criteria written as adjectives**: "smooth experience" and "accurate calculation" cannot be used for acceptance. Write numbers, and write the test method.
    - **No won't-do list**: agents add features on their own. Each one added is one more thing for the reviewer to read.
    - **Defining features but not delivery**: signing certificates, installers and auto-update are not features, but without them you cannot release. Certificate applications and app store reviews both have a queue: apply for the certificate in week 1, and also decide in week 1 which week you will submit for review.

## Check yourself

1. Why should an AI agent not write the product definition and acceptance criteria? How can an agent help at this step?
2. If "landed" is not defined, what different implementations might three parallel agents each build?
3. What three things must a good acceptance criterion have?
4. What special role does the won't-do list play for AI agents?

On the hardware line, the counterpart is [Kickoff and requirements](../../hardware/tutorial/01-kickoff.md). There too, the acceptance criteria are fixed before work starts. "How is UPH (units per hour) measured?" and "what counts as landed?" are the same kind of question.
