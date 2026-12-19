---
source: core/reference/crosswalk.md
source_sha: "pending"
---

# Hardware ↔ software crosswalk

This page maps hardware NPI (New Product Introduction) terms to their closest software-delivery terms. Use it when you know one side well and need to work on the other.

**The rule we follow**: match terms by **what is being validated**, not by what the phase is called. Two phases are a match when they answer the same question.

The mappings are close, not exact. Where the two sides really differ, the table says so.

## Phases

| Hardware | Software | What both are validating |
|---|---|---|
| Proto (prototype) | Prototype / technical spike | Can it be built at all? |
| EVT (Engineering Verification Test) | Alpha, internal trial | Does it meet the functional requirements? |
| DVT (Design Verification Test) | Beta, external users | Does it meet the full specification, and is it stable? In software, "reliability" means crash rate, performance and compatibility. |
| PVT (Production Validation Test) | Release candidate + release pipeline | The **delivery system**, not the product. Hardware validates the factory. Software validates the pipeline: build, sign, distribute, roll back. |
| MP (mass production) / ramp-up | GA (general availability) + staged rollout | Can we deliver at full volume? Key difference: software can roll back; hardware cannot. |

For the hardware side in detail, see [How NPI phases line up with equipment delivery](../../hardware/explanation/npi-phases.md).

!!! note "Why PVT matches the release pipeline"
    By PVT, the hardware design is mostly frozen. What PVT really tests is whether the factory can make the product stably. In software, the same question is whether the pipeline can build, sign, ship and roll back a release reliably. A release candidate that only "works on my machine" has not passed this stage.

## Acceptance and readiness

| Hardware | Software | Note |
|---|---|---|
| FAT / SAT (factory / site acceptance test) | Staging acceptance / UAT (user acceptance testing) | Acceptance in a controlled place first, then where the customer will really use it |
| MP readiness checklist | Release readiness checklist | One list, every item has evidence, signed before go-live. Hardware version: [MP readiness checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/mp-readiness/) (in Chinese) |

## Changes

| Hardware | Software |
|---|---|
| ECR / ECN (engineering change request / notice) | Issue or RFC (request for comments) + PR (pull request) review |

An ECN must answer four questions. Each one has a software match:

| ECN question | Software match |
|---|---|
| Effective point: from which unit does the change apply? | Version number or feature flag |
| Old stock: what happens to parts already made? | Old versions still in use; data compatibility and migration |
| Document sync: are drawings and SOPs updated? | Docs and CHANGELOG updated |
| Traceability: can we tell which units have the change? | Commit and build traceability |

Hardware version: [Materials and changes](https://coo1white.github.io/npi-pm-handbook/hardware/reference/materials-and-changes/) (in Chinese).

## Materials and dependencies

| Hardware | Software | Note |
|---|---|---|
| BOM (bill of materials) / AVL (approved vendor list) | Dependency manifest / approved dependencies | What goes into the product, and from whom you are allowed to take it |
| Component EOL (end of life) | Unmaintained dependency | Real example: the site generator this handbook uses stops critical maintenance on 2027-05-05. |
| Long-lead parts | External reviews and dependencies | App store review, certificates, third-party APIs. You do not control their lead time, so plan backward from them. |

## Issues and problem solving

| Hardware | Software | Note |
|---|---|---|
| MIL (master issue list) | Issue board | Same rules: one owner per issue, close only with evidence. See [Run a MIL meeting](../how-to/run-mil.md). |
| FA/CA (failure analysis / corrective action), 8D | Blameless postmortem | Find the root cause in the system, not a person to blame. Hardware version: [Write a FACA report](https://coo1white.github.io/npi-pm-handbook/core/how-to/write-faca/) (in Chinese) |
| SOP (standard operating procedure) | Runbook; AGENTS.md | AGENTS.md is an SOP written for AI agents. Hardware version: [Write an SOP](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/write-sop/) (in Chinese) |
| On-site support | On-call | Someone who can act is reachable when the line, or the service, goes down |

## Metrics and capacity

| Hardware | Software |
|---|---|
| UPH (units per hour), yield, OEE (overall equipment effectiveness) | The four delivery metrics: deployment frequency, lead time for changes, change failure rate, time to restore service |
| Bottleneck station / line balancing | Human review is the bottleneck of an agent swarm |

**Bottleneck example.** On a line, adding fast stations before the slowest station only builds up WIP (work in progress) in front of it. Output does not rise. With AI coding agents it is the same: if you add more agents but not more review capacity, you only pile up PRs waiting for review. Balance the line: add review capacity, or make each PR smaller and easier to review.

Hardware metric formulas: [Metrics](https://coo1white.github.io/npi-pm-handbook/hardware/reference/metrics/) (in Chinese).
