---
search:
  exclude: true   # 这个网址发布后是英文站首页，搜到会点进内容不同的页
---

# English overview

**Reading in English? Go to the [English site](https://yokoten.app/en/).** Almost every page of the handbook is there in English. This page is a short summary of what the handbook contains.

Yokoten is an open, free handbook for project managers (PMs). It has a shared PM core and two lines of work: NPI (new product introduction) on consumer-electronics (3C) automation lines, and software delivery with AI coding agents. The handbook is written in Chinese first, and Chinese is the source of truth.

## What it covers

| Part | What you get | Where |
|---|---|---|
| Shared core | Skills both lines need: stage gates, schedules, MIL (master issue list) meetings, FACA (failure analysis and corrective action) reports, risk reports, customer meetings in English, leading a small team, and how people and AI agents split the work. Includes templates and a hardware–software crosswalk | [Shared core](https://yokoten.app/en/core/) |
| Hardware line | A fictional project, the "Falcon line", in {{ count.hardware_steps }} steps from kickoff to close-out. Also DFM/DFA (design for manufacturing / assembly) reviews, cost-down, line abnormalities, SOPs (standard operating procedures), spare parts, line transfer, overseas site delivery, templates, checklists, machine safety, metrics and anonymized cases | [Hardware NPI](https://yokoten.app/en/hardware/) |
| Software line (no longer updated) | A fictional project, "Kestrel", in {{ count.software_steps }} steps from product definition to review. Also preparing the repository, task cards for AI agents, running a swarm (several agents in parallel), CI (continuous integration) as a quality gate, release and rollback, incidents, agent costs, templates, checklists and cases | [Software delivery](https://yokoten.app/en/software/) |
| Workplace English | Phrases by situation: project meetings, reporting a delay, follow-up emails, line stops, customer calls about a yield drop, escalations and more, with common mistakes and exercises. Written for people whose first language is not English | [Workplace English](https://yokoten.app/en/english/) |
| Practice | {{ count.questions }} scenario questions with interviewer follow-ups and {{ count.cards }} flashcards. Almost all of them are in English. Also a four-week daily practice plan and a guide to job interviews. The quiz and spaced repetition (FSRS) run in the browser: no account, no install | [Online quiz](https://yokoten.app/en/quiz/) |

## How it is built

- **Requirements first.** The hardware requirements come from typical PM job descriptions in 3C automation. The software requirements come from the maintainer's own practice with AI agents. [`project/requirements.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/requirements.md) maps each requirement to its pages and lists what is planned next.
- **Checks on every change.** Each pull request runs an anonymization audit (no real customer, contract-manufacturer or project names), flashcard, question-bank and link checks, a translation check (out-of-date pages only give a reminder), and strict builds of the Chinese and English sites.
- **Decisions on record.** Structural choices are logged in [`project/decisions.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md).
- **Honest numbers.** Case figures are fictional or rewritten; rules of thumb are labeled; public sources are linked.

## Who maintains it

Started and maintained by [@coo1white](https://github.com/coo1white), a project manager for NPI and line-transfer projects on 3C automation lines. Issues and pull requests are welcome on [GitHub](https://github.com/coo1white/npi-pm-handbook), in English or Chinese.

## License

Text and flashcards: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Scripts and configuration: MIT.
