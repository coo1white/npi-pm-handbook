---
source: software/how-to/write-agent-task-card.md
source_sha: 8f1b5b70c153
---

# Write a task card for an AI agent

A task card is a one-page brief that you give to an AI coding agent. It says **what to do, when the work counts as done, and what the agent must not touch**. One card maps to one line of work, one branch, and in the end one PR (pull request).

**Result**: the agent does not have to guess what you mean. When it hands the work back, you can compare it with the card and decide in a few minutes whether it is done.

## Why write a card

If you tell a person "fix the export feature", they will ask questions. An agent may not ask. Where the request is vague, it **makes the decision for you**. Then it quickly and confidently hands back something you did not want. A task card makes those decisions in advance.

The time you spend writing the card is the time you save later in review.

## Fields every card needs

See the [task card template](../reference/task-card-template.md). At a minimum, a card has:

| Field | What to write | What happens if you write it badly |
|---|---|---|
| Goal | One sentence: whose problem it solves, and what problem | The agent follows the words literally and solves the wrong problem |
| Done criteria | A few checkable items. Each one can be answered "yes" or "no" | You cannot tell whether it is done. You can only go by feeling |
| Do not touch | Folders, interfaces, data formats, CI configuration, dependencies | The agent changes another line's area on the way, and causes conflicts |
| Scope | The folder the agent may change (ideally only one) | Changes are spread everywhere, and the review is hard to read |
| Background links | The related issue, the definitions in the product definition, the rule files | The agent invents its own definitions |
| When to stop and ask | Which situations it must not decide by itself | The agent makes its own choice at a key decision point |
| What to hand back | A PR plus a short summary: what changed, how it was verified, what is left | You have to work backward from the code to see what it did |

## Steps

1. **Start from an issue or a review suggestion.** One card solves one thing. If one thing needs changes in two folders, split it into two cards and put them in order.
2. **Write the done criteria first, then the goal.** First ask "how will I accept this?". Then the goal becomes clear by itself. At least one done criterion must be **checkable automatically** (a test passes, or a command gives a certain output).
3. **Write what the agent must not touch.** By default, list: the CI configuration, the dependency manifest, folders that other lines are changing, external interfaces and data formats. To change any of these, open a separate card, and let a person decide.
4. **Write the conditions for stopping to ask.** Common ones: a new dependency is needed; a data format must change; one of the done criteria cannot be met; the problem turns out to be bigger than the card says.
5. **Link to definitions. Do not copy them.** If the product definition says how "landed" is counted, put a link in the card. Do not write the definition again. One rule lives in one place only.
6. **Read the card yourself.** Imagine you are a new person on your first day and you only have this card. Can you start? Do you know when the work counts as done?

## A good card and a bad card

!!! failure "Bad card"
    Fix the export feature. The exported data is wrong.

!!! success "Good card"
    **Goal**: make the monthly cost that users export match the cost shown in the app, so they can check it against their bills.

    **Done criteria**:

    - Export a CSV from the test data set. Each monthly total equals the total shown in the app (covered by a new test).
    - Rows for subscription users carry an "estimate" label (the definition is in the "Cost" section of the product definition).
    - All existing tests pass.

    **Scope**: change only the `export/` folder.

    **Do not touch**: `core/pricing/` (another line is changing it), the CI configuration, the dependency manifest, the CSV column names and their order (users have scripts that read them).

    **Stop and ask**: if you find that the number shown in the app is the wrong one; if you need to change a column name.

    **Hand back**: a PR plus a summary (what changed, how it was verified, what is left).

## Common problems

- **The card keeps getting longer**: if it is longer than one screen, it usually holds two things. Split it.
- **All the done criteria are "did something"**: "changed the export logic" is not a done criterion. "The export total equals the total in the app" is. Write the result, not the action.
- **Every card repeats the general rules**: put the general rules in `AGENTS.md`. The card only says what is special about this one piece of work.

## Check yourself

1. What fields must a task card have, at a minimum?
2. Why should you write the done criteria before the goal?
3. What kinds of things should "Do not touch" list by default?
4. The product definition already has the definition. Should the task card copy it or link to it? Why?

On the hardware line, the counterpart is the [SOP (standard operating procedure) work instruction](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/write-sop/) (in Chinese). Both write down "how to do it, and to what standard" for the person who does the work, and keep the judgment with the person who writes it.
