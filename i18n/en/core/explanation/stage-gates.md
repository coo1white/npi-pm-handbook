---
source: core/explanation/stage-gates.md
source_sha: a295ad3c6f6c
---

# How to set up stage gates

A stage gate is a formal decision a project makes before it moves from one phase to the next: **is the evidence we have now enough for us to take on the cost and risk of the next phase?** Hardware and software both need it. The only difference is what the evidence looks like.

**The short answer**: a good stage gate has four parts. Entry criteria written in advance. Exit criteria written in advance. One named decision maker. A written path that allows you to "move on with a known risk". If any one is missing, the gate turns into a meeting that only goes through the motions.

## Why have gates

- **The later you change, the more it costs.** In hardware, changing a mold at PVT (Production Validation Test) means a new mold and new validation. In software, changing a data format after GA (general availability) means writing a migration and staying compatible with old versions. A gate stops problems while they are still cheap.
- **A gate turns "it feels about done" into "the evidence is enough".** Without gates, the schedule pushes the project forward. When the date comes, the project enters the next phase, the problems come along, and in the end they all blow up together.
- **A gate makes someone accountable for the decision.** Who agreed to move on with a risk is written down. When something goes wrong, the point is not to blame someone. The point is to know why that decision was made at the time.

## The four parts of a gate

### 1. Entry criteria

What must be ready before the phase starts. Entry criteria prevent "the people are here, but the things are not".

- Example: before the trial run starts, all materials are in, the SOP (standard operating procedure) is released, and operators are trained.
- Example: before external testing starts, the installer works on a clean machine, crash reports come in, and the user feedback channel is open.

### 2. Exit criteria

What this phase must prove, and with what data. **Write them when the phase starts, not when it ends.** If you write them at the end, the criteria drift toward the results you already have, without anyone meaning to.

Good exit criteria have three features:

| Feature | Bad example | Good example |
|---|---|---|
| Measurable | "Good performance" | "Cold start ≤ 2 s, measured 20 times on the lowest-spec machine, median value" |
| Has a test method | "Yield 99%" | "3 days in a row, ≥ 2,000 units per day, yield ≥ 99%, incoming-material defects not counted" |
| Has a data source | "Issues mostly closed" | "All class A issues in the issue list closed, export taken at a stated date and time" |

### 3. Decision maker

Each gate has only one final decision maker. Others give evidence and opinions. The decision maker says "pass", "fail" or "pass with conditions".

- The decision maker is usually the party that lives with the result. In hardware, this is often the customer or the product owner. In software, it is often the product owner.
- "We all decide together" means nobody decides. See [How people and AI agents split the work](humans-and-agents.md): in a project where AI agents take part, only a person can make a gate decision.

### 4. Conditional exit

In real life, few gates are all green. Often the main criteria are met, but one or two issues are still open. You then have three options:

1. Wait until everything is closed. Safe, but you may miss a date that will not wait.
2. Ignore them and pass. Fast, but nobody owns the risk.
3. **Conditional exit**: pass with the risk, but every open issue must have a temporary action, an owner, a close date, and the decision maker's **written risk acceptance**.

Option 3 only works if the open issues do not affect what the next phase must validate. If the next phase has to validate exactly that, you are not "carrying it forward". You are "not done yet".

!!! warning "Written risk acceptance is not a formality"
    When a risk was accepted out loud ("let's just pass it"), nobody remembers who agreed once something goes wrong. One line is enough: which issue, what risk, who agreed, and when it must be closed. Put it in the matching entry of the [issue list](../how-to/run-mil.md), so it closes together with the issue.

## Gates on the two lines

The two tabs below describe the two lines with the same structure. When you pick a tab, every tab with the same name across the site switches with it.

=== "Hardware"

    Consumer-electronics hardware goes through gates along Proto → EVT → DVT → PVT → MP. Each phase validates something different:

    | Gate | Main exit criteria | Usual decision maker |
    |---|---|---|
    | EVT → DVT | Functions meet requirements; key processes have a workable window | Customer's product owner |
    | DVT → PVT | All specifications and reliability tests pass; equipment FAT (factory acceptance test) passed | Customer's product owner + quality |
    | PVT → MP | Stable output under mass-production conditions; equipment SAT (site acceptance test) passed | Customer + CM (contract manufacturer) |
    | End of ramp-up | UPH, yield and OEE meet targets for a sustained period; see the [MP readiness checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/mp-readiness/) (in Chinese) | Customer + equipment maker |

    What makes hardware gates different: **once you pass, it is hard to go back.** Opening a mold, ordering long-lead parts and shipping are all one-time costs. So hardware gates lean conservative, and a conditional exit needs the customer's written confirmation. For phase details, see [How NPI phases line up with equipment delivery](../../hardware/explanation/npi-phases.md).

=== "Software"

    Software goes through gates along technical spike → alpha → beta → RC (release candidate) → GA (general availability):

    | Gate | Main exit criteria | Usual decision maker |
    |---|---|---|
    | Technical spike → alpha | The key technical approach works end to end; there is a prototype you can demo | Product owner |
    | alpha → beta | Core functions meet the acceptance criteria; no blocking issues in internal testing | Product owner |
    | beta → RC | External user testing: crash rate, performance and compatibility meet targets | Product owner + quality |
    | RC → GA | The release pipeline delivers reliably: build, signing, distribution and rollback have all been rehearsed; see the [release readiness checklist](https://coo1white.github.io/npi-pm-handbook/software/reference/release-readiness/) (in Chinese) | Product owner |

    What makes software gates different: **many decisions can be rolled back.** Feature flags and staged rollout make "release to 5% of users first" possible. So software gates can be smaller and more frequent. But data formats, public interfaces and installers already sent out are just as expensive to roll back. Set gates at hardware standards for those.

## Common traps

- **Criteria written only at the end**: the data comes first, and the criteria change to fit it. Fix: write the exit criteria into the plan when the phase starts. Changing them goes through change control.
- **The gate becomes a status meeting**: people read out progress, and nobody decides. Fix: the first sentence of the meeting is "Today we need to decide…". The last sentence is the decision maker's conclusion.
- **A conditional exit with no conditions**: open issues have no owner and no date, and nobody follows them in the next phase. Fix: put every open issue in the issue list and follow it like any other issue.
- **Numbers with no source**: nobody can say which day a number at the gate is from, or where it was exported from. Fix: give every number in the evidence a source and a time. See the case [The progress report was wrong](https://coo1white.github.io/npi-pm-handbook/software/cases/stale-progress-report/) (in Chinese).

**On the other line:** to see how the gates of the two lines line up one to one, see the [hardware ↔ software crosswalk](../reference/crosswalk.md).
