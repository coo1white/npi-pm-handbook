# NPI Project Manager Handbook for 3C Automation Lines

[中文](README.md) · **English**

An open, free handbook for **NPI project managers** on consumer-electronics (3C) automation lines: how to plan a schedule, run MIL meetings, write FA/CA reports, report to customers in English, run DFM reviews, take cost out and write SOPs, from new-product introduction to stable mass production.

**Website:** <https://coo1white.github.io/npi-pm-handbook/> (searchable, mobile-friendly). An English overview of the site is at <https://coo1white.github.io/npi-pm-handbook/en/>.

The content is written in Chinese, with English terms given on first use and a dedicated workplace-English section.

## Who it is for

- Project managers and project engineers at equipment makers and automation integrators who want a structured pass over the whole NPI flow
- Process, equipment or quality engineers moving into project management
- Anyone preparing for a 3C automation or manufacturing PM interview: 93 scenario questions and about 90 flashcards, with in-browser quiz and spaced repetition

## What is inside

Organized with [Diátaxis](https://diataxis.fr/), plus cases and practice:

| Section | Purpose |
|---|---|
| **Tutorial** | A fictional "Falcon line" project taken from kickoff to mass production in 7 steps |
| **How-to guides** | One task each: write an FACA, run a MIL meeting, build a schedule, chair an English customer meeting… |
| **Reference** | Templates, checklists, metric formulas, Chinese–English glossary, English phrases |
| **Explanation** | NPI phases, closed-loop issue management, root-cause thinking, cost structure |
| **Cases** | Anonymized real situations: situation → judgement → action → retrospective |
| **Workplace English** | Scenario-based phrases with common mistakes and exercises |
| **Practice** | Online question bank and flashcards with FSRS spaced repetition, mistake log and mastery radar; no account needed |

## How the project is run

1. **Requirements:** every chapter maps to a capability requirement taken from a typical PM job description ([`project/requirements.md`](project/requirements.md)).
2. **Decisions:** structural changes are logged one line each in [`project/decisions.md`](project/decisions.md).
3. **Checks:** CI runs on every pull request: anonymization audit (no real customer, contract-manufacturer or project names), flashcard and question-bank validation, and a strict site build.
4. **Release:** merging to `main` publishes the site; each release gets a line in [`CHANGELOG.md`](CHANGELOG.md).

## Local preview

```bash
pip install -r requirements.txt
mkdocs serve              # http://127.0.0.1:8000
python scripts/audit.py   # anonymization audit
mkdocs build --strict     # same strict build as CI
```

## Contributing

Issues and pull requests are welcome in English or Chinese. See [CONTRIBUTING.md](CONTRIBUTING.md). Maintained by [@coo1white](https://github.com/coo1white).

## License

Text and flashcards: [CC BY-SA 4.0](LICENSE). Scripts and configuration (`scripts/`, `.github/`, `mkdocs.yml`): MIT, see [scripts/LICENSE](scripts/LICENSE).
