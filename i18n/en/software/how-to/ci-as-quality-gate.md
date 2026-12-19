---
source: software/how-to/ci-as-quality-gate.md
source_sha: 43bf0f3cf117
---

# Use CI as a quality gate

CI (continuous integration) is a set of checks that runs automatically on every commit or every new PR (pull request). Use it as a **quality gate**: if CI is not green, no change goes further. This holds for changes written by people and by AI agents.

**Result**: machines catch the mechanical mistakes. When people review, they only look at what machines cannot check: intent, trade-offs, and whether the problem is really solved.

## Why it matters more when you have AI agents

Agents produce work fast. The faster the output, the less realistic it is to catch mistakes by human eyes. CI is the only checker whose **speed can keep up with agents**.

On the hardware line, this is called mistake-proofing and in-line inspection: a defect is stopped at the station where it happens and does not flow to the next station. CI is in-line inspection for software.

## A real example

This handbook's own repository is a small, well-run software project. You can look at it directly:

- The `main` branch is protected. Changes can only come in through a PR.
- Every PR runs four checks: anonymization audit, self-test card format, question bank validation, and a strict website build (broken links also fail it). See the [CI configuration](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml).
- A failed step whose name is marked 【内容】 (content) is a content problem. A step marked 【环境】 (environment) is a problem with the runtime environment, and you can simply re-run it.
- When CI is all green, the PR merges automatically. This was a clear decision by the maintainer, recorded in the [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) (in Chinese). It applies to this content repository.

The last point needs to be clear: **auto-merge is itself a decision made by a person**. It fits repositories where the risk is low and changes are easy to undo. In code repositories that affect user data, merging still waits for a person to clearly say so.

## Steps

1. **List the mistakes you have seen.** Go through the Issue board and the postmortem notes. List the mistakes that "a machine should have caught": tests not run, a broken build, broken links, a secret key committed to the repository, sensitive words not anonymized.
2. **Turn each kind of mistake into one check.** If it can be a script, write a script, and run the same script locally and in CI. (This handbook's [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md) file, in Chinese, says how to run the same four checks locally.)
3. **Put fast checks first.** A format check takes seconds. A full test run takes minutes. Let the fast ones fail first, to save time.
4. **Write failure messages you can act on.** Do not just say "failed". Say "which file, which line, what to change it to". Agents use that sentence to fix things by themselves.
5. **Separate content failures from environment failures.** Mark them in the step names. Environment failures (network, runner) can be re-run. Content failures must be fixed.
6. **Protect the main branch.** Changes only through a PR. No merge while CI is not green.
7. **Put the CI configuration on the "do not touch" list.** Every task card says by default: the agent must not change the CI configuration, and must not skip or delete tests to turn CI green. To change CI, open a separate card, and a person approves it.
8. **Before going public for the first time, scan the full history for secrets.** Do not scan only the current files. Scan every past commit. Once a secret is public, deleting the commit does not take it back. The only fix is to revoke it and issue a new one.

## What to do when CI is red

- **Treat it as a line stop.** Like the Andon on a production line: when it is red, stop first, fix it, then go on. Do not "merge now and fix it later".
- **Flaky tests**: a test that sometimes passes and sometimes fails is worse than no test, because people learn to ignore red. When you find one, put it on the Issue board, and fix or delete it by a set date. Do not let it stay red.
- **The agent cannot fix it**: if the same error still fails after two retries, the agent stops and reports. It does not retry forever.

## What CI cannot catch

CI can only check "things you can write a rule for". People still need to look at:

- Whether the change solves the problem on the card, and not a nearby problem
- Design trade-offs: what was given up to make it fast
- How it really feels when users use it (this is the job of trial lines; see [Run a swarm](run-a-swarm.md))

## Check yourself

1. Why is CI the only checker whose speed can keep up with AI agents?
2. What four checks does this handbook's CI run? How do you handle a 【内容】 (content) failure and an 【环境】 (environment) failure?
3. Why should the CI configuration be on the task card's "do not touch" list?
4. Before a repository goes public for the first time, why must the secret scan cover the full history?

On the hardware line, the counterpart is mistake-proofing and in-line inspection: the "stop the damage first, then find the cause, then prevent it from happening again" approach in [Handle a line abnormality](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/handle-line-abnormality/) (in Chinese).
