---
source: hardware/cases/yield-drop-after-transfer.md
source_sha: 1c06fc1d6777
---

# Yield drops 3 points after a line transfer

> Tags: line transfer · overseas site · yield · side-by-side comparison · R1 R10 R18

## Situation

A dispensing, assembly and inspection line was moved from a factory in China to CM F's (contract manufacturer F's) factory in Vietnam. On the original line in China, FPY (first pass yield) had been stable at 98.6% for the last 4 weeks. After the equipment was restarted, a small comparison batch gave an FPY of only 95.4%. The main defects were glue overflow and insufficient glue. AOI (automated optical inspection) also rejected more parts than before. The customer's requalification was two weeks away. The original line had already stopped, and stock would last only 18 days.

The customer's first reaction: something happened to the equipment during shipping. The equipment engineers' first reaction: the local workers were not skilled enough.

## Decision

Possible options:

1. Adjust the dispensing parameters by experience, and get yield up first.
2. Ask to delay requalification, and go back to China to find the cause.
3. **Compare item by item against the baseline, and first find out which variable changed.**

We chose 3. The reason: before taking the line apart, we had kept a full baseline (parameters, golden samples, environment, consumable batches), so we could compare. Adjusting parameters directly might bring yield up. But requalification asks for "the same as the original line". An adjustment we cannot explain would get questioned in the audit. Delaying requalification was the last resort, and the stock would not last.

## What we did

1. **First, rule out the equipment itself.** The parameter and program checksums matched the backup. We re-tested with the golden samples that came with the equipment. AOI's results on the golden samples matched the records from the original line. The equipment had not changed.
2. **Compare the environment.** In the baseline, humidity in the China workshop was about 45%–55%. In the Vietnam workshop we measured 70%–80%. Temperature was also 3–4 °C higher. This was the biggest variable.
3. **Compare consumables.** The glue was the same model from the same supplier. But the batch came from the Vietnam warehouse, and after arrival it had sat in a warehouse without temperature control for two weeks.
4. **Break down the defects:**
    - Glue overflow and insufficient glue: glue viscosity changes with temperature and storage conditions. With the same dispensing parameters, the amount of glue was different. About 2.2 points.
    - The extra AOI NG (no good): the ceiling lights in the workshop were different from the ones in China. Ambient light got into the vision station. Most of these parts passed a manual re-check, so it was overkill (good parts rejected). About 0.8 points.
5. **Actions:**
    - Added local temperature and humidity control in the dispensing area. Glue is stored cold as the specification says, brought back to room temperature before use, and the opening time is recorded.
    - Added a light shield on the AOI station, re-confirmed the light source parameters, and locked them after the golden samples tested the same as before.
    - Both changes went into the change list, and we reported them to the customer ourselves at requalification.
6. **Daily update in English.** We sent the customer a comparison table with: "baseline / current / reason for the difference / action / expected recovery date".

## Result

- After one week, FPY was back to 98.3%. In the second week it was 98.7%. Requalification passed on the original schedule.
- During the audit, the customer looked closely at the baseline comparison table and the change list, and asked no further questions.

## Lessons learned

- **What we did right**: before taking the line apart, we also kept the environment and consumable batches in the baseline. When we compared, we could see at once which variable had changed.
- **What we would do differently**: before leaving China, we should have checked the local workshop's temperature and humidity data against the glue specification. Then environmental control would have been ready together with the equipment, instead of being found after the restart.
- **Principle**: a line transfer is measured against "the same as before". First find which variable changed. Then touch the parameters.
