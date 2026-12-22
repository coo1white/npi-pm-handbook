---
source: software/reference/index.md
source_sha: b6ac32af06cd
---

# Reference

Templates, checklists and comparison tables. Ready to use. These pages do not explain why.

| Use | Page |
|---|---|
| Write a one-page product definition before work starts | [Product definition template](product-definition-template.md) |
| Write a rule file for AI agents | [AGENTS.md template](agents-md-template.md) |
| Add five ready-to-copy checks and one command that runs them all to a repository (for developers) | [CI quality gate examples](ci-gate-examples.md) |
| Give work to an AI agent: upfront review, writing code, writing the check summary | [Task card template for AI agents](task-card-template.md) |
| Review a PR (pull request) | [PR review checklist](pr-review-checklist.md) |
| Hand an unfinished line to another agent or person | [Handoff note template](handoff-template.md) |
| Check item by item before a GA (general availability) release | [Release readiness checklist](release-readiness.md) |
| See whether delivery is fast, stable and affordable (read this after you have shipped a few versions) | [Delivery metrics](delivery-metrics.md) |
| Match hardware and software ideas one to one | [Hardware ↔ software crosswalk](../../core/reference/crosswalk.md) (shared core) |
| Look up a term in Chinese and English | [Chinese–English glossary](../../core/reference/glossary.md) (shared core) |

## A real small project to look at

This handbook's repository is itself a public, well-run small software project. You can use these files directly as examples (in Chinese, except where the table says otherwise):

| Practice | File |
|---|---|
| PR template: what changed, which requirement it maps to, self-check (in Chinese and English) | [pull_request_template.md](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/pull_request_template.md) |
| Contribution process: branch names, local checks, changes only through PRs | [CONTRIBUTING.md](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md), with a [short guide in English](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md) |
| CI (continuous integration) quality gate: the content checks that run on every PR (pull request), failures split into 【内容】 (content) and 【环境】 (environment); the translation check only gives reminders | [ci.yml](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml) |
| Decision log: one line per decision; overturned ones are struck through and point to the new entry | [decisions.md](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) |
| 5-line postmortem: no blame, only how to prevent a repeat | [lessons.md](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md) |
| Release notes | [CHANGELOG.md](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md) |
| Dependency manifest | [requirements.txt](https://github.com/coo1white/npi-pm-handbook/blob/main/requirements.txt) |

On the hardware line, the counterpart is the [hardware reference pages](../../hardware/reference/index.md).
