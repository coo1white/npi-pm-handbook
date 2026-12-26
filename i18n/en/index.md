---
source: index.md
source_sha: 5b78fa81dcd4
---

# Yokoten (English)

Yokoten is an open, free handbook for project managers (PMs) who take a new product from kickoff to stable delivery: step-by-step guides, templates, cases and workplace English. No account, no install.

It is written mainly for:

- PMs at companies that build or integrate automation equipment for consumer electronics
- PMs who ship software with AI coding agents

## Where to start

The handbook has one shared PM core, two lines of work (hardware and software), and a section on workplace English. You don't have to read from the beginning:

- **You have a task to do now**: pick the matching row in the table.
- **You want to learn a whole process in order**: follow a fictional project from start to finish, [the Falcon line](hardware/tutorial/index.md) (hardware) or [Kestrel](software/tutorial/index.md) (software).

| Part | What it covers | Start here |
|---|---|---|
| **PM core** | Skills that work on any project: stage gates, issue lists (MIL, master issue list), schedules, FACA (failure analysis and corrective action) reports, risk reports, meetings, templates, and how people and AI agents split the work | [Shared core](core/index.md) |
| **Hardware line** | NPI (New Product Introduction) for 3C (consumer electronics) automation lines. A fictional project, the "Falcon line", is followed in {{ count.hardware_steps }} steps from kickoff to ramp-up and close-out. | [Hardware NPI](hardware/index.md) |
| **Software line** | Shipping software with AI coding agents, followed through a fictional project, "Kestrel", in {{ count.software_steps }} steps from product definition to project review | [Software delivery](software/index.md) |
| **Cases** | Anonymized or fictional situations: what happened, how the PM judged it, what was done, the result, and the lessons learned | [Hardware cases](hardware/cases/index.md), [Software cases](software/cases/index.md) |
| **Workplace English** | Phrases by situation: project meetings, reporting a delay, follow-up emails, line stops, customer calls about a yield drop, escalations and more, with common mistakes and exercises. For people whose first language is not English | [Workplace English](english/index.md) |

The two lines use different words for many of the same ideas. The [hardware ↔ software crosswalk](core/reference/crosswalk.md) maps one to the other: for example, DVT (Design Verification Test) ↔ beta, ECN (engineering change notice) ↔ PR (pull request) review, MIL ↔ issue board.

To test yourself, use the [online quiz and review](quiz/index.md): scenario questions and flashcards that run in the browser. The same questions and cards are also available as [Anki decks](practice/index.md#decks). There is also a [four-week daily practice plan](practice/daily-plan.md) and a guide to [job interviews](practice/interview.md).

To look up a term or an abbreviation, use the [Chinese–English glossary](core/reference/glossary.md). To see how the topics were chosen, read [About this project](about.md).

## Chinese and English

The handbook is written in Chinese first, and Chinese is the source of truth. Almost every page, quiz question and flashcard is also in English. When a Chinese page changes, the English one can be out of date for a short time. If the two disagree, go by the [Chinese site](https://yokoten.app/).

## How it is built

- **Requirements first.** Every page traces back to a stated requirement. Gaps are listed openly.
- **Checks on every change.** Each pull request runs an anonymization audit (no real customer, contract-manufacturer or project names), flashcard, question-bank and link checks, a translation check (it only gives a reminder when a page is out of date), and strict builds of both the Chinese and English sites that fail on any broken link.
- **Honest numbers.** Case figures are fictional or rewritten. Rules of thumb are labeled as rules of thumb.

## Contributing

Issues and pull requests are welcome, in English or Chinese, on [GitHub](https://github.com/coo1white/npi-pm-handbook). You don't need to read Chinese: see the [contributing guide](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md). If you translate a page, keep the `source` and `source_sha` lines at the top so we can tell when the Chinese page has changed.

## License

Text and flashcards: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Scripts and configuration: MIT.
