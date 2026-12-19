---
source: software/tutorial/01-define.md
source_sha: c5fd4fa4b29b
---

# 1. Define the product and acceptance criteria

**Goal**: take one sentence, "I want a tool to see how much the agents cost", and turn it into a product definition that is **written clearly and can be used for acceptance**. Every later task card, every review and every stage gate goes back to this document.

The PM (project manager) writes this step in person. It is not handed to an AI agent. An agent can help you find gaps, but "what to build, and how far is done" is your decision.

## What happened on Kestrel at this step

On day one of the project, the PM had only one sentence: "Build a desktop tool that tells me how much each AI coding agent costs, and whether its work really landed."

The two developers wanted to start right away. They had a point: with three agents running, you can have a working prototype in one afternoon. The PM asked everyone to stop for one day. The reason: that sentence has at least three words that each person understands differently:

- **"Cost"**: from the public price list, or from the real bill? Does the part served from cache count? How do we show flat-rate subscriptions and other plans that are not billed by usage?
- **"Landed"**: does it count when a PR (pull request) is opened? When it is merged into the main branch? Only if it is merged and not undone within 7 days?
- **"One session"**: if an agent drops off midway and then reconnects, is that one session or two?

If these three words are not defined, three agents will each make the decision for you, and the three decisions will all be different.

## What the PM does

1. **Write a one-page product definition**: who it is for, what problem it solves, and **what it will not do**. Kestrel's won't-do list: no team billing management, no sending data to any server, no reading of code content (only session metadata and commit records). The won't-do list matters as much as the do list. Agents like to "add a little extra while they are at it". The won't-do list is their boundary.
2. **Set the key definitions**: write the three words above as definitions. Each definition must produce a number you can calculate. Kestrel's final definitions:
    - Cost = the usage in the session record × the unit price the user enters in settings. For flat-rate subscribers, show the "equivalent pay-as-you-go cost" and mark it as an estimate.
    - Landed = the commits a session produced enter the main branch within 7 days and are not reverted (undone by a revert commit).
    - Session = one agent process, from start to exit. A dropped and reconnected session counts as the same session.
3. **Write acceptance criteria for each feature**: testable, with a test method and a data source. Write them the same way as stage-gate exit criteria. See [How to set stage gates](https://coo1white.github.io/npi-pm-handbook/core/explanation/stage-gates/) (in Chinese).
4. **Let reviewer agents look for gaps**: give the definition to one or two read-only AI agents. Their task: "List what is vague, contradictory or missing in this definition. Do not suggest new features." On Kestrel this found 9 items, and the PM accepted 6 (illustrative numbers). Which ones to accept is the PM's decision.
5. **Set the exit criteria for the first two stage gates**: what alpha must prove, and what beta must prove. Write them now. Do not wait until the work is done.
6. **Set up the basic project files**:
    - Issue board (the software version of the master issue list, used the same way as in [Run a MIL meeting](../../core/how-to/run-mil.md))
    - Decision log: one line per entry, date + one sentence ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md), in Chinese)
    - First version of `AGENTS.md` in the repository root: rules written for the agents. See [How humans and AI agents split the work](https://coo1white.github.io/npi-pm-handbook/core/explanation/humans-and-agents/) (in Chinese)
    - `CHANGELOG` ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md), in Chinese)
7. **First version of the risk list**: at least three kinds — technical risk (different agents write session records in different formats, and the formats change), external dependency risk (the installer signing certificate, and app store review, both have a queue), and data risk (session records may hold sensitive information).

## Kestrel's acceptance criteria (excerpt, illustrative numbers)

| Feature | Acceptance criterion | Test method | Data source |
|---|---|---|---|
| Cost calculation | Compared with the user's real bill, monthly error ≤ 3% | 3 internal users each provide one month's bill; compare month by month | Bills exported by users + Kestrel export |
| Landed check | Sample 50 sessions; agreement between human judgment and Kestrel's judgment ≥ 95% | Two people label independently, then compare with the tool's result | Sample list (with the sampling date) |
| First use | A new user, without reading the docs, sees their first cost record within 10 minutes | 5 first-time users, screen recording with a timer | Trial records |
| Startup | Cold start ≤ 2 s | Lowest-spec machine, median of 20 runs | Test script output |
| Privacy | No outgoing network requests while running (except the update check, which can be turned off) | Capture network traffic for 1 hour | Traffic capture log |

## Deliverables

- [ ] One-page product definition (with the won't-do list)
- [ ] Key definitions (cost, landed, session)
- [ ] Acceptance criteria for each feature (with test method and data source)
- [ ] Exit criteria for the alpha and beta stage gates
- [ ] Issue board, decision log, first `AGENTS.md`, `CHANGELOG`
- [ ] Risk list v0.1

## Where it most often goes wrong

!!! warning "Common traps"
    - **Letting an agent write the product definition**: the agent writes fast and completely, but it does not know who your users are or what you are willing to give up. The definition is the PM's judgment. The agent only helps you find gaps.
    - **Starting before the definitions are set**: the prototype is ready in one afternoon. Then you spend two weeks arguing about what "landed" really means, and the prototype is rewritten.
    - **Acceptance criteria written as adjectives**: "smooth experience" and "accurate calculation" cannot be accepted against. Write numbers, and write the test method.
    - **No won't-do list**: agents add features on their own. Each one added is one more thing for the reviewer to read.
    - **Defining features but not delivery**: signing certificates, installers and auto-update are not features, but without them you cannot release. Certificate applications and app store reviews have a queue, so start in week 1.

## Check yourself

1. Why is the product definition, with its acceptance criteria, not handed to an AI agent to write? How can an agent help at this step?
2. If "landed" is not defined, what different implementations might three parallel agents each build?
3. What three things must a good acceptance criterion have?
4. What special role does the won't-do list play for AI agents?

On the other line, the match is: the hardware line's [Kickoff and requirements](../../hardware/tutorial/01-kickoff.md). There too, the acceptance criteria are fixed before work starts. "How is UPH measured?" and "what counts as landed?" are the same kind of question.
