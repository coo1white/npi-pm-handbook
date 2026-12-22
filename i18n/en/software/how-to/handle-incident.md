---
source: software/how-to/handle-incident.md
source_sha: 0af2a425a1e1
---

# Handle a production incident

User error reports suddenly rise, a feature stops working, or data is calculated wrong: all of these are production incidents. **"Production" here means the version that users already have and use, not the production line.**

You handle it in the same order as a line abnormality on the hardware line: **stop the damage first, then find the cause, then prevent it from happening again**. In software, "stopping the damage" is often just a rollback.

**Result**: users stop being affected as fast as possible, you find the cause, the same kind of problem does not happen again, and users and other stakeholders know what is going on.

## When there is an incident, follow this flow {#flow}

```mermaid
flowchart TD
  accTitle: How to handle an incident in production
  accDescr: When something looks wrong, set the severity first. Level 3: put it on the Issue board and fix it by priority. Level 1 or 2: name one owner → stop the damage by rolling back or turning off the flag → notify within 30 minutes → find what changed → root-cause analysis and postmortem → permanent action, verified and added as a check → close the issue
  A[Something looks wrong] --> B{Set the severity}
  B -- Level 1 or 2 --> C[Name one owner]
  B -- Level 3 --> D[Put it on the Issue board<br>Fix by priority]
  C --> E[Stop the damage<br>Roll back or turn off the flag]
  E --> F[Notify within 30 minutes]
  F --> G[Find what changed]
  G --> H[Root-cause analysis<br>Postmortem]
  H --> I[Permanent action<br>Verify · Add a check]
  I --> J[Close the issue]
```

## Steps

### 1. Set the severity and name one owner { #1 }

Define the severity levels in advance. When something happens, you only match it to a level. The severity on the Issue board (blocker / major / minor / suggestion) decides what gets fixed first. The levels here decide how fast you respond, and are only for production incidents.

| Level | What it looks like (illustrative) | Response |
|---|---|---|
| Level 1 | Data lost or calculated wrong, most users cannot use the product, private data or secrets leaked | Handle it now. Wake people up at night |
| Level 2 | A main feature does not work, but there is a workaround | Handle it the same day |
| Level 3 | A small problem that affects few users | Put it on the Issue board, sort by priority |

For levels 1 and 2, **name one person who owns it to the end** (the incident lead). This person does not have to fix it themselves. They decide, coordinate, and speak to the outside. When several people give orders at once, nobody is really in charge.

The three levels, and the "30 minutes" and "24 hours" below, are examples from this handbook, not an industry standard. Change them to fit the size of your team. If a contract or a law sets other time limits, those come first.

### 2. Stop the damage: roll back first, fix later { #2 }

- The first choice is to **roll back to the previous version** or **turn off the feature flag** (the on/off switch for that feature). Both should be prepared before the release; see [Write the rollback conditions first, then release](release-and-rollback.md#2).
- **If nothing was prepared, first ask the developers**: "Which was the last version that worked? How do we get users back on it, and how long does it take? Did this version change the format of user data?" If they can answer, and the format did not change, go back that way. If they cannot answer, or the format changed, first stop sending out this version and turn off the broken feature. Then the incident lead decides what to do.
- **For a desktop app, pointing the update channel back to the previous version only protects people who have not updated yet.** For machines that already have the new version, see [what to do for each of the three user states](release-and-rollback.md#desktop).
- Do not investigate and fix on the live version. A fix is itself a change, and it can bring new problems. The exception is when the rollback is riskier than the incident itself (for example, an irreversible data migration has already run). Write such cases into the release plan in advance. If the plan does not cover the case, the incident lead decides on the spot and writes down the reason. Before the decision, stop sending out the new version and turn off the feature flag.
- If you suspect data is being corrupted, **first stop further writes** (turn off the flag, pause syncing). Then think about how to restore it.
- If an agent caused it, first stop the agent and revoke its credentials; see [the section below](#agent-caused).

### 3. Notify within 30 minutes { #3 }

The 30 minutes start when you find the problem. When they are up, send the notice, even if the damage is not stopped yet. Notify internal stakeholders. If external users are affected, also update the public status. Do not hide it. Users will find out sooner or later, and finding out by themselves hurts their trust more than hearing it from you. Make four things clear:

1. **Symptom**: what users see
2. **Scope**: which users, which version, since when
3. **Actions taken**: for example, "Rolled back to 1.0.1"
4. **Time of the next update**: for example, "Next update within 1 hour"

Every number carries its source and time. For anything not yet verified, write "We currently suspect …, and are verifying". For how to write this, see [Make progress reports verifiable](verifiable-progress-report.md).

### 4. Find what changed { #4 }

What changed around the time of the incident? In software, there are five common categories:

| Category | What to check |
|---|---|
| Release | What was recently merged and released (look at the commit history and the `CHANGELOG`) |
| Configuration | Whether feature flags, config files or environment variables changed |
| Dependencies | Whether a dependency was upgraded, or a third-party service you depend on changed |
| Data | New input formats, a sudden jump in data volume, a migration that ran |
| Environment | Operating system updates, expired certificates, network and permission changes |

This is the same idea as the hardware 4M1E (people, machine, material, method, environment): **find what changed first, then find the cause**. Things that did not change usually do not suddenly break.

### 5. Root-cause analysis and permanent action { #5 }

- Use the postmortem method. Do not blame anyone. Ask "which check should have stopped this?". Usually [5 lines](../tutorial/07-retro.md#five-lines) are enough. For a big incident that does not fit into 5 lines, [write a full report](../../core/how-to/write-faca.md).
- For level 1 and level 2 incidents, finish the postmortem within 24 hours after service is restored. If the root cause is not clear yet, write "still verifying" and the date you will have an answer. Do not make one up.
- Write the cause in two halves: why it happened, and why nothing stopped it. With only the first half, the next one gets out too.
- A permanent action must come down to **one action + who + by which date**, not "be careful next time".

### 6. Add checks so it does not happen again { #6 }

- If it can be a test or a CI (continuous integration) check, make it a check (see [Use CI as a quality gate](ci-as-quality-gate.md)).
- Write the steps for judging and handling it into the runbook. Next time the same error shows up, the on-call person follows them.
- Write rules for agents into `AGENTS.md`.
- The rule for closing the issue is the same as for the [MIL](../../core/how-to/run-mil.md) (Master Issue List): the permanent action is in place; there is verification data, and the problem did not come back during the check; it is standardized (written into a test, a CI check, the runbook or `AGENTS.md`, so that the next person will do it too); and if a customer is involved, the customer has confirmed. If external users were affected, also confirm that it works for them again.

## When an agent causes the incident: stop the line first, then revoke { #agent-caused }

Whether the agent deleted data, pushed something it should not have, or leaked a credential, follow this order. **A person does it. Do not let the agent that caused it clean up after itself**:

1. **Stop the line and revoke**: end the session, cut the network, and cancel **all** the credentials this line could reach, not only the one you suspect. Try each old value once after canceling it. Only a refusal counts. Do not wait for a severity level, and do not wait until you know everything: every extra minute, it keeps leaking. Do not delete anything yet. The one exception is what has already been posted in public: a person takes a screenshot for the record, then deletes it.
2. **Notify**: set the level, name the incident lead, and send the notice within 30 minutes. For anything you do not know yet, write "being verified".
3. **Then investigate**: keep the session record, the logs, the working copy and the container. Find out which commits it pushed, which PRs (pull requests) it opened, which addresses it connected to, and which packages it installed. Read the records, not the agent's own account. For where to look, see the case [A hidden message in an attachment](../cases/injected-text-in-attachment.md).
4. **Fix, then start again**: change the [permission sheet](agent-permissions.md#5) and add an item to the [permission test](agent-permissions.md#6). Only when the new test passes does this line get new credentials. Then write the postmortem.

As soon as the line is stopped and the credentials are revoked, ask a developer for one more action, and look at the result:

| What happened | What else to do | When the damage has stopped |
|---|---|---|
| Data deleted or corrupted | Stop all writes; restore the backup next to the live data first, check it, then switch over | The number of records and a few samples match |
| Something pushed that should not have been | Revert that merge, stop all merges and releases; if it has already reached users, roll back. If a secret was pushed, follow the next row | The main branch is back to the state before the incident, CI is green |
| A credential leaked | Issue a new one for everything else that uses it; check whether anyone used the old one before it was canceled. Deleting only the text or the commit does not help | The old credential is refused; every use before it was canceled belongs to a known person |

## What AI agents do here

| Agents can do | Waits for a person to clearly say so |
|---|---|
| Pull the logs, list every change since the last version that worked (releases, rollout steps, configuration, dependencies), sort them by time | Roll back, turn off a flag (unless automatic action was written down in advance) |
| Reproduce the problem, write a test that fails every time the problem is there | Send notices to the outside |
| Draft the notice and the first draft of the postmortem, with source and time for every number | Restore or delete data |
| Write task cards for the fixes, based on the postmortem | Merge the fix, ship a new version |

The easiest mistake during an incident is an agent making extra, unrelated changes to "get it fixed faster". During an incident, write the task card scope narrower than usual.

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
| 09:20 | Takes one quick look at the latest release: 1.0.2, which changed the merge logic behind "a dropped and reconnected session counts as one session". That is enough to decide which version to go back to, so the search stops here for now |
| 09:30 | Stops the damage: points the update channel back to 1.0.1. Kestrel's update component allows lower versions, and this has been practiced, so machines that have already updated also go back the next time they check for updates. The local database stores the raw session records as they were read. It merges the sessions and calculates the cost again every time, so the numbers are right again after the rollback |
| 09:35 | Sends the first notice, 25 minutes after the problem was found |
| 09:40 | Looks for what changed: goes through the five categories one by one. Apart from the 1.0.2 release, nothing changed |
| 10:20 | Sends the second notice: of the machines that opened the app today, 97% are back on 1.0.1 (update service console, 10:15), and there are no new reports. The rest go back when they open the app. "Resolved" is sent when the number of machines on 1.0.2 is close to zero |
| Next day | The 5-line postmortem is written. 1.0.3 is fixed, with new tests, and starts a new staged rollout from the first batch. "Change in cost from the previous week" is added to the numbers to watch |

??? example "Full text of the first notice and the 5-line postmortem"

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
    How it was fixed: rollback to 1.0.1 started at 09:30, 20 minutes after detection; 1.0.3 fixes the merge logic, dropped and reconnected sessions were added to the test data, and CI compares the session count before and after merging
    How to prevent it next time: "change in cost from the previous week" goes into the template of numbers to watch in a rollout; Developer B; by Friday of week 15
    ```

What went right: the team rolled back first and did not investigate and fix on the live version, and the notice kept "Confirmed" and "Being verified" separate. What to improve: during the first batch (5%), 1.0.2 already showed a rise in cost from the previous week. But that number was not on the list of numbers to watch set in advance, so nobody looked at it.

## Check yourself

1. What does "stopping the damage" usually mean in software? Why is investigating and fixing on the live version not recommended as the first move?
2. Why should level 1 and level 2 incidents have one named owner? What four things must the notice make clear?
3. When finding what changed in a software incident, which five categories do you usually check? Which hardware method does this match?
4. In the Kestrel 1.0.2 incident, why did the notice keep "Confirmed" and "Being verified" separate? What did the postmortem find missing from the numbers to watch during the rollout?
5. An agent leaked a credential. Which two things do you do first? Why not find out everything first?

On the hardware line, the counterpart is [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md): the same "stop the damage first, notify within 30 minutes, find what changed, FACA (failure analysis and corrective action), standardize". The difference: in software, stopping the damage is often a rollback that takes less than an hour. In hardware, defective parts that have already got out must be quarantined and recalled.
