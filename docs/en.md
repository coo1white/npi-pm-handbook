---
search:
  exclude: true   # 这个网址发布后是英文站首页，搜到会点进内容不同的页
---

# English overview

**An open handbook for NPI project managers on consumer-electronics (3C) automation lines: from new-product introduction to stable mass production.**

The handbook is written in Chinese, with English terms alongside the Chinese on first use. This page explains in English what is inside, so you can find your way around (or point a browser translator at any page).

## What it covers

The scope comes from a typical job description for a "PM, 3C automation equipment" role. Each requirement in that JD became a capability requirement (R1 to R13), and every requirement is covered by at least one page. The traceability table is in [`project/requirements.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/requirements.md).

| Area | What you get | Where |
|---|---|---|
| NPI end to end | A fictional project, the "Falcon line", followed in 7 steps: kickoff, design review and DFM, build and FAT, on-site installation and SAT, trial runs, ramp-up, close-out | [Tutorial](hardware/tutorial/index.md) |
| Getting one job done | Build a schedule, run a MIL (master issue list) meeting, write an FA/CA report, chair an English customer meeting, run a DFM/DFA review, cost-down, handle a line abnormality, write an SOP, write a mass-production risk report, train operators and lead a small team, transfer a line to an overseas factory, deliver and hand over on an overseas site | [How-to guides](hardware/how-to/index.md) |
| Copy while you work | Templates (MIL, FACA, weekly report, minutes, risk report, SOP), checklists (technical review, FAT/SAT buy-off, MP readiness), metric formulas (UPH, OEE, FPY…), a Chinese–English glossary, quality tools, SMT and test-station basics, industry standards | [Reference](hardware/reference/index.md) |
| Why it works this way | How NPI phases map onto equipment delivery, why issues never seem to close, root-cause thinking, the cost structure of an equipment project | [Explanation](hardware/explanation/index.md) |
| Real situations | Anonymized cases written as situation → judgement → action → retrospective, e.g. a UPH gap one week before customer buy-off, or a 3-point yield drop after a line transfer | [Cases](hardware/cases/index.md) |
| Workplace English | Scenario-based phrases for supplier delays, customer FACA calls on a yield drop, responding to a customer concern (fix it now, or ask for time honestly), meetings, status reports and email, with common mistakes and exercises | [Workplace English](english/index.md), [customer phrases](core/reference/english-phrases.md), [glossary](core/reference/glossary.md) |
| Practice | {{ count.questions }} scenario questions with interviewer follow-ups and {{ count.cards }} flashcards. Quiz and spaced repetition (FSRS) run in the browser: no account, no install | [Online quiz](quiz/index.md) |

## How it is built

The handbook is run like a small engineering project, using the same habits a PM brings to a production line:

- **Requirements first.** Every chapter traces back to a JD requirement; gaps are listed openly as "next batch".
- **Guardrails in CI.** Every pull request runs an anonymization audit (no real customer, contract-manufacturer or project names), flashcard and question-bank validation, and a strict site build that fails on any broken link.
- **Decisions and lessons on record.** Structural choices are logged one line each in [`project/decisions.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md); mistakes get a five-line blameless retrospective.
- **Honest numbers.** Case figures are fictional or rewritten; rules of thumb are labelled as such; public sources are linked.

## Who maintains it

Started and maintained by [@coo1white](https://github.com/coo1white), an NPI and production-transfer project manager working on consumer-electronics automation lines. Issues and pull requests are welcome, in English or Chinese.

## License

Text and flashcards: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Scripts and configuration: MIT.
