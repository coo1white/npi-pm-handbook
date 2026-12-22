---
source: software/how-to/release-and-rollback.md
source_sha: 5166ff574f90
---

# Ship a release you can roll back

A release puts a version into users' hands. A rollback takes users back to the previous version after you find a problem. **Prepare both together**: before you release, write down when you will roll back, how, and who decides.

**Result**: the new version rolls out to more users as planned. If something goes wrong, you go back to the previous version in under an hour, following conditions you wrote in advance. User data stays intact, and nobody needs to call a meeting to argue.

## First: what can be rolled back, and what cannot

Software has one advantage over hardware: you can roll back. But not everything can be rolled back. Before the release, mark the parts that cannot.

| Change | Can it be rolled back? | How to treat it |
|---|---|---|
| Code logic, user interface | Yes: get users running the previous version's code again. For a desktop app, first find out how to go back; see step 2 | Roll out as normal |
| A feature behind a feature flag (an on/off switch inside the product) | Yes, and fastest: turn the flag off, no new version needed | Put new features behind a flag where you can |
| Data format, data migration | Often not: data the new version wrote may not be readable by the old version | Be as strict as with hardware, which cannot be taken back once shipped: ship it in several versions, back up before the migration |
| External interfaces, file formats | No: other people's scripts already read them | Write it in the `CHANGELOG`, keep the old format for a while |
| Installers, notices and emails already sent | No | Look one more time before you send |

One way to judge, the same as in [How people and AI agents split the work](../../core/explanation/humans-and-agents.md): **if it goes wrong, can you take it back before users are affected?** For the parts you cannot take back: go slower, make them smaller, and back up first.

## Before you start

- You have gone through the [release readiness checklist](../reference/release-readiness.md). Open issues have an owner and a date. The decision maker has accepted the risk in writing.
- **You have practiced the rollback**: in a test environment, ship a version, go back to the previous one, and confirm that user data is intact. Use a machine that **already has the new version installed**, and go back the same way you would in a real incident. A rollback you have never practiced is no rollback.
- The on-call person is set, and they know where the rollback steps are written (the runbook).

## Steps

### 1. Freeze the release candidate

- Set the version number. Build from a clean environment. Record the commit ID and build number. When something goes wrong, you must be able to find out "which version users have".
- After the freeze, accept only blocker fixes. For each one, rebuild, run CI (continuous integration) again, and increase the version number.
- Also record the installer and build number of the last released version. That is your rollback target. If you will roll back by re-releasing under a higher version number (see step 2), build and sign that package now. Its version number must be higher than the last frozen version's: each time the version number goes up after the freeze, rebuild this package too.

### 2. Write the rollback conditions first, then release

Before the release, write these five things into the release plan, and have the decision maker sign it (one line is enough):

| What to write | Kestrel example (illustrative) |
|---|---|
| Which numbers to watch | Crash rate, launch failure rate, number of "cost calculation error" reports |
| Rollback threshold | Crash rate > 1% in any batch, or more than 20 of the same error within 1 hour |
| Who decides | The on-call person for that shift. When the threshold is reached, they act. No meeting needed |
| How to roll back | First stop sending out the new version; turn off the new feature's flag; for machines that already have the new version, go back to the previous version's code in the way you practiced; restore data from the pre-migration backup (only if the migration went wrong; data written after the backup is lost) |
| When not to roll back | An irreversible data migration has already run: do not go back a version; stop sending it out, turn off the flag, and ship a fixed version instead |

You write the threshold before the release so that, when something happens, nobody talks themselves into "let's watch a bit longer". You can copy the "Rollback plan" template in the [release readiness checklist](../reference/release-readiness.md) as it is. For any item on the checklist that is not ticked, use the "Written risk acceptance" table on the same page.

**Desktop apps: pointing the update channel back to the previous version does not finish the rollback.** It only protects people who have not updated yet. For machines that already have the new version, it depends on whether the update component will install a lower version. Prepare for three cases:

| User's state | What to do |
|---|---|
| Not updated yet | Stop sending out the new version, and nobody else is affected |
| Updated, and the app opens | If the update component in the faulty version already allowed lower versions, and you have practiced this: go back directly. This setting is inside the app, so changing it after the release does not reach machines that already have that version. In every other case: **take the previous version's code and re-release it under a version number higher than the faulty one** |
| Updated, and the app crashes at startup | If the update feature lives inside the app, it never gets a chance to run, so nothing you push will arrive. Prepare a download address and instructions for reinstalling by hand, and confirm that reinstalling does not wipe user data |

For example, if 2.4.0 has a problem, build the 2.3.5 code as 2.4.1 and send that out. In electron-builder, for example, after you withdraw a staged rollout, [the new version number must be higher than the faulty one](https://www.electron.build/v26/docs/features/auto-update) (read 2026-12-22). If you ship through an app store or another distribution platform, check its rules for stopping a release before you ship, and whether a re-release has to be reviewed again.

### 3. Ship the parts you cannot roll back separately

When a data format must change, do not "change the format" and "use the new format" in one version. Split it into two versions, and leave cleaning up the old format for later:

1. **First version**: reads both the old and the new format, but still writes the old format, and does not touch the data users already have. You can roll this version back at any time.
2. **Second version**: once the first version is stable, start writing the new format, and still be able to read the old one. On first start, before it changes any data, the app itself makes a backup: a desktop app's data is on the user's machine, so you cannot back it up for them.

Then, if the second version has a problem, going back to the first version still reads all the data. But there are two limits:

- **You can only go back to the first version, not further.** Earlier versions cannot read the new format. Some users will skip the first version and install the second one directly. Their rollback target is also the first version, not the version they had before.
- **Cleaning up the old format goes into a third version.** Delete the old field and remove the code that reads the old format only when you are sure that you will not go back to the first version and that all old data has been converted. This step cannot be undone.

### 4. Staged rollout

A staged rollout gives the new version to a small group of users first, watches, and then widens. For every batch, write down **how many users, how long to watch, and what conditions must hold before you widen**:

| Batch | Share | Watch time | Condition to widen (illustrative) |
|---|---|---|---|
| 1 | Internal users | 24 hours | No blocker issues |
| 2 | 5% | 24 hours | Crash rate ≤ 0.3%, no rollback threshold reached |
| 3 | 25% | 48 hours | Same as above, and no new major issues in user feedback |
| 4 | 100% | — | Same as above |

Every widening is a release. It waits until a person clearly says "widen". Agents can prepare the data and write the summary. They do not widen by themselves.

**If a batch is too small, a percentage tells you nothing.** Do the math (illustrative, not Kestrel's numbers): with 2,000 machines in total, 5% is 100 machines. Count the crash rate as "machines that crashed within 24 hours ÷ machines in this batch". One crashed machine is already 1%, which misses the 0.3% condition to widen. Two crashed machines are 2%, which triggers a rollback. Assume that each machine crashes or not independently of the others:

- A bad version with a true crash rate of 2% has about a 40% chance that only 0–1 machines crash, so no rollback is triggered.
- Even if no machine crashes, you can only say that the true crash rate is probably below 3% (3 ÷ number of machines, about 95% confidence). For "no crashes" to show that it is below 1%, you need about 300 machines; for below 0.3%, about 1,000.

So look at the number of machines first, then set the conditions. When a batch has fewer than 300 machines, do not use the crash rate as the reason to widen:

- If you can add machines, add them: for example, raise this batch from 5% to 15%, which is exactly 300 machines. Watching for longer does not help by itself. The number of machines stays the same, so the percentage is no more accurate; problems only get a little more time to show up.
- If you cannot, **look at every single case**. Write these rules before the release too: one case of data corruption means roll back; one crashed machine means pause the widening until you know the cause; reaching the rollback threshold still means roll back.

### 5. Watch: only the numbers you set in advance

- Every number carries its source and the time it was taken. For example: "Crash rate 0.2% (crash reports, Wednesday 10:00, batch 3, 500 machines in total, 1 crashed)". For how to write this, see [Make progress reports verifiable](verifiable-progress-report.md).
- Compare batch to batch, not only the totals. If a new batch looks worse than the one before, that is a signal.
- Do not add a metric you did not set in advance as a new condition to widen in the middle of a release. If you want to add one, write it down and use it next time.

### 6. Roll back when the threshold is reached

- The on-call person acts in the way written in step 2. Then they post one message in the project channel: what was rolled back, why, and which version is live now.
- **Roll back first, then find the cause.** Do not investigate and fix on the live version (fix forward). There is only one exception: the rollback itself is riskier (for example, an irreversible migration has already run). Write the cases you can think of into the release plan before the release, as in step 2, and the on-call person follows it. If the plan does not cover the case, the incident lead decides on the spot; see step 2 of [Handle a production incident](handle-incident.md).
- After the rollback, confirm three things: **machines that had already updated** are really running the previous version's code again (look at the number of machines on each version, not at the settings page of your release tool); user data is intact; the error count has gone back down.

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

In week 16, Kestrel ships 1.1.0. It adds "cost summed by project". The original plan was to add a column to the local database at the same time.

- The PM (project manager) has the developer split the new column into two versions: 1.1.0 is only made able to read the new column if it exists, and does not touch the database; 1.1.1 adds the column and starts writing it.
- Six hours after batch 2 (5%) goes out, "cost calculation error" reports reach 26 within 1 hour. That is over the threshold. Following the plan, the on-call developer stops sending out 1.1.0, turns off the new feature's flag and points the update channel back to 1.0.3. From detection to done: 25 minutes.
- The rollback is not finished yet. Kestrel's update component has allowed lower versions since 1.0, and this was practiced before the release, so machines that had already updated go back the next time they check for updates. The on-call person watches the number of machines on each version. The rollback is finished only when 1.1.0 is close to zero.
- Because 1.1.0 did not touch the database, data is intact after going back to 1.0.3. No user needs to restore a backup.
- The cause: an old format of session record was not covered by the tests. The team adds a test and ships a fixed version three days later. The number 1.1.0 has already gone out and cannot be used again, so the fixed version is 1.1.1, and adding the column moves to 1.1.2.

## Common traps

- **Rollback conditions are discussed only after something happens**: people watch the errors and argue "should we roll back?", and it often drags on for hours.
- **You practiced the release, not the rollback**: only when you really roll back do you find that the old version cannot read the new data, or that the update component will not install a lower version at all.
- **Too much in one release**: when something breaks, you do not know which change caused it, so you have to roll back the whole version.
- **Letting an agent widen the rollout automatically**: widening is a release, and releases wait for a person.

## Check yourself

1. Which changes cannot simply be rolled back? How should you treat each one?
2. Why must the rollback threshold, and who decides, be written before the release?
3. When a data format must change, why ship it in two versions? What does each version do?
4. What three things must be written down for each batch of a staged rollout? If the first batch has only 100 machines and none of them crashed, can you say that the crash rate is below 1%?
5. After you point the update channel back to the previous version, which users are still on the faulty version? How do you get them back?

On the hardware line, the counterpart is [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md) and the effective point of an ECN (engineering change notice) (see [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md)). The difference: hardware that has shipped cannot be taken back, so its gates are set earlier. Software can roll back, but data migrations and external interfaces must meet the hardware standard.
