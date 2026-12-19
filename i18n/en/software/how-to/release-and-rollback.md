---
source: software/how-to/release-and-rollback.md
source_sha: 9a57fe3098d4
---

# Ship a release you can roll back

A release puts a version into users' hands. A rollback takes users back to the previous version after you find a problem. **Prepare both together**: before you release, write down when you will roll back, how, and who decides.

**Result**: the new version reaches more users on plan. If something goes wrong, you go back to the previous version within tens of minutes, following conditions you wrote in advance. User data stays intact, and nobody needs to call a meeting to argue.

## First: what can be rolled back, and what cannot

Software has one advantage over hardware: you can roll back. But not everything can be rolled back. Before the release, mark the parts that cannot.

| Change | Can it be rolled back? | How to treat it |
|---|---|---|
| Code logic, user interface | Yes: ship the previous version | Roll out as normal |
| A feature behind a feature flag | Yes, and fastest: turn the flag off, no new version needed | Put new features behind a flag where you can |
| Data format, data migration | Often not: data the new version wrote may not be readable by the old version | Treat it to the hardware standard: ship it in two steps, back up before the release |
| External interfaces, file formats | No: other people's scripts already read them | Write it in the `CHANGELOG`, keep the old format for a while |
| Installers, notices and emails already sent | No | Look one more time before you send |

One way to judge, the same as in [How humans and AI agents split the work](https://coo1white.github.io/npi-pm-handbook/core/explanation/humans-and-agents/) (in Chinese): **if it goes wrong, can you take it back before users are affected?** For the parts you cannot take back: go slower, make them smaller, and back up first.

## Before you start

- You have gone through the [release readiness checklist](../reference/release-readiness.md). Open issues have an owner and a date. The decision maker has accepted the risk in writing.
- **You have practiced the rollback**: in a test environment, ship a version, go back to the previous one, and confirm that user data is intact. A rollback you have never practiced is no rollback.
- The on-call person is set, and they know where the rollback steps are written (the runbook).

## Steps

### 1. Freeze the release candidate

- Set the version number. Build from a clean environment. Record the commit number and build number. When something goes wrong, you must be able to find out "which version users have".
- After the freeze, accept only blocker fixes. For each one, rebuild, run CI again, and increase the version number.
- Also record the installer and build number of the previous GA (general availability) release. That is your rollback target.

### 2. Write the rollback conditions first, then release

Before the release, write these four things into the release plan, and have the decision maker sign it (one line is enough):

| What to write | Kestrel example (illustrative) |
|---|---|
| Which numbers to watch | Crash rate, launch failure rate, number of "cost calculation error" reports |
| Rollback threshold | Crash rate > 1% in any batch, or more than 20 of the same error within 1 hour |
| Who decides | The on-call person for that shift. When the threshold is reached, they act. No meeting needed |
| How to roll back | Point the update channel back to the previous version; turn off the new feature's flag; restore data from the pre-release backup (only if the migration went wrong) |

You write the threshold before the release so that, when something happens, nobody talks themselves into "let's watch a bit longer".

### 3. Ship the parts you cannot roll back separately

When a data format must change, do not "change the format" and "use the new format" in one version. Split it into two versions:

1. **First version**: reads both the old and the new format, but still writes the old format. You can roll this version back at any time.
2. **Second version**: once the first version is stable, start writing the new format.

Then, if the second version has a problem, going back to the first version still reads all the data. Back up once more before shipping the second version.

### 4. Staged rollout

A staged rollout gives the new version to a small group of users first, watches, and then widens. For every batch, write down **how many users, how long to watch, and what conditions must hold before you widen**:

| Batch | Share | Watch time | Condition to widen (illustrative) |
|---|---|---|---|
| 1 | Internal users | 24 hours | No blocker issues |
| 2 | 5% | 24 hours | Crash rate ≤ 0.3%, no rollback threshold reached |
| 3 | 25% | 48 hours | Same as above, and no new critical issues in user feedback |
| 4 | 100% | — | Same as above |

Every widening is a release. It waits until a person clearly says "widen". Agents can prepare the data and write the summary. They do not widen by themselves.

### 5. Watch: only the numbers you set in advance

- Every number carries its source and the time it was taken. For example: "Crash rate 0.2% (crash reports, Wednesday 10:00, batch 2, 1,800 machines in total)". For how to write this, see [Make progress reports verifiable](verifiable-progress-report.md).
- Compare batch to batch, not only the totals. If a new batch looks worse than the one before, that is a signal.
- Do not add a metric you did not set in advance as a new condition to widen in the middle of a release. If you want to add one, write it down and use it next time.

### 6. Roll back when the threshold is reached

- The on-call person acts in the way written in step 2. Then they post one message in the project channel: what was rolled back, why, and which version is live now.
- **Roll back first, then find the cause.** Do not investigate and fix on the live version (fix forward), unless the rollback itself is riskier (for example, an irreversible migration has already run). This exception must also be written into the release plan in advance.
- After the rollback, confirm three things: users really have the previous version; user data is intact; the error count has gone back down.

For finding the cause and writing the postmortem, follow [Handle a production incident](handle-incident.md).

### 7. Close out

- Write this version in the `CHANGELOG`: version number, date, what changed, and the rollback if there was one ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md), in Chinese).
- Write the rules you learned this time into `AGENTS.md` or the runbook. Search first. If the rule exists, change that one.

## What AI agents do here

| Agents can do | Waits for a person to clearly say so |
|---|---|
| Build, run checks, compare two versions | Freeze the version, release, every widening |
| Sum up the metrics every hour, and flag numbers close to a threshold | Roll back (unless "roll back automatically at the threshold" was written in advance; that is itself a decision a person made once) |
| Draft the `CHANGELOG` and the notes for users | Send notices to the outside |
| Prepare the rollback commands, check that the backup exists | Restore data from a backup, delete any data |

## Kestrel at this step (illustrative)

In week 2 of beta, Kestrel ships 0.9.0. It adds "cost summed by project", and adds a column to the local database.

- The PM (project manager) has the developer split the new column into two versions: 0.9.0 only reads the new column, and 0.9.1 starts writing it.
- Six hours after batch 2 (5%) goes out, "cost calculation error" reports reach 26 within 1 hour. That is over the threshold. Following the plan, the on-call developer points the update channel back to 0.8.3 and turns off the new feature's flag. From detection to finished rollback: 25 minutes.
- Because 0.9.0 did not write the new column yet, data is intact after going back to 0.8.3. No user needs to restore a backup.
- The cause: an old format of session record was not covered by the tests. The team adds a test and ships 0.9.0 again three days later.

## Common traps

- **Rollback conditions are discussed only after something happens**: people watch the errors and argue "should we roll back?", and it often drags on for hours.
- **You practiced the release, not the rollback**: only when you really roll back do you find that the old version cannot read the new data.
- **Too much in one release**: when something breaks, you do not know which change caused it, so you have to roll back the whole version.
- **Letting an agent widen the rollout automatically**: widening is a release, and releases wait for a person.

## Check yourself

1. Which changes cannot simply be rolled back? How should you treat each one?
2. Why must the rollback threshold, and who decides, be written before the release?
3. When a data format must change, why ship it in two versions? What does each version do?
4. What three things must be written down for each batch of a staged rollout?

On the hardware line, the counterpart is [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md) and the effective point of an ECN (engineering change notice) (see [Materials and changes](https://coo1white.github.io/npi-pm-handbook/hardware/reference/materials-and-changes/), in Chinese). The difference: hardware that has shipped cannot be taken back, so its gates are set earlier. Software can roll back, but data migrations and external interfaces must be treated to the hardware standard.
