---
source: software/reference/release-readiness.md
source_sha: f396fca8e89d
---

# Release readiness checklist

Go through this list item by item before a GA (general availability) release. Use it the same way as the hardware line's [MP readiness checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/mp-readiness/) (in Chinese): every item is either ticked with evidence attached, or written into the open issues with an owner and a date, and the decision maker accepts the risk in writing (see [How to set stage gates](https://coo1white.github.io/npi-pm-handbook/core/explanation/stage-gates/), in Chinese).

Fill the blanks with your own project's numbers. For every number in the evidence, write **its source and time**.

**Quality**
- [ ] External trial (beta) for __ days in a row, crash rate ≤ __% (source: crash reports, as of [date and time])
- [ ] All acceptance criteria in the product definition pass, each with a test record
- [ ] All blocker issues on the Issue board are closed; critical issues have a plan to close
- [ ] Performance: cold start and key actions meet their targets on the lowest-spec machine
- [ ] Compatibility: installed and run on every supported OS version

**Release pipeline** (this matches hardware PVT (Production Validation Test): it validates the delivery system, not the product)
- [ ] Built from a clean environment; the build output can be reproduced
- [ ] The installer signature is valid; the signing certificate expires on ____, and there is a calendar reminder
- [ ] The distribution channel updates to the new version correctly
- [ ] **The rollback has been practiced**: ship a version, go back to the previous one, user data is intact
- [ ] Staged rollout plan: first batch __% of users, watch for __ hours, the conditions to widen, and the conditions to roll back at once

**Data and compatibility**
- [ ] The new version can read data from old versions; any needed migration script has been tested
- [ ] Places where the migration cannot be undone are marked, and a backup was taken before the release
- [ ] Changes to external interfaces and file formats are written in the `CHANGELOG`

**Dependencies**
- [ ] The dependency manifest is updated, with no unapproved new dependencies
- [ ] No key dependency is unmaintained or will stop being maintained within __ months; if one is, a migration plan is scheduled
- [ ] Dependency licenses are compatible with the project license

**External**
- [ ] App store or distribution platform review has passed (reviews have a queue, so submit early)
- [ ] Third-party APIs you depend on: quotas, prices and terms still apply after the release

**Documents**
- [ ] The `CHANGELOG` covers this version
- [ ] User docs match the real behavior (the docs-only agent in the trial lines got through them)
- [ ] Runbook: how to judge common failures, how to roll back, who to contact
- [ ] `AGENTS.md` is updated with the rules learned this round

**Security**
- [ ] The full history has been scanned for secrets, with no leaks
- [ ] Collection and sending of user data match the product definition

**Support**
- [ ] On-call cover for __ days after the release is confirmed
- [ ] The user feedback channel is open, and someone reads it every day

## A real example

This handbook's repository also has a simple gate before the website is published: CI (continuous integration) is all green ([ci.yml](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml)), merging publishes the site, and changes are written in the [CHANGELOG](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md) (in Chinese). It has only two dependencies. One of them, the site generator, stops critical maintenance on 2027-05-05. That is recorded in the [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) (in Chinese), with an evaluation scheduled. This is a real case of the second item in the "Dependencies" section above.

On the hardware line, the counterpart is the [MP readiness checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/mp-readiness/) (in Chinese).
