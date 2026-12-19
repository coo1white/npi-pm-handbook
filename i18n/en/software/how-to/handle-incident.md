---
source: software/how-to/handle-incident.md
source_sha: b7753e1db2e6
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

- The first choice is to **roll back to the previous version** or **turn off the feature flag**. Both should be prepared before the release (see [Ship a release you can roll back](release-and-rollback.md)).
- Do not start by investigating and fixing on the live version. A fix is itself a change, and it can bring new problems.
- The exception: the rollback is riskier than the incident itself (for example, an irreversible data migration has already run). Then the incident lead decides, and writes down the reason.
- If you suspect data is being corrupted, **first stop further writes** (turn off the flag, pause syncing). Then think about how to restore it.

### 3. Notify within 30 minutes

Notify internal stakeholders. If outside users are affected, also update the public status. Make four things clear:

1. **Symptom**: what users see
2. **Scope**: which users, which version, since when
3. **Actions taken**: for example, "Rolled back to 0.8.3"
4. **Time of the next update**: for example, "Next update within 1 hour"

Every number carries its source and time. For anything not yet verified, write "We currently suspect …, and are verifying". For how to write this, see [Make progress reports verifiable](verifiable-progress-report.md).

### 4. Find what changed

What changed before and after the incident? In software, there are five common categories:

| Category | What to check |
|---|---|
| Release | What was recently merged and released (look at the commit history and the `CHANGELOG`) |
| Configuration | Whether feature flags, config files or environment variables changed |
| Dependencies | Whether a dependency was upgraded, or a third-party service it relies on changed |
| Data | New input formats, a sudden jump in data volume, a migration that ran |
| Environment | Operating system updates, expired certificates, network and permission changes |

This is the same idea as the hardware 4M1E (people, machine, material, method, environment): **find what changed first, then find the cause**. Things that did not change usually do not suddenly break.

### 5. Root-cause analysis and permanent action

- Use the postmortem method. Do not blame anyone. Ask "which check should have stopped this?". The method is the same as in [Write a FACA report](../../core/how-to/write-faca.md). For the 5-line format, see the [postmortem example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md) (in Chinese).
- For incidents of level 2 or higher, finish the postmortem within 24 hours.
- A permanent action must come down to **one action + who + by which date**, not "be careful next time".

### 6. Add checks so it does not happen again

- If it can be a test or a CI (continuous integration) check, make it a check (see [Use CI as a quality gate](ci-as-quality-gate.md)). This is mistake-proofing for software.
- Write the steps for judging and handling it into the runbook. Next time the same error shows up, the on-call person follows them.
- Write rules for agents into `AGENTS.md`. Search first. If the rule exists, change that one.
- The rule for closing the issue is the same as for the [MIL](../../core/how-to/run-mil.md) (Master Issue List): there is a permanent action, it is in place, and it is verified.

## What AI agents do here

| Agents can do | Waits for a person to clearly say so |
|---|---|
| Pull the logs, list every change in the 48 hours before the incident, sort them by time | Roll back, turn off a flag (unless automatic action was written down in advance) |
| Reproduce the problem, write a test that fails every time | Send notices to the outside |
| Draft the notice and the first draft of the postmortem, with source and time for every number | Restore or delete data |
| Write task cards for the fixes, based on the postmortem | Merge the fix, ship a new version |

The easiest mistake during an incident is an agent changing something else on the way, to "get it fixed faster". During an incident, write the task card scope narrower than usual.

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

On the hardware line, the counterpart is [Handle a line abnormality](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/handle-line-abnormality/) (in Chinese): the same "stop the damage first, notify within 30 minutes, find what changed, FACA (failure analysis and corrective action), standardize". The difference: in software, stopping the damage is often a rollback that takes tens of minutes. In hardware, defects that have already flowed out must be isolated and recalled.
