---
source: hardware/reference/templates/site-daily-report.md
source_sha: 82dc60ae2180
description: "Two English templates for an overseas site: a daily report that fits on one screen and a site condition notice, both with completed examples."
---

# Daily site report and site condition notice templates

Two forms. Both go to the customer in English.

- **Daily site report**: send it before the end of each working day, short enough to read on one screen. What the customer wants to see most is "what is still missing before SAT (site acceptance test), and what do I need to do?"
- **Site condition notice**: use it when something on site does not match what was agreed. One notice per issue, sent the same day. A daily report is old the next day. A notice stays open until close-out.

For how to use them, see [Site installation and SAT](../../tutorial/04-install-sat.md) and [Overseas site delivery and on-site support](../../how-to/overseas-site-delivery.md).

## Daily site report: blank template

```markdown
Subject: [Project] Site Daily – Day N (Week NN, Day) – the conclusion in one short phrase

Status: 🟢 On track / 🟡 At risk / 🔴 Late
SAT date: baseline → forecast

## 1. What we need from you
| # | What | Who | By when | If late |
|---|---|---|---|---|

## 2. Done today
-

## 3. Issues
| MIL # | Issue (what you see + data) | What we're doing | Owner | Due |
|---|---|---|---|---|

## 4. Plan for tomorrow
-

## 5. Left before SAT
| Item | Status | Due |
|---|---|---|
```

"What we need from you" comes first. A customer who reads only the first three lines still knows what to do.

Once the trial run starts, the evening report is about output and NG (no good) parts. Then use the [trial-run daily NG report](build-daily-report.md).

## Site condition notice: blank template

```markdown
# Site Condition Notice

| No. | | Date found | |
|---|---|---|---|
| Line / station | | Raised by | |

1. Agreed (value + which document it comes from):
2. Measured (value, place, time, gauge, photos):
3. Impact (quality / schedule / safety):
4. Temporary fix (who does it, when it is ready, what counts as fixed):
5. Permanent fix (options + what we recommend):
6. Cost (change number, how much, who pays first, who pays in the end; if not settled, write Open):
7. Decision needed (what the customer must decide, by when, and what happens if it is late):

| Sign-off | Name | Date |
|---|---|---|
| A. Facts confirmed (items 1, 2) | | |
| B. Fix approved (items 4, 5) | | |
| C. Cost agreed (item 6) | | |
```

**Why there are three signatures**: the facts can be signed the same day, but the cost often takes days to discuss. With only one signature, the customer will not even sign "the pressure is 0.45" because the cost is still open.

## Filled-in example: the Falcon line, the day the air pressure was 0.45 MPa

Background: August 6, 2026, Thursday of week 13, the fourth day on site. Line 1 is being connected to the air supply. The agreed pressure at the inlet is ≥ 0.50 MPa. Before shipping, the customer only answered "OK" and gave no value. The weekly review is the next day. To see how the same issue is written up there, compare the [weekly report](../../../core/reference/templates/weekly-report.md#example) and the [minutes](../../../core/reference/templates/meeting-minutes.md#example). Names and amounts are fictional. The example is written as plain text for an email; the sections are the same as in the blank template.

### The daily report

```text
Subject: [Falcon] Site Daily – Day 4 (W13, Thu, Aug 6) – Low air pressure, OK needed by Mon noon

Status: At risk
SAT date: Aug 14, no change if we get your OK by Mon, Aug 10, 12:00

1. WHAT WE NEED FROM YOU
   a) Approve a booster valve for Line 1 (CR-005, RMB 8,000).
      Who: Dana, Customer A. By: Mon, Aug 10, 12:00.
      If late: SAT slips by one day for each day we wait.
   b) Send us the MES interface document. We asked for it on Jul 24.
      Who: Ken, CM F. By: Mon, Aug 10, 17:00.
      If late: we can't test the MES connection before SAT.

2. DONE TODAY
   - Powered on all 6 stations. Voltage is within spec.
   - Finished debugging the loading and unloading stations (2 of 6).
   - Connected air. Pressure is too low (see 3).

3. ISSUES
   MIL-031  Air pressure at the Line 1 inlet is 0.45 MPa. We agreed on
            0.50 or higher. The screw, dispensing and pressure-holding
            stations need 0.50 to run.
            Fix: add a booster valve. Details are in notice SCN-001, attached.
            Owner: Li Wei, Equipment Maker T. Due: Mon, Aug 10.

4. PLAN FOR TOMORROW
   - Debug the AOI station. It doesn't need 0.50 MPa.
   - Go through notice SCN-001 with you in the weekly review.

5. LEFT BEFORE SAT
   - Air at 0.50 MPa or higher        Open         Aug 10
   - Debug all 6 stations             2 of 6 done  Aug 10
   - Run the full line, real parts    Not started  Aug 11-12
   - 600 good units/hour for 4 hours  Not started  Aug 12
   - MES test                         Blocked      Aug 12
```

(MIL = master issue list; MES = manufacturing execution system; AOI = automated optical inspection; ERS = equipment requirement specification; CR = change request.)

### The site condition notice {#scn-example}

It went out with the daily report on Thursday. This is how it looked that day: the facts are signed; the fix and the cost are waiting for the customer.

```text
SITE CONDITION NOTICE
No.: SCN-001            Date found: Thu, Aug 6, 2026
Line: Falcon Line 1     Raised by: PM, Equipment Maker T

1. AGREED
   0.50 MPa or higher at the machine air inlet.
   Source: ERS reply, item 8. Your answer was "OK", with no reading.

2. MEASURED
   0.45 MPa on average at the Line 1 inlet.
   09:00  0.46     13:00  0.44     17:00  0.45
   Gauge: within its calibration date. Photos attached.
   Your facility engineer was there for all three readings.

3. IMPACT
   Quality:  Press force is about 10% below design. Low force can weaken
             the glue bond, and AOI can't detect that. The screw and
             dispensing stations are also below their limit of 0.50 MPa.
   Schedule: We can't finish debugging these three stations until this
             is fixed. The full-line run on Aug 11 can't start.
   Safety:   None found at this pressure.

4. TEMPORARY FIX
   Equipment Maker T adds one booster valve. It is in stock locally and
   takes half a day. Ready by Mon, Aug 10, 18:00 if approved by 12:00.
   We will shut off and bleed the air before we fit it.
   Done means: 0.50 to 0.60 MPa at all three stations for 4 hours,
   during the full-line run on Aug 11.
   A booster uses extra plant air. Please check that your compressor can
   cover it.

5. PERMANENT FIX
   Option A: CM F raises the supply to 0.50 MPa or higher.
   Option B: Keep the booster. Add it to the maintenance plan and
             keep one spare.
   We recommend B for now. Lines 2 to 4 use the same air supply, so they
   will need boosters too. We will quote those separately.

6. COST
   RMB 8,000 for Line 1 (CR-005). The agreed pressure was 0.50 MPa,
   so we ask Customer A to pay.
   We will not order the valve before we have written approval.

7. DECISION NEEDED
   Approve items 4 and 6 by Mon, Aug 10, 12:00.
   Each day of delay pushes SAT back by one day.

SIGN-OFF
   A. Facts confirmed (items 1, 2):  signed, Ken, CM F, Aug 6
   B. Fix approved (items 4, 5):     open, Dana, Customer A
   C. Cost agreed (item 6):          open, Dana, Customer A
```

## What is good about these two

- **The subject line is the conclusion.** Even without opening the email, the customer knows that the air pressure is low and that an approval is needed by Monday noon.
- **Every request has a person, a time and a consequence.** "Please support as soon as possible" says nothing.
- **Three readings a day.** When other equipment in the factory starts, the pressure drops. With one reading, the customer will say "you just measured at a bad moment". After the booster valve is fitted, measure again while the whole line is cycling.
- **Someone from the factory is there for the readings.** When you measure the facts together, only the fix is left to discuss.
- **The cost section says who should pay and why**, and that nothing is ordered before approval. If you agree to pay first, write "we pay first; who pays in the end is open". Without that sentence, paying first easily turns into paying in the end.
- **The impact lists only what you can calculate or see.** At a station where a cylinder presses directly, the press force is proportional to the air pressure: 0.45 ÷ 0.50 = 90%, so it is about 10% lower. Do not write "this will cause many defects".
- **One line has a problem, so check the others too.** All four lines use the same air supply, so say it once for all of them.
- **Write down the side effect of a temporary fix.** A booster valve is driven by compressed air and takes in more air than it gives out[^vba], so it uses more of the plant air. At SAT it is still temporary, so it is on the [open items list of the acceptance report](buyoff-report.md#sat-example), with who makes it permanent and by when.

!!! warning "Who to send it to, and how, depends on the contract"
    Some contracts set the deadline, the recipient and the form of a written notice. A daily report or a chat message may not count as formal notice. Find out before you go on site.

## How to write it more clearly in English

| Don't write | Write | Why |
|---|---|---|
| *Your air pressure has a problem.* | *Air pressure at the Line 1 inlet is 0.45 MPa. We agreed on 0.50 or higher.* | Give numbers; don't say "your problem" |
| *Please kindly support ASAP.* | *Please approve the booster by Monday noon.* | Say what to do and by when |
| *We will try our best to finish.* | *It will be ready by 6 p.m. on Monday if you approve it by noon that day.* | Give a time and a condition |
| *The document is still not provided by your side.* | *We still need the MES interface document. We asked for it on July 24.* | Don't blame; only say what is missing |
| *SAT will be delayed because of you.* | *Each day of delay pushes SAT back by one day.* | Say what happens, not whose fault it is |

For more sentences, see [English phrases for customer communication](../../../core/reference/english-phrases.md).

[^vba]: SMC booster valve, [VBA series catalog](https://ca01.smcworld.com/catalog/BEST-5-5-en/pdf/5-p0921-0943-vba_en.pdf): the inlet must supply both the outlet air and the air that drives the valve. When the pressure is doubled, the inlet flow is about twice the outlet flow.
