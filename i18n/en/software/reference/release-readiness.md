---
source: software/reference/release-readiness.md
source_sha: 161e8d769a4d
---

# Release readiness checklist

Go through this list item by item before a GA (general availability) release. Use it the same way as the hardware line's [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md): every item is either ticked with evidence attached, or written into the open issues with an owner and a date, and the decision maker accepts the risk in writing (see [How to set up stage gates](../../core/explanation/stage-gates.md)).

Fill the blanks with your own project's numbers. For every number in the evidence, write **its source and time**.

**Quality**

- [ ] External trial (beta) for __ days in a row, crash rate ≤ __% (source: crash reports, as of [date and time])
- [ ] All acceptance criteria in the product definition pass, each with a test record
- [ ] All blocker issues on the Issue board are closed; major issues have a closing plan
- [ ] Performance: cold start and key actions meet their targets on the lowest-spec machine
- [ ] Compatibility: installed and run on every supported OS version

**Release pipeline** (this matches hardware PVT (Production Validation Test): it validates the delivery system, not the product)

- [ ] Built from a clean environment; the build output can be reproduced (compare [the output before signing](https://reproducible-builds.org/docs/embedded-signatures/))
- [ ] Every installer can be traced to its commit and its CI (continuous integration) build; none was built on a person's or an agent's own machine
- [ ] The installer signature is valid, and any notarization the platform requires is done: it opens normally on a clean machine that never had the app
- [ ] The signing certificate expires on ____; renewal owner ____; start __ days early; you have asked the certificate authority how long renewal takes and how the private key must be kept
- [ ] The distribution channel updates to the new version correctly
- [ ] **The rollback has been practiced**: on a machine that already has the new version, go back to the previous version's code, with user data intact. Method used: ☐ install the lower version directly ☐ re-release under a higher version number
- [ ] Staged rollout plan: first batch __% of users (about __ machines; [is that enough to judge?](../how-to/release-and-rollback.md#4-staged-rollout)), watch for __ hours, the conditions to widen, and the conditions to roll back at once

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
- [ ] Runbook: how to judge common failures, how to roll back, who to contact
- [ ] `AGENTS.md` is updated with the rules learned this round

**Security**

- [ ] The full history has been scanned for secrets, with no leaks
- [ ] Agents cannot get the signing private key, release tokens or store accounts: these are not in an agent's environment variables or in files it can read, and the release job can use them only after a person approves. [You have tested that they really are blocked](../how-to/agent-permissions.md)
- [ ] Collection and sending of user data match the product definition

**Support**

- [ ] On-call cover for __ days after the release is confirmed
- [ ] The user feedback channel is open, and someone reads it every day

## Releasing with a known risk: written risk acceptance

For an item that is not ticked, there are only two ways forward: fix it before you release, or write it in the table below and have the decision maker accept it in writing. There is no third way ("let's release first and see"). Copy this block and attach it to the checklist:

```markdown
## Open issues and risk acceptance (version ____, YYYY-MM-DD)

| # | Item not ticked | Risk: what happens if it is not fixed | Temporary action | Owner | Close date | When this item becomes a rollback condition |
|---|---|---|---|---|---|---|
| 1 | | | | | | |

Decision maker: ____    Date accepted: YYYY-MM-DD
Reason for accepting (one sentence): ____
Every item above is on the Issue board: <link>
```

Rules:

- **You cannot carry forward something the next phase has to validate.** For example, if the rollback drill did not pass, you cannot release with that item open: the rollback is exactly what GA falls back on. That is not "moving on with a known risk". It is "not done yet" (see [How to set up stage gates](../../core/explanation/stage-gates.md)).
- **Every item has an owner and a date.** Track it on the Issue board like any other issue. It is done only when it is closed.
- **The decision maker is one person.** Write their name and the date. "Everyone agreed" does not count.

This is what Kestrel filled in during week 10 (illustrative):

| # | Item not ticked | Risk: what happens if it is not fixed | Temporary action | Owner | Close date | When it becomes a rollback condition |
|---|---|---|---|---|---|---|
| 1 | A key dependency will stop being maintained within 9 months | After that, nobody fixes its security problems | Keep installing its security patches as usual until maintenance ends; subscribe to its security advisories | Developer A | Assessment of moving to a replacement ready before week 14 | Not applicable: the previous version uses it too, so a rollback does not help. If an advisory affects Kestrel, ship a separate fix |
| 2 | Only one person is on call in the second week after the release | If that person is away, nobody rolls back when there is an incident | The PM (project manager) is the backup; the rollback steps are in the runbook | PM | Second person added before the second week after the release starts | — |

Decision maker: PM, week 10, Friday. Reason: neither item affects the release pipeline or the rollback, which are what GA has to validate.

## Rollback plan (attach it to the release plan)

Write it before the release and have the decision maker confirm it. For how to write it, and why each item must be set in advance, see [Ship a release you can roll back](../how-to/release-and-rollback.md).

```markdown
## Rollback plan (version ____ → back to ____)

- Rollback target: previous version number ____, build number ____, installer location ____
- How machines that already have the new version go back: install the lower version directly (practiced) / re-release the previous version's code under a higher version number ____ (package already built and signed, location ____)
- Numbers to watch: ____ (write the source for each number)
- Rollback threshold: ____ (e.g. crash rate > 1% in any batch, or more than 20 of the same error within 1 hour)
- Who decides: the on-call person for that shift. When the threshold is reached, they act. No meeting needed
- When not to roll back: ____ (e.g. an irreversible migration has already run); what to do instead: ____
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

## A real example

This handbook's repository also has a simple gate before the website is published: CI is all green ([ci.yml](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml)), merging publishes the site, and changes are written in the [CHANGELOG](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md) (in Chinese). It has only three direct dependencies. One of them, the site generator Material for MkDocs, gets critical fixes and security updates only until 2027-05-05 (official notice included in the 9.8.3 package, read 2026-12-22). That is recorded in the [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) (in Chinese), with an evaluation scheduled. This is a real case of the second item in the "Dependencies" section above.

On the hardware line, the counterpart is the [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md).
