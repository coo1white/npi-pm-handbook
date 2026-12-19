---
source: software/cases/index.md
source_sha: 09f85b3cb83a
---

# Cases

Situations from the fictional project Kestrel. Every case uses the same structure: **situation → decision → what we did → result → lessons learned**. When you read a case, first cover the "What we did" part and think it through yourself. Then compare.

| Case | Topic | Skills it shows |
|---|---|---|
| [The progress report was wrong](stale-progress-report.md) | Scheduled reports, data sources | Get the latest data before reporting, give every number a source and time, check contradictions first |
| [Two agents change one file](two-agents-one-file.md) | Parallel work, merge conflicts, rollback | One line per area at a time, stop and ask on a conflict, go back to a known-good state first |
| [One rule in five places](rule-in-five-places.md) | AGENTS.md, managing rules | One rule lives in one place only; if a rule can be a script, let the script be the single source |

Want to add a case? Copy the [case template](https://coo1white.github.io/npi-pm-handbook/hardware/cases/_template/) (in Chinese), rewrite it following the anonymization rules, and open a PR (pull request).

On the hardware line, the counterpart is the [hardware cases](../../hardware/cases/index.md).
