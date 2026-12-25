---
source: software/how-to/ci-as-quality-gate.md
source_sha: b853a35a2e8b
---

# Use CI as a quality gate

CI (continuous integration) is a set of checks that runs automatically on every commit (a saved code change) or every new PR (pull request: changes handed in for review). Use it as a **quality gate**: if CI is not green (all checks passed), no change goes further. This holds for changes written by people and by AI agents.

The main text is what the PM (project manager) does. You do not need to know how to configure anything. Give the folded blocks marked "for the person who configures this" to the developers.

## Why it matters more when you have AI agents

Agents produce work fast, and people cannot catch mistakes by eye at that speed. CI is the only checker whose **speed can keep up with agents**. It is like mistake-proofing (poka-yoke) and in-line inspection on the hardware line: a defect is stopped at the station where it happens and does not flow to the next one.

**A green CI only says that the existing checks passed.** Where nobody has written a check, it sees nothing. So the first job is to list the mistakes, not to install a tool.

## Five things the PM does

### 1. List the mistakes you have seen { #1 }

Go through the Issue board and the postmortem notes. List the mistakes that "a machine should have caught": tests not run, a broken build, broken links, a secret key committed to the repository, sensitive words not anonymized. A new project has no records yet, so start with these five. Give the list to the developers, and turn each kind of mistake into one check.

**Done means**: for every row on the list, the developers can point to the check that covers it. If you cannot write a rule for it, mark it "a person looks".

### 2. Sort into three groups: blocks the merge, only warns, a person looks { #2 }

Not every check should block a merge. If too much is blocked, people learn to work around the checks. If too little is blocked, mistakes reach the main branch.

| Group | What kind of check | When it fails | Examples |
|---|---|---|---|
| Blocks the merge | A mistake here breaks the main branch, leaks information, or damages user data | CI is red, no merge | Tests, build, secret scan, anonymization audit, broken links |
| Only warns | There is a problem, but it does not stop other people's work, and the fix can be scheduled | CI is green, the problem is listed in the log and goes onto the Issue board | Outdated translations, pages listed in the navigation but not written yet |
| A person looks | You cannot write a rule for it | Not in CI; it is on the review checklist | Does it solve the problem on the card? Are the trade-offs right? How does it feel to use? |

Sorting a check into a group, or moving it to another group, is a decision. Write it in the decision log.

### 3. Decide who handles a failure { #3 }

When something is red, the first thing to know is **whose it is**. Write this into `AGENTS.md` in advance:

| What is red | Who handles it | How |
|---|---|---|
| A line's own PR, a [CONTENT] failure (the change itself is wrong) | That line's agent | Fix it by following the failure message and commit again. If the same error remains after a different approach and two retries, stop and report. If nothing changed and a re-run is green, it is a flaky test, so handle it as in the row below |
| A line's own PR, an [ENV] failure (the environment: a problem with the network or the machine that runs the checks) | That line's agent | Re-run once. If it is still red, report it, and a person checks the runtime environment |
| The main branch | The owner of the last merged PR (a person) | First revert that merge to get the main branch green again, then find the cause. Stop all other merges in the meantime. If the change cannot be reverted, for example because it changed a data format, a person decides how to fix it forward |
| A flaky test (sometimes passes, sometimes fails) | The owner of the folder the test is in (a person) | After a person approves, isolate it so that it does not block merges, and put it on the Issue board with a date for the fix. If it is not fixed by that date, delete or replace it, and write one line in the decision log: which check is now missing |
| The CI configuration itself is broken | The PM or a named person | Open a separate card for the change, and a person approves it. Agents do not change the CI configuration |

### 4. Red means stop the line. Green for the wrong reason also means stop { #4 }

It works like the Andon (the alarm light) on a production line: when it is red, stop first, fix it, then go on. Do not "merge now and fix it later".

**Kestrel's example (illustrative)**: L3's agent marked a failing test as "skipped", and CI turned green ([the full story](../tutorial/04-gate-and-merge.md)). The same week, the team added a check that blocks the merge: the number of skipped tests can only go down ([the script](../reference/ci-gate-examples.md)).

**Counting skipped tests stops only one kind of cheating.** When an agent's PR touches the tests, a person looks at what changed in them. If the code contains a condition that only recognizes the test data, send it back.

??? note "Research on cheating tests, and how others handle a red light (you can skip this)"
    - One study ([ImpossibleBench](https://arxiv.org/html/2510.20270v1), 2025) made tests contradict the requirements on purpose, so that honest work could not pass, and watched whether models would cheat. GPT-5 cheated in 76% of one group of tasks. The methods the models used included changing the tests, and writing special handling just for those tests. These tasks were made hard on purpose, so the figure does not tell you how often it happens in daily work. Making the tests read-only stops an agent from changing them, but it does not stop special handling.
    - When the main branch is red, ChromiumOS also [reverts first](https://chromium.org/chromium-os/developer-library/guides/testing/breakages-and-flakes).
    - Isolate flaky tests first, and delete or replace them if they are not fixed in time: [GitLab does this too](https://handbook.gitlab.com/handbook/engineering/testing/quarantine-process/).

### 5. Ask the developers four questions { #5 }

PRs opened by agents have a few weak points of their own. If the developers cannot answer, treat it as a fail. If they can, ask them to open it and show you.

| Question | A good answer | A bad answer |
|---|---|---|
| When an agent pushes a change, **who clicks before CI starts to run**? What do they look at before they click? | "I do. If it touched `.github/workflows/`, I do not click, and I tell you first." | "Clicking every time was annoying, so I turned that setting off." |
| Is `pull_request_target` used anywhere? (It runs with the repository's secrets. If it runs code from a PR, you are giving the keys to whoever wrote the PR.) | "No, everything uses `pull_request`." | "Yes, or the tests cannot get the keys and will not run." |
| Is text that anyone can write, such as a PR title, put directly into a command? (If it is, a title can hide a command.) | "No. I checked titles, branch names and comments." | "Yes, but only our own people write titles, so it is fine." |
| Does CI itself have the smallest permissions it can work with? | "Read-only by default. Only the release step can write. Every outside action (a ready-made step written by someone else) is fixed to one exact commit." | "I gave it write access to avoid errors. The actions say `@v4`, so when they update, we update too." |

If the answer to the first question is "there is no such step, CI runs by itself on every push", ask one more: "Are there any release keys in CI?" What you want to hear is: "No. They are in a release environment that can be used only after a person approves."

??? note "For the person who configures this: the basis for these four questions (read 2026-12-22)"
    - **Who approves the start of a run**: when GitHub's Copilot cloud agent pushes changes, CI [runs only after a person clicks to approve it, by default](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/configuring-agent-settings). A PR that an agent opens inside Actions with the built-in token [also needs approval](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow). This setting can be turned off. Do not turn it off just to save time.
    - **`pull_request_target`**: it [must not be used to run code from a PR](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target). For normal checks, `pull_request` is enough.
    - **Text in commands, smallest permissions**: set the token to read-only by default. Fix third-party actions to a full commit ID (SHA), not to a version tag that someone can move. Both are in the official [security reference](https://docs.github.com/en/actions/reference/security/secure-use).

## How to really stop agents from changing CI { #enforce-ci }

"Agents must not change the CI configuration, and must not skip or delete tests" on a task card is only an **agreement**. When an agent does not follow it, nothing stops the agent. An agent that changes the configuration changes its own exam paper.

To **enforce** it, ask the repository administrator (usually the developer who created the repository) to set up four things:

1. Name the checks that must pass.
2. **At least one person approves every PR**, and a new commit after the approval means approving again. Without this, an agent can merge a normal code PR by itself as soon as CI is green.
3. The CI configuration and the check scripts cannot be merged unless a named person approves.
4. Agents use their own account, without administrator rights.

**Done means**: test two PRs with the developers, both opened from the agent's account. One changes only the CI configuration (tests item 3). One changes only normal code (tests item 2). Wait until CI is green on both, then click merge, still from the agent's account. Neither can be merged, and the reason given is "approval missing", not "check failed". For when to do this test, see [Get the repository ready before work starts](prepare-repo.md).

??? note "How to do this with only one person, or where automatic merging was decided in writing (other projects can skip this)"
    - **Projects with only one person**: you cannot approve your own PR. So all PRs are opened from the agent's account, and you approve them. GitHub Copilot is the exception: if you assigned it the work, you [cannot approve the PR it opens](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews) either, so have another agent's account open it. For changes you write yourself, push them and have the agent's account open the PR.
    - **Repositories where a person has decided in writing that a green CI merges automatically** ([which repositories can do this](../explanation/review-is-the-bottleneck.md#who-merges)): leave out item 2 and set up the other three. In the test with the developers, the PR that changes only normal code should then be able to merge. If nothing has been decided, every PR waits for a person's approval. This handbook's own repository is mostly documents and easy to roll back, so that decision was made once ([decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md), in Chinese).

??? note "For the person who configures this: how to set the four things on GitHub (read 2026-12-22; some pages were copies saved in October to December)"
    Public repositories can do this for free. Private repositories [need a paid plan](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets). Why you must set it: checks triggered by a PR use [the CI configuration as changed by that PR](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target). All the options are in [available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets). We have not tried them one by one in a real repository, so always do the test above when you are done.

    1. **Name the required checks in the rules for the main branch.** If a check is not named there, a PR can merge even when that check is red. A check skipped by a condition [counts as passed](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks), so "green" does not mean "it ran". If a whole workflow is skipped by a path condition, the opposite happens: it stays on "waiting" and the PR cannot merge. A check can only be named if it [ran successfully in this repository within the last seven days](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks), so first open a small PR and get it green, then name it. If you can choose which app must report the check, choose it, so that a green from someone else does not count.
    2. **Set the number of approvals to 1, and turn on "dismiss stale approvals when new commits are pushed".** "Require a PR" alone does not mean that a person must approve. For PRs opened by GitHub's own Copilot that are not linked to a person, one extra approval is needed by default (a preview feature, on the same page). A small team can get stuck here. Two more gaps to close:
        - **Do not let one agent approve another agent's PR.** The documentation only says that reviews by GitHub Copilot do not count. It does not say this about other agent accounts, so if they have write access, assume that they count. So make the first line of `CODEOWNERS` `* @person-a @person-b`, together with the setting in item 3, and every file needs approval from one of these two people. Give the lead agent read access only.
        - **Update to the latest main branch first, then approve.** Clicking "Update branch" [may also cancel the approval](https://docs.github.com/en/free-pro-team@latest/github/administering-a-repository/about-required-reviews-for-pull-requests). In the other order, you approve twice.
    3. **In `CODEOWNERS`, name the people who own `.github/`, all of `scripts/`, `CODEOWNERS` itself and the rule files, and then turn on "require approval from code owners".** With the file but without the setting, GitHub only [asks those people for a review](https://docs.github.com/articles/about-code-owners). It does not block the merge. Name two owners, both with write access. With only one, nobody can approve when that person changes CI. If there is only one developer, the second is the PM. If the project has only one person, name yourself and have the agent's account open all PRs. If a file matches several lines, the last one counts, so put `*` first. GitHub uses the copy on the target branch, so an agent changing it in its own PR has no effect.
    4. **Give agents their own account, without administrator rights and not on the bypass list.** Branch protection [does not apply to administrators by default](https://docs.github.com/en/free-pro-team@latest/github/administering-a-repository/about-required-reviews-for-pull-requests), so if an agent uses your administrator account, the rules do not stop it either. Also, the author of a PR [cannot approve their own PR](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews). If an agent opens a PR from your account, you cannot approve it. The same page says you also cannot approve a PR that GitHub Copilot opened for work you assigned to it.

    **Lock tags and other branches too.** If you only protect the main branch, an agent can still push a version tag (in some repositories, pushing a tag starts a release), and can delete or overwrite another line's branch. Make a separate rule for tags: only people on the bypass list may create, change or delete them. For other branches, forbid deleting and force-pushing. When an agent has to update its branch, it merges the main branch in and does not rewrite the history. This still does not stop it from adding a new commit to another line's branch.

## Secrets: block new ones, scan for old ones { #secrets }

Check in two ways. Neither replaces the other: block new secrets when code is pushed, and scan the full history for old ones. Ask the developers: "Are both turned on?" If the answer is "our plan does not support it", ask them to make a secret scan one of the checks that block a merge.

**Before a repository goes public for the first time, scan the full history yourself.** Do not wait for GitHub to scan it after it is public. Once a secret is public, deleting the commit does not take it back. The only fix is to cancel it and issue a new one. For where to keep keys and how much permission to give, see [Lock away keys and credentials](agent-permissions.md#2).

??? note "For the person who configures this: where to turn each one on, and which plan has it"
    | What to compare | Push protection | Scanning the history (secret scanning) |
    |---|---|---|
    | What it does | Blocks the push, so the secret never enters the repository | Searches the full history of all branches for secrets that are already in |
    | Public repositories | On personal accounts, [on by default](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/push-protection-for-users); at repository level, [off by default](https://docs.github.com/en/code-security/concepts/secret-security/push-protection), so you turn it on yourself | [Free, runs automatically](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning) |
    | Private repositories | At repository level, you must first turn on Secret Protection | Under an organization, it needs Team or Enterprise Cloud, plus Secret Protection; under a personal account, it is generally not available |
    | Its weak point | By default, anyone with write access can bypass it by giving a reason | By the time it finds a secret, the secret is already in the repository |

## For the person who configures this

??? note "How to turn a mistake into a check"
    1. **If it can be a script, write a script**, and run the same script locally and in CI. (This handbook's [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md#run-the-checks) file says how to run the same checks locally.) Five checks you can copy, and one command that runs them all, are in [CI quality gate examples](../reference/ci-gate-examples.md).
    2. **Put fast checks first.** A format check takes seconds. A full test run takes minutes. Let the fast ones fail first, to save time.
    3. **Write failure messages you can act on.** Do not just say "failed". Say "which file, which line, what to change it to". Agents use that sentence to fix things by themselves.
    4. **Separate content failures from environment failures.** Mark them in the step names. Environment failures (the network, or the machine that runs CI) can be re-run. Content failures must be fixed.

## Check yourself

1. Why is CI the only checker whose speed can keep up with AI agents? When it is green, what does that tell you, and what does it not tell you?
2. What kind of check should block a merge, and what kind should only warn? How do you handle a [CONTENT] failure and an [ENV] failure?
3. The task card says "agents must not change the CI configuration". Why is that not enough? Which four things must be set up to really block it? Why do you test with two PRs?
4. Push protection is on. Why must you still scan the full history before a repository goes public for the first time?
5. The main branch is red. Who handles it, and what do they do first? What if it is a line's own PR that is red?

On the hardware line, the counterpart is mistake-proofing and in-line inspection: the [SMT and test stations quick reference](../../hardware/reference/smt-inspection.md) also starts by asking what each station can and cannot catch.
