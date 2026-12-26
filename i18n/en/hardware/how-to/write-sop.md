---
source: hardware/how-to/write-sop.md
source_sha: de91d074a7ab
description: "How to write a one-page SOP (work instruction) for a production-line station, so that a new operator can work correctly and safely, plus common problems."
---

# Write an SOP (work instruction)

On a production line, this handbook suggests making the SOP (Standard Operating Procedure) a one-page **WI (Work Instruction)** posted at the station. The goal: a new person reads it and can then operate **correctly and safely**.

**Result**: an SOP that operators can follow and get the same result every time.

## Steps

1. **Watch on the line**: see how a skilled operator does the job, and record every motion and its time. Do not write it sitting in the office.
2. **Break it into steps**: one motion per step, one sentence per step, starting with a verb ("Place", "Press", "Confirm").
3. **Mark the key points**: for each step, mark the two kinds below ("steps + key points + reasons" comes from the TWI job instruction method, where safety is always a key point[^twi])
    - **Quality key points** (skip one and you make a defect): for example, "Check the product orientation, notch to the left"
    - **Safety key points** (skip one and someone gets hurt): for example, "Press and hold the start buttons with both hands; let go only after the motion stops"
4. **Add pictures**: each step gets a photo or a diagram showing the position and direction. In one small experiment, pictures with text scored lower on mental demand than text alone, but assembly quality showed no clear difference[^pic]. This handbook suggests adding pictures and keeping the words and the checks too.
5. **Try it out**: have someone who has never done the job follow the SOP. Record where they get stuck, and fix it.
6. **Sign off and release**: process, quality and production sign it. Mark the revision and effective date. **Before that date, train the operators on every shift on the new version**, and record who was trained; see [Line training and running a small team](../../core/how-to/team-and-training.md). On the date, collect the old revision.
7. **Change management**: when a parameter or step changes, update the SOP at the same time, through the change process. Here too, train people first, then let the new version take effect.

## SOP documents for a piece of equipment

| Document | Content |
|---|---|
| Operation SOP | Start-up, production, changing material, stop, shutdown |
| Changeover SOP | Switching fixtures, programs and parameters when the product model changes |
| Routine check sheet | Items and standards to check every shift / day / week |
| Maintenance SOP | Planned maintenance items, intervals, methods, wear-part replacement |
| Abnormality handling SOP | How to handle common alarms, and when to call an engineer |

The split into five is this handbook's own; they can also be one manual. The content must be there: for machines sold in the EU, the law requires the instructions to cover, where applicable, putting into service, what to do after a breakdown or a blockage, and adjustment and maintenance.[^manual]

For the template, see the [SOP template](../reference/templates/sop.md).

## Common problems

- **Too long**: if it does not fit on one page, ask whether it is too detailed or should be split into two.
- **Only words, no pictures**: at the station there is no time to read long paragraphs.
- **Does not match reality**: the way of working on the line changed, but the SOP was not updated. Audit it regularly.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the key-point method, the study on pictures with text, and what a machine's instructions must cover. See the footnotes.
    - This handbook's advice: the one-page length, the order of the seven steps, the trial with a new person, the three sign-offs, training before the new version takes effect, and the split into five documents.

## Check yourself

1. Which two kinds of key points must each step of an SOP mark?
2. Why should you have a new person try the SOP after you write it?
3. Into which five SOP-type documents does this handbook split the equipment SOP?

??? note "Answers"
    1. Quality key points: skip one and you make a defect. Safety key points: skip one and someone gets hurt.
    2. The writer knows the job too well to see what is missing. Where a new person gets stuck, that step needs a change.
    3. Operation SOP, changeover SOP, routine check sheet, maintenance SOP, abnormality handling SOP.

## Next step

Choose one station. Watch a skilled operator do the job, and write down each motion and its time. Fill in the [SOP template](../reference/templates/sop.md), then have someone new try it.

[^twi]: TWI (Training Within Industry) is a US training program from the 1940s: the [2006 version of the Job Instruction card](https://www.lean.org/wp-content/uploads/2021/01/TWI-Job-Instruction-Card.pdf) (list the important steps, pick out the key points and reasons; safety is always a key point) and [Bulletin No. 2-C](https://www.govinfo.gov/content/pkg/GOVPUB-PR32_4000-82bd222304cdb7d39d9b4ff67645adbe/html/GOVPUB-PR32_4000-82bd222304cdb7d39d9b4ff67645adbe.htm) (November 1940; key points are the knacks that let a worker do the job quickly, easily and safely). The "reasons" were added in later versions.
[^pic]: Li et al., [Effects of Information Content in Work Instructions for Operator Performance](https://research.chalmers.se/publication/510359/file/510359_Fulltext.pdf), Procedia Manufacturing 25 (2018). 12 people built small LEGO models. Only 3 of them had text alone, and the authors say that further tests are needed, so treat it as a hint only.
[^manual]: EU Machinery Directive 2006/42/EC, [Annex I, section 1.7.4.2](https://www.legislation.gov.uk/eudr/2006/42/annex/I), items k, q, r and s. Regulation (EU) 2023/1230 applies from January 20, 2027; see the [summary by EU-OSHA](https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery). This section moves to Annex III; see [CEN's comparison of the two](https://boss.cen.eu/media/BOSS%20CEN/ref/machinery_main-changes_annex1_md_annex3_mr.pdf).
