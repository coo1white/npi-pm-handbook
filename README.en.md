# Loopbook

[中文](README.md) · **English**

Loopbook (formerly the NPI PM Handbook) is an open, free handbook for **project managers**: a shared PM core, a hardware NPI line and a software delivery line. The hardware line is for NPI project managers on consumer-electronics (3C) automation lines: how to plan a schedule, run MIL meetings, write FA/CA reports, report to customers in English, run DFM reviews, take cost out and write SOPs, from new-product introduction to stable mass production.

**Website:** <https://yokoten.app/> (Chinese, searchable, mobile-friendly). English site: <https://yokoten.app/en/>.

Chinese is the source of truth. The core, the hardware line and the software line are translated; the glossary, workplace English, the quiz and flashcards, and the AI server page are in Chinese only.

## Who it is for

- Project managers and project engineers at equipment makers and automation integrators who want a structured pass over the whole NPI flow
- People who ship software with AI coding agents and have to manage task breakdown, acceptance and releases
- Process, equipment or quality engineers moving into project management
- Anyone preparing for a 3C automation or manufacturing PM interview: scenario questions with interviewer follow-ups, and flashcards, with in-browser quiz and spaced repetition

## What is inside

Three parts: the **shared core** `docs/core/` (methods that hold in any industry), the **hardware NPI line** `docs/hardware/` and the **software delivery line** `docs/software/`. Each part is organized with [Diátaxis](https://diataxis.fr/), and the two lines add cases; the core has how-to guides, reference and explanation only. Workplace English and practice are separate sections:

| Section | Purpose |
|---|---|
| **Tutorial** | Each line follows one fictional project in 7 steps: the "Falcon line" from kickoff to mass production and close-out, and "Kestrel" from product definition to retrospective |
| **How-to guides** | One task each: write an FACA, run a MIL meeting, build a schedule, chair an English customer meeting, write a task card for an AI agent… |
| **Reference** | Templates, checklists, metric formulas, Chinese–English glossary, English phrases |
| **Explanation** | NPI phases, closed-loop issue management, root-cause thinking, cost structure |
| **Cases** | Anonymized real situations: situation → judgement → action → retrospective |
| **Workplace English** | Scenario-based phrases (supplier delay, explaining a yield drop, answering a customer concern…) with common mistakes and exercises |
| **Practice** | Online question bank and flashcards with FSRS spaced repetition, mistake log and mastery radar; no account needed |

## How the project is run

1. **Requirements:** every chapter maps to a capability requirement in [`project/requirements.md`](project/requirements.md): the hardware line from typical PM job descriptions, the software line from the maintainer's practice of building software with AI agents.
2. **Decisions:** structural changes are logged one line each in [`project/decisions.md`](project/decisions.md).
3. **Checks:** CI runs on every pull request: anonymization audit (no real customer, contract-manufacturer or project names), flashcard and question-bank validation, link and translation checks, a strict build of both sites, checks on the built pages, and tests.
4. **Release:** merging to `main` publishes the site; each release gets a line in [`CHANGELOG.md`](CHANGELOG.md).

## Local preview

```bash
pip install -r requirements.txt
mkdocs serve              # http://127.0.0.1:8000
python scripts/audit.py   # anonymization audit
mkdocs build --strict     # same strict build as CI
mkdocs build --strict -f mkdocs.en.yml   # English site; build it after the Chinese one
```

The full list of checks to run before a pull request is in [CONTRIBUTING.md](CONTRIBUTING.md) (in Chinese).

## Contributing

Issues and pull requests are welcome in English or Chinese. See [CONTRIBUTING.md](CONTRIBUTING.md). Maintained by [@coo1white](https://github.com/coo1white).

## License

Text and flashcards: [CC BY-SA 4.0](LICENSE). Scripts and configuration (`scripts/`, `.github/`, `mkdocs.yml`): MIT, see [scripts/LICENSE](scripts/LICENSE).
