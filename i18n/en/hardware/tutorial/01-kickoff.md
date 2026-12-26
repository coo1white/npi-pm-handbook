---
source: hardware/tutorial/01-kickoff.md
source_sha: c5f1f4af6cde
---

# 1. Kickoff and requirements

**Goal**: take the customer's spoken, scattered requests and turn them into a specification that **both sides sign and that can be used for acceptance**. In every later dispute, both sides will go back to this document.

## What happened on the Falcon line at this step

Customer A's equipment engineer sent an ERS (equipment requirement specification) and a 3D model of the product, and asked for a concept and a price within two weeks. The ERS said UPH (units per hour) 600 and yield 99%. It did not say anything about incoming-material tolerances, changeover time, or how to connect to the MES (manufacturing execution system).

## What the PM (project manager) does

1. **Break down the requirements**: read the ERS line by line and mark each line "clear / vague / missing". Put the vague and missing items into a **Q&A list** and send it to the customer to confirm. Ask about site conditions (voltage, air pressure, floor load, cleanliness, network) even if the ERS does not mention them, and ask for values.
2. **Set the acceptance criteria**: Is UPH calculated from the theoretical CT (cycle time), or measured in a continuous 4-hour run? Does yield count defects from incoming material? How many samples for Cpk (process capability index)? **If these are not written down at kickoff, an argument at acceptance is likely.** The acceptance protocol is based on the requirement specification, and it is approved before the test.[^urs] Put the answers in the "How to verify" column of the line-by-line reply.
3. **Quote**: where you have no answer yet, write an assumption and build it into the concept and the price. Get management's approval of the price in writing before you send it to the customer. See [Price the job and hand it over](../how-to/quote-and-handover.md).
4. **Get both sides to sign**: put a version and a date on the line-by-line reply to the ERS and on the acceptance criteria. Have them signed by the people with authority to sign, at the customer and on your side. Finish this before the design is frozen at the latest; until both have signed, do not freeze it.
5. **Internal kickoff meeting**: get mechanical, controls, vision, process, purchasing and quality aligned. Make clear each person's deliverables and their first milestone. The [kickoff meeting with the customer](../../english/kickoff-meeting.md) is a separate one, also in week 1.
6. **Set up the basic project files**: the project master schedule (milestone level), the [MIL](../../core/reference/templates/mil.md) (master issue list), the contact list, the RACI (for each task: who does it, who has the final say, who to ask first, who to tell afterward; only one person can have the final say[^raci]), and the [weekly report template](../../core/reference/templates/weekly-report.md).
7. **Register risks**: make the first version of the risk register. It must include at least technical risks (new processes, accuracy at its limit), delivery risks (long-lead parts), and commercial risks (payment milestones). For how to write them, see [Start a risk register on day one](../../core/how-to/risk-register.md). There is no line yet, so decide which risk comes first by how many days and how much money each one could cost.

## Deliverables

- [ ] Concept and quotation, approved by management in writing
- [ ] Line-by-line reply to the ERS (Compliance Matrix: for each line, write "comply / partially comply / do not comply + explanation + how to verify", and give each line a number and the document it comes from[^matrix]); see the [template and filled-in example](../reference/templates/compliance-matrix.md)
- [ ] Q&A list and the customer's replies; see the [template and filled-in example](../reference/templates/qa-list.md)
- [ ] Acceptance criteria (definitions and test methods for UPH, yield, Cpk, GR&R (gage repeatability and reproducibility) and OEE (overall equipment effectiveness))
- [ ] Both sides' signatures on the line-by-line reply to the ERS and on the acceptance criteria, with version and date
- [ ] Project master schedule v0.1 (see [Build a project schedule](../../core/how-to/build-schedule.md))
- [ ] Project organization and RACI
- [ ] Risk register v0.1

## Where it most often goes wrong

!!! warning "Common traps"
    - **Spoken promises never put on paper**: when sales says "no problem", the PM must follow up until it is in writing.
    - **UPH is not clearly defined**: a theoretical CT of 6 s is not the same as a measured UPH of 600. You must also subtract loading and unloading waits, material changes and alarm stops. At 85% OEE (overall equipment effectiveness), a line with a CT of 6 s makes only about 510 good parts per hour. The Falcon line wrote it as "measured over 4 consecutive hours, good parts ÷ 4 ≥ 600", then worked backward to a design CT ≤ 5.1 s. See the [worked example](../reference/metrics.md#uph-oee-example).
    - **Nobody owns incoming-material tolerances**: however accurate the equipment is, out-of-tolerance material ruins the result. In the ERS reply, write: "Incoming material must meet the drawing tolerances. Out-of-tolerance parts are not counted in yield."
    - **Site conditions are ignored**: voltage, air pressure, floor load, cleanliness, network. Ask early, especially for overseas factories. A reply that only says "OK" does not count; get the values.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the acceptance protocol is based on the requirement specification, each task has one accountable person, and each requirement has a number and a source. See the footnotes.
    - This handbook's advice: the "clear / vague / missing" marks, who signs and by when, the kickoff meeting and the list of basic files, the three kinds of risk to register first, and the common traps.
    - UPH 600, 4 hours and CT 5.1 s are contract values of the Falcon line (a fictional project). Use the values in your own contract.

## Check yourself

1. What goes into each row of the ERS Compliance Matrix?
2. Why must the UPH test method be set at kickoff? Give one example of what goes wrong if it is not.
3. What three kinds of risk must the first version of the risk register cover, at a minimum?

??? note "Answers"
    1. Comply, partially comply or do not comply, plus an explanation, how to verify it, a number, and which document it comes from.
    2. Otherwise you will argue at acceptance. For example, a CT of 6 s does not mean a measured 600: at an OEE of 85% it is only about 510 per hour.
    3. Technical, delivery and commercial.

## Next step

Give the specification signed by the customer and the Q&A list to engineering, and take them into the next step: [2. Design review and DFM](02-design-review.md).

[^urs]: [Control.com: How to Perform a Factory Acceptance Test](https://control.com/technical-articles/how-to-perform-a-factory-acceptance-test/): the User Requirement Specification (URS) is the basis of the FAT protocol, and the protocol is prepared and approved before the FAT. The ERS on this page does the same job.
[^raci]: [PMI blog on RACI (July 2026)](https://www.pmi.org/blog/stakeholder-management-raci): several people can be Responsible for a task, but every task has exactly one Accountable person.
[^matrix]: The [requirements verification matrix in Appendix D of the NASA Systems Engineering Handbook](https://www.nasa.gov/reference/appendix-d-requirements-verification-matrix) gives every "shall" a unique identifier and states its source. "Comply / partially comply / do not comply" is this handbook's wording.
