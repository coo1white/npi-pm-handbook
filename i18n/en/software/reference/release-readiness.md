---
source: software/reference/release-readiness.md
source_sha: be7cccd48c0e
description: "Release readiness checklist for a GA release: every item has evidence, or an owner, a date and written risk acceptance. Includes a rollback plan."
---

# Release readiness checklist

Go through this list item by item before a GA (general availability) release. Use it the same way as the hardware line's [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md): every item is either ticked with evidence attached, or written into the open issues with an owner, a date and closure criteria, and the decision maker accepts the risk in writing (see [How to set up stage gates](../../core/explanation/stage-gates.md)).

Fill the blanks with your own project's numbers. For every number in the evidence, write **its source and time**.

**Quality**

- [ ] External trial (beta) for __ days in a row, crash rate ≤ __% (write what is divided by what; source: crash reports, as of [date and time])
- [ ] All acceptance criteria in the product definition pass, each with a test record
- [ ] All blocker issues on the Issue board are closed; major issues have a closing plan
- [ ] Performance: cold start and key actions meet their targets on the lowest-spec machine
- [ ] Compatibility: installed and run on every supported OS version

**Release pipeline** (this matches hardware PVT (Production Validation Test): it validates the delivery system, not the product)

- [ ] Built from a clean environment; the build output can be reproduced (compare the output before signing, or [remove the signatures](https://reproducible-builds.org/docs/embedded-signatures/) when you compare)
- [ ] Every installer can be traced to its commit and its CI (continuous integration) build; none was built on a person's or an agent's own machine
- [ ] The installer signature is valid, and any notarization the platform requires is done: it opens normally on a clean machine that never had the app
- [ ] The signing certificate expires on ____; renewal owner ____; start __ days early; you have asked the certificate authority how long renewal takes, how the private key must be kept, and what to do if it is lost. Plan to do this once a year ([why](../how-to/release-and-rollback.md#1))
- [ ] macOS version: the signing certificate expires after 2027-02-01. If not, replace it before that day; if you ship a `.pkg`, sign the installers again too, including the old packages kept for rollbacks ([why](../how-to/release-and-rollback.md#1))
- [ ] The distribution channel updates to the new version correctly
- [ ] **The rollback has been practiced**: on a machine that already has the new version, go back to the previous version's code, with user data intact. Method used: ☐ install the lower version directly ☐ re-release under a higher version number
- [ ] Staged rollout plan: first batch __% of users (about __ machines; [is that enough to judge?](../how-to/release-and-rollback.md#4)), watch for __ hours, the conditions to widen, and the conditions to roll back at once

**Data and compatibility**

- [ ] The new version can read data from old versions; any needed migration script has been tested
- [ ] Places where the migration cannot be undone are marked, and a backup is made automatically before the migration; the earliest version you can go back to: ____
- [ ] Changes to external interfaces and file formats are written in the `CHANGELOG`

**Dependencies**

- [ ] The dependency manifest is updated and versions are locked, with no unapproved new dependencies. For any that an agent added, a person has checked the package name and source repository and confirmed that it is the intended package
- [ ] No key dependency is unmaintained or will stop being maintained within __ months; if one is, a plan to replace it is scheduled
- [ ] Dependency licenses are compatible with the project license

**External**

- [ ] App store or distribution platform review has passed (reviews have a queue, so submit early)
- [ ] Third-party APIs (outside services your product calls) you depend on: quotas, prices and terms still apply after the release

**Documents**

- [ ] The `CHANGELOG` covers this version
- [ ] User docs match the real behavior (in the trial, the agent that sees only the docs could follow them to the end)
- [ ] Runbook: how to recognize common failures, how to roll back, who to contact
- [ ] `AGENTS.md` is updated with the rules learned this round

**Security**

- [ ] The full history has been scanned for secrets, with no leaks
- [ ] Agents cannot get the signing private key, release tokens or store accounts: these are not in an agent's environment variables or in files it can read, and the release job can use them only after a person approves. You have tested this with the [permission test sheet](../how-to/agent-permissions.md#6)
- [ ] Collection and sending of user data match the product definition

**Support**

- [ ] On-call cover for __ days after the release is confirmed
- [ ] The user feedback channel is open, and someone reads it every day

## Releasing with a known risk: written risk acceptance

For an item that is not ticked, there are only two ways forward: fix it before you release, or write it in the table below and have the decision maker accept it in writing. There is no third way ("let's release first and see"). Copy this block and attach it to the checklist:

```markdown
## Open issues and risk acceptance (version ____, YYYY-MM-DD)

| # | Item not ticked | Risk: what happens if it is not fixed | Temporary action | Owner | Close date and closure criteria | When it becomes a rollback condition |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

Decision maker: ____    Date accepted: YYYY-MM-DD
Reason for accepting (one sentence): ____
Every item above is on the Issue board: <link>
```

Rules:

- **Three things cannot go out with the release, even if the decision maker signs**: blocker issues; personal safety and regulatory issues; anything the next phase has to validate. For example, the rollback drill did not pass: the rollback is exactly what GA falls back on. That is not "moving on with a known risk". It is "not done yet" (see [How to set up stage gates](../../core/explanation/stage-gates.md)).
- **Every item has an owner, a date and closure criteria.** Track it on the Issue board like any other issue. It is done only when it is closed. If it is still open on the close date, the decision maker decides again.
- **The decision maker is one person.** Write their name and the date. "Everyone agreed" does not count.

??? example "What Kestrel filled in during week 10 (illustrative)"
    | # | Item not ticked | Risk: what happens if it is not fixed | Temporary action | Owner | Close date and closure criteria | When it becomes a rollback condition |
    |---|---|---|---|---|---|---|
    | 1 | A key dependency will stop being maintained within 9 months | After that, nobody fixes its security problems | Keep installing its security patches as usual until maintenance ends; subscribe to its security advisories | Developer A | Before week 14: the assessment of moving to a replacement is written, and whether and when to switch is decided | Not applicable: the previous version uses it too, so a rollback does not help. If an advisory affects Kestrel, ship a separate fix |
    | 2 | Only one person is on call in the second week after the release | If that person is away, nobody rolls back when there is an incident | The PM (project manager) is the backup; the rollback steps are in the runbook | PM | Before the second week after the release starts: a second person is on the on-call schedule and has gone through the rollback steps once | — |

    Decision maker: PM, week 10, Friday. Reason: neither item affects the release pipeline or the rollback, which are what GA has to validate.

## Rollback plan (attach it to the release plan)

Write it before the release and have the decision maker confirm it. For how to write it, and why each item must be set in advance, see [Ship a release you can roll back](../how-to/release-and-rollback.md).

```markdown
## Rollback plan (version ____ → back to ____)

- Rollback target: previous version number ____, build number ____, installer location ____
- How machines that already have the new version go back: install the lower version directly (practiced) / re-release the previous version's code under a higher version number ____ (package already built and signed, location ____)
- Numbers to watch: ____ (write the source for each number)
- Rollback threshold: ____ (e.g. crash rate > 1% in any batch, more than 20 of the same error within 1 hour, or any single case of data corruption)
- Who decides: the on-call person for that shift. When the threshold is reached, they act. No meeting needed. In the case on the next line, they do what that line says instead
- When not to roll back: ____ (e.g. an irreversible migration has already run, and the old version cannot read the new data); what to do instead: ____. If the plan does not cover the case, the incident lead decides on the spot
- Steps:
  1. Stop sending out the new version, to protect people who have not updated yet
  2. Turn off the new feature's flag
  3. In the way chosen above, take machines that already have the new version back to the previous version's code
  4. For machines that crash at startup and cannot receive updates: send instructions for reinstalling by hand (download address ____)
  5. Only if the migration went wrong: restore data from the pre-migration backup (backup location ____; data written after the backup is lost)
- Confirm after the rollback: machines that had updated are running the previous version's code again (count machines by version); user data is intact; the error count has gone back down
- Who to notify: ____, within 30 minutes
- What cannot be rolled back: ____ (data formats, external interfaces ...); what to do if it goes wrong: ____
- Drill record: date ____, result ____
```

On the hardware line, the counterpart is the [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md).
