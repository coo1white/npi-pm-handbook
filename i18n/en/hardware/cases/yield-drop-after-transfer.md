---
source: hardware/cases/yield-drop-after-transfer.md
source_sha: 3516ed12053b
---

# Yield drops 3 points after a line transfer

> Tags: line transfer · overseas site · yield · side-by-side comparison · R1 R10 R18 ([what the R numbers mean](index.md))

## Situation

A dispensing, assembly and inspection line was moved from its original factory to an overseas factory of CM F (contract manufacturer F). On the original line, FPY (first pass yield) had been stable at 98.6% for the last 4 weeks. After the equipment was restarted, a small comparison batch gave an FPY of only 95.4%. The main defects were glue overflow and insufficient glue. AOI (automated optical inspection) also rejected more parts than before. The customer's requalification (its approval of the line in the new factory) was two weeks away. The original line had already stopped, and stock would last only 18 days.

The customer's first reaction: something happened to the equipment during shipping. The equipment engineers' first reaction: the local workers were not skilled enough.

(The situation and the numbers are rewritten or fictional.)

## Decision

Possible options:

1. Adjust the dispensing parameters based on experience, and get yield up first.
2. Ask to delay requalification, and go back to the original factory to find the cause.
3. **Compare item by item against the baseline, and first find out which variable changed.**

We chose 3. The reason: before taking the line apart, we had kept a full baseline (parameters, golden samples (parts already known to be good or bad), environment, consumable batches), so we could compare. Adjusting parameters directly might bring yield up. But requalification asks for "the same as the original line". An adjustment we cannot explain would get questioned in the audit. The price was a few days of comparing with no gain in yield. With two weeks left before requalification, we could afford that. Delaying requalification was the last resort, and the stock would not last.

## What we did

1. **First, rule out the equipment itself.** The parameter and program checksums matched the backup. We retested with the golden samples that came with the equipment. AOI's results on the golden samples matched the records from the original line. The programs and parameters had not changed. But there were only a few golden samples. They could not fully show false calls on borderline parts, and they could not prove that the dispenser still put out the same amount of glue.
2. **Compare the environment.** In the baseline, humidity in the original workshop was about 45%–55%. In the new workshop we measured 70%–80%. Temperature was also 3–4 °C higher. Humidity had the biggest difference, but the biggest difference is not automatically the cause. We had to look at what each one affects:
    - **Temperature affects viscosity**: when it is warmer, glue gets thinner[^1]. So at the same air pressure and time, more glue most likely comes out (this handbook's reasoning).
    - **Humidity mainly affects curing**: glue that cures with moisture cures faster in high humidity[^2]. And if refrigerated glue is opened before it is back at room temperature, water condenses and gets into it.
3. **Compare consumables.** The glue was the same model from the same supplier. But the batch came from the local warehouse. The specification asked for cold storage, yet after arrival the glue had sat in a warehouse without temperature control for two weeks. A high storage temperature shortens the life of glue[^3]. One-component glue may also thicken early (a rule of thumb; the specification decides).
4. **Missed at the time, found only in the review: quarantine the suspect glue and the products made with it.** When we found that the glue had been stored badly, we should have stopped using that batch and quarantined it at once. Products made with it should have been labeled separately, held, and shipped only after the bond strength was confirmed.
5. **Break down the defects:**
    - Glue overflow and insufficient glue: together about 2.2 points of the drop. The two defects go in opposite directions, so they must be investigated separately. In a hot workshop, glue gets thinner and tends to overflow. After poor storage, glue gets thicker and there tends to be too little of it.
    - The extra AOI NG (no good): the ceiling lights in the new workshop were different from the ones in the original workshop. Ambient light got into the vision station. Most of these parts passed a manual re-check, so it was overkill (good parts rejected). This accounted for about 0.8 points.
    - The remaining 0.2 points or so (3.2 − 2.2 − 0.8) were spread over other defects, with no main cause.
6. **Actions:**
    - Added local temperature and humidity control in the dispensing area, to get the temperature stable first. Glue is stored cold as the specification says, brought back to room temperature before use, and we record when each container is opened.
    - Added a light shield on the AOI station, and reconfirmed the light source parameters. Golden samples alone cannot show the improvement. We also tested the good parts that had been wrongly rejected and known defective parts, and locked the parameters only when overkill had gone down and there were no escapes (missed defects).
    - Both changes went into the change list, and at requalification we told the customer about them before they asked.
7. **Daily update in English.** We sent the customer a comparison table with: "baseline / current / reason for the difference / action / expected recovery date".

## Result

- After one week, FPY was back to 98.3%. In the second week it was 98.7%. Requalification passed on the original schedule.
- During the audit, the customer looked closely at the baseline comparison table and the change list, and asked no further questions.

## Lessons learned

- **What we did right**: before taking the line apart, we also kept the environment and consumable batches in the baseline. When we compared, we could see at once which variable had changed.
- **What we would do differently**: before the move, we should have checked the local workshop's temperature and humidity data against the glue specification. Then environmental control would have been ready together with the equipment, instead of being found after the restart. The amount of glue dispensed (by weight) should also be in the baseline; after the restart, weigh it first, then compare.
- **One more step we missed**: glue that was stored badly must be quarantined. Products made with it need their own label, and they ship only after the bond strength is confirmed. Passing FPY does not mean the bond is strong.
- **Principle**: a line transfer is measured against "the same as before". First find which variable changed, and explain how it causes the defect. Only then adjust the parameters.

[^1]: [ASSEMBLY: Viscosity Control Is Critical for Dispensing Adhesives](https://www.assemblymag.com/articles/98244-viscosity-control-is-critical-for-dispensing-adhesives). In the article, one sealant goes from 64 °F (about 18 °C) to 78 °F (about 26 °C), and its viscosity drops from more than 8,000 cps to less than 4,000 cps. Glues differ a lot; the specification decides.
[^2]: [Permabond: Understanding climate factors related to choosing an adhesive](https://permabond.com/understanding-climate-factors-related-to-choosing-an-adhesive/). Glues that cure with moisture include cyanoacrylates (instant glue) and some polyurethanes, silicones and modified epoxies. For bringing glue back to room temperature before opening, see [Permabond: Storage and Shelf life of Cyanoacrylate Adhesives](https://permabond.com/storage-shelf-life-cyanoacrylate-adhesives).
[^3]: [Bostik: Influence of temperature](https://www.bostik.com/files/live/sites/shared_bostik/files/documents-brochures/Global/Bulletins/Bostik-Global-bulletins-Fact-Sheet-FS013-Influence-of-temperature.pdf).
