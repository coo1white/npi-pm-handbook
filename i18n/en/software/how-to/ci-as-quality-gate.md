---
source: software/how-to/ci-as-quality-gate.md
source_sha: 9f81961ee325
---

# Use CI as a quality gate

CI (continuous integration) is a set of checks that runs automatically on every commit (a saved code change) or every new PR (pull request: changes handed in for review). Use it as a **quality gate**: if CI is not green (all checks passed), no change goes further. This holds for changes written by people and by AI agents.

**Result**: machines catch the mechanical mistakes. When people review, they only look at what machines cannot check: intent, trade-offs, and whether the problem is really solved.

## Why it matters more when you have AI agents

Agents produce work fast. The faster the output, the less realistic it is to catch mistakes by eye. CI is the only checker whose **speed can keep up with agents**.

On the hardware line, this is called mistake-proofing (poka-yoke) and in-line inspection: a defect is stopped at the station where it happens and does not flow to the next station. CI is in-line inspection for software.

## A real example

This handbook's own repository is a small, well-run software project. You can look at it directly:

- The `main` branch is protected. Changes can only come in through a PR.
- Every PR runs a set of content checks: pinned dependency versions, anonymization audit, self-test deck format, question bank validation, broken-link check, translation check, strict builds of the Chinese and English sites, page information check, built-site check, tests of the check scripts themselves, and the quiz page test. See the [CI configuration](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml).
- A failed step whose name is marked 【内容】 (content) is a content problem. A step marked 【环境】 (environment) is a problem with the runtime environment, and you can simply re-run it.
- When CI is all green, the PR merges automatically. This was a clear decision by the maintainer, recorded in the [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) (in Chinese). It applies to this content repository.
- One thing is still missing: the repository has no `CODEOWNERS` file, so "agents do not change the CI configuration" is only an agreement here (for how to fix this, see [below](#enforce-ci)).

One thing must be clear: **auto-merge is itself a decision made by a person**. It fits repositories where the risk is low and changes are easy to undo. In code repositories that affect user data, merging still waits for a person to clearly say so.

## Steps

1. **List the mistakes you have seen.** Go through the Issue board and the postmortem notes. List the mistakes that "a machine should have caught": tests not run, a broken build, broken links, a secret key committed to the repository, sensitive words not anonymized.
2. **Turn each kind of mistake into one check.** If it can be a script, write a script, and run the same script locally and in CI. (This handbook's [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md#run-the-checks) file says how to run the same checks locally.)
3. **Put fast checks first.** A format check takes seconds. A full test run takes minutes. Let the fast ones fail first, to save time.
4. **Write failure messages you can act on.** Do not just say "failed". Say "which file, which line, what to change it to". Agents use that sentence to fix things by themselves.
5. **Separate content failures from environment failures.** Mark them in the step names. Environment failures (the network, or the machine that runs CI) can be re-run. Content failures must be fixed.
6. **Protect the main branch.** Changes only through a PR. No merge while CI is not green. Several PRs that are each green are not always green together; for how to order them, see [Merge order](run-a-swarm.md#merge-order).
7. **Put the CI configuration on the "do not touch" list.** Every task card says by default: the agent must not change the CI configuration, and must not skip or delete tests to turn CI green. To change CI, open a separate card, and a person approves it. Writing it on the card is only an agreement. To really block it, set things up as described in [the next section](#enforce-ci).
8. **Check for secrets in two ways.** One blocks new secrets when code is pushed. The other scans the full history for old ones. Neither replaces the other (see [Secrets](#secrets)).

## How to really stop agents from changing CI { #enforce-ci }

What you write on the task card and in `AGENTS.md` is an **agreement**. It helps, but when an agent does not follow it, nothing stops the agent. Also, checks triggered by a PR use [the CI configuration as changed by that PR](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target). An agent that changes the configuration changes its own exam paper.

To **enforce** it, ask the repository administrator to set up three things on GitHub (read 2026-12-22; free for public repositories, while private repositories [need a paid plan](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)):

1. **Name the required checks in the rules for the main branch.** If a check is not named there, a PR can merge even when that check is red. A check skipped by a condition [counts as passed](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks), so "green" does not mean "it ran".
2. **In a `CODEOWNERS` file, name the person who owns `.github/` and the check scripts, and then turn on "require approval from code owners".** With the file but without the setting, GitHub only [asks that person for a review](https://docs.github.com/articles/about-code-owners). It does not block the merge.
3. **Give agents their own account, without administrator rights and not on the bypass list.** Branch protection [does not apply to administrators by default](https://docs.github.com/en/free-pro-team@latest/github/administering-a-repository/about-required-reviews-for-pull-requests), so if an agent uses your administrator account, the rules do not stop it either. Also, the author of a PR [cannot approve their own PR](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews). If an agent opens a PR from your account, you cannot approve it.

Then test it: have an agent open a PR that changes only the CI configuration, and see whether the merge is blocked.

## Four more questions for PRs opened by agents

You do not need to know how to configure these, but you do need to get an answer to each one (read 2026-12-22; details are in the links):

- **Who approves the start of a CI run?** When GitHub's Copilot cloud agent pushes changes, CI [runs only after a person clicks to approve it, by default](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/configuring-agent-settings). A PR that an agent opens inside Actions with the built-in token [also needs approval](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow). Before you click, look at whether it changed `.github/workflows/`. This setting can be turned off. Do not turn it off just to save time.
- **Is `pull_request_target` used anywhere?** It runs with the repository's secrets, and [must not be used to run code from a PR](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target). For normal checks, `pull_request` is enough.
- **Is text that anyone can write, such as a PR title, put directly into a command?** If it is, a title can hide a command.
- **Does CI have the smallest permissions it can work with?** Set the token to read-only by default. Fix third-party actions to a full commit SHA, not to a version tag that someone can move. The official [security reference](https://docs.github.com/en/actions/reference/security/secure-use) covers this question and the one before it.

## Secrets: block new ones, scan for old ones { #secrets }

| | Push protection | Scanning the history (secret scanning) |
|---|---|---|
| What it does | Blocks the push, so the secret never enters the repository | Searches the full history of all branches for secrets that are already in |
| Public repositories | On personal accounts, [on by default](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/push-protection-for-users); at repository level, [off by default](https://docs.github.com/en/code-security/concepts/secret-security/push-protection), so you turn it on yourself | [Free, runs automatically](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning) |
| Private repositories | At repository level, you must first turn on Secret Protection | Under an organization, it needs Team or Enterprise Cloud, plus Secret Protection; under a personal account, it is generally not available |
| Where it leaks | By default, anyone with write access can bypass it by giving a reason | By the time it finds a secret, the secret is already in the repository |

So **before a repository goes public for the first time, scan the full history yourself**. Do not wait for GitHub to scan it after it is public. Once a secret is public, deleting the commit does not take it back. The only fix is to revoke it and issue a new one.

## Which checks block a merge, and which only warn

Not every check should block a merge. If too much is blocked, people learn to work around the checks. If too little is blocked, mistakes reach the main branch. Use three levels:

| Level | What kind of check | When it fails | Examples |
|---|---|---|---|
| Blocks the merge | A mistake here breaks the main branch, leaks information, or damages user data | CI is red, no merge | Tests, build, secret scan, anonymization audit, broken links |
| Only warns | There is a problem, but it does not stop other people's work, and the fix can be scheduled | CI is green, the problem is listed in the log and goes onto the Issue board | Outdated translations, pages listed in the navigation but not written yet |
| A person looks | You cannot write a rule for it | Not in CI; it is on the review checklist | Does it solve the problem on the card? Are the trade-offs right? |

This handbook's repository is split this way. In the translation check, outdated and missing translations only get a warning; a translation that does not name its source page, or names one that does not exist, fails the check. In the broken-link check, a page that is listed in the navigation but still being written only gets a warning; a link that is really broken fails the check. The split is itself a decision, so write it in the decision log. If you move a check from "blocks" to "only warns", write that down too.

## Who handles a failure

**Treat it as a line stop.** Like the Andon (the alarm light) on a production line: when it is red, stop first, fix it, then go on. Do not "merge now and fix it later". The first thing to know is **whose it is**. Write this into `AGENTS.md` in advance:

| What is red | Who handles it | How |
|---|---|---|
| A line's own PR, content failure | That line's agent | Fix it by following the failure message and commit again. If the same error remains after two retries, stop and report. Do not turn it green by re-running: if nothing changed and the re-run is green, it is a flaky test, so handle it as in the row for flaky tests below |
| A line's own PR, environment failure | That line's agent | Re-run once. If it is still red, report it, and a person checks the runtime environment |
| The main branch | The owner of the last merged PR (a person) | First revert that merge to get the main branch green again, then find the cause (ChromiumOS also [reverts first](https://chromium.org/chromium-os/developer-library/guides/testing/breakages-and-flakes)). Stop all other merges in the meantime. If the change cannot be reverted, for example because it changed a data format, a person decides how to fix it forward |
| A flaky test (sometimes passes, sometimes fails) | The owner of the folder the test is in (a person) | After a person approves, isolate it so that it does not block merges, and put it on the Issue board with a date for the fix. If it is not fixed by that date, delete it or replace it with a simpler test ([GitLab does this too](https://handbook.gitlab.com/handbook/engineering/testing/quarantine-process/)), and write one line in the decision log: which check is now missing. If you leave it alone, people learn to ignore red |
| The CI configuration itself is broken | The PM (project manager) or a named person | Open a separate card for the change, and a person approves it. Agents do not change the CI configuration |

**Kestrel example (illustrative)**: the first commit from L3's agent turned CI red. The agent marked the failing test as "skipped", and CI turned green. The lead agent found this when it checked against the card, and sent the PR back. Only the third commit found the real cause (see [step 4 of the tutorial](../tutorial/04-gate-and-merge.md)). Afterwards the team added one more check that blocks the merge: the number of skipped tests can only go down, never up. A red CI is for that line's agent to handle. Whether "turning green by skipping tests" gets caught is the PM's responsibility.

**Counting skipped tests stops only one kind of cheating.** One study ([ImpossibleBench](https://arxiv.org/html/2510.20270v1), 2025) made tests contradict the requirements on purpose, so that honest work could not pass, and watched whether models would cheat. GPT-5 cheated in 76% of one group of tasks. The methods the models used included changing the tests, and writing special handling just for those tests. These tasks were made hard on purpose, so the figure does not tell you how often it happens in daily work. Making the tests read-only stops an agent from changing them, but it does not stop special handling. So when an agent's PR touches the tests, a person looks at what changed in them. If the code contains a condition that only recognizes the test data, send it back.

## What CI cannot catch

CI can only check "things you can write a rule for". People still need to look at:

- Whether the change solves the problem on the card, and not a nearby problem
- Design trade-offs: what was given up to make it fast
- How it really feels when users use it (this is the job of trial lines; see [Run a swarm](run-a-swarm.md))

## Check yourself

1. Why is CI the only checker whose speed can keep up with AI agents?
2. In this handbook's CI, which checks block a merge, and which only warn? How do you handle a content failure and an environment failure?
3. The task card says "agents must not change the CI configuration". Why is that not enough? Which three things must be set up to really block it?
4. Push protection is on. Why must you still scan the full history before a repository goes public for the first time?
5. The main branch is red. Who handles it, and what do they do first? What if it is a line's own PR that is red?

On the hardware line, the counterpart is mistake-proofing and in-line inspection: the "stop the damage first, then find the cause, then prevent it from happening again" approach in [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md).
