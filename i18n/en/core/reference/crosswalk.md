---
source: core/reference/crosswalk.md
source_sha: 06629b8715c3
---

# Hardware ↔ software crosswalk

This table puts the hardware NPI (New Product Introduction) line and the software delivery line side by side. It lines them up **by "what is being validated"**, not by whether the names look alike. The names in the left and right columns differ, but the PM (project manager) has to answer the same question.

## How to read it

- **Read the middle column first.** It states the question both sides have to answer. If you know one side well, that sentence tells you what the other side should do.
- **A match does not mean the two are equal.** The biggest difference: in software, many things can be rolled back; in hardware, most cannot. The "Difference" column is there for exactly this.
- **Links go only to pages that exist.** A cell with no link means there is no page yet, or its link has not been added. Contributions are welcome.
- Numbers and examples are for illustration only. Your project's contract and data come first.

## Phases

| Hardware | The same thing both sides validate | Software | Difference |
|---|---|---|---|
| Proto (prototype) ([NPI phases](../../hardware/explanation/npi-phases.md)) | Can this idea be built at all? | Prototype / technical spike | A software spike often takes only a few days, so you can build several and compare |
| EVT (Engineering Verification Test) | Does the design meet the functional requirements? | Alpha: internal trial ([step 5 of Kestrel, the example software project](../../software/tutorial/05-alpha-beta.md)) | — |
| DVT (Design Verification Test) | Does it meet the full specification, including reliability? | Beta: trial with external users (same page) | In software, "reliability" = crash rate, performance, compatibility |
| PVT (Production Validation Test) ([Trial run validation](../../hardware/tutorial/05-trial-run.md)) | Can the **delivery system** produce reliably? | RC (release candidate) + release pipeline ([step 6 of Kestrel](../../software/tutorial/06-release.md)) | Hardware validates the factory; software validates the pipeline: build, sign, distribute, roll back |
| MP (mass production) / ramp-up ([Mass-production ramp-up](../../hardware/tutorial/06-ramp.md)) | Scale capacity and quality up to the planned volume | GA (general availability) + staged rollout ([Ship a release you can roll back](../../software/how-to/release-and-rollback.md)) | If something goes wrong during a software rollout, you can roll back; hardware that has shipped cannot be taken back |
| FAT / SAT (factory / site acceptance test) ([FAT/SAT acceptance checklist](../../hardware/reference/checklists/buyoff.md)) | The deliverable meets targets under the user's conditions | Staging acceptance / UAT (user acceptance testing) | — |
| Stage gate ([How to set up stage gates](../explanation/stage-gates.md)) | Is the evidence enough to enter the next phase? | Stage gate (same page; completed examples: [into alpha](../../software/tutorial/04-gate-and-merge.md), [out of beta](../../software/tutorial/05-alpha-beta.md)) | Software gates are smaller and more frequent |
| [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md) | Can we let go and hand it to daily operations? | [Release readiness checklist](../../software/reference/release-readiness.md) | — |

## Changes and materials

| Hardware | The same thing both sides manage | Software | Difference |
|---|---|---|---|
| ECR / ECN (engineering change request / notice) ([Materials and change management quick reference](../../hardware/reference/materials-and-changes.md)) | How a change is proposed, reviewed and made effective ([Manage a change](../how-to/change-control.md), with [hardware and software examples](templates/change-request.md#example)) | Issue / RFC (request for comments) + PR (pull request) review ([PR review checklist](../../software/reference/pr-review-checklist.md)) | — |
| ECN question 1 of 4: effective point | The point from which the new version is used | Version number or feature flag | A feature flag can take effect for a share of users |
| ECN question 2 of 4: old stock | What to do with what is already out there or in stock | Compatibility with old versions and old data; data migration ([split it into several releases](../../software/how-to/release-and-rollback.md#3)) | Data migration often cannot be undone; hold it to hardware standards |
| ECN question 3 of 4: document sync | Are related documents updated together? | Docs and `CHANGELOG` updated together ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md), in Chinese) | — |
| ECN question 4 of 4: traceability | When something goes wrong, can you trace which version it was? | Commit ID and build number (recorded when you [freeze the release candidate](../../software/how-to/release-and-rollback.md#1)) | — |
| BOM (bill of materials) / AVL (approved vendor list) ([Materials and change management quick reference](../../hardware/reference/materials-and-changes.md)) | What is used, and what is allowed | Dependency manifest / approved dependencies ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/requirements.txt)); for how to manage them, see [Control dependencies](../../software/how-to/agent-permissions.md#4) | — |
| Component EOL (end of life) | The supplier no longer supports it | Dependency no longer maintained | Real example: the site generator this handbook uses, Material for MkDocs, is no longer maintained after 2027-05-05 (date from a [copy of the 9.8.0 release notes](https://newreleases.io/project/pypi/mkdocs-material/release/9.8.0); the text inside the 9.8.3 package gives the same date; background in the [official announcement](https://github.com/squidfunk/mkdocs-material/issues/8523)). The [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) (in Chinese) already plans a review of whether to migrate |
| Long-lead parts ([Build a project schedule](../how-to/build-schedule.md)) | Not in your hands, takes a long time, must be locked in early | External reviews and external dependencies: app store review, signing certificates, third-party APIs (section 8 of the [product definition template](../../software/reference/product-definition-template.md)) | — |

## Issues and quality

| Hardware | The same thing both sides manage | Software | Difference |
|---|---|---|---|
| MIL (master issue list) ([Run a MIL meeting and drive issues to closure](../how-to/run-mil.md), [template](templates/mil.md)) | All issues in one table; one owner per issue until it is closed | Issue board (for how its levels map to A, B and C, see [this table](../how-to/run-mil.md#software-severity)) | The same closure criteria: the permanent action is in place, it is verified, and it is standardized (in software, that means written into tests, CI (continuous integration) checks or the runbook) |
| Mass-production risk report ([Write a mass-production risk report](../how-to/mass-production-risk-report.md), [template](templates/risk-report.md)) | Which risks remain, and who agrees to move on with them | "Open issues and risk acceptance" in the [release readiness checklist](../../software/reference/release-readiness.md) | If you can roll back quickly, you can score the impact a little lower; if you cannot, score it by hardware standards |
| FACA (failure analysis and corrective action) / 8D (Eight Disciplines) ([Write a FACA report](../how-to/write-faca.md)) | When something goes wrong, how to find the root cause and stop it from coming back | Incident postmortem, blameless ([Handle a production incident](../../software/how-to/handle-incident.md), with a completed 5-line postmortem) | The "cause" line of the 5 must also say why it happened and why nothing caught it |
| SOP (standard operating procedure) ([Write an SOP (work instruction)](../../hardware/how-to/write-sop.md)) | Write down "how to do it", instead of relying on memory | Runbook and `AGENTS.md` ([template](../../software/reference/agents-md-template.md)) | `AGENTS.md` is an SOP written for AI agents; see [How people and AI agents split the work](../explanation/humans-and-agents.md) |
| Mistake-proofing / in-line inspection ([SMT and test stations quick reference](../../hardware/reference/smt-inspection.md)) | Do not let defects flow to the next station | CI quality gate ([Use CI as a quality gate](../../software/how-to/ci-as-quality-gate.md)) | — |
| Line abnormality ([Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md)) | When something goes wrong, stop the damage first, then find the cause | Production incident handling: roll back first to stop the damage, then find the cause ([Handle a production incident](../../software/how-to/handle-incident.md)) | In software, "stopping the damage" is often just a rollback |
| Acceptance checklist ([FAT/SAT](../../hardware/reference/checklists/buyoff.md)) | Someone says it is done: how to verify it item by item | [PR review checklist](../../software/reference/pr-review-checklist.md) | In software, every PR goes through it, not only the delivery |

## Capacity and metrics

| Hardware | The same thing both sides measure | Software | Difference |
|---|---|---|---|
| UPH (units per hour) / yield / OEE (overall equipment effectiveness) ([Metrics quick reference](../../hardware/reference/metrics.md)) | Is the delivery system fast, and is it stable? | The five DORA metrics ([Delivery metrics](../../software/reference/delivery-metrics.md)): lead time for changes, deployment frequency, failed deployment recovery time, change failure rate, deployment rework rate | They ask the same kind of question, but the single metrics do not match one to one, and you cannot copy the formulas across: deployment frequency is not UPH, and change failure rate is not 1 − FPY (first pass yield) |
| Bottleneck station / line balancing ([Metrics quick reference](../../hardware/reference/metrics.md)) | The slowest station sets the overall speed | Human review is the bottleneck when AI agents work in parallel ([Why the bottleneck moved from writing code to acceptance](../../software/explanation/review-is-the-bottleneck.md)) | Adding agents without adding review capacity only piles up PRs |
| EAC (estimate at completion) ([Do cost analysis and cost-down](../../hardware/how-to/cost-down.md)) | At the current spending, what will the total be when the work is done? | Spent so far + what the running lines will still spend ([Control the cost of AI agents](../../software/how-to/control-agent-cost.md)) | A round of agent work takes days, so check it every day |
| On-site support ([Overseas site delivery and on-site support](../../hardware/how-to/overseas-site-delivery.md)) | Someone is on call after delivery | On-call ("Support" in the [release readiness checklist](../../software/reference/release-readiness.md)) | — |
| Criteria for leaving the site, and the handover ([Overseas site delivery and on-site support](../../hardware/how-to/overseas-site-delivery.md)) | Whoever takes over can carry on without anything explained verbally | Handoff note ([template and acceptance](../../software/reference/handoff-template.md)) | An agent forgets everything in a new session, so update the note after every step |
| Weekly report ([template](templates/weekly-report.md)) | Tell stakeholders the status on a regular schedule | The same weekly report, with software milestones and metrics (same page) | — |
| Numbers read out at the daily MIL meeting ([Run a MIL meeting](../how-to/run-mil.md)) | The people on the project know what is stuck | Scheduled reports: report only when something is done, stuck, or needs a decision ([template](../../software/how-to/verifiable-progress-report.md)) | Hardware meets every day at a fixed time; software reports only when there is something to say, with a scheduled check as a safety net |

DORA = DevOps Research and Assessment, the research program behind these five metrics.

## Methods

| Hardware | The same method | Software |
|---|---|---|
| [Walk through NPI with the Falcon line](../../hardware/tutorial/index.md) | Use one fictional project to tie the whole process together | [Walk through software delivery with Kestrel](../../software/tutorial/index.md) |
| Set the acceptance criteria at kickoff ([Kickoff and requirements](../../hardware/tutorial/01-kickoff.md)) | Write the acceptance criteria clearly before work starts | [Define the product and acceptance criteria](../../software/tutorial/01-define.md) |
| Design review and DFM (design for manufacturing) ([step 2 of Falcon](../../hardware/tutorial/02-design-review.md)) | Before you spend money on building, look at the current state with evidence | Read-only review ([step 2 of Kestrel](../../software/tutorial/02-cards-and-lines.md)) |
| Many stations in parallel, one owner per station | Work in parallel without getting in each other's way | Only one line of work changes a code area at a time ([Run a swarm](../../software/how-to/run-a-swarm.md)) |
| Permission levels on a machine: operators change material, technicians do changeovers, engineers change parameters and programs ([Line training](../how-to/team-and-training.md)) | Who may touch what, written down in advance | Permissions for each line of work an agent does ([Set permissions for AI agents](../../software/how-to/agent-permissions.md)) |
| Line transfer: if you can run both, build the new line first, and stop the original only after the new one is qualified ([Move a production line](../../hardware/how-to/line-transfer.md)) | When you move, keep the old one for now | Move projects into the monorepo in phases ([Manage several projects in one monorepo](../../software/how-to/monorepo.md)) |
| Close-out: handover, plan vs actual, lessons learned ([Close-out and review](../../hardware/tutorial/07-closeout.md)) | What you learned goes where the next project will use it | [Project review](../../software/tutorial/07-retro.md): rules go into `AGENTS.md`, and what can be written as a check goes into CI |
