---
source: core/how-to/run-8d.md
source_sha: 8b5b2975b66e
---

# Run an 8D: from complaint to closure

**Result**: the customer agrees in writing to close it. Your process can no longer make the same defect, and if it ever did, the defect could not get out.

<div class="figure" data-figure="8d-path"></div>

8D (Eight Disciplines) is a sequence for solving a problem as a team: **first stop the bad parts, then find the cause, then fix it so that it can't come back, and last close it with the customer.** The "8D report" that a customer asks for after a complaint is a numbered record of what you did at each step and the evidence for it.

Every step below uses the same made-up example: a lid that pops open after assembly.

??? note "Example: the lid pops open after assembly"
    This made-up example runs through the whole page. All the numbers are invented, and "we" are an invented supplier.

    We make **lid assemblies** for an earbud case for Customer A, with 1 magnet in each lid. Customer A fits the lid to the case body, and the magnets on the two sides hold it closed. If our magnet is in backwards, the lid pops open. We can't see this ourselves, because we make only the lid and don't fit it to a body. The lot number is the production date: L0903 was made on September 3. The line runs one shift a day.

    **Monday, September 7, 2026, 09:05**: Customer A emails us. They assembled 300 units from lot L0903, and 8 lids don't stay closed. They want an 8D. This customer wants D0–D3 within 24 hours, and D4 and D5 within 10 working days. These deadlines are invented too. Real ones differ, see [When to open one](#when).

    Each step ends with the text that goes to the customer. You can adapt it. Reports use short sentences and no polite filler, with the facts, quantities and dates first.

??? note "Four terms to know: ERA, ICA, escape point, PCA"
    - **ERA** (Emergency Response Action): D0. It protects the customer at once and stops more bad parts from reaching them.[^q1]
    - **ICA** (Interim Containment Action): D3. A temporary action until the permanent one is in place and proved.[^as]
    - **Escape point**: D4. The earliest place in the process that should have found the problem.[^as]
    - **PCA** (Permanent Corrective Action): an action on the root cause that removes the problem for good.[^as]

## D0: Preparation and emergency response actions

**From the customer**: a complaint, 8 lids don't stay closed → **To D1**: the decision to open an 8D, one owner, and the shipments already stopped

**Handbook advice**:

1. **Answer the customer first**, within one hour. Say only three things: we got it, what we are doing, and when the next update comes. Don't explain the cause, and don't say "it's probably an isolated case".
2. **Stop the parts before you hold a meeting** (ERA): stop shipments, ask the customer to put their lot aside, and ask them not to use the lot in transit when it arrives.
3. **Name one owner.** Only this person speaks to the customer.
4. **Decide whether to open an 8D**, and write one sentence on why.

??? note "What published sources say"
    First decide whether an emergency action is needed to protect the customer[^q1]. Count how many parts are affected, stop shipping suspect parts, and open an 8D in your own system[^as]. Not every version has a D0: VDA and BSH start at D1[^vda][^bsh].

??? example "In the report, D0: Preparation and emergency response actions"
    *Complaint received Sept 7, 09:05. Emergency response action (ERA): by 09:40, shipments were stopped, and the customer was asked to hold lot L0903 and to quarantine lot L0904 on arrival. An 8D was opened because the root cause was unknown and nonconforming parts had reached the customer.*

## D1: Team

**From D0**: the decision to open an 8D, and one owner → **To D2**: a list of names, each with one specific job

**Handbook advice**:

- Pick a Champion who **can stop the line and approve the cost**. This person doesn't need to come to every meeting.
- A PM is a good choice for team leader: the PM looks after the schedule, the evidence and the customer. **People who know the technology draw the technical conclusions. The PM doesn't guess.**
- Give each person one specific job. "Support" is not a job.
- In the report, write names as well as roles, so that the customer knows who to ask. The names below are made up.

| Role | Job in this 8D |
|---|---|
| PM (team leader) | Schedule, customer contact, report |
| Quality engineer | How to do the 100% check in D3, and its numbers |
| Process engineer | Reproduce the defect in D4, update the PFMEA (process FMEA) |
| Equipment engineer | Change the equipment in D5 and D6 |
| Shift leader | The records from that day: who changed the tube, and when |
| Plant manager (Champion) | Approve a line stop, approve the cost |

??? note "What published sources say"
    A cross-functional team that knows the product and the process. It has a team leader, and a Champion who makes sure things get done and clears obstacles. At least one member has had 8D training[^as]. Vestas asks for 3 to 10 people[^vestas]. BSH calls the Champion a Sponsor: the head of a department who can guarantee the resources[^bsh].

??? example "In the report, D1: Team"
    *Champion: Robin (plant manager). Team leader: Sam (project manager). Team members: Kim (quality engineer), Jo (process engineer), Max (equipment engineer), Ash (shift leader).*

## D2: Problem description

**From D1**: people who know the product and the process → **To D3**: which lot, what defect, and the first count (8 / 300 pcs)

**Handbook advice**: write it so that nobody can argue with it. In 5W2H, "why" means why it counts as a problem, not what caused it.

| Question | Is | Is not |
|---|---|---|
| What | The lid pops open. Taken apart, the magnet is the wrong way round | Not a missing magnet, not a weak magnet |
| Which lot | L0903 | Earlier lots: the customer closed every lid, and all of them held |
| Which parts | 40 in the whole lot once all were checked, serial numbers 0293–0332, **in a row** | The parts before and after are good |
| How many | Popped open: 8 / 300 pcs. Magnet reversed: 40 / 2,000 pcs (2.0%) | Not scattered |

"40 in a row" is the most useful clue. One tube holds exactly 40 magnets. To see it, split the 40 parts. This is stratification.

<div class="figure" data-figure="8d-layer" markdown="1">

The data come from the 100% check in D3 and are added to D2 afterwards. The same 40 parts, split twice: by lot, only L0903 has them; by serial number, they are 40 in a row, exactly the number in one tube

</div>

So D4 starts here: did these 40 come from one tube, and where did that tube get reversed?

When you write it:

- **Don't write a cause.** "The operator put the magnet in backwards, so the lid pops open" states something as a fact before it is proved.
- In the first version, write the number you have (8 / 300 pcs). Update it after the 100% check, with the date.

??? note "What published sources say"
    Use 5W2H to turn the problem into facts you can count: who, what, where, when, why, how, how many[^asq]. Then compare what the problem is and is not (IS / IS NOT). Write facts only, with no answers and no conclusions[^vestas]. SAE asks you to check the description with the customer[^as].

??? note "Stratification: how to draw and use it"
    <div class="figure" data-figure="layer-plain" markdown="1">

    Stratification, the general form[^layer]

    - **When to use it**: The data come from several machines, shifts or suppliers
    - **What to collect**: Each value with its source: machine, shift, lot
    - **How to read it**: Once split, do the groups clearly differ?
    - **What to do next**: Find out what is different about the group that is off

    </div>

??? example "In the report, D2: Problem description"
    *On Sept 7, the customer reported that the lid did not stay closed on 8 of the first 300 units assembled from lot L0903. After a 100% sort of the lot, 40 of 2,000 lids were nonconforming (2.0%). In all 40, the magnet polarity was reversed. The serial numbers are consecutive, from 0293 to 0332. Lots before L0903 are not affected.*

## D3: Interim containment action (ICA)

**From D2**: what is wrong, and in which lot → **To D2 and D4**: the quantities in four places, and the 40 bad parts with their serial numbers

**Handbook advice**: set the suspect range first. Then prove that your check finds the defect. Then write the quantities in four places.

**Where the suspect range starts**: at the last point where you can prove the parts were good. We never checked the magnet direction, so our own records prove nothing. The customer can prove it: they closed every lid from L0902 and earlier. So everything from L0903 on is suspect.

**Before the 100% check, prove that it finds the defect.** The check is to test the direction of each magnet with a reference magnet. First try it on 8 lids that we made with the magnet reversed on purpose: it finds all 8. Then try it on 8 good lids: it rejects none.

| Place | Action | Checked | Found | Done |
|---|---|---|---|---|
| At the customer, L0903 | Send 2 people to check there | 2,000 | 40 (with the 8 the customer found) | Sept 8, 08:00 |
| In transit, L0904 | Check on arrival, before use | 2,000 | 0 | Sept 8, 08:00 |
| Our warehouse, L0905 | Quarantine, check all | 2,000 | 0 | Sept 7 |
| In process, L0907 | Stop the line, check all | 300 | 0 | Sept 7 |
| **Total** | — | **6,300** | **40** | — |

September 6 was a Sunday with no production, so there is no lot L0906.

Then write three more things:

- **Where the bad parts are now**: how many, where they are locked away, and what happens to them. If you don't say it, the customer has to ask.
- **Clean point**: from lot L0908 on, the direction of every magnet is checked before shipment, and the outer carton has a green label. Customer manuals use this term[^adient].
- **When the containment ends**: write it down, and don't decide it yourself. The rules differ, see D6.

**Before you start again**: restart the line only when you have proved that the 100% check finds the defect, and quality and production both agree. Before you ship, tell the customer the clean point, then get a yes from the person who can release. For who that is, see [Who decides](../../hardware/reference/quality-decisions.md).

??? note "What published sources say"
    Keep the defect away from the customer at once. Check that the containment itself works, and tell the customer as agreed before you ship again[^as]. Count every product that could be affected, and keep a record of the actions[^bsh].

??? example "In the report, D3: Interim containment action (ICA)"
    *Interim containment action (ICA): 100% magnet polarity check of all suspect lids. The check was verified on 8 known bad and 8 known good lids.*

    *Quantity checked: 6,300 (2,000 at the customer's site, 2,000 in transit and checked on arrival, 2,000 in our warehouse, 300 in process). Nonconforming: 40, all in lot L0903.*

    *Nonconforming parts: all 40 lids are marked, counted and locked in a red bin at the customer's site. They will be returned to us for analysis and then scrapped. None will be reworked or used.*

    *Clean point: lot L0908. From this lot on, 100% of lids are checked before shipment and each carton has a green label. The ICA stays in place until the customer approves its removal in writing.*

## D4: Root cause analysis and escape point

**From D2 and D3**: the clue "40 in a row", and the 40 bad parts → **To D5**: one occurrence cause and one escape cause with evidence, plus one possible cause not fully ruled out

**Handbook advice**: first list all the possible causes on a fishbone diagram, then ask further where you have evidence. Use 5 Whys for both chains, with evidence at every level. ASQ also asks for causes that are verified or proved[^asq].

How to read this diagram: the head is the problem, the six bones are six groups of causes, and each small bone is one cause. Its number leads to the table below. The word under it is the result so far.

<div class="figure" data-figure="8d-fishbone" markdown="1">

The example: why the magnet was reversed. Why we didn't catch it is a separate question, see Figure 3

</div>

Environment has no record. An empty bone doesn't mean there is no problem: in a real report, write what you checked, or who will check it and when.

| No. | Possible cause | How we checked | Result |
|---|---|---|---|
| <b class="no">1</b> | A whole tube loaded backwards | Machine log: the tube was changed just before 0293 and just before 0333. Reproduced: tube backwards, all 40 reversed | Most likely |
| <b class="no">2</b> | The tube fits both ways | The tube and holder: both ends look the same, only a sticker shows the right way | Confirmed |
| <b class="no">3</b> | The supplier filled the tube backwards | The filling record says OK. All tubes left from the batch match their stickers | Very unlikely, not impossible |
| <b class="no">4</b> | Nobody thought of it when the PFMEA was written | It isn't in the PFMEA for this station | Confirmed. A managerial cause; it doesn't make the defect directly |
| <b class="no">5</b> | The check misjudges good and bad | The customer's 8 lids really popped open, and taken apart, their magnets were reversed. The check also judged 8 bad and 8 good lids correctly | Ruled out |

Don't stop at <b class="no">1</b>: "the operator loaded it backwards" is not a root cause. Why was it possible? Because of <b class="no">2</b>. Why wasn't it prevented? Because of <b class="no">4</b>. Where there is evidence, keep asking with 5 Whys:

<div class="figure" data-figure="8d-five-whys" markdown="1">

Two chains, with the numbers from Figure 2. Each box gives the cause, then the evidence. Next to it is the action for that level. Cause 3 in Figure 2 is not fully ruled out; D5 action 2 catches it

</div>

- **The escape point** in this example is the sensor that checks only whether a magnet is there. That is what D5 has to fix.
- **"The operator loaded it backwards" is not a root cause.** Keep asking: why was it possible to load it backwards? For the method, see [Root-cause thinking](../explanation/root-cause-thinking.md).
- In this example, the last level of each chain is what BSH calls a managerial cause and Vestas calls a quality system cause.

**As soon as the root cause is known, ask: where else does the same cause exist?** Check other stations, other products and other lots. If you find it, extend the D3 containment to them the same day. Don't wait for D7.

In the example, 2 other stations use the same kind of tube. They make other parts for Customer A, which are not in the 6,300 in D3. The day the root cause is known, we hold their parts in the same four places too and test the direction of every magnet: 0 are reversed. From then on, both stations have their own 100% check, and every part is checked before it ships. This check ends only when both stations have the notched tubes (D7, September 22) and the customer agrees in writing.

??? note "What published sources say"
    Look for two causes, why it happened and why nobody noticed at the time[^asq][^bsh]. SAE calls the two places the generation point and the escape point[^as]. Causes must be proved, not guessed[^asq]. It is a root cause only if you can make the problem appear and disappear[^vestas].

    Some customers split it further. BSH wants a technical cause and a managerial cause for each of the two[^bsh]. Vestas wants a third chain: why the quality system didn't prevent it[^vestas].

??? note "Fishbone and 5 Whys: how to draw and use them"
    <div class="figure" data-figure="fishbone-plain" markdown="1">

    [Cause-and-effect diagram](../reference/glossary.md#fishbone_diagram), also called fishbone or Ishikawa diagram, the general form[^fish]

    - **When to use it**: You want every possible cause on the list
    - **What to collect**: Possible causes from people who know the line, each on its bone
    - **How to read it**: Which causes have evidence, and which are only guesses?
    - **What to do next**: Check each one with data, then ask 5 Whys

    </div>

    <div class="figure" data-figure="five-whys-plain" markdown="1">

    [5 Whys](../reference/glossary.md#five_whys), the general form[^five]

    - **When to use it**: One cause has evidence, and you want the cause behind it
    - **What to collect**: Evidence at every level: records, parts, a reproduced defect
    - **How to read it**: From top to bottom, can you answer "how do you know?" at every level? Read it from the bottom up with "therefore": it must still make sense
    - **What to do next**: Choose an action at a level that a system can control. You don't need all five

    </div>

??? note "The two chains as tables"
    | Level | Why it happened (occurrence cause) | Evidence |
    |---|---|---|
    | 1 | The magnet was the wrong way round | All 40 parts measured one by one |
    | 2 | At a material change, a whole tube of magnets went in backwards | Machine log: the tube was changed just before 0293 and just before 0333. Exactly one tube |
    | 3 | Both ends of the tube look the same and both fit. Only a sticker shows the right way | The tube and holder on the line |
    | 4 | When the PFMEA was written, nobody thought of "whole tube backwards" | It isn't in the PFMEA for this station |

    | Level | Why we didn't catch it (escape cause) | Evidence |
    |---|---|---|
    | 1 | Neither check covers magnet direction. The sensor at this station checks only that a magnet **is there** and that its height is right. Final inspection is visual, and you can't see the direction of a magnet | The records of all 40 parts say OK; the final inspection standard |
    | 2 | The control plan (what each station checks, and how) doesn't include magnet direction, although the drawing does | The drawing compared with the control plan |
    | 3 | When the control plan was written, nobody compared it with the drawing line by line | The review record has no such step |

??? note "Reproduce it, and check the other possible causes"
    **Reproduce it**: load a tube the right way, and all 40 lids are good. Load a tube backwards, and all 40 are reversed. Load it the right way again, and all 40 are good. You can make it appear and disappear, so this cause **can** produce this defect.

    **Check the other possible causes**: if the supplier had filled the tube backwards, that would also give 40 bad parts in a row. So we looked for two kinds of evidence. The supplier tested the direction when this tube was filled, and the record says OK. All the tubes left from the same batch match their stickers. A supplier error is now very unlikely, but not impossible, because the magnets in that tube are used up. That is one more reason why D5 needs an action that catches a reversed magnet from any cause.

??? example "In the report, D4: Root cause analysis and escape point"
    *Root cause of occurrence: the magnet tube fits in both directions, and only a sticker shows the right one. This failure mode was not in the PFMEA. Most probable direct cause: a full tube of 40 magnets was loaded backwards at a tube change. It was reproduced by making the problem come and go: tube reversed, 40 of 40 lids nonconforming; tube correct, 0 of 40. A filling error at the supplier is unlikely: the supplier's polarity test record for this tube is OK, and all remaining tubes from the same magnet batch are correct. PCA 2 also detects this case.*

    *Root cause of non-detection (escape): the sensor at the magnet station checks presence and height, but not polarity. Polarity is specified on the drawing but was missing from the control plan, because the plan was never compared with the drawing line by line. Escape point: the presence sensor at the magnet station.*

    *Containment extended after the root cause was found: two other stations use the same type of tube for other parts supplied to you. The same day, their parts in all four places were held and checked 100% for magnet polarity: 0 nonconforming. These parts are not included in the 6,300 in D3. At both stations, a separate 100% check before shipment stays in place until the notched tubes are in use there (D7) and the customer approves its removal in writing.*

## D5: Permanent corrective action (PCA)

**From D4**: one occurrence cause and one escape cause with evidence → **To D6**: two actions that worked in a trial

**Handbook advice**: list several actions, then choose. Error-proofing comes first. Anything that depends on people remembering comes last.

| Action | For which cause | Chosen? | Owner | Completion date |
|---|---|---|---|---|
| Add a notch to the tube and the holder, so that a reversed tube doesn't fit | Occurrence | Yes. Nobody has to remember anything | Equipment engineer | Sept 11 |
| Add a polarity sensor at the same station that stops the machine | Escape | Yes. It also catches a tube that the supplier filled backwards | Equipment engineer | Sept 11 |
| Make the sticker bigger, train again | Occurrence | No. It still depends on people looking | — | — |

**Ask the customer before you change the process**: some customers want to approve it first, and the rules differ. In the example, the customer approves it in writing on September 10, and the parts go in on September 11. Adient wants advance notice and written approval for every process change[^adient]. 3M wants written approval before you change tooling or equipment[^m3].

**Try it before it goes live**:

- The notch: 3 people each try 10 times to load a tube backwards. It doesn't fit in any of the 30 tries. Loaded the right way, it goes in smoothly all 30 times.
- The sensor: it rejects all 299 lids made with reversed magnets. Of 500 good lids, it rejects 1 by mistake (0.2%).
- 0 misses in 299 means that, at 95% confidence, the sensor misses no more than 1%. It doesn't mean "it never misses": see the [zero-failure table](../../hardware/reference/metrics.md#escape-zero). So we need both actions, not only the sensor.

??? note "What published sources say"
    Both root causes, occurrence and escape, need a permanent action. Before it goes live, confirm that it works and that it causes no new problem[^as][^bsh].

??? example "In the report, D5: Permanent corrective action (PCA)"
    *PCA 1 (occurrence): error-proof the magnet tube and holder with a notch, so that the tube fits in one direction only.*

    *PCA 2 (non-detection): add a polarity sensor at the magnet station. It checks 100% of lids and stops the machine if the polarity is wrong.*

    *Verification before implementation: 30 of 30 attempts to load a reversed tube failed. The sensor rejected 299 of 299 lids with reversed magnets, so with 95% confidence its miss rate is no more than 1%. False rejects: 1 of 500 good lids. The customer approved the process change in writing on Sept 10.*

## D6: Implement and validate the permanent corrective action

**From D5**: two actions that worked in a trial → **To D7**: actions that met the agreed evidence

**When can the containment end? The rules differ, and one company's document doesn't even agree with itself.** Always ask the customer.

**Handbook advice**: while the containment is running, make sure you can tell which check caught a bad part. The customer in this example wants to approve the removal in writing. So the 100% check and the new actions run side by side, and we count what each one finds separately.

**Example**: both actions are in place on September 11. First, repeat the loading trial on the production machine: a reversed tube doesn't fit in any of 30 tries. Then run one lid with a reversed magnet: the machine stops. Then run 5 days, September 14 to 18: 10,000 lids, 250 tube changes. The sensor stops the machine 19 times. We check those 19 lids again with the reference magnet, and all are good. These are false rejects, about the 0.2% we saw in D5. The temporary 100% check after the sensor finds 0 reversed magnets.

**Don't write "solved" yet.** Ask: if we had changed nothing, could the result also be 0? In this example there is a chance of about 20%. So agree with the customer in writing on the evidence needed to close, **before the run starts**. Here we agreed on three things:

1. On the production machine, a reversed tube doesn't fit in any of 30 tries.
2. The sensor catches all 299 lids with reversed magnets.
3. 5 days of production in a row (the customer sets how long), with 0 bad parts in the temporary 100% check. The first two show that a tube can't be loaded backwards, and that the sensor misses no more than 1% of reversed magnets (95% confidence). This one only shows that the change caused no new problem.

For how many units an ordinary defect needs, see [How many units to run for verification](write-faca.md#how-many-units-to-run-for-verification).

??? note "What published sources say"
    Once the action is in place, prove in normal production that it works. Vestas says to watch it over a long period[^vestas]. Update documents such as the PFMEA and the control plan[^as].

    When the containment can end, by company:

    | Who | Rule |
    |---|---|
    | BSH[^bsh] | Only after it is proved to work, and after agreeing with the customer |
    | 3M[^m3] | Keep it until 3M has reviewed and approved the corrective action |
    | SAE AS13000A[^as] | Remove it when no more nonconforming parts are found |
    | Vestas[^vestas] | Its own text differs: D3 says after validation, the validation part of D6 says **before** |

??? note "The calculation: where the 20% comes from"
    This mistake was rare from the start. The 6,300 suspect lids took about 158 tube changes, and only 1 went wrong. At that rate, there is a chance of about 20% that 250 changes all go right with no fix at all. Count the good lots before L0903 too, and the chance is even higher.

    The mistake happens per tube change, so the sample is the number of tube changes, not the number of lids. The [class A rule in the MIL page](run-mil.md#set-the-severity-first) asks for proof that the rate fell to one tenth. That would take about 4,740 tube changes, which we can't reach soon.

??? example "In the report, D6: Implement and validate the permanent corrective action"
    *PCA 1 and PCA 2 were implemented on Sept 11. On the production machine, 30 of 30 attempts to load a reversed tube failed, and the machine stopped when a lid with a reversed magnet was run.*

    *Validation: 10,000 lids and 250 tube changes from Sept 14 to 18, 0 nonconforming. False rejects: 19 (0.2%), all rechecked and conforming. Because this failure is rare, this run alone does not prove effectiveness. The evidence needed to close was agreed with the customer in writing before the run: 30 of 30 reversed loads blocked, 299 of 299 reversed lids rejected, and 5 production days with 0 nonconforming.*

## D7: Prevent recurrence

**From D6**: actions that met the agreed evidence → **To D8**: updated documents, and 2 more stations changed over

**Handbook advice**: ask "where else?" three times.

| Where else | What we did this time | Owner | Completion date |
|---|---|---|---|
| Other stations and lines | At 2 more stations with the same kind of tube, change the tubes and holders to the notched ones | Equipment engineer | Sept 22 |
| Documents | PFMEA: add "whole tube backwards". Control plan: add "magnet direction, every part". Work instruction (SOP) and daily check sheet: at the start of every shift, run one reversed sample, and the sensor must stop the machine | Process engineer | Sept 18 |
| The next product | Add three questions to the new-product checklist: **does the drawing have a requirement that you can see only after the customer assembles the part?** If so, find a way to check it here. Has the control plan been compared with the drawing line by line? Can any part or tube be loaded the wrong way round? | Quality engineer | Sept 22 |

For each document, write the old and the new revision number and the date. The third row is worth the most. If you fix only this station, the same thing will happen again with another part.

??? note "What published sources say"
    Change the management system, the processes and the working methods, so that this problem and **similar ones** don't come back[^asq]. Use what you learned on similar products, processes and plants[^bsh]. Whether the document updates belong in D6 or D7 differs: SAE puts them in D6[^as], BSH in D7[^bsh].

??? example "In the report, D7: Prevent recurrence"
    *Read-across: the notched tube and holder were also introduced at the two other stations that use the same type of tube (Sept 22).*

    *Documents updated, effective Sept 18: PFMEA (rev. C to D), control plan (rev. B to C), work instruction (rev. E to F), daily check sheet (rev. A to B).*

    *Systemic action: the new-product checklist (rev. B to C) now asks three questions: which drawing requirements can only be seen after assembly at the customer, and how they will be checked before shipment; whether the control plan has been compared with the drawing line by line; and whether any part or tube can be loaded the wrong way round (Sept 22).*

## D8: Closure and team celebration

**From D0 to D7**: every action and its evidence → **To the customer**: a request to confirm the closure in writing

**Handbook advice**:

1. Go through D0 to D7 once more. Is every action done? Is the evidence attached?
2. Ask the customer to confirm two things **in writing**: that the temporary 100% check can stop, and that the 8D can close. No reply is not a yes.
3. Spend 30 minutes with the team: which step was slow, and how do we do it faster next time? Put it in a [project review](../reference/templates/retrospective.md).
4. Say by name who did what. Thank people inside the company, not in the customer's report.

??? note "What published sources say"
    Close it formally, keep the records and the lessons[^as], and have the organization thank the team formally[^asq]. At BSH, both the customer and the Sponsor sign[^bsh].

??? example "In the report, D8: Closure and team celebration"
    *All corrective and preventive actions are complete. The 40 nonconforming lids were scrapped on Sept 18, and the scrap record is attached. The customer approved removal of the ICA in writing on Sept 21. On Sept 24, the customer approved in writing the removal of the separate check at the two other stations and the closure of this 8D.*

## When to open one, and how long you have { #when }

**Published sources**: 8D fits problems whose root cause isn't clear at first, or that involve several departments. It is often used for customer complaints, recalls and serious departures from a quality standard[^asq], and for safety or regulatory issues[^q1].

**Handbook advice**: open one when the customer asks, and when the same problem comes back. If the cause is already clear and one change fixes it, put it on the issue list ([MIL](run-mil.md)) and follow it to closure. That is enough.

The numbering and the deadlines depend on the customer. Published documents already differ a lot:

| Whose rule | Starts at | Deadlines |
|---|---|---|
| Adient, car seats[^adient] | — | D1–D3 within 24 hours of the complaint, up to D5 in 5 days, all of it in 24 days |
| Motherson, car parts, one division[^motherson] | — | Containment within 24 hours, root cause and corrective actions within 10 working days |
| BSH, home appliances[^bsh] | D1 | D1–D3 in 2 days, D4 in 14, D5 in 60, D8 in 90 (D8 can be agreed) |
| SAE AS13000A, aerospace standard[^as] | D0 | D0 within 2 days, D5 within 30 days, unless agreed otherwise |
| VDA, the German car industry association[^vda] | D1 | The public guideline gives no number of days |

**Handbook advice**: on the day of the complaint, ask three things. Whose template do we use? Which step is due on which day? Who can close it? If you don't have the answer by a deadline, still send what you know on time. For the root cause, write "still being verified" and the date when you will have a conclusion.

This page is for someone running an 8D for the first time. For containment, sample sizes and data that hold up in the report, see [Write a FACA report](write-faca.md). If your report came back, see the case [An 8D is rejected twice](../../hardware/cases/8d-rejected-twice.md).

## Remember the order, and what is easy to mix up

An easy way to remember the order (this handbook's own words): **D0–D3 stop the damage, D4–D6 remove the cause, D7–D8 keep it from coming back.**

Two pairs are easy to mix up:

- **D3 and D5**: D3 is temporary, for example extra people checking every part. You can do it before you know the root cause. D5 is permanent and acts on the root cause.
- **D5 and D6**: in D5 you try the action **before** it goes live (verification). In D6 you prove it **after** it goes live, in normal production (validation).[^vestas]

??? note "One question for each D"
    | Step | The question to answer | What you have at the end |
    |---|---|---|
    | D0: Preparation and emergency response actions | Do we need an 8D? What do we stop right now? | Emergency actions, one owner |
    | D1: Team | Who solves it, and who decides? | A list of names, each with a job |
    | D2: Problem description | What exactly is wrong, how many, where, and where not? | A set of facts with no guesses |
    | D3: Interim containment action (ICA) | How does the customer know that no more bad parts will arrive? | Quantities in four places, and the lot from which everything is good (the clean point) |
    | D4: Root cause analysis and escape point | Why did it happen? Why didn't we catch it? | Two chains of causes, with evidence at every level |
    | D5: Permanent corrective action (PCA) | What do we change? How do we know it works before it goes live? | The chosen actions, and the trial data |
    | D6: Implement and validate the permanent corrective action | Is it really in place? Does it work in production? | The start date, and production data |
    | D7: Prevent recurrence | Could it happen on another line, or on the next product? | Updated documents, and the results of checking elsewhere |
    | D8: Closure and team celebration | Does the customer agree to close it? What did we learn? | The customer's written confirmation |

    All nine names come from published sources, but companies word them differently: see [the names in four sources](#names). No single edition of 8D covers every industry. **If the customer has a template, use the names on that template.**

??? note "Flowchart: where you decide, and where you go back"
    <div class="figure" data-figure="8d-flow" markdown="1">

    Flowchart of an 8D. A diamond is a point where you stop and decide. Shaded boxes and blue lines are the containment, which runs while you look for the cause. Close only when both paths are complete. The lines that go back are handbook advice. When the containment can end depends on the customer, see D6. MIL is the master issue list

    </div>

## What to say to the customer

These are for calls and emails, so they sound more like speech than the report does. For the report wording, see each step above.

| When | Say |
|---|---|
| The complaint has just come in | *Thanks for letting us know. We've stopped shipments and we're checking our stock now. I'll update you by 11:00 today, your time.* |
| Ask what they need | *Which 8D form should we use, and when do you need each step?* |
| No root cause yet | *We don't have the root cause yet. We're testing two possible causes. You'll have the result by noon on Thursday, your time.* |
| Explain the root cause | *There are two root causes: one for occurrence, why it happened, and one for the escape, why we didn't catch it.* |
| Agree first on what counts as proof | *Before we run the test, can we agree on what result you need to close this?* |
| Ask to stop the 100% check | *The permanent corrective action is in place, and here's the validation data. Can we remove the containment? Please confirm in writing.* |
| Ask to close | *All the actions are done. Is there anything else you need before we close this 8D?* |

How to say it: 8D is *eight D*, and D3 is *D three*.

## Check it yourself before you send it

This list is handbook advice.

- [ ] D1 has names, not only roles.
- [ ] D2 has no "because".
- [ ] D3 has a number for all four places. If there are none, it says 0. It also says where the bad parts are now.
- [ ] D4 has two chains, occurrence and escape, with evidence at every level. You also checked where else the same cause exists, and extended the containment if it does.
- [ ] Take "training" and "reminders" out of D5, and something is still left.
- [ ] D6 answers this: if we had changed nothing, how likely was this result?
- [ ] D7 covers other lines, the documents (with revision numbers) and the next product.
- [ ] Every action has an owner and a date, and the report says when the temporary 100% check ends.

## Check yourself

1. The customer has just complained, and you don't know the cause. Can you already do D3? Why?
2. D5 and D6 both need data. What is the difference?
3. Why can't "the operator loaded the tube backwards" be the root cause? What do you ask next?
4. After the fix you run 5 days with 0 bad parts. When does this result prove nothing?
5. The customer hasn't answered your email for a week. Can you mark the 8D as Closed?

??? note "Answers"
    1. Yes. D3 is temporary, so you can do it before you know the root cause. First make sure that no more bad parts reach the customer.
    2. In D5 you try the action before it goes live. In D6 you prove, in normal production, that it works.
    3. Another person could load it backwards too, so the root cause isn't this person. Ask next: why was it possible? Because both ends of the tube look the same and both fit.
    4. When the defect was rare from the start. First work out how likely it is to see none at all in a run this long with nothing changed. If that is quite likely, use another kind of evidence: make the mistake on purpose, and see whether it is stopped.
    5. No. No reply is not a yes. Wait until the customer confirms in writing.

## How four sources name each step { #names }

??? note "The names in four public documents"
    | Step | ASQ[^asq] | SAE AS13000A[^as] | VDA[^vda] | Quality-One[^q1] |
    |---|---|---|---|---|
    | D0 | Plan | Implement Immediate Containment and Prepare for 8D | — | Prepare and Plan for the 8D |
    | D1 | Establish a team | Form the Team | Team | Form a Team |
    | D2 | Define and describe the problem | Define the Problem | Problem description | Describe the Problem |
    | D3 | Develop and execute an interim containment plan | Develop Containment Actions | Immediate measure(s) | Interim Containment Action |
    | D4 | Determine, identify, and verify root causes | Identify and Verify Root Causes | Failure cause(s) | Root Cause Analysis (RCA) and Escape Point |
    | D5 | Choose and verify permanent corrections | Identify Corrective Action | Planned corrective measure(s) | Permanent Corrective Action (PCA) |
    | D6 | Implement and validate corrective actions | Implement Corrective Action | Implemented corrective measure(s) | Implement and Validate the Permanent Corrective Action |
    | D7 | Take preventive measures | Define and Plan Preventive Action | Prevent a repeat of the failure | Prevent Recurrence |
    | D8 | Congratulate your team | Recognize the Team | Acknowledge the team's success | Closure and Team Celebration |

    The D0 name on this page, *Preparation and emergency response actions*, comes from the 8D article on [Wikipedia](https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving). D1 and D2 match VDA, and D3 to D8 match Quality-One.

**Review status**: Checked by AI against public sources. Not yet reviewed by an 8D practitioner.

??? note "Which parts of this page have a source"
    - **"What published sources say"**: every D has one, folded. It comes from a public standard, an industry body or a customer's supplier manual, and the footnote says which one. Where a company is named, it is that company's rule only.
    - **Everything under "Handbook advice"**: this handbook's own way of working, not a standard.
    - **The example, its numbers and the report texts**: made up, to show how to write them.

## Next step

If the complaint has just come in, do D0 first: answer the customer and stop shipments. Then write D2 today: only facts you can count, and no cause. Send it to the customer to check. Use the [FACA report template](../reference/templates/faca.md).

[^asq]: [ASQ: Eight Disciplines (8D)](https://asq.org/quality-resources/eight-disciplines-8d), a public explanation by the American Society for Quality. It says that some organizations add a D0.
[^as]: [SAE AS13000A, Problem Solving Requirements for Suppliers](https://webstore.ansi.org/preview-pages/sae/preview_as13000a.pdf), an aerospace standard, published in 2014 and stabilized in September 2024. Section 3 has the definitions, section 8 the requirements for D0 to D8. The deadlines are in 8.1 and 8.6 and count from the day the problem is identified. The rule for removing the containment is in 8.7. We read the public preview pages, not the paid full text.
[^bsh]: [BSH: Overview 8D Problem Solving for Suppliers](https://media3.bsh-group.com/Documents/25319795_Overview_ProblemSolving_with_8D_EN-v1.pdf), a home appliance maker's guide for its suppliers. The "2–14–60–90 days" are in the supplier contract and cover only defects caused by the supplier.
[^vda]: [VDA: Definition of Failure Cause Categories for 8D Reporting, V1.0](https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf), 1st edition, June 2017, free version. It is a guideline on sorting failure causes in 8D reports, not a full description of the 8D method. Page 7 lists D1–D8.
[^vestas]: [Vestas: 8D Problem Solving Instruction](https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf), a wind turbine maker's guide for its suppliers. The document number gives December 2024.
[^adient]: [Adient: Global Supplier Standards Manual, Quality](https://www.adient.com/wp-content/uploads/2022/06/Global-Supplier-Standards-Manual-Quality.pdf) (June 2022). The deadlines are in section 4.11.3, the clean point in 4.10.1. The manual writes 3D, 5D and 8D for the step you have to reach. Approval of changes is in section 4.2.
[^motherson]: [Motherson: Supplier Quality Manual (SMS-SQM-01)](https://suppliers.motherson.com/storage/supplier-expectations/metal-lighting-and-electronics/Supplier_Quality_Manual_(SMS-SQM-01).pdf).
[^m3]: [3M: Automotive Supplier Quality Manual](https://multimedia.3m.com/mws/media/2544781O/3m-automotive-supplier-quality-manual.pdf). The link opens the French version. This manual doesn't use the term 8D. It covers corrective action. Approval of changes is in section 7.3.6.
[^q1]: [Quality-One: 8D](https://quality-one.com/8d/), a consultancy's explanation, not a standard.
[^layer]: [ASQ: Stratification](https://asq.org/quality-resources/stratification). The drawing and its use follow this page.
[^fish]: [ASQ: Fishbone Diagram](https://asq.org/quality-resources/fishbone). Its six groups are Manpower, Machinery, Materials, Methods, Measurement and Mother Nature (environment).
[^five]: [ASQ: Five Whys](https://asq.org/quality-resources/five-whys). It says you may need more or fewer than five.
