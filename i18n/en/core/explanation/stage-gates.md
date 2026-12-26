---
source: core/explanation/stage-gates.md
source_sha: 8e7f01688c24
---

# How to set up stage gates

A stage gate is a formal decision a project makes before it moves from one phase to the next: **is the evidence we have now enough for us to take on the cost and risk of the next phase?** Hardware and software both need it. The only difference is what the evidence looks like.

**The short answer**: a good stage gate has four parts. Entry criteria written in advance. Exit criteria written in advance. One named decision maker. A written path that allows you to "move on with a known risk". If any one is missing, the gate turns into a meeting that is only a formality.

## Why have gates

- **The later you change, the more it costs.** In hardware, changing a mold at PVT (Production Validation Test) means repairing it at best and making a new one at worst, with new mold trials and validation either way. In software, changing a data format after GA (general availability) means writing a migration and staying compatible with old versions. A gate stops problems while they are still cheap.
- **A gate turns "it feels about done" into "the evidence is enough".** Without gates, the schedule pushes the project forward. When the date comes, the project enters the next phase, the problems come along, and in the end they all blow up together.
- **A gate makes someone accountable for the decision.** Who agreed to move on with a risk is written down. When something goes wrong, the point is not to blame someone. The point is to know why that decision was made at the time.

## The four parts of a gate

### 1. Entry criteria

What must be ready before the phase starts. Entry criteria prevent "the people are here, but the things are not".

- Example: before the trial run starts, all materials are in, the SOP (standard operating procedure) is released, and operators are trained.
- Example: before the external trial starts, the installer works on a clean machine, crash reports come in, and the user feedback channel is open.

### 2. Exit criteria

What this phase must prove, and with what data. **Write them when the phase starts, not when it ends.** If you write them at the end, the criteria drift toward the results you already have, without anyone meaning to. Once they are written, any change to them goes through [change control](../how-to/change-control.md).

Good exit criteria have three features:

| Feature | Bad example | Good example |
|---|---|---|
| Measurable | "Good performance" | "Cold start ≤ 2 s, measured 20 times on the lowest-spec machine, median value" |
| Has a test method | "Yield 99%" | "3 days in a row, ≥ 2,000 units started per day, yield ≥ 99%; incoming-material defects are listed separately and do not count toward the equipment yield" |
| Has a data source | "Issues mostly closed" | "All class A issues in the issue list closed, export taken at a stated date and time" |

The numbers are illustrative. For the number of days and units, and for how to count incoming-material defects, follow the contract or what you agreed with the customer in writing.

### 3. The decision maker and the decision

Each gate has only one final decision maker. Others give evidence and opinions. The decision maker picks one of five decisions:

| Decision | When to use it | What to write down |
|---|---|---|
| Go | All exit criteria are met | Evidence, date, decision maker |
| Go with conditions (conditional exit) | The main criteria are met, and the remaining issues do not affect the next phase | See part 4 below |
| Recycle | The criteria are not met, but the gap can be closed | Which criteria to finish, who does it, and on which day the gate meets again |
| Hold | The project itself is fine, but something outside is not ready: the customer postponed, or the supply of a key part has stopped | What you are waiting for, who watches it, when you check again, and which spending stops meanwhile |
| Kill | The goal cannot be reached, or is not worth reaching | Why it stops, what happens to orders and materials already committed, and who tells whom |

Go, Recycle, Hold and Kill match the typical gate decisions in Robert Cooper's Stage-Gate model ([overview](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/)). That article does not list "Go with conditions"; this handbook gives it its own row. Companies use different names, so agree on them when the project starts. **A gate that can only say "pass" or "let's wait a bit" cannot stop a project that should stop.** An equipment maker usually has no authority to kill the customer's product. But it can recommend it, and it also has to decide whether to keep investing its own money.

- The decision maker is usually the party that lives with the result. In hardware, this is often the customer's product owner. In software, it is often the product owner.
- When several parties must agree, still write down in advance who makes the final call. Objections from the others go into the record of the decision. They do not count as an extra vote.
- "We all decide together" means nobody decides. See [How people and AI agents split the work](humans-and-agents.md): in a project where AI agents take part, only a person can make a gate decision.

### 4. Conditional exit

In real life, few gates are all green. Often the main criteria are met, but one or two issues are still open. You then have three options:

1. Send it back, and pass only when everything is closed. Safe, but you may miss a date that will not wait.
2. Ignore them and pass. Fast, but nobody owns the risk.
3. **Conditional exit**: pass with the risk, but every open issue must have a temporary action, an owner, a close date, closure criteria, and the decision maker's **written risk acceptance**.

Option 3 only works if the open issues do not affect what the next phase must validate. If the next phase has to validate exactly that, you are not "carrying it forward". You are "not done yet". Also, you cannot carry forward personal safety or regulatory issues, and you cannot enter mass production with a class A issue open. In software, you cannot release with a blocker issue open (for the classes, see [Run a MIL meeting](../how-to/run-mil.md)).

!!! warning "Written risk acceptance is not a formality"
    If a risk is only accepted out loud ("let's just pass it"), nobody will remember who agreed when something goes wrong. One line is enough: which issue, what risk, who agreed, and when it must be closed. Put it in the matching entry of the [issue list](../how-to/run-mil.md), so it closes together with the issue. For a completed example, see "Example conclusion" in [Write a mass-production risk report](../how-to/mass-production-risk-report.md).

## Gates on the two lines

The two tabs below describe the two lines with the same structure. When you pick a tab, every tab with the same name across the site switches with it.

=== "Hardware"

    Consumer-electronics hardware goes through gates along Proto (prototype) → EVT (Engineering Verification Test) → DVT (Design Verification Test) → PVT → MP (mass production). Each phase validates something different:

    | Gate | Main exit criteria | Usual decision maker (one) | Who gives evidence and opinions |
    |---|---|---|---|
    | EVT → DVT | Functions meet requirements; key processes have a workable process window (a range of settings that gives good parts) | Customer's product owner | Customer R&D, equipment maker |
    | DVT → PVT | All specifications and reliability tests pass; equipment FAT (factory acceptance test) passed | Customer's product owner | Customer quality, CM (contract manufacturer), equipment maker |
    | PVT → MP | Continuous, stable output under mass-production conditions, at the week 1 target in the ramp-up plan; equipment SAT (site acceptance test) passed; see the [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md) | Customer's product owner | Customer quality, CM, equipment maker |
    | End of ramp-up (full output) | UPH (units per hour), yield and OEE (overall equipment effectiveness) meet the contract targets for a sustained period; go through the same checklist again | Customer's product owner | CM (operations and takeover), equipment maker (data and open issues) |

    The decision makers here are common practice, not a standard. Companies split the work differently, so write down who decides at each gate when the project starts.

    What makes hardware gates different: **once you pass, it is hard to go back.** Making a mold, ordering long-lead parts and shipping are all one-time commitments. So hardware gates lean conservative, and a conditional exit needs the customer's written confirmation. For phase details, see [How NPI phases line up with equipment delivery](../../hardware/explanation/npi-phases.md).

=== "Software"

    Software goes through gates along technical spike → alpha → beta → RC (release candidate) → GA:

    | Gate | Main exit criteria | Usual decision maker (one) | Who gives evidence and opinions |
    |---|---|---|---|
    | Technical spike → alpha | The key technical approach works; the core functions can be used from start to finish; no blocker issues. The numbers may be looser than the final criteria; write down at which gate they get tighter | Product owner | Developers |
    | alpha → beta | No blocker issues in the internal trial; the open items from alpha are closed; the signed installer and crash reporting are ready | Product owner | Developers, the people in the internal trial |
    | beta → RC | Trial with external users: all acceptance criteria are met, and crash rate, performance and compatibility meet targets | Product owner | Quality, developers |
    | RC → GA | The release pipeline delivers reliably: build, signing, distribution and rollback have all been practiced; see the [release readiness checklist](../../software/reference/release-readiness.md) | Product owner | Developers, quality, the people on call |

    For an example of checking criteria one by one and writing the evidence, see the table "The gate out of beta" in [Alpha / beta trials](../../software/tutorial/05-alpha-beta.md).

    What makes software gates different: **many decisions can be rolled back.** Feature flags and staged rollout make "release to 5% of users first" possible. So software gates can be smaller and more frequent. But data formats, external interfaces and installers already sent out are just as expensive to roll back. For those, set gates as strict as hardware gates.

## Common traps

- **The gate becomes a status meeting**: people read out progress, and nobody decides. Fix: the first sentence of the meeting is "Today we need to decide…". The last sentence is the decision maker's conclusion.
- **Numbers with no source**: nobody can say which day a number at the gate is from, or where it was exported from. Fix: give every number in the evidence a source and a time. See the case [The progress report was wrong](../../software/cases/stale-progress-report.md).

To see how the gates on the two lines match one to one, see the [hardware and software crosswalk](../reference/crosswalk.md).

## Next step

Take the next gate in your project. Write three lines: the exit criteria, who decides, and on which day. Send them to the person who decides to confirm. If you cannot fill one in, ask today.

- For the gate into mass production: [mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md)
