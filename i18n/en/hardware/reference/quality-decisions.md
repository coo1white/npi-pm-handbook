---
source: hardware/reference/quality-decisions.md
source_sha: 8a1d23b7bb86
---

# Who decides: stop, release, or use as is

**Before the first build, agree on one table: who can stop, who can release, and who can accept a part that's out of spec.** If you find out on shipping day, you find out too late.

## Fill in this table before the first build

Handbook advice. The second column is what's common. Your company's rules and the customer's contract come first. Put a person's name in the last column, and a second name for nights.

| Decision | Who usually decides | What the PM does | Name, and night cover |
|---|---|---|---|
| Stop a station or the line | The person in charge of quality on that shift, or anyone once the agreed [line-stop rule](../how-to/handle-line-abnormality.md) is hit | Backs the stop, and tells people within 30 minutes | |
| Start again | Quality and production together, and the customer if the line-stop agreement says so. If it stopped because someone could get hurt, also the person responsible for safety | Checks that the restart conditions were met | |
| Hold a lot | Quality | Works out how many hours the project has | |
| Release a lot to ship | One named person, usually in quality | Sends all the evidence at once | |
| Use parts that are out of spec | Your [material review board (MRB)](materials-and-changes.md). If it's the customer's spec, the customer must also agree in writing | Prepares the request: lot, quantity, how far out, until when | |
| Pass a phase gate | The one [gate decision maker](../../core/explanation/stage-gates.md). In some companies quality can reject the release | Puts every open issue on the table | |
| Tell the customer about a quality problem | One agreed contact | Agrees the wording with quality first, but still within the 30 minutes | |

**One rule for the PM: you can ask for a stop at any time, and you don't release on your own.** The exception is when your company's rules name you as the person who releases.

## What the published rules say

Public source:

- **Car industry.** IATF 16949 says the people responsible for meeting product requirements must have the authority to stop shipment and stop production, and every shift must have someone with that responsibility.[^iatf] It doesn't say that this has to be the quality department.
- **Any industry with ISO 9001.** In the 2015 edition, the records must show who approved the release, and who decided what to do with parts that failed. The 2026 edition keeps both clauses.[^iso]
- **The customer has a say too.** Under IATF 16949, parts that are out of spec need the customer's approval before they're used as is or repaired, with an end date or a quantity on record. Rework back to spec needs approval only if the customer asks for it.[^si]
- **Some customers write it down.** At one car electronics maker, the supplier quality engineers alone decide on the [part approval (PPAP)](quality-tools.md#ppap-levels). If they reject it, production parts can't ship, unless they agree to a deviation in writing.[^harman]
- **Sometimes it's everyone.** At Toyota any worker can call for a stop. The line then stops at the end of that work step if the problem isn't solved.[^toyota]

## Why quality needs its own voice

Public source: the report on the 1986 Challenger accident. At two NASA centers, the quality offices were supervised by the same organizations they were supposed to check. For the call the evening before the launch, nobody thought to invite a quality engineer.[^nasa]

Your project is smaller, but the lesson is the same: a person who has to answer for the ship date shouldn't be the only one judging the parts.

## A right on paper isn't always a right in practice

On a quality forum, one person described a night shift where about 1 part in 7 was bad and the line kept running. In that person's view, the crew believed they'd be fired for stopping it.[^elsmar]

Handbook advice: ask "when did somebody last use this?" If the answer is "never", say in front of the team, before the first build, that nobody will be blamed for stopping the line over a real worry, even if it turns out to be wrong.

## When you don't agree with a hold

Handbook advice. Three moves that work, in this order:

1. **Ask what would release it.** "What would you need to see to release this lot?"
2. **Offer something smaller.** Sort the lot, or ship only the part that the records can clear.
3. **Go up together.** One page, both views, and quality has read it first. A plant manager can give you people, overtime, a later truck or a part shipment. **A plant manager can't turn a failed lot into a pass,** and can't replace the customer's written approval.

**Tell the customer while you're still talking.** If today's delivery is at risk, the agreed contact tells them within 30 minutes, without waiting for the outcome. A part shipment or a new time counts only when the customer has said yes.

Four moves that cost you later:

| Don't | Why |
|---|---|
| Sample the same lot again until it passes | A failed lot doesn't become good because you looked again ([see why](materials-and-changes.md)). Re-inspection after full sorting is different, if quality sets the plan first |
| Change the limit today | Moving the limit after you've seen the result means the limit no longer protects anyone |
| Go to the boss without telling quality | You may win this lot and lose the next ten |
| Ship now and do the paper later | If something goes wrong, nobody can show who agreed |

Practise this once: [Quality won't release today's shipment](../../scenes/quality-holds-shipment.md).

## Check yourself

1. It's 2 a.m. and one station makes three of the same defect in a row. Who can stop it, and who decides to start again?
2. A lot is 0.02 mm out of the customer's spec. The factory manager says "ship it". Is that enough?
3. Name one thing a PM may do alone, and one thing a PM may not.

??? note "Answers"
    1. Once the agreed line-stop criteria are met, anybody can stop it. Quality and production decide together to start again, plus the customer if the line-stop agreement says so.
    2. No. The spec belongs to the customer, so you need their written agreement. A factory manager cannot turn a failed lot into a pass.
    3. May: call for a stop at any time, and prepare the evidence for a release. May not: release a lot alone.

## Next step

Before the first build, fill in the names in the first table, add one more for the night shift, and send it to quality and production to confirm. For everyday work together, see [Work with the quality team](../how-to/work-with-quality.md).

[^iatf]: IATF 16949:2016, clause 5.3.2, read in the IATF's [comparison table](https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf) (August 2016, on the DNV website). The standard itself is paid; this is our summary.
[^si]: IATF 16949, clause 8.7.1.1, as changed by the IATF's own [sanctioned interpretations](https://www.iatfglobaloversight.org/wp/wp-content/uploads/2024/11/IATF-16949-SIs-Nov-2024.pdf), number 9, and clause 8.7.1.4 in the IATF's [comparison table](https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf).
[^iso]: ISO 9001:2015, clauses 8.6 and 8.7, read in [TÜV SÜD's guide](https://www.tuvsud.com/en-id/-/media/regions/id/pdf-files/whitepaper-report-e-books/iso-9001-quality-management-system-guidance-tuv-sud-indonesia.pdf). The [2026 edition](https://www.iso.org/standard/88464.html) replaced it on 2026-09-16. It keeps both clauses under the same numbers and titles ([contents page](https://cdn.standards.iteh.ai/sist-preview/iso/iso-9001-2026/f019c820593640a0a84140a0acb8be6d/iso-9001-2026.pdf)), and the certification body SGS reports [only minimal changes in clause 8](https://www.sgs.com/en-ch/showcases/iso-9001-2026-key-updates-and-transition-guidance). The standard is paid, and we haven't read the 2026 wording.
[^harman]: HARMAN, [Supplier Quality Manual](https://www.harman.com/documents/Supplier%20Quality%20Manual_0.pdf), 4th edition, 2016, sections 5.2.2.6.3 and 5.4.10.
[^toyota]: Toyota's 1992 booklet as quoted on [Lean Blog](https://www.leanblog.org/2026/06/toyota-line-stop-cord-1992/); and Toyota UK, [Andon](https://mag.toyota.co.uk/andon-toyota-production-system/), where a reply by Toyota below the article says the team gets time to fix the problem before the line stops.
[^nasa]: Presidential Commission on the Space Shuttle Challenger Accident, 1986, [volume 1, chapter 7](https://www.nasa.gov/history/rogersrep/v1ch7.htm).
[^elsmar]: Elsmar Cove forum, [thread on who may stop production](https://elsmar.com/elsmarqualityforum/threads/personnel-responsible-for-quality-stopping-production-and-ts-16949-clause-5-5-1-1.7287/). One person's account.
