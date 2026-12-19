---
source: core/explanation/humans-and-agents.md
source_sha: 9b1269575359
---

# How people and AI agents split the work

**The short answer**: AI coding agents make *doing* cheaper. They do not make *judging* cheaper. The rule for splitting the work: **the doing can be handed over; decisions and accountability cannot.** Merging, releasing, deleting and spending money always wait until a person says so clearly.

This rule is not only for software. Automated production lines have split work this way for a long time: machines do the repeated motions, and people make the judgments and give the go-ahead.

## An analogy

=== "Hardware"

    On a 3C (consumer electronics) automation line, a machine fastens a screw or dispenses glue every 6 seconds. It is faster and steadier than a person. But a machine does not do the following:

    - **First-article release**: after a changeover or a material change, a person checks the first unit and signs off before batch production starts.
    - **Concession**: when incoming material fails inspection but the line needs it urgently, it goes to a material review board (MRB), and a person with the authority decides in writing.
    - **Parameter changes**: a machine can run any parameter. Which parameter to change, and whether to revalidate after the change, is an engineer's decision, and it is recorded.
    - **Stopping and restarting the line**: a machine can raise an alarm. Whether to stop the line after a batch abnormality, and when to restart, is a person's decision.

    Operators do not just do whatever they like either: they follow the [SOP (standard operating procedure)](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/write-sop/) (in Chinese). The SOP spells out *how* to do the work and leaves the judgment to people.

=== "Software"

    In a software project, you can run several AI coding agents at once. One reads code to find problems, one writes a feature, one writes tests, one acts as a user and tries the product. Some tools call these parallel agents "agent teams" or a "swarm". Agents are faster than people, but these things are not handed to agents:

    - **Defining the product and the acceptance criteria**: what to build, and how far is "done". This is the PM's (project manager's) job and is not outsourced.
    - **Merging into the main branch**: an agent can open a PR (pull request). A person decides whether to merge it.
    - **Releasing, deleting, spending money**: shipping a version, deleting data or a branch, buying a service, adding capacity. Each needs a person to say "do it" clearly.
    - **Risk acceptance**: releasing with known issues needs a person's written agreement. See [How to set up stage gates](stage-gates.md).

    Agents do not just do whatever they like either: they follow the `AGENTS.md` files in the repository root and in each folder. `AGENTS.md` is an SOP written for AI agents.

## What to hand over, what to keep

| Type | Examples | Who does it | Why |
|---|---|---|---|
| Repeatable, verifiable execution | Write code, write tests, edit docs, run checks | Agent | There is a definition of done; if it is wrong, CI (continuous integration) and review will catch it |
| Finding and suggesting | Review the current state, suggest improvements, try the product to find problems | Agent | An extra point of view costs very little; a person picks which suggestions to take |
| Summarizing | Turn the changes in 10 PRs into one short summary | Agent | Saves people reading time, but the summary must trace back to the source |
| Judging "is it done?" | Check against the definition of done | Agent checks first, person gives final review | The agent checks the mechanical part; the person checks whether the problem is really solved |
| Defining goals and criteria | Product definition, acceptance criteria | Person | If the definition is wrong, the faster the work goes, the more wrong it gets |
| Actions that cannot be undone or that cost money | Merge, release, delete, pay | Person says so clearly | Once done, it cannot be taken back; a person is accountable |
| Risk acceptance | Pass a gate with open issues | Person agrees in writing | Someone has to own the consequences |

One way to decide: **if this step goes wrong, can you undo it before anyone else notices?** If you can, let the agent do it first and check afterward. If you cannot, wait for a person to say so first.

## Working rules for agents

The rules below apply to people and agents alike. But agents need them written down more, because an agent will not "remember that something went wrong last time".

1. **Actions that cannot be undone wait for clear words.** Merging, releasing, deleting and spending money wait until a person says "do it". "Looks fine" does not count.
2. **Get the latest data before you report.** Do not report progress from an old local copy or a cache from last time. Fetch first, then report.
3. **Every progress number has a source and a time.** "74 new commits (main repository remote, fetched Dec 15 09:00)", not "lots of commits".
4. **When a result contradicts what a person knows, check first.** If the person says "we merged 5 PRs yesterday" and the data says "no commits for 6 days", suspect the data first. See the case [The progress report was wrong](https://coo1white.github.io/npi-pm-handbook/software/cases/stale-progress-report/) (in Chinese).
5. **Try it before you say whether it can be done.** Do not say "this can't be done" from memory. Run it first.
6. **Each rule lives in one place only**; everywhere else just links to it. If two places each write it out, sooner or later they will disagree.
7. **Search before you write a new rule.** It probably exists already, just in the wrong place.

These rules go into the repository's `AGENTS.md`: global rules in the root, and each folder's own rules in that folder. For how to write them, see [Write a task card for an AI agent](https://coo1white.github.io/npi-pm-handbook/software/how-to/write-agent-task-card/) (in Chinese).

## Common misunderstandings

- **"More agents means people can look less"**: it is the other way round. More agents means more output, and more things that need a person's judgment. If people's review capacity does not grow too, more agents only pile up unmerged PRs. See [Why the bottleneck moved from writing code to acceptance](https://coo1white.github.io/npi-pm-handbook/software/explanation/review-is-the-bottleneck/) (in Chinese).
- **"The agent says it's done, so it's done"**: the agent checks against the definition of done that you wrote. If your definition is vague, the agent will make decisions for you wherever it is vague.
- **"When something goes wrong, it's the agent's fault"**: an agent does not bear the consequences. In the review, ask "which check should have stopped it?" This is the same question [FACA](../how-to/write-faca.md) asks: "why did it escape?"

**On the other line:** for how machines and operators split the work on the hardware line, see [Write an SOP](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/write-sop/) (in Chinese). For the full map between the two lines, see the [hardware ↔ software crosswalk](../reference/crosswalk.md).
