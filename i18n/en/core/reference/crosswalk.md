---
source: core/reference/crosswalk.md
source_sha: 9f94a5f5d3d0
---

# Hardware ↔ software crosswalk

This table puts the hardware NPI (New Product Introduction) line and the software delivery line side by side. It lines them up **by "what is being validated"**, not by whether the names look alike. The names in the left and right columns differ, but the PM (project manager) has to answer the same question.

## How to read it

- **Read the middle column first.** It states the question both sides have to answer. If you know one side well, that sentence tells you what the other side should do.
- **A match is not an equals sign.** The biggest difference: in software, many things can be rolled back; in hardware, most cannot. The "Difference" column is there for exactly this.
- **Links go only to pages that exist.** A cell with no link means that line has not covered it yet. Contributions are welcome.
- Numbers and examples are for illustration only. Your project's contract and data come first.

## Phases

| Hardware | The same thing both sides validate | Software | Difference |
|---|---|---|---|
| Proto (prototype) ([NPI phases](../../hardware/explanation/npi-phases.md)) | Can this idea be built at all? | Prototype / technical spike | A software spike often takes only a few days, so you can build several and compare |
| EVT (Engineering Verification Test) | Does the design meet the functional requirements? | alpha, internal testing ([Kestrel step 1](https://coo1white.github.io/npi-pm-handbook/software/tutorial/01-define/), in Chinese) | — |
| DVT (Design Verification Test) | Does it meet the full specification and reliability? | beta, testing with external users | In software, "reliability" = crash rate, performance, compatibility |
| PVT (Production Validation Test) | Can the **delivery system** produce reliably? | RC (release candidate) + release pipeline | Hardware validates the factory; software validates the pipeline: build, sign, distribute, roll back |
| MP (mass production) / ramp-up ([Mass-production ramp-up](../../hardware/tutorial/06-ramp.md)) | Scale capacity and quality up to the planned volume | GA (general availability) + staged rollout | If something goes wrong during a software rollout, you can roll back; hardware that has shipped cannot be taken back |
| FAT / SAT (factory / site acceptance test) ([Acceptance checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/buyoff/), in Chinese) | The deliverable meets targets under the user's conditions | Staging acceptance / UAT (user acceptance testing) | — |
| Stage gate ([How to set up stage gates](../explanation/stage-gates.md)) | Is the evidence enough to enter the next phase? | Stage gate (same page) | Software gates are smaller and more frequent |
| [MP readiness checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/mp-readiness/) (in Chinese) | Can we let go and hand it to daily operations? | [Release readiness checklist](https://coo1white.github.io/npi-pm-handbook/software/reference/release-readiness/) (in Chinese) | — |

## Changes and materials

| Hardware | The same thing both sides manage | Software | Difference |
|---|---|---|---|
| ECR / ECN (engineering change request / notice) ([Materials and changes](https://coo1white.github.io/npi-pm-handbook/hardware/reference/materials-and-changes/), in Chinese) | How a change is proposed, reviewed and made effective | Issue / RFC (request for comments) + PR (pull request) review | — |
| ECN question 1: effective point | From where the new version is used | Version number or feature flag | A feature flag can take effect for a share of users |
| ECN question 2: old stock | What to do with the old things | Compatibility with old versions and old data; data migration | Data migration often cannot be undone; treat it at hardware standards |
| ECN question 3: document sync | Are related documents updated together? | Docs and `CHANGELOG` updated together ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md)) | — |
| ECN question 4: traceability | When something goes wrong, can you find which version it was? | Commits and build numbers are traceable | — |
| BOM (bill of materials) / AVL (approved vendor list) | What is used, and what is allowed | Dependency list / approved dependencies ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/requirements.txt)) | — |
| Component EOL (end of life) | The supplier no longer supports it | Dependency no longer maintained | Real example: the site generator this handbook uses, Material for MkDocs, stops critical maintenance on 2027-05-05. The [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) has already scheduled an assessment of a migration |
| Long-lead parts | Not in your hands, takes a long time, must be locked in early | External reviews and external dependencies: app store review, signing certificates, third-party APIs | — |

## Issues and quality

| Hardware | The same thing both sides manage | Software | Difference |
|---|---|---|---|
| MIL (master issue list) ([Run a MIL meeting](../how-to/run-mil.md), [template](templates/mil.md)) | All issues in one table; one owner per issue until it is closed | Issue board | The same closing standard: a permanent action, in place, verified |
| FACA (failure analysis and corrective action) / 8D (Eight Disciplines) ([Write a FACA report](../how-to/write-faca.md)) | When something goes wrong, how to find the root cause and stop it from coming back | Incident postmortem, blameless ([a 5-line postmortem example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md)) | — |
| SOP (standard operating procedure) ([Write an SOP](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/write-sop/), in Chinese) | Write down "how to do it", instead of relying on memory | Runbook and `AGENTS.md` | `AGENTS.md` is an SOP written for AI agents; see [How people and AI agents split the work](../explanation/humans-and-agents.md) |
| Mistake-proofing / inline inspection | Do not let defects flow to the next station | CI (continuous integration) quality gate ([Use CI as a quality gate](https://coo1white.github.io/npi-pm-handbook/software/how-to/ci-as-quality-gate/), in Chinese) | — |
| Line abnormality ([Handle a line abnormality](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/handle-line-abnormality/), in Chinese) | When something goes wrong, stop the damage first, then find the cause | Production incident handling: roll back first to stop the damage, then find the cause | In software, "stopping the damage" is often just a rollback |

## Capacity and metrics

| Hardware | The same thing both sides measure | Software | Difference |
|---|---|---|---|
| UPH (units per hour) / yield / OEE (overall equipment effectiveness) ([Metrics](https://coo1white.github.io/npi-pm-handbook/hardware/reference/metrics/), in Chinese) | Speed and stability of the delivery system | The four DORA metrics: deployment frequency, lead time for changes, change failure rate, time to restore service | — |
| Bottleneck station / line balancing | The slowest station sets the overall speed | Human review is the bottleneck when AI agents work in parallel ([Why the bottleneck is acceptance](https://coo1white.github.io/npi-pm-handbook/software/explanation/review-is-the-bottleneck/), in Chinese) | Adding agents without adding review capacity only piles up PRs |
| On-site support | Someone is on call after delivery | On-call | — |
| Weekly report ([template](templates/weekly-report.md)) | Tell stakeholders the status on a regular schedule | Scheduled reports: report only when something is done, blocked, or needs a decision ([Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/), in Chinese) | Every number has a source and a time |

DORA = DevOps Research and Assessment, the research group behind these four metrics.

## Methods

| Hardware | The same method | Software |
|---|---|---|
| [Walk through NPI with the Falcon line](../../hardware/tutorial/index.md) | Use one fictional project to tie the whole process together | [Walk through software delivery with Kestrel](https://coo1white.github.io/npi-pm-handbook/software/tutorial/) (in Chinese) |
| Set the acceptance criteria at kickoff ([Kickoff and requirements](../../hardware/tutorial/01-kickoff.md)) | Write the acceptance criteria clearly before work starts | [Define the product and acceptance criteria](https://coo1white.github.io/npi-pm-handbook/software/tutorial/01-define/) (in Chinese) |
| Many stations in parallel, one owner per station | Work in parallel without getting in each other's way | Only one line of work changes a code area at a time ([Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/), in Chinese) |
