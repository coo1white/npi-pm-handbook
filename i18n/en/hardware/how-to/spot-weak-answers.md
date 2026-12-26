---
source: hardware/how-to/spot-weak-answers.md
source_sha: 9b909710d2a6
---

# Quality sense: spot a weak answer early

**A weak answer leaves something out: a count, a limit, how it was measured, or what changed.** You don't need to be a quality engineer to hear that. You need four questions.

## Try it first

Three answers from a morning meeting. The numbers are made up. Which ones would you send back?

- **A.** "Yield is 98%, so we're fine."
- **B.** "It was operator error. We've retrained the person."
- **C.** "Leak failures went from 2 in 500 to 11 in 500 on Tuesday, when we opened a new glue lot. That lot is on hold, and so is everything we built with it. We'll retest with the old lot tonight and report at 9."

??? question "Which ones to send back, and why"
    Send back A and B. A gives no target and doesn't say if reworked units are counted. B explains why one person slipped, but not why the mistake could happen or why nobody caught it. C is strong even though the cause isn't proven yet: it has counts, a change, an action and a time.

## Four questions for any answer

1. **How many, out of how many?**
2. **Against which limit?** Who set it, and when?
3. **How was it measured?** Has the gauge been checked?
4. **What changed?** New lot, new person, new setting, new tool?

## Ten answers to question

Handbook advice, apart from the lines with a source.

| You hear | What's missing | Ask |
|---|---|---|
| "It passed inspection." | A sample can pass while the lot still holds bad parts ([example](../reference/quality-tools.md#aql-example)) | How many did you check, and how many did you find? |
| "We tested 30 and found nothing." | With 0 out of 30, the true rate could still be about 10%[^three] | How many do we need to show it's under our target? |
| "Yield is 98%." | First pass, or after rework? | What's the first pass yield, and what's the top defect? |
| "Cpk is 1.5." | How many parts, and was the process stable? One mold cavity or all of them mixed? | Can I see it by cavity and by machine? |
| "Operator error." | Why the mistake was possible, and why it got through | What would stop the next person doing the same? |
| "We'll check 100% from now on." | People miss things. A study of visual inspection put the industry average at about 80% of bad parts caught[^see] | What replaces this check, and by when? |
| "Same as last time." | What did change? | Same lot, same tool, same setting, same version? |
| "The supplier says it's fine." | Their data, for this lot | Can we see their report, and did we measure it ourselves? |
| "No customer complaints." | How many shipped, and for how long? | How many are in use, and since when? |
| "We couldn't reproduce it." | Whether you tested the way the customer uses it | Same temperature, same load, same version as theirs? |

## Ten minutes on the line

Handbook advice. Go once a week, at a different hour each time, and sometimes at night.

- **Ask one operator:** which defect is the worst one here, and how do you spot it?
- **Compare** the version on the work instruction with the latest one.
- **Look in the red bin.** Are the parts labeled, and does the count match the report?
- **Ask when the gauge was last checked,** and look at the sticker.
- **Find the sample part** they compare against. Is it signed and still in date?

If any one of them doesn't match, tell the shift lead and your quality contact right away. If bad parts could get out, or somebody could get hurt, ask for a stop now. Don't change how the operator works yourself.

## Where your job ends

You ask, and quality judges. If the answer still sounds weak after the four questions, say what's missing and agree on a time to get it. Don't write the cause, change the number or fill the gap yourself.

A good closing line: "So we know the count and the limit. We don't know what changed. Can we have that by 4 p.m.?"

## Check yourself

1. Somebody tells you "0 defects in 60". About how high could the real rate still be?
2. Turn "operator error" into two questions.
3. Which of the four questions does "Cpk is 1.5" leave open?

??? note "Answers"
    1. About 5%, because 3 ÷ 60 = 0.05.
    2. Why was the mistake possible? Why did nobody catch it?
    3. All four, in part: how many parts, against which limits, how they were measured, and if anything changed while they were made.

## Next step

In tomorrow's morning meeting, pick one "no problem" answer, ask "how many out of how many?", and agree on a time for the missing number. To look for the cause, see [Root-cause thinking](../../core/explanation/root-cause-thinking.md).

[^three]: The [rule of three](../../core/reference/glossary.md#rule_of_three): with 0 defects in N parts, the true rate is at most about 3 ÷ N, at 95% confidence. Here 3 ÷ 30 = 10%.
[^see]: Sandia National Laboratories, [Visual inspection reliability for precision manufactured parts](https://www.sandia.gov/research/publications/details/visual-inspection-reliability-for-precision-manufactured-parts-2015-12-01/), 2015, abstract. In the study itself inspectors caught 85% of the bad parts and also rejected 35% of the good ones.
