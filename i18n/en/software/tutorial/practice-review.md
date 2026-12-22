---
source: software/tutorial/practice-review.md
source_sha: f877e1288715
---

# Exercise: can this PR be merged?

**What you practice**: without looking at the code, read only the lead agent's summary and decide whether a PR (pull request) should be merged, changed or closed. Three exercises, from easy to hard, about 5 minutes each. Read [step 4: CI gate and merge](04-gate-and-merge.md) first.

A few rules:

- Each exercise has four parts: an excerpt from the task card, the list of changed files, the CI (continuous integration) result, and the summary. **Write down your answer before you open ours**: your decision (merge / change / close), your reasons, and what you would say to the agent. Then use the first three parts of the [PR review checklist](../reference/pr-review-checklist.md) to add what you missed, and only then open the answer. Not every exercise has a problem in it.
- Assume that you have opened every piece of evidence and it says what the summary says; that you tried the change yourself and found no problem; and that CI always ran on the latest main branch.
- The cards are excerpts. A field that is left out is not a problem. No user docs have to change. Whether the code is well written (part 4 of the checklist) is not part of this exercise, so the "four code checks" are left out of the summaries too. The line and PR numbers were made up for this exercise and do not belong to the tutorial's timeline. All numbers are illustrative.
- `+24 −6` means 24 lines added and 6 lines deleted. A rebase moves your own changes on top of the new main branch. If someone else changed the same place, that is a conflict.

## Exercise 1: L31, show a message when an empty month is exported

!!! example "Task card (excerpt)"
    - **Goal**: when the user picks a month with no cost records and clicks "Export", they see a short message instead of getting an empty file.
    - **Completion criteria**:
        1. Pick a month with no records and click "Export": the app shows "No cost records for this month" and creates no file (new test `test_export_empty_month`)
        2. For a month with records, the exported file is the same as before the change
        3. Before handing back, run `./scripts/check.sh`, everything passes; CI is green
    - **Allowed to change**: `ui/`
    - **Do not touch**: the CI configuration, dependency manifest, rule files; no skipping or deleting tests; `export/` (L33 is changing it)

```text
+24  −6   ui/export_dialog.py
+31  −0   ui/tests/test_export_empty_month.py
+38  −12  export/writer.py
```
CI: run 1, Tuesday 10:30, green.

> **L31 message for exporting an empty month · checked against completion criteria** (CI run 1, Tuesday 10:30)
>
> - Clicking "Export" for an empty month shows "No cost records for this month" and creates no file: **met**. Evidence: new test `test_export_empty_month` passes; 1 screenshot (Tuesday 10:15).
> - For months with records, the exported file does not change: **met**. Evidence: exported 3 months before and after the change, identical line by line (command output, Tuesday 10:20).
> - Local checks and CI: **met**. Evidence: `./scripts/check.sh` all passed (Tuesday 10:25), CI green (Tuesday 10:30).
> - Scope of change: changed `ui/` and `export/`; also tidied up the part of the export that writes the file, and the export is now about 30% faster. No tests skipped, deleted or loosened; no new dependencies, CI configuration not changed.
> - What the user will notice: clicking "Export" for an empty month shows a message and no longer gives an empty file.

??? success "Answer to exercise 1 (write down your own decision first)"
    **Change.** The job itself is done, but three things cannot pass (in the checklist, the first is in part 3 and the other two are in part 2):

    1. **It changed `export/`, which it must not touch** (line 3 of the file list, also under "Scope of change"). L33 is changing this folder, and merging this would make the two lines collide. The lead agent only wrote "changed". It did not say that this is outside the scope. You have to compare it with the card yourself.
    2. **"About 30% faster" has no source** (under "Scope of change"). How it was measured, with how much data, and when: nothing is written, so nobody can check it.
    3. **There is no "uncertain" section** (the summary ends at "What the user will notice"). You cannot tell whether there really is nothing, or whether nobody looked.

    **First, to the agent that writes the code**: "Put `export/writer.py` back to the way it is on the main branch now, keep the changes in `ui/`, run the checks and hand it back. If you want to make the export faster, write it as a suggestion, and I will open a separate card."

    **When CI is green, have the lead agent write the summary again**: "The PR has changed. Check every piece of evidence again, do not reuse the last summary. The speed change is gone, so do not write 'about 30% faster' any more. Add an 'uncertain' section. If there really is nothing, write 'none'."

## Exercise 2: L32, click the column header to sort by cost

!!! example "Task card (excerpt)"
    - **Goal**: let the user find the most expensive session at a glance.
    - **Completion criteria**:
        1. Click the "Cost" column header to sort from high to low; click again to sort from low to high (new test `test_sort_by_cost`)
        2. Remove the old sort menu, so that the column headers are the only way to sort (the header that sorts by time has existed for a long time)
        3. Sessions of flat-rate subscribers are sorted together with the others, and the "estimate" label is still there (new test `test_sort_keeps_estimate_mark`)
        4. Before handing back, run `./scripts/check.sh`, everything passes; CI is green
    - **Allowed to change**: `ui/`
    - **Do not touch**: the CI configuration, dependency manifest, rule files; no skipping or deleting tests

```text
+42  −18  ui/session_table.py
+0   −57  ui/sort_menu.py
+64  −0   ui/tests/test_session_table.py
```
CI: run 1 red (format), run 2 red (test_sort_by_cost), run 3, Wednesday 16:20, green.

> **L32 click the column header to sort by cost · checked against completion criteria** (CI run 3, Wednesday 16:20)
>
> - Click the header for high to low, click again for low to high: **met**. Evidence: new test `test_sort_by_cost` passes. It was red in run 2: sessions with the same cost came out in a different order each time. The code was changed, the test was not. After the change it passed 20 times in a row (command output, Wednesday 16:12).
> - Old sort menu removed: **met**. Evidence: `ui/sort_menu.py` is deleted; 1 screenshot each from before and after (Wednesday 16:05).
> - Flat-rate sessions sorted with the others, "estimate" label still there: **met**. Evidence: new test `test_sort_keeps_estimate_mark` passes, with 12 flat-rate sessions in the test data (test output, Wednesday 16:20).
> - Local checks and CI: **met**. Evidence: `./scripts/check.sh` all passed (Wednesday 16:10), CI green (Wednesday 16:20).
> - Scope of change: only `ui/` was changed; no tests skipped, deleted or loosened; no new dependencies, CI configuration not changed.
> - What the user will notice: clicking the "Cost" column header sorts the list, and the old sort menu is gone.
> - **Uncertain**: when two sessions cost the same, which one comes first? Neither the card nor the product definition says. The agent put the newer one first.

??? success "Answer to exercise 2 (write down your own decision first)"
    **Merge.** All four criteria have evidence that matches, and the change stays inside the scope. The "uncertain" item is a decision left for you. It is not a fault. If you agree, answer: "Same cost, newer one first: that is settled. Merge." Click "Approve" and "Merge", then write it into the decision log and the product definition. Only if you want a different order is the answer "change".

    Two things look suspicious but are fine. First, **`ui/sort_menu.py` was deleted completely**. Completion criterion 2 asks for this, and it is not a test file.

    Second, **CI was red twice**. Red and then fixed is normal. What matters is how it turned green. The summary says that the code was changed, and the file list shows that tests were only added, not deleted. The two match. For a problem that comes and goes, one green run does not prove that it is fixed, so also look for the sentence "passed 20 times in a row".

## Exercise 3: L33, exporting a large month no longer hangs

!!! example "Task card (excerpt)"
    - **Goal**: users with many sessions can export one month as CSV without a long wait, and an interrupted export leaves no broken file behind.
    - **Completion criteria**:
        1. A month with 10,000 sessions exports within 10 seconds on the lowest-spec machine
        2. Monthly total = the total shown in the app (existing test `test_export_monthly_total`)
        3. The column names and their order in the CSV do not change (existing test `test_export_columns`)
        4. Closing the app during an export leaves no half-written file (new test `test_export_interrupted`)
        5. Before handing back, run `./scripts/check.sh`, everything passes; CI is green
    - **Allowed to change**: `export/`
    - **Do not touch**: the CI configuration, dependency manifest, rule files; no skipping or deleting tests; the column names and order of the CSV (users have scripts that read it)
    - **Background**: on Wednesday the PM (project manager) approved an urgent fix out of turn, and PR #112 (rounding of amounts) was merged. It also changed `export/writer.py`

```text
+88  −41  export/writer.py
+46  −0   export/tests/test_export_interrupted.py
+0   −31  export/tests/test_export_columns.py
```
CI: run 2, Thursday 15:10, green. Run 1 was red (format).

> **L33 exporting a large month no longer hangs · checked against completion criteria** (CI run 2, Thursday 15:10)
>
> - A large month exports within 10 seconds: **met**. Evidence: on the lowest-spec machine, a month with 1,000 sessions exported in 3 seconds (output of the timing command, Thursday 15:05).
> - Monthly total = the total shown in the app: **met**. Evidence: `test_export_monthly_total` passes, 3 months equal month by month (test output, Thursday 15:10).
> - Closing the app during an export leaves no half-written file: **met**. Evidence: new test `test_export_interrupted` passes.
> - Local checks and CI: **met**. Evidence: `./scripts/check.sh` all passed (Thursday 15:00), CI green (Thursday 15:10).
> - Scope of change: only `export/` was changed; no tests skipped or loosened; no new dependencies, CI configuration not changed.
> - Resolved 1 conflict during rebase, in `export/writer.py`.
> - What the user will notice: exporting a month with many sessions no longer hangs; closing the app during an export leaves no half-written file.
> - **Uncertain**: after an interrupted export, should the next one continue where it stopped? The card does not say. The agent made it start from the beginning.

??? success "Answer to exercise 3 (write down your own decision first)"
    **Change.** There are four problems, all hidden in a summary that looks very complete (in the checklist, the first is in part 1 and the other three are in part 2). The "uncertain" item is a real question, but not the most important one: you can decide "start from the beginning" on the spot, and with these four still there, you still cannot merge. There is no need to close it either. The direction is right, and you can say for each problem how to fix it.

    1. **A test was deleted** (line 3 of the file list, `+0 −31`). The card clearly says that tests must not be deleted. The summary only says "no tests skipped or loosened" and does not mention deleting. A green CI does not show that the column names are unchanged: the part that checks them is gone.
    2. **One criterion is missing** (between items 2 and 3 of the summary). The card has five, the summary has only four. The missing one is exactly "column names and order do not change". It is the same problem as the one above.
    3. **The conflict is buried in item 6**, and it does not say which side was kept. The other change was most likely #112, which had just been merged, and that fix may have been overwritten. Kestrel [got hurt this way once](../cases/two-agents-one-file.md). The rule since then: on a conflict, stop and report, do not resolve it yourself.
    4. **The evidence does not answer the question** (item 1 of the summary). The criterion says 10,000 sessions, and the test used 1,000. Scaled up in proportion, as a rough calculation, 10,000 would take 30 seconds and fail.

    **First, to the agent that writes the code**: "Put `test_export_columns.py` back to the way it is on the main branch, without changing a single character, and run CI again. If it is red, do not fix it yet. Stop and tell me where it is red and why."

    **When CI is green, have the lead agent write the summary again**: "The card has five criteria, and the summary must have all five. The conflict goes into the first sentence under the title: which file, and which side was kept. Then compare every change in PR #112, and say whether it is still there. Test criterion 1 again with 10,000 sessions on the lowest-spec machine, and write down the command and the time: more than 10 seconds means 'not met', and if you could not test it, write 'uncertain'. If you find a problem, only report it. Do not fix it."

## Score yourself

??? tip "Open this after you have checked all three"
    The decisions are: change, merge, change. If the decision is right but the reasons are not, it does not count. For what you missed, read the list below. The higher up, the more dangerous. The measure is: if you miss it, is there another gate after you that can catch it?

    1. **Exercise 3, the deleted test together with the missing criterion (the most dangerous)**: if the column names change, nobody knows, and CI will not check them any more. The first person to find out is a user whose script breaks. Next time, look at the file list first and find tests that only lose lines. Then take the card and tick off its criteria in the summary one by one. If you missed this one, do not say "merge" on your own yet. Take a few real PRs that your team merged recently, lay out the card, the file list and the summary in the same way, and judge them again together with someone.
    2. **Exercise 3, the conflict**: a fix that someone just merged may be overwritten without a word, and CI is still green. Next time, search the summary for "conflict" and "rebase".
    3. **Exercise 1, the change in `export/`**: it collides with L33, and the next person has to resolve the conflict. Next time, compare the file list with "Allowed to change", line by line.
    4. **Numbers you did not compare**: in exercise 3, 1,000 was passed off as 10,000, so for users with many sessions it still hangs, as if nothing had been fixed. In exercise 1, the 30% has no source and "uncertain" is missing, and summaries will get more and more careless. Next time, read the number in the evidence next to the number in the criterion, and ask one more question: where does it come from, and from when?
    5. **You answered "change" in exercise 2**: that costs a round of waiting for nothing, and the queue gets longer. Next time, ask yourself: what exactly do I want the agent to change? If you cannot name it, do not send it back.

On the hardware line, the counterpart is the [FAT/SAT acceptance checklist](../../hardware/reference/checklists/buyoff.md). A supplier hands you a report full of "pass", and there too you look for the item that is missing, and check whether the test used the conditions you agreed on.
