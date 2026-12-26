---
source: about.md
source_sha: 3e25e171e25b
description: "Where this handbook comes from: 13 requirements from a typical 3C equipment PM job description and the pages that cover them, plus anonymization rules."
---

# About this project

The name comes from yokoten (横展, from the Japanese 横展開 yokotenkai), a lean manufacturing practice [used widely at Toyota](https://www.lean.org/the-lean-post/articles/yokoten-capturing-and-sharing-best-practices/): what one place has learned is spread to other places, which learn from it and adapt it instead of copying it blindly.

## Where the requirements come from

The table of contents of this handbook is not guesswork. It starts from a typical job description (JD) for a "PM, 3C equipment" role (project manager, consumer electronics equipment) at a 3C automation equipment maker. We split the JD into 13 capability requirements (R1–R13), and each one must be covered by at least one page. In addition, R18 (line transfer and overseas site delivery) comes from a JD for an overseas assignment, R19 (delivery and payment) comes from the nine-chapter plan set by the maintainer, and S1–S10 on the software line come from the maintainer's own practice of building software with AI agents. The table below lists only the JD requirements. The full traceability table is in the repository: [`project/requirements.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/requirements.md) (in Chinese).

| Requirement in the JD | Where to look |
|---|---|
| The full NPI (New Product Introduction) process for automation lines, from introduction to mass production | [Tutorial](hardware/tutorial/index.md) |
| Schedules, milestone control, project reports | [Build a project schedule](core/how-to/build-schedule.md), [Weekly report](core/reference/templates/weekly-report.md) |
| Customer meetings and concept presentations in English | [Run a customer meeting in English](core/how-to/english-customer-meeting.md), [English phrases for customer communication](core/reference/english-phrases.md) |
| Solving difficult MIL (master issue list) issues | [Run a MIL meeting and drive issues to closure](core/how-to/run-mil.md) |
| FACA (failure analysis and corrective action) reports | [Write a FACA report](core/how-to/write-faca.md) |
| Cost analysis and optimization | [Do cost analysis and cost-down](hardware/how-to/cost-down.md) |
| DFM/DFA (design for manufacturing / design for assembly) analysis | [Do a DFM/DFA review](hardware/how-to/dfm-dfa-review.md) |
| SOPs (standard operating procedures), mass-production risk reports | [Write an SOP (work instruction)](hardware/how-to/write-sop.md), [Write a mass-production risk report](core/how-to/mass-production-risk-report.md) |
| Handling abnormalities on site, production line control | [Handle an abnormality on the line](hardware/how-to/handle-line-abnormality.md) |
| Training people, running a small team | [Line training and running a small team](core/how-to/team-and-training.md) |
| Line transfer and overseas site delivery (from a JD for an overseas assignment) | [Move a production line to an overseas factory](hardware/how-to/line-transfer.md), [Overseas site delivery and on-site support](hardware/how-to/overseas-site-delivery.md) |

## Anonymization rules

The handbook never shows real names of customers or contract manufacturers (CMs), project code names, or screenshots of internal systems. Customers are written as "Customer A" or "Customer N", contract manufacturers as "CM F", and equipment makers as "Equipment maker T". All numbers in the cases are rewritten or fictional. CI (continuous integration) runs an anonymization audit script. A change that contains a word on its public list cannot be merged. The script cannot find words that are not on its lists or text inside images, so a person has to check those.

## Maintainer

Started and maintained by [@coo1white](https://github.com/coo1white), a project manager who runs NPI and line-transfer projects on 3C automation lines. For an overview of the English site, see the [home page](index.md).

## Contributing

If you find a mistake, want to add a topic or have a case to share, you are welcome to open an issue or a PR (pull request) on [GitHub](https://github.com/coo1white/npi-pm-handbook). The process is in [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md).

The content is licensed under CC BY-SA 4.0: you may republish and adapt it, as long as you credit the source and share it under the same license.
