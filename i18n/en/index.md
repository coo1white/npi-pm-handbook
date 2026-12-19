---
source: index.md
source_sha: 8382fc43edb3
---

# Loopbook (English)

An open, free handbook for project managers (PMs) who take a new product from first build to stable delivery. No account, no install.

The handbook is written in Chinese. Chinese is the source of truth. This English site is a translation that is **just starting**: only a few pages are in English so far (listed below). Every other page is in Chinese for now, on the [Chinese site](https://coo1white.github.io/npi-pm-handbook/). A browser translator works on those pages.

## How the handbook is organized

The handbook has one shared PM core and two lines of work.

| Part | What it covers | Status |
|---|---|---|
| **PM core** | Skills that work on any project: issue lists (MIL), schedules, FA/CA (failure analysis / corrective action) reports, risk reports, meetings, templates, glossary | Some pages in English |
| **Hardware line** | NPI (New Product Introduction) for 3C (consumer electronics) automation lines. A fictional project, the "Falcon line", is followed in 7 steps from kickoff to ramp-up and close-out. | Tutorial in English; other pages mostly in Chinese |
| **Software line** | Shipping software with AI coding agents, followed through a fictional project, "Kestrel" | Coming soon |

The two lines use different words for many of the same ideas. The [hardware ↔ software crosswalk](core/reference/crosswalk.md) maps one to the other: for example, DVT ↔ beta, ECN ↔ PR review, MIL ↔ issue board.

## Pages in English so far

| Page | Part |
|---|---|
| [Run a MIL meeting and drive issues to closure](core/how-to/run-mil.md) | PM core |
| [Hardware ↔ software crosswalk](core/reference/crosswalk.md) | PM core |
| [How NPI phases line up with equipment delivery](hardware/explanation/npi-phases.md) | Hardware line |
| [Tutorial: walk through NPI with the Falcon line](hardware/tutorial/index.md) (overview + 7 steps, from kickoff to close-out) | Hardware line |
| [Write a FACA report](core/how-to/write-faca.md) | PM core |
| [Build a project schedule](core/how-to/build-schedule.md) | PM core |
| [Run a customer meeting in English](core/how-to/english-customer-meeting.md) | PM core |
| [Why issues never seem to close](core/explanation/closed-loop.md) | PM core |
| [Root-cause thinking](core/explanation/root-cause-thinking.md) | PM core |
| [Cases](hardware/cases/index.md) (5 real-world situations, from a yield stuck at 92% to a line transfer) | Hardware line |

## Main Chinese sections

These are in Chinese for now:

- [Hardware how-to guides](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/) (in Chinese)
- [Hardware reference: checklists, metrics, standards](https://coo1white.github.io/npi-pm-handbook/hardware/reference/) (in Chinese)
- [Templates: MIL, FACA, weekly report, minutes, risk report](https://coo1white.github.io/npi-pm-handbook/core/reference/templates/) (in Chinese)
- [Chinese–English glossary](https://coo1white.github.io/npi-pm-handbook/core/reference/glossary/) (in Chinese, with English terms)
- [Online quiz and flashcards](https://coo1white.github.io/npi-pm-handbook/quiz/) (in Chinese)

## How it is built

- **Requirements first.** Every page traces back to a stated requirement. Gaps are listed openly.
- **Checks on every change.** Each pull request runs an anonymization check (no real customer, contract-manufacturer or project names), question-bank checks, and a strict site build that fails on any broken link.
- **Honest numbers.** Case figures are fictional or rewritten. Rules of thumb are labelled as rules of thumb.

## Contributing

Issues and pull requests are welcome, in English or Chinese, on [GitHub](https://github.com/coo1white/npi-pm-handbook). If you translate a page, keep the `source` and `source_sha` lines at the top so we can tell when the Chinese page has changed.

## License

Text and flashcards: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Scripts and configuration: MIT.
