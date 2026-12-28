# Yokoten

[中文](README.md) · **English**

Yokoten is an open, free handbook for **project managers** (PMs) in hardware manufacturing. It follows a project from beginning to end, in nine chapters:

- **Five stages:** RFQ and quotation, new product introduction (NPI), production approval, delivery and payment, continuous improvement. A round done well earns the customer's trust, and that brings the next project.
- **Four things that never stop:** stakeholders and communication; scope, schedule and cost; quality and issues; risk, change and decision rights.

It is written one chapter at a time. The menu shows every page: one that isn't ready says "Being revised", and one that doesn't exist yet says "Not written yet".

**English site:** <https://yokoten.app/en/> · **Chinese site:** <https://yokoten.app/zh/> (both searchable and mobile-friendly)

The handbook is written in Chinese first, and Chinese is the source of truth. Almost every page, quiz question and flashcard is also in English. When a Chinese page changes, the English one can be out of date for a short time.

## Who it is for

- Project managers and project engineers at equipment makers and automation integrators who want to go through the whole NPI process in order
- Process, equipment or quality engineers moving into project management
- Anyone preparing for a 3C automation or manufacturing PM interview: scenario questions with interviewer follow-ups, and flashcards, with an in-browser quiz and spaced repetition

## What is inside

The website's menu follows the nine chapters. The folders are sorted another way: `docs/core/` holds methods that also work in other industries, `docs/hardware/` holds hardware manufacturing, and each is organized with [Diátaxis](https://diataxis.fr/). An older part on software delivery, `docs/software/`, is no longer updated: its addresses still work, but it isn't in the menu or the search. By purpose, you will find:

| Section | Purpose |
|---|---|
| **Tutorials** | A fictional project, the "Falcon line", in 7 steps from kickoff to close; and the full set of project files of another fictional project, Heron |
| **How-to guides** | One task each: write a FACA (failure analysis and corrective action) report, run a MIL (master issue list) meeting, build a schedule, control a change, run a buyoff test, decide how many spare parts to stock, respond to a supplier price increase… |
| **Reference** | Templates (schedule, kickoff Q&A list, ERS (equipment requirement specification) compliance matrix, buyoff report, trial-run daily report, handoff note…), checklists, a machine safety quick reference, worked quality examples, metric formulas, a Chinese–English glossary, English phrases |
| **Explanation** | Why it works this way: stage gates, closing issues, root-cause thinking, cost structure |
| **Cases** | Anonymized or fictional situations: situation → decision → what we did → result → lessons learned |
| **Workplace English** | Phrases by situation, with common mistakes and exercises, plus 10-minute speaking practice and a word table for talking to customers, for people whose first language is not English |
| **Practice** | Online question bank and flashcards with spaced repetition (FSRS, an algorithm that decides when you see each card again), a mistake log and your score for each topic; no account needed. Also a four-week daily practice plan and a guide to job interviews |

## Principles

- **Anonymized:** no real customer, contract-manufacturer or project names.
- **Practical:** concrete steps, with templates and checklists you can use directly.
- **Honest numbers:** case figures are fictional or rewritten, rules of thumb are labeled, and public sources are linked.

## Repository layout

- `docs/`: the Chinese site, which is the source of truth
- `i18n/en/`: the English site, with the same paths as `docs/`
- `web/`: the website, built with [Astro](https://astro.build/) from the text above; see [web/README.md](web/README.md) (in Chinese)
- `mkdocs.yml`, `mkdocs.en.yml`, `overrides/`: the navigation and the old addresses, which the website also reads; and the setup of the previous site (MkDocs), kept as the way back
- `questions/`: the question bank, one YAML file per question
- `docs/practice/decks/`: flashcards (`.tsv`)
- `project/`: requirements, decisions and lessons learned (in Chinese)
- `scripts/`: the checks and the question-bank build
- `tests/`: tests of the check scripts, of the quiz page and of the site in three real browsers
- `AGENTS.md`: rules for AI agents that work on this repository (in Chinese)

## How the project is run

1. **Requirements:** every chapter maps to a requirement in [`project/requirements.md`](project/requirements.md). Most of the hardware ones come from typical PM job descriptions.
2. **Decisions:** structural changes are logged in [`project/decisions.md`](project/decisions.md).
3. **Checks:** CI (continuous integration) runs on every pull request: anonymization audit, flashcard format, question bank, internal links, translation status (out-of-date pages only give a reminder), builds of the website and of the previous one, checks on the built pages, tests of the scripts and the quiz page, and a run of the website in three real browsers.
4. **Release:** merging to `main` publishes the website once the same checks pass, three real browsers included; each release gets a line in [`CHANGELOG.md`](CHANGELOG.md).

## Local preview and checks

You need Node 22.23.4 or later and Python 3.12 or later.

```bash
pip install -r requirements.txt
cd web && npm ci
npm run dev                            # developer mode: opens http://localhost:4321/, reloads as you edit
npm run build && npm run check         # what CI runs
```

The checks to run before you open a pull request are in [CONTRIBUTING.en.md](CONTRIBUTING.en.md#run-the-checks).

## Contributing

Issues and pull requests are welcome in English or Chinese. You don't need to read Chinese: see [CONTRIBUTING.en.md](CONTRIBUTING.en.md). Better English wording can go straight into `i18n/en/`. Other content changes go into the Chinese page first, then into the translation. Started and maintained by [@coo1white](https://github.com/coo1white).

## License

Text and flashcards: [CC BY-SA 4.0](LICENSE). Scripts and configuration (`scripts/`, `web/`, `.github/`, `mkdocs.yml`): MIT, see [scripts/LICENSE](scripts/LICENSE). Third-party parts of the website keep their own licenses, listed in [web/README.md](web/README.md#用了别人的什么).
