---
source: about.md
source_sha: 7b0aabe256a9
description: "Where this handbook comes from: 13 requirements from a typical 3C equipment PM job description and the pages that cover them, plus anonymization rules."
---

# About this project

## Where the requirements come from

The table of contents of this handbook is not guesswork. It starts from a typical job description (JD) for a "PM, 3C equipment" role (project manager, consumer electronics equipment) at a 3C automation equipment maker. We split the JD into 13 capability requirements (R1–R13), and each one must be covered by at least one page. In addition, R18 (line transfer and overseas site delivery) comes from a JD for an overseas assignment, and S1–S10 on the software line come from the maintainer's own practice of building software with AI agents. The table below lists only the JD requirements. The full traceability table is in the repository: [`project/requirements.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/requirements.md) (in Chinese).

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

## Creator and maintainer

I'm Nick, the creator and maintainer of this handbook, and a manufacturing-side project manager in consumer electronics. I have worked on PCBA/SMT and FATP, spent a year on site at a factory in Vietnam, and can push a project to mass production even when the documentation is incomplete.

The methods in this handbook come from the different parts of a project I have worked on:

- **Test:** at a contract manufacturer (CM), ran test projects: assigning test configurations, scheduling prototype units and reporting yield
- **DFM and NPI:** at a CM, worked as a DFM engineer and chaired review meetings, getting engineering and quality to settle on a plan; rebuilt the process flow when the customer's documentation was incomplete; compiled the in-plant PPAP documents
- **Customer projects:** at a CM, handled PCBA customer projects and took part in a cross-functional team, coordinating engineering, production, quality and the warehouse
- **The factory floor:** at a CM, owned the SMT/PCBA stage, compiled defect data and followed process improvements on the line until they were closed
- **Equipment delivery:** as the equipment supplier's project manager stationed in the customer's factory, took over with no handover, worked out the state of the equipment and the site, pushed delivery forward, and represented the supplier in the customer's English meetings

So the handbook does not speak for one department: for the same task, it tries to show how test, engineering, quality, the customer and the equipment maker each see it.

Why I made it: I want to share the real problems I ran into and how they were solved, so that more newcomers choose traditional manufacturing and take fewer wrong turns.

The problems and solutions come from real work. To protect every company and customer, the cases, people and numbers in the handbook are fictional or rewritten. The handbook was put together with help from AI. Questions or ideas are welcome as an issue on [GitHub](https://github.com/coo1white). For an overview of the English site, see the [home page](index.md).

## Contributing

If you find a mistake, want to add a topic or have a case to share, you are welcome to open an issue or a PR (pull request) on [GitHub](https://github.com/coo1white/npi-pm-handbook). The process is in [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md).

The content is licensed under CC BY-SA 4.0: you may republish and adapt it, as long as you credit the source and share it under the same license.
