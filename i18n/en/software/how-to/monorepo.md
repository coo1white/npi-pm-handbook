---
source: software/how-to/monorepo.md
source_sha: 7bc25546d9a0
---

# Manage several projects in one monorepo

A monorepo puts several projects in one repository: for example, an app, a website, user docs and shared scripts. The benefit: rules, checks and tools are kept in one copy only, and AI agents only need to read rules in one place. The cost: changes easily affect each other, and public and private material easily get mixed up.

**Conclusion first**: four rules. **One folder per change; move projects over in stages; publish public folders one way only; scan the full history before going public for the first time.**

**Result**: several lines of work change different projects at the same time without getting in each other's way. Any change can be reviewed on its own and rolled back on its own. Only what should be public goes public.

## An example layout

The Kestrel team later put the desktop app, the website, the user docs and the shared scripts into one repository:

```
/
├── AGENTS.md            Global rules (apply to all projects)
├── apps/kestrel/        Desktop app (private)
│   └── AGENTS.md        Rules for this project
├── site/                Website (private)
├── docs-public/         User docs (public, published one way to a public repository)
│   └── AGENTS.md
└── tools/               Shared scripts: checks, build, release
```

Each top-level folder is one "area". For how to write the rules, see the [AGENTS.md template](../reference/agents-md-template.md). Some tools do not read the file in a subfolder automatically, so first look at [Connect it to each tool](../reference/agents-md-template.md#tools).

## Rule 1: one change touches only one folder

One PR (pull request) changes only one project's folder.

- **Why**: the reviewer only needs to understand one project. A rollback only takes back that one project. Two lines that change different folders cannot conflict. This is the same rule as "one code area is changed by only one line at a time" in [Run a swarm](run-a-swarm.md).
- **One thing needs changes in two folders**: split it into two task cards and put them in order. A common case: first change the shared script in `tools/` (its own PR, merged), then change the project that uses it.
- **Be more careful with shared things**: `tools/` and the root `AGENTS.md` affect every project. Open separate cards for these changes, and a person approves them.
- **Let CI help**: add a check that warns when a PR touches more than one top-level folder. When it really must cross folders (for example, updating the copyright year everywhere), write the reason in the PR, and a person lets it through.

## Rule 2: move projects over in stages

When you move existing projects into the monorepo (the cutover), move one at a time. Do not move them all in one weekend.

For each project, follow this order:

1. **Freeze the old repository's baseline**: record the last commit ID, the CI (continuous integration) status, and the version number of the latest release.
2. **Move it in, and keep the history**: use a method that keeps the commit history, so you can still trace things if something goes wrong.
3. **Prove it works in the new place**: CI is all green; you have done one full build and release (or a practice run) from the new place; links in the docs are updated.
4. **Make the old repository read-only**: write one line on its front page saying "moved to …", and keep it for a while. Do not delete it right away.
5. **Next project.**

The old repository keeps working until step 3 is done, so you can go back if the move fails. This is the same idea as a hardware line transfer: "do not take the old line apart until the new line has passed validation".

## Rule 3: publish public folders one way only

A monorepo often has a part that must be public (for example, user docs or an open-source component), while the rest is private. The approach:

- **Publish only from the monorepo outward.** The public repository is a copy of one folder in the monorepo. A script or a CI step generates it.
- **Do not change the public repository directly.** When an outside contributor opens a PR in the public repository, a maintainer moves the change back into the monorepo and publishes again. Otherwise the two sides soon drift apart.
- **Run the anonymization audit before publishing.** Same as this handbook's [CI](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml): customer names, internal system names and secrets. If anything matches, nothing is published.
- **Say it on the public repository's front page**: this is an automatically generated copy, and here is how to propose changes.
- **Keep a list of which folders are public**, next to the publishing script. Anything not on the list is private by default.

## Rule 4: scan the full history before going public for the first time

- **Scan every past commit, not just the current files.** A secret committed three months ago and deleted the next day is not in the current files, but it is still in the history. Once the repository is public, anyone can find it.
- **Scan for two things**: secrets (API keys, tokens, certificate private keys, passwords) and sensitive words (customer names, internal project code names, personal information).
- **When you publish only one folder**, first extract that folder's history on its own, **then scan the extracted result again**. What you scan must be exactly what you will really publish.
- **If you find a secret**: first revoke it and issue a new one, then deal with the history. Once a secret is public, deleting the commit does not take it back.
- **If the history is too messy to be worth cleaning**: publish with a clean new history (a new first commit that starts from the current state), and write one line in the decision log.
- After the first time you go public, keep scanning the new commits each time before you publish.

## Checks before going public for the first time

This list puts rules 3 and 4 together. Go through it item by item before you make a folder public for the first time:

- [ ] The folder to publish is on the public list; anything not on the list is private by default
- [ ] This folder's history has been extracted on its own, and the scan covered **the extracted result**, not the whole monorepo
- [ ] The secret scan covered every past commit, with 0 matches; any secret found earlier has been revoked and reissued
- [ ] The sensitive-word scan covered every past commit (customer names, internal project code names, personal information), with 0 matches
- [ ] If the history could not be cleaned, a clean new history is used instead, and there is one line about it in the decision log
- [ ] The publishing script publishes one way, out of the monorepo; the public repository's front page says "this is an automatically generated copy, and here is how to propose changes"
- [ ] The public repository has its license file, and the license is compatible with the licenses of the dependencies
- [ ] From now on, new commits are scanned automatically each time before publishing, and this is written into CI
- [ ] A person has clearly said "make it public"

Attach the evidence for each item (scan command, number of matches, scan time) to the PR that publishes the folder.

## What AI agents do here

| Agents can do | Waits for a person to clearly say so |
|---|---|
| Work folder by folder, following each folder's `AGENTS.md` | Change `tools/` and the root `AGENTS.md` |
| During a move, do the checks in steps 1–3 and hand back the evidence | Make the old repository read-only, delete the old repository |
| Run the full-history scan and list every match | Go public for the first time, add a folder to the public list |
| Draft the front-page note for the public repository | Revoke and reissue secrets (this involves outside services and accounts) |

## Check yourself

1. In a monorepo, one thing needs changes in two folders. What do you do?
2. Why move only one project at a time? Why not delete the old repository right away?
3. Why can public folders only be published one way? How do you handle PRs from outside contributors?
4. When you publish only one folder, what should the secret scan cover? What is the first thing to do when you find a secret?
5. In the checks before going public for the first time, why is the last item "a person has clearly said 'make it public'", instead of going public automatically once every scan passes?

On the hardware line, the counterpart is [Move a production line to an overseas factory](../../hardware/how-to/line-transfer.md): freeze the baseline, compare and validate at the new site, and keep the old line until validation passes. That is the same idea as moving in stages. Publishing public folders one way matches "document sync" for an ECN (engineering change notice): there is only one controlled source, and everything else is a copy sent out from it (see [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md)).
