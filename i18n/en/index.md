---
source: index.md
source_sha: 8382fc43edb3
---

# Loopbook (English)

An open, free handbook for project managers (PMs) who take a new product from first build to stable delivery. No account, no install.

The handbook is written in Chinese. Chinese is the source of truth. This English site is a full translation of the core, the hardware line and the software line. A few parts are still Chinese only (listed below), on the [Chinese site](https://coo1white.github.io/npi-pm-handbook/). A browser translator works on those pages.

## How the handbook is organized

The handbook has one shared PM core and two lines of work.

| Part | What it covers | Start here |
|---|---|---|
| **PM core** | Skills that work on any project: stage gates, issue lists (MIL), schedules, FA/CA (failure analysis / corrective action) reports, risk reports, meetings, templates, and how people and AI agents split the work | [Shared core](core/index.md) |
| **Hardware line** | NPI (New Product Introduction) for 3C (consumer electronics) automation lines. A fictional project, the "Falcon line", is followed in 7 steps from kickoff to ramp-up and close-out. | [Hardware NPI](hardware/index.md) |
| **Software line** | Shipping software with AI coding agents, followed through a fictional project, "Kestrel", in 7 steps from definition to retrospective | [Software delivery](software/index.md) |

The two lines use different words for many of the same ideas. The [hardware ↔ software crosswalk](core/reference/crosswalk.md) maps one to the other: for example, DVT ↔ beta, ECN ↔ PR review, MIL ↔ issue board.

## Still in Chinese only

- [Chinese–English glossary](https://coo1white.github.io/npi-pm-handbook/core/reference/glossary/) (already lists the English term for each entry)
- [Workplace English](https://coo1white.github.io/npi-pm-handbook/english/) (written for Chinese speakers learning English)
- [Online quiz and flashcards](https://coo1white.github.io/npi-pm-handbook/quiz/)
- [AI server extension](https://coo1white.github.io/npi-pm-handbook/hardware/extension/ai-server/)

## How it is built

- **Requirements first.** Every page traces back to a stated requirement. Gaps are listed openly.
- **Checks on every change.** Each pull request runs an anonymization check (no real customer, contract-manufacturer or project names), question-bank checks, and a strict site build that fails on any broken link.
- **Honest numbers.** Case figures are fictional or rewritten. Rules of thumb are labelled as rules of thumb.

## Contributing

Issues and pull requests are welcome, in English or Chinese, on [GitHub](https://github.com/coo1white/npi-pm-handbook). If you translate a page, keep the `source` and `source_sha` lines at the top so we can tell when the Chinese page has changed.

## License

Text and flashcards: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Scripts and configuration: MIT.
