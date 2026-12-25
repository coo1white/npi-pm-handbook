# Loopbook

[中文](README.md) · **English**

Loopbook (formerly the NPI PM Handbook) is an open, free handbook for **project managers** (PMs). It has three parts:

- **Shared PM core:** stage gates, schedules, issue lists, failure-analysis reports, risk reports, customer meetings, and how people and AI agents split the work.
- **Hardware line:** NPI (new product introduction) on consumer-electronics (3C) automation lines, from kickoff to stable mass production.
- **Software line:** shipping software with AI coding agents, from product definition to general release.

**English site:** <https://yokoten.app/en/> · **Chinese site:** <https://yokoten.app/> (both searchable and mobile-friendly)

The handbook is written in Chinese first, and Chinese is the source of truth. Every page, quiz question and flashcard is also in English. When a Chinese page changes, the English one can be out of date for a short time.

## Who it is for

- Project managers and project engineers at equipment makers and automation integrators who want to go through the whole NPI process in order
- Process, equipment or quality engineers moving into project management
- PMs who run software projects with several AI coding agents working in parallel
- Anyone preparing for a 3C automation or manufacturing PM interview: scenario questions with interviewer follow-ups, and flashcards, with an in-browser quiz and spaced repetition

## What is inside

Organized with [Diátaxis](https://diataxis.fr/), plus cases, workplace English and practice:

| Section | Purpose |
|---|---|
| **Tutorials** | Two fictional projects, 7 steps each: the "Falcon line" (hardware) and "Kestrel" (software) |
| **How-to guides** | One task each: write a FACA (failure analysis and corrective action) report, run a MIL (master issue list) meeting, build a schedule, control a change, run a buyoff test, decide how many spare parts to stock, respond to a supplier price increase, prepare a repository for AI agents, write a task card, control what the agents cost… |
| **Reference** | Templates (schedule, kickoff Q&A list, ERS (equipment requirement specification) compliance matrix, buyoff report, trial-run daily report, handoff note…), checklists, a machine safety quick reference, worked quality examples, CI (continuous integration) gate examples, metric formulas, a Chinese–English glossary, English phrases, a hardware–software crosswalk |
| **Explanation** | Why it works this way: stage gates, closing issues, root-cause thinking, cost structure, why review is the bottleneck when agents write the code |
| **Cases** | Anonymized or fictional situations: situation → decision → what we did → result → lessons learned |
| **Workplace English** | Phrases by situation, with common mistakes and exercises, plus 10-minute speaking practice and a word table for talking to customers, for people whose first language is not English |
| **Practice** | Online question bank and flashcards with spaced repetition (FSRS, an algorithm that decides when you see each card again), a mistake log and a mastery radar chart; no account needed. Also a four-week daily practice plan and a guide to job interviews |

## Principles

- **Anonymized:** no real customer, contract-manufacturer or project names.
- **Practical:** concrete steps, with templates and checklists you can use directly.
- **Honest numbers:** case figures are fictional or rewritten, rules of thumb are labeled, and public sources are linked.

## Repository layout

- `docs/`: the Chinese site, which is the source of truth
- `i18n/en/`: the English site, with the same paths as `docs/`
- `overrides/`: page templates (page metadata, 404 page, robots.txt, sitemap)
- `questions/`: the question bank, one YAML file per question
- `docs/practice/decks/`: flashcards (`.tsv`)
- `project/`: requirements, decisions and lessons learned (in Chinese)
- `scripts/`: the checks and the question-bank build
- `tests/`: tests of the check scripts and of the quiz page
- `AGENTS.md`: rules for AI agents that work on this repository (in Chinese)

## How the project is run

1. **Requirements:** every chapter maps to a requirement in [`project/requirements.md`](project/requirements.md). The hardware requirements come from typical PM job descriptions; the software ones come from the maintainer's own practice with AI agents.
2. **Decisions:** structural changes are logged in [`project/decisions.md`](project/decisions.md).
3. **Checks:** CI runs on every pull request: anonymization audit, flashcard format, question bank, internal links, translation status (out-of-date pages only give a reminder), strict builds of the Chinese and English sites, checks on the built pages, and tests of the scripts and the quiz page.
4. **Release:** merging to `main` publishes both sites once the same checks pass; each release gets a line in [`CHANGELOG.md`](CHANGELOG.md).

## Local preview and checks

```bash
pip install -r requirements.txt
mkdocs serve                           # Chinese site, http://127.0.0.1:8000
mkdocs serve -f mkdocs.en.yml          # English site, without the custom styles
```

The checks to run before you open a pull request are in [CONTRIBUTING.en.md](CONTRIBUTING.en.md#run-the-checks).

## Contributing

Issues and pull requests are welcome in English or Chinese. You don't need to read Chinese: see [CONTRIBUTING.en.md](CONTRIBUTING.en.md). Better English wording can go straight into `i18n/en/`. Other content changes go into the Chinese page first, then into the translation. Started and maintained by [@coo1white](https://github.com/coo1white).

## License

Text and flashcards: [CC BY-SA 4.0](LICENSE). Scripts and configuration (`scripts/`, `.github/`, `mkdocs.yml`): MIT, see [scripts/LICENSE](scripts/LICENSE).
