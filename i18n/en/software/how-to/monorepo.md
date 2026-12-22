---
source: software/how-to/monorepo.md
source_sha: 5a4f09341483
---

# Manage several projects in one monorepo

A monorepo puts several projects in one repository: for example, an app, a website, user docs and shared scripts. The benefit: rules, checks and tools are kept in one copy only, and AI agents only need to read rules in one place. The cost: changes easily affect each other, and public and private material easily get mixed up.

**Who should read this**: read it before you put several projects into one repository, or make part of a private repository public. If your repository holds only one product and is not going public, skip this page.

**Conclusion first**: four rules. **One folder per change; move projects over in stages; publish public folders one way only; scan the full history before going public for the first time.**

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
- **Let CI help**: ask a developer to install [check 5](../reference/ci-gate-examples.md) from the CI examples and register each top-level folder as an area. A PR that crosses areas then does not pass. To accept the check, open a PR that changes two places on purpose and see whether it is blocked. When a change really must cross folders (for example, updating the copyright year everywhere), a person adds a temporary line and deletes it after the merge.

## Rule 2: move projects over in stages

When you move existing projects into the monorepo (the cutover), move one at a time. Do not move them all in one weekend.

For each project, follow this order:

1. **Freeze the old repository's baseline**: record the last commit ID, the CI (continuous integration) status, and the version number of the latest release.
2. **Move it in, and keep the history**, so you can still trace things if something goes wrong. The PM watches two things. First, the developer hands back evidence that "not one character of the content changed, and the history is still there" (commands below). Second, this PR is merged with a "merge commit", not with a squash merge. After a squash, the old commits [are not kept one by one on the main branch](https://docs.github.com/en/pull-requests/reference/pull-request-merges), and the old history is lost.
3. **Prove it works in the new place**: every check the old repository had shows up by name on the new repository's CI page, and is green (if it is not listed, it did not run, and that is not green); you have done one full build and release (or a practice run) from the new place; links in the docs are updated.
4. **A person makes the old repository read-only**: write one line on its front page saying "moved to …", and keep it for a while. Do not delete it right away. When it is deleted, a person does that too.
5. **Next project.**

??? example "For developers: the commands for moving a project in, using the website as the example (PMs can skip this)"
    All commands on this page assume the default branch is called `main`; if yours has another name, change it. Run this on a new branch in the monorepo. Fill in three things on the first line: the commit ID you recorded in step 1 (all 40 characters), where the old repository is, and which folder it moves to (it can have two levels, such as `apps/web`; no spaces in the name).
    ```bash
    old=OLD_COMMIT_ID; from=../kestrel-site; to=site
    git fetch --no-tags "$from" "$old" "refs/tags/*:refs/tags/$to/*" &&
    tree=$(export GIT_INDEX_FILE="$(mktemp -u)"; git read-tree --prefix="$to/" "$old" && git write-tree) &&
    moved=$(git commit-tree "$tree" -p "$old" -m "Move everything into $to/") &&
    git merge --allow-unrelated-histories "$moved" -m "Bring in $to" &&
    git rev-parse "$old^{tree}" "HEAD:$to" && git merge-base --is-ancestor "$old" HEAD && echo "history is there"
    ```
    **What counts as correct**: at the end you see two lines with the same ID (not one character of the content changed), then "history is there". After it is merged into `main`, run the last line once more.

    - It does not matter what the old repository's default branch is called, or which branch your copy is on. Only the commit ID counts.
    - The old tags get a prefix, such as `site/v1.0`, so there is no clash even if both sides have a `v1.0`. Tags do not travel with the PR. Push them separately after the merge: `git push origin 'refs/tags/site/*'`.
    - To look up the old history later, use `git log --follow -- site/FILE_NAME`, one file at a time.
    - Do not use `git subtree add`: `git log --follow` then cannot see anything from before the move, and the old repository's whole history comes out with the folder when you extract it later.

The old repository keeps working until step 3 is done, so you can go back if the move fails.

## Rule 3: publish public folders one way only

A monorepo often has a part that must be public (for example, user docs or an open-source component), while the rest is private. The approach:

- **Publish only from the monorepo outward.** The public repository is a copy of one folder in the monorepo. A script or a CI step generates it.
- **Do not change the public repository directly.** When an outside contributor opens a PR in the public repository, a maintainer moves the change back into the monorepo and publishes again. Otherwise the two sides soon drift apart.
- **Run the anonymization audit before publishing.** Same as this handbook's [CI](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml): customer names, internal system names and secrets. If anything matches, nothing is published.
- **Say it on the public repository's front page**: this is an automatically generated copy, and here is how to propose changes.
- **A person writes the list of which folders are public**, kept next to the publishing script. Anything not on the list is private by default.

Each time you publish, there are three stages: **extract → scan → push**. The middle one is rule 4, and it cannot be skipped. Before the first push, you also wait for a person to clearly say "make it public".

The PM looks at two pieces of evidence each time: the scan has 0 matches, and after the push, the content IDs of the monorepo and the public repository are the same.

??? example "For developers: the commands for extracting and pushing (PMs can skip this)"
    `public` is the public repository. Replace `docs-public` with your folder. The first time you use it, the public repository must be empty, without a README of its own. **Run the two parts separately**, and scan in between.

    **Extract**:
    ```bash
    git fetch origin && git fetch public &&
    git -c core.quotePath=false subtree split --prefix=docs-public -b public-docs origin/main &&
    ! git merge-base public-docs origin/main &&
    [ "$(git rev-parse 'public-docs^{tree}')" = "$(git rev-parse origin/main:docs-public)" ] && echo "ready to scan"
    ```
    **What counts as correct**: the last line is "ready to scan". Without this line, stop and do not push:

    - **It printed two long IDs and stopped**: original commits of the monorepo got mixed into the extracted result. This happens when the public folder was deleted once and put back later. Pushing it would make the whole monorepo up to that point public. It also stops for a folder that was moved in with `git subtree add`, because the old repository's whole history would go out with it. In both cases, use the "clean new history" in rule 4 instead.
    - **It says `not an ancestor`**: most likely the folder was renamed, or the last release used the "clean new history". Again, continue with the "clean new history".

    **Push**. Run this only after the scan, with 0 matches. If you extracted again after the scan, scan again:
    ```bash
    ! git merge-base public-docs origin/main && git push public public-docs:main && git fetch public &&
    git rev-parse origin/main:docs-public 'public/main^{tree}' && git ls-remote --symref public HEAD
    ```
    **What counts as correct**: first two lines with the same ID, and the line below says `refs/heads/main`. If it names another branch, the public repository does not show by default what you just pushed. Change that in its settings.

    - **The push is refused**: the public repository has someone else's commits, or it was created with a README. Find out first. Do not force-push.
    - **Do not push with `--tags`, `--all` or `--mirror`**: a single tag of the monorepo takes the private history out with it.

??? example "For developers: how to move an outside PR back, using PR number 7 on GitHub as the example (PMs can skip this)"
    ```bash
    git fetch origin && git fetch public && git fetch public pull/7/head && git switch -c pr-7 origin/main &&
    git format-patch -k --stdout public/main..FETCH_HEAD | git am -k -3 --directory=docs-public
    ```
    **What counts as correct**: `git log --format='%an %s' origin/main..` lists only the contributor's own commits. If there is a conflict, go back with `git am --abort`, and ask the contributor to catch up with the latest version of the public repository first.

    Read the change once before you push it to the monorepo. It was written by an outsider, and pushing it makes the monorepo's CI run on it. Review it in the monorepo, merge it with a "merge commit", publish again, and then close the original PR by hand. Do not press merge in the public repository, or the next push will be refused.

## Rule 4: scan the full history before going public for the first time

- **Scan every past commit, not just the current files.** A secret committed three months ago and deleted the next day is not in the current files, but it is still in the history. Once the repository is public, anyone can find it.
- **Scan for two things**: secrets (API keys, tokens, certificate private keys, passwords) and sensitive words (customer names, internal project code names, personal information). The PM writes the list of sensitive words: one word per line, with short names and names in other languages each on a line of their own. Keep the list outside the repository.
- **What you scan must be exactly what you will really publish**: first extract this folder's history on its own, then scan the extracted result. Files from other folders do not come out with it, but commit messages, author names and email addresses come out unchanged.
- **0 is not always a real 0**: first put a word into the list that is certainly there. If the number of matches is above 0, the scan works. Take the word out and run it again. Only then does a 0 count.
- **Searching for words has blind spots**: text inside Word files, Excel files, archives, images, and files encoded in base64 or UTF-16 is not found. Open them and look. For secrets that are not on your list, ask a developer to run a dedicated scanner as well.
- **If you find a secret**: first a person revokes it and issues a new one, then you deal with the history. Once a secret is public, deleting the commit does not take it back.
- **If the history is too messy to be worth cleaning**: publish with a clean new history (a new first commit that starts from the current state), and write one line in the decision log.

??? example "For developers: the scan commands (PMs can skip this)"
    When "Extract" in rule 3 has printed "ready to scan", run this in the root of the monorepo. It clones what you are about to publish into a temporary repository and scans that. The word list is `~/words.txt`:
    ```bash
    out=$(mktemp -d) && git clone -q --bare --no-local --single-branch --no-tags -b public-docs . "$out" &&
    words=$(tr -d '\r' < ~/words.txt | grep .) &&
    { printf '%s\n' "$words"; printf '%s\n' "$words" | iconv -f UTF-8 -t GB18030; } > "$out/words" &&
    git -C "$out" cat-file --batch-all-objects --batch | LC_ALL=C grep -a -i -c -F -f "$out/words"
    git -C "$out" -c core.quotePath=false log -m --format='%an <%ae>%n%cn <%ce>' --name-only | sort -u
    ```
    **What counts as correct**:

    - First a number: the number of matches. Files, file names, commit messages and authors are all counted together. No number means the scan did not run. It does not mean 0.
    - Then a list of every file name, and every name and email address that will become public. Read it line by line and find nothing that should not be there. If another folder shows up (such as `apps/`), stop at once.
    - Chinese words are scanned in two encodings, UTF-8 and GBK, because old CSV files are often GBK.
    - Dedicated tools for finding secrets: for example [TruffleHog](https://github.com/trufflesecurity/trufflehog). By default, it tries each secret it finds on the matching service to see whether it still works. If you do not want it to go online for that, add `--no-verification`. If you already use [gitleaks](https://github.com/gitleaks/gitleaks), you can keep using it, but it no longer gets new features, only security fixes; the author has moved on to Betterleaks (read 2026-12-22, from a copy saved on October 30).
    - To find which commit a match is in: `git log --all --oneline -S'the word'`. It lists both the commit that added it and the one that deleted it. If it finds nothing, the word is probably in a commit message; use `--grep='the word'` instead.

??? example "For developers: how to make a \"clean new history\" (PMs can skip this)"
    Replace the second line of "Extract" in rule 3 (the `subtree split` line) with the line below. Everything else stays the same, and so do the scan and the push:
    ```bash
    new=$(git commit-tree origin/main:docs-public -m "First public release") && git branch -f public-docs "$new" &&
    ```

    - Use it every time you publish from then on, with `-p public/main` added before `-m`.
    - With `-p`, anything someone changed directly in the public repository is silently overwritten, and the push is not refused. So each time, first run `git fetch public`, then look at `git log -3 public/main`. If the top one is not your last release, move that change back into the monorepo first.
    - **Do not leave out the `new=` step** by joining the two commands into one. If the folder name is mistyped, `public-docs` would then point to the whole monorepo, and the next step would push all of it out.

## Checks before going public for the first time

This list puts rules 3 and 4 together. Go through it item by item before you make a folder public for the first time:

- [ ] The folder to publish is on the public list; anything not on the list is private by default
- [ ] The extract part printed "ready to scan"; the scan covered **the extracted result**, not the whole monorepo
- [ ] The scan was tried with a word that is certainly there, and it works; Word files, Excel files, archives and images were opened and looked at; the listed file names were read line by line, and none belongs to another folder
- [ ] Both secrets and sensitive words were scanned for in every past commit, including commit messages and author email addresses, with 0 matches; any secret found earlier has been revoked and reissued
- [ ] If the history could not be cleaned, a clean new history is used instead, and there is one line about it in the decision log
- [ ] The publishing script publishes one way, out of the monorepo; the public repository's front page says "this is an automatically generated copy, and here is how to propose changes"
- [ ] The public repository has its license file, and the license is compatible with the licenses of the dependencies
- [ ] From now on, new commits are scanned automatically each time before publishing, and this is written into CI
- [ ] A person has clearly said "make it public"

Attach the evidence for each item (scan command, number of matches, scan time) to the PR that publishes the folder.

## Check yourself

1. In a monorepo, one thing needs changes in two folders. What do you do?
2. Why move only one project at a time? Why not delete the old repository right away?
3. Why can public folders only be published one way? How do you handle PRs from outside contributors?
4. When you publish only one folder, what should the secret scan cover? What is the first thing to do when you find a secret?
5. In the checks before going public for the first time, why is the last item "a person has clearly said 'make it public'", instead of going public automatically once every scan passes?

On the hardware line, the counterpart is [Move a production line to an overseas factory](../../hardware/how-to/line-transfer.md): freeze the baseline, compare and validate at the new site, and keep the old line until validation passes. That is the same idea as moving in stages.
