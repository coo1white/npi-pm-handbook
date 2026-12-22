---
source: software/how-to/handle-incident.md
source_sha: 2682fc98757f
---

# Handle a production incident

User error reports suddenly rise, a feature stops working, or data is calculated wrong. You handle a production incident in the same order as a line abnormality on the hardware line: **stop the damage first, then find the cause, then prevent it from happening again**. In software, "stopping the damage" is often just a rollback.

**Result**: users stop being affected as fast as possible, you find the cause, the same kind of problem does not happen again, and users and other stakeholders know what is going on.

## Flow

```mermaid
flowchart TD
  A[Something looks wrong] --> B{Users affected?}
  B -- Yes --> C[Set severity<br>Name one owner]
  B -- No --> D[Put it on the Issue board<br>Keep watching]
  C --> E[Stop the damage<br>Roll back or turn off the flag]
  E --> F[Notify within 30 minutes]
  F --> G[Find what changed]
  D --> G
  G --> H[Root-cause analysis<br>Postmortem]
  H --> I[Permanent action<br>Verify · Add a check]
  I --> J[Close the issue]
```

## Steps

### 1. Set the severity and name one owner

Define the severity levels in advance. When something happens, you only match it to a level:

| Level | What it looks like (illustrative) | Response |
|---|---|---|
| Level 1 | Data lost or calculated wrong, most users cannot use the product, private data leaked | Handle it now. Wake people up at night |
| Level 2 | A main feature does not work, but there is a workaround | Handle it the same day |
| Level 3 | A small problem that affects few users | Put it on the Issue board, sort by priority |

For levels 1 and 2, **name one person who owns it to the end** (the incident lead). This person does not have to fix it themselves. They decide, coordinate, and speak to the outside. When several people give orders at once, nobody is really in charge.

### 2. Stop the damage: roll back first, fix later

- The first choice is to **roll back to the previous version** or **turn off the feature flag** (the on/off switch for that feature). Both should be prepared before the release (see [Ship a release you can roll back](release-and-rollback.md)).
- Do not start by investigating and fixing on the live version. A fix is itself a change, and it can bring new problems.
- The exception: the rollback is riskier than the incident itself (for example, an irreversible data migration has already run). If the release plan covers the case, follow the plan. If it does not, the incident lead decides, writes down the reason, and adds the case to the release plan during the postmortem. Until the decision is made, first stop sending out the new version and turn off the flag. These two steps do not count as the exception.
- If you suspect data is being corrupted, **first stop further writes** (turn off the flag, pause syncing). Then think about how to restore it.

### 3. Notify within 30 minutes

Notify internal stakeholders. If external users are affected, also update the public status. Make four things clear:

1. **Symptom**: what users see
2. **Scope**: which users, which version, since when
3. **Actions taken**: for example, "Rolled back to 1.0.1"
4. **Time of the next update**: for example, "Next update within 1 hour"

Every number carries its source and time. For anything not yet verified, write "We currently suspect …, and are verifying". For how to write this, see [Make progress reports verifiable](verifiable-progress-report.md).

### 4. Find what changed

What changed around the time of the incident? In software, there are five common categories:

| Category | What to check |
|---|---|
| Release | What was recently merged and released (look at the commit history and the `CHANGELOG`) |
| Configuration | Whether feature flags, config files or environment variables changed |
| Dependencies | Whether a dependency was upgraded, or a third-party service you depend on changed |
| Data | New input formats, a sudden jump in data volume, a migration that ran |
| Environment | Operating system updates, expired certificates, network and permission changes |

This is the same idea as the hardware 4M1E (people, machine, material, method, environment): **find what changed first, then find the cause**. Things that did not change usually do not suddenly break.

### 5. Root-cause analysis and permanent action

- Use the postmortem method. Do not blame anyone. Ask "which check should have stopped this?". The method is the same as in [Write a FACA report](../../core/how-to/write-faca.md). For the 5-line format, see the [blank template](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md) (in Chinese); the Kestrel example later on this page has a completed one.
- For level 1 and level 2 incidents, finish the postmortem within 24 hours.
- A permanent action must come down to **one action + who + by which date**, not "be careful next time".

### 6. Add checks so it does not happen again

- If it can be a test or a CI (continuous integration) check, make it a check (see [Use CI as a quality gate](ci-as-quality-gate.md)). This is mistake-proofing for software.
- Write the steps for judging and handling it into the runbook. Next time the same error shows up, the on-call person follows them.
- Write rules for agents into `AGENTS.md`. Search first. If the rule exists, change that one.
- The rule for closing the issue is the same as for the [MIL](../../core/how-to/run-mil.md) (Master Issue List): the permanent action is in place, there is verification data, and it is standardized (written into a test, a CI check, the runbook or `AGENTS.md`, so that the next person will do it too).

## What AI agents do here

| Agents can do | Waits for a person to clearly say so |
|---|---|
| Pull the logs, list every change in the 48 hours before the incident, sort them by time | Roll back, turn off a flag (unless automatic action was written down in advance) |
| Reproduce the problem, write a test that fails every time the problem is there | Send notices to the outside |
| Draft the notice and the first draft of the postmortem, with source and time for every number | Restore or delete data |
| Write task cards for the fixes, based on the postmortem | Merge the fix, ship a new version |

The easiest mistake during an incident is an agent making extra, unrelated changes to "get it fixed faster". During an incident, write the task card scope narrower than usual.

If an agent caused the incident (it deleted data, pushed to the wrong branch, or may have leaked a credential), first stop that line and revoke every credential it could reach. Then follow the steps above. See step 7 of [Set permissions for AI agents](agent-permissions.md).

## Notice template

For the notice in step 3, copy this and fill in the blanks. Use the same structure inside and outside the team. In the version for external users, take out internal people's names and system names.

```markdown
[Incident notice #__] <the symptom in one sentence> | Level: __ | Incident lead: __ | HH:MM

- Symptom: <what users see>
- Scope: <which users, which version, since what time> (source, time)
- Actions taken: <e.g. rolled back to x.y.z at HH:MM>
- Confirmed: <only what you have verified, with source and time>
- Being verified: <what you suspect; no conclusions yet>
- Next update: by HH:MM
```

Send each update as a new notice and add one to the number. Do not edit the old ones. The last notice says "Resolved", with the time service was restored and when the postmortem will be ready.

## How Kestrel handled an incident (illustrative)

Week 14, Tuesday. The staged rollout of Kestrel 1.0.2 started last Thursday and reached 100% of users at 17:00 the day before.

| Time | What happened |
|---|---|
| 09:10 | 4 reports in the user feedback channel: "My cost this month has suddenly doubled" |
| 09:15 | Developer B, who is on call, sets it to level 1 (data calculated wrong, most users affected) and takes the incident lead role |
| 09:20 | Finds what changed: the latest release is 1.0.2, which changed the merge logic behind "a dropped and reconnected session counts as one session". Configuration, dependencies and environment did not change |
| 09:30 | Stops the damage: stops sending out 1.0.2 and points the update channel back to 1.0.1 (Kestrel's update component allows lower versions, and this has been practiced). Kestrel's local database stores the raw session records it has read. It merges the sessions and calculates the cost again every time, so the numbers are right again after the rollback |
| 09:35 | Sends the first notice (see below) |
| 10:20 | Confirms: 97% of the users who had updated are back on 1.0.1, and no new error reports are coming in (update service console, 10:15) |
| Next day | The 5-line postmortem is written, tests are added, and 1.0.3 starts a new staged rollout |

The first notice:

> [Incident notice #1] Most users see a monthly cost about twice the real amount | Level: 1 | Incident lead: Developer B | 09:35
>
> - Symptom: the monthly total on the cost page and in exports is about twice the real amount
> - Scope: all users who updated to 1.0.2; present since the first batch last Thursday, with more reports after the rollout reached 100% at 17:00 yesterday (update service console, 09:30)
> - Actions taken: update channel pointed back to 1.0.1 at 09:30
> - Confirmed: only the display and exports are affected; the session records on users' machines were not changed (compared the record files on 3 machines, 09:32)
> - Being verified: we suspect that the session merge logic in 1.0.2 counts a dropped and reconnected session as two sessions
> - Next update: by 10:30

The 5-line postmortem:

```
Date: Week 14, Tuesday
What happened: after 1.0.2 reached 100%, most users saw a monthly cost about twice the real amount; it went back to normal after the rollback to 1.0.1
Cause (one sentence): the session merge logic in 1.0.2 counted a session that dropped and reconnected within one minute as two sessions, and the test data had no such case
How it was fixed: rolled back to 1.0.1 at 09:30, 20 minutes from detection to stopping the damage; 1.0.3 fixes the merge logic
How to prevent it next time: add dropped and reconnected sessions to the test data, and compare the session count before and after merging in CI; add "change in cost from the previous period" to the numbers to watch in the first rollout batch; Developer B; by Friday of week 15
```

What went right: the team rolled back first and did not investigate and fix on the live version, and the notice kept "Confirmed" and "Being verified" separate. What to improve: during the first batch (5%), 1.0.2 already showed a rise in cost from the previous period. But that number was not on the list of numbers to watch set in advance, so nobody looked at it.

## Three red lines

!!! warning "Red lines"
    - **Do not hide it**: users will find out sooner or later. If you tell them first, it is "incident handling". If they find out, it is "a trust problem".
    - **Do not draw conclusions without data**: first say "we currently suspect X, and are verifying".
    - **Do not slip other changes in during the incident**: stopping the damage only stops the damage. Other changes wait until things are back to normal, and go through the normal process.

## Check yourself

1. What does "stopping the damage" usually mean in software? Why is investigating and fixing on the live version not recommended as the first move?
2. What four things must an incident notice make clear?
3. When finding what changed in a software incident, which five categories do you usually check? Which hardware method does this match?
4. Why should level 1 and level 2 incidents have one named owner?
5. In the Kestrel 1.0.2 incident, why did the notice keep "Confirmed" and "Being verified" separate? What did the postmortem find missing from the numbers to watch during the rollout?

On the hardware line, the counterpart is [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md): the same "stop the damage first, notify within 30 minutes, find what changed, FACA (failure analysis and corrective action), standardize". The difference: in software, stopping the damage is often a rollback that takes tens of minutes. In hardware, defective parts that have already got out must be quarantined and recalled.
