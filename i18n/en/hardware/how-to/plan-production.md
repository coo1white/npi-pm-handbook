---
source: hardware/how-to/plan-production.md
source_sha: fc2cca91c870
---

# Plan production: can we make it in time?

**Result**: when the customer wants more, or wants it sooner, you can say the same day which weeks work, which weeks don't, and what your options are.

**Turn the quantity into hours, then compare them with the hours you have.** Up to the normal line, the work fits. Above it, go down the table from option 1. Above the limit too, talk to the customer early about a split or a new date.

<div class="figure" data-figure="load-capacity" markdown="1">

Each bar is the hours one week needs. Blue is the part above the normal line. The limit already includes overtime and an extra shift. Weeks 1 and 2 are frozen: leave them as they are. The numbers are made up.

</div>

| Option | When it fits | Roughly how early to decide | Who approves |
|---|---|---|---|
| 1 Move work to a free week | An earlier week has room, and the parts can come early too | One or two weeks, and never in a frozen week | Planning |
| 2 Overtime | You are only a few hours short each week | A few days to a week | Production arranges it, HR confirms it is legal, management approves the cost |
| 3 Add a shift | You are far short in one week, or short for several weeks in a row | Several weeks: hire, teach, test | Management approves the cost, HR hires |
| 4 Open a second line | You are above the limit for a long time | Months: equipment, fixtures, trial runs | Management approves the cost, and the customer too where the contract asks for a new approval |

"How early" is this handbook's rough guide. Every factory is different, so ask your planner first.

**The PM shows the numbers and the options. Planning owns the schedule.** Its formal name is the [master production schedule](../../core/reference/glossary.md#master_production_schedule) (MPS): which finished product, how many, and finished by when.[^csus]

## 1 The bars: turn the quantity into hours

The hours a week needs are called the [load](../../core/reference/glossary.md#load).

**Hours needed = this week's quantity ÷ good units per hour + changeover + hours for other products on the same line**

- **Good units per hour (good UPH)**: ask production for the measured number. If you only have the design speed, multiply it by OEE first, as in [this example](../reference/metrics.md#uph-oee-example). Stops and rejects are already taken out, so don't take them out again. The OEE in this handbook also takes out changeover, so if you used it, don't add changeover again.
- **Which week**: the week the units must be finished, not the week they must arrive. See how to count back in [the delivery plan](delivery-plan.md).
- **Shared lines**: always add the other products. One capacity guide gives this warning: the load of one piece of equipment, for all products and all customers together, must not go above 100%.[^odette]

## 2 The lines: draw the hours you have twice

The hours you have in a week are called the [capacity](../../core/reference/glossary.md#capacity).

- **Normal line** = working days × shifts a day × planned hours a shift. Take out holidays, breaks and planned maintenance first.
- **Limit** = normal line + overtime + one extra shift. Count only what production and HR both say they can do.

Published guides use two numbers too. In the guide above, standard capacity uses the standard hours, and maximum capacity adds the extra hours.[^odette] One customer's example for its suppliers has 3,060 parts in a normal week, and 3,672 for a short time at most.[^brp]

**Without people, the hours on a line are empty.** Look at the [skill matrix](../../core/reference/templates/skill-matrix.md): does every station have a tested person on every shift? People's hours also lose holidays, absence and training.[^rr] To teach someone a station, see [training the line](../../core/how-to/team-and-training.md).

## 3 The blue part: go down from option 1

1. **Move work first.** If you build earlier, the parts must come earlier. Check that you are [clear to build](delivery-plan.md). No order for the parts yet? See [if you may buy them](plan-materials.md).
2. **Leave the nearest weeks alone.** A plan has a [time fence](../../core/reference/glossary.md#time_fence): inside it, a change needs approval from a higher level.[^reid] Ask planning in which week yours is.
3. **Overtime must follow local law, and HR confirms it.** In mainland China, for example, extended hours are normally at most 1 hour a day. For special reasons it is at most 3 hours a day and 36 hours a month, after talking with the union and the workers.[^law] Ask HR how weekends count, too.
4. **Decide early on a shift or a second line.** Count back from the week you need it. After the latest day, the option is gone. For a second line, also ask quality if the customer must approve it again.

Want a faster line? See [ramp-up](../tutorial/06-ramp.md). Until it is measured, keep it out of the chart.

## 4 The customer orders more than we can make

**Answer the same day, and say three things:**

1. Which weeks work, and how many units.
2. Which week is short, by how much, and on which day you will give a firm answer.
3. A question: how many do you need in that week, at the least?

Overtime or a shift that isn't approved yet is not a "yes, we can". Once you know the smallest quantity, talk about [a split, faster freight or a new date](delivery-plan.md). If the customer keeps pushing, see [how to answer](../../core/how-to/build-schedule.md#when-the-customer-asks-for-an-earlier-date).

One customer's capacity guide says that when cumulative demand is above cumulative capacity for 12 weeks in a row, supplier and customer must look at it and agree on measures together.[^schaeffler]

**When the demand changes, draw the chart again.** The same guide recommends updating the capacity numbers every quarter, and after anything unusual.[^schaeffler]

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| When you need the numbers, how to draw the chart, when to answer the customer | Which option, which order first | Planning: the schedule. Production: when to work overtime. HR: if it is legal. Management: extra cost, which customer comes first |

Every company is different. See [what a PM can decide](../../core/reference/decision-rights.md).

??? note "Example"
    This is the example in the chart. All of it is made up. Today is Monday of week 1.

    The line makes 100 good desk lamps an hour, measured. Another product needs 8 hours a week on the same line, with the changeover included. There is one shift, 5 days a week, 8 hours a day, so the normal line is 40 hours. Add 8 hours of overtime on Saturday and a night shift of 40 hours, and the limit is 88 hours.

    The plan was 2,400 lamps a week. The customer has raised weeks 5 to 7:

    | Week | Lamps | Hours needed | Against 40 hours |
    |---|---|---|---|
    | 1 to 4, each | 2,400 | 24 + 8 = 32 | 8 hours free |
    | 5 | 3,600 | 36 + 8 = 44 | 4 hours over |
    | 6 | 4,800 | 48 + 8 = 56 | 16 hours over |
    | 7 | 8,400 | 84 + 8 = 92 | 52 hours over, and 4 hours above the limit |
    | 8 | 2,400 | 24 + 8 = 32 | 8 hours free |

    The three weeks are 72 hours over in total. Weeks 1 and 2 are frozen, so the only room before week 5 is 16 hours, in weeks 3 and 4.

    | Option | How | At the end of week 7 | Extra cost |
    |---|---|---|---|
    | A Move work, plus Saturdays | Use the 16 free hours, and five Saturdays in weeks 3 to 7 for another 40 hours: 56 hours in total. Week 8 needs its Saturday too, and HR must confirm all six first | 1,600 lamps short. The free hours and the Saturday of week 8 just cover them | RMB 30,000 |
    | B Move work, plus a night shift for two weeks | Move the 4 extra hours of week 5 to week 4, and 12 hours from week 7 to week 6. With a night shift, weeks 6 and 7 have 80 hours each and need 68 and 80 | All done | RMB 50,000 |

    A second line takes 12 weeks, which is too late. A night shift takes 4 weeks to hire and train. It is needed in week 6, so the latest day to decide is Friday of week 1.

    The PM answers the customer that day: "Weeks 1 to 4 work with your quantities. Weeks 5, 6 and 7 are above our normal capacity, by 400, 1,600 and 5,200 lamps. You will have a firm answer by Friday. How many do you need in week 7, at the least?" Week 5 is only a little over, but nobody has checked yet if the parts can come early, so the PM doesn't promise it either. The customer has a promotion and needs all 8,400. The PM recommends B. On Thursday, management approves the RMB 50,000, HR confirms that the night shift is legal, and material control confirms that the parts can come a week early. On Friday, the PM confirms it to the customer in writing.

    If 6,800 lamps in week 7 had been enough, option A would have saved RMB 20,000.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | You counted only your own product and forgot the others on the line | Ask planning how many hours a week are already taken |
    | Someone used the design speed and said it fits | Use the measured good UPH and work it out again |
    | No week is above the line, and it still isn't finished | Check the parts and the people. The chart doesn't show them |
    | Someone said yes to the customer first and asked production later | Promise only "an answer today". Give quantities and dates after you have worked them out |

## Check yourself

1. A week needs 3,000 units, and the measured good UPH is 150. Other products need 10 hours on the same line, and changeover takes 2 hours. The normal line is 40 hours. Does it fit?
2. Production gives you "100 good units an hour". The yield is 95%. Do you divide by 95% as well?
3. On Monday, the customer wants twice as many next week. Next week is frozen. What do you do first?

??? note "Answers"
    1. Yes. 3,000 ÷ 150 + 2 + 10 = 32 hours, with 8 hours free. Then check the parts and the people.
    2. No. The rejects are already out of the number of good units. Dividing again would count them twice.
    3. The same day, ask the customer for the smallest quantity they need next week. Then ask planning if the week can change, and who approves it. Promise nothing before that.

??? note "Sources, and what is this handbook's advice"
    - From sources: what a master production schedule and a time fence are, adding up the load on a shared line, a normal and a maximum capacity, what to take out of people's hours, the overtime limits, and agreeing on measures together. Each guide shows the rules of one company or organization. Ask for your customer's.
    - This handbook's advice: the order of the four options, how early to decide, the three things to say the same day, and the example.
    - This is not legal advice. AI has checked it. No working PM has reviewed it yet.

## Next step

Take your busiest line. Ask planning for the next eight weeks of quantities and the good UPH, draw the same chart, and show it to production in the weekly meeting.

- Before this: [plan materials](plan-materials.md)
- After this: [the delivery plan](delivery-plan.md)

[^csus]: California State University, Sacramento, [Chapter 12 Key Terms](https://csus.edu/indiv/f/freemand/class%20notes/ch%2012%20key%20terms.htm), a course word list, no date. In APQC's cross-industry version 7.4, the formal names of this step are 4.1.4 Create and manage master production schedule and 4.3.1 Schedule production. See the [full copy](https://solutions.ifrc.org/sites/default/files/2024-10/K014750_APQC%20Process%20Classification%20Framework%20(PCF)%20-%20Cross%20Industry%20-%20PDF%20Version%207.4.pdf), August 2024.
[^odette]: Odette International, [Production Capacity Assessment Tool Guidelines, LG11](https://www.odette.org/uploads/resources/document/LG11_Production_Capacity_Assessment-Tool.pdf), version 1.0, section 2.1.1 and glossary, June 2014. A guide from a European automotive organization.
[^brp]: BRP, [Capacity Concept](https://www.brp.com/content/dam/corpo/Global/Images/Homepage/business_partners/Capacity%20Concept%20presentation.pdf), no date, read December 2026. The example uses 5 and 6 days a week, 30 parts an hour and an OEE of 85%.
[^rr]: Rolls-Royce, [How to Understand and Manage Load and Capacity](https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/sustainability/value-chain-competitiveness/6-vcc-how-to-understand-and-manage-load-and-capacity-v2.pdf), version 2, page 6, February 2020.
[^reid]: R. Dan Reid and Nada R. Sanders, [Operations Management, 5th Edition](https://www.oreilly.com/library/view/operations-management-an/9781118122679/supled-sec012.html), Supplement D, Stabilizing the MPS. We read only the opening part, which is public.
[^law]: Chongqing Human Resources and Social Security Bureau, [Working time and overtime pay](https://rlsbj.cq.gov.cn/ztzl/zjskzcfwb/gfygzcp/ygzc/202307/t20230728_12196239.html) (in Chinese), July 2023, quoting the Labor Law of the People's Republic of China. Local rules may add more.
[^schaeffler]: Schaeffler, [Capacity Management Quick Guide](https://partners.supplyon.com/schaeffler/resources/files/Schaeffler_Capacity_management_QG_EN.pdf), no date, read December 2026.
