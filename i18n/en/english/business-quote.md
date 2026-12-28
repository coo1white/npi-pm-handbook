---
source: english/business-quote.md
source_sha: 1eed8b9bbf89
description: "English for a customer who wants a quote by Friday: ask what affects the price, set a date for the answers, and send a quote that names its assumptions."
---

# The customer wants a quote by Friday: what to say in English

> Category: customer communication · Added: 2026-12-28

**The customer says**: *Can you send us a quote by Friday? It's 10,000 units a month.*

| Three steps | What you do this time | English |
|---|---|---|
| 1 Make it clear | Ask about the gaps that change the price: which revision, how good is good enough, what is included | ⭐ *Before we quote, I have three questions that affect the price.* |
| 2 Find the right person | Purchasing, engineering, quality and finance each give one piece of the cost; management approves the price | ⭐ *Please answer these by 5 pm on Wednesday. If we don't hear back, we'll quote on our assumptions and list them.* |
| 3 Give one clear answer | The price, what it includes, what it does not include, and what would change it | ⭐ *The price is $17.70 per unit, and it's based on three assumptions.* |

⭐ marks the 3 sentences to learn first.

**Management decides on the price, and whether to take the job.** Two rules for you: do not name a number early, and make sure the quote says what it is based on.

## Situation

On Monday, June 7, the customer's buyer, Lee, calls. They want a quote for a handheld sensor, 10,000 units a month, by Friday, June 11. You are the business PM, and you lead the quotation.

For how to find the gaps, see [read an RFQ](../hardware/how-to/read-rfq.md). For how to build the price, see [price the job](../hardware/how-to/quote-and-handover.md). This page uses the example from those two pages and only covers what to say. The numbers are made up, and the weekdays follow the 2027 calendar; public holidays are ignored.

## 1 Make it clear

On the call, ask the three questions that affect the price most. Put the rest in an email the same day. Say why each question matters.

| What you want to know | English |
|---|---|
| Which revision | *Which revision should we quote to? We have drawing revision B. Is that the latest?* |
| How good is good enough | *The drawing says "waterproof", but it doesn't give a leak limit. What's the maximum leak rate, and at what pressure?* |
| Which method | *The drawing shows a gasket, but your DFM file mentions adhesive. Which one do you want?* |
| What is included | *Does the quote include the retail box, or only the shipping tray?* |
| How and when they choose | *When will you decide, and what will you compare besides the price?* |

People often forget the last question. If delivery or quality documents matter most to them, put those first in your quote.

## 2 Find the right person, and agree on a time

| Who | What you need | By when |
|---|---|---|
| Engineering, quality | Can we make it, with which equipment and tests? Anything unclear about safety or regulations goes to management first | Tuesday, 5 pm |
| Purchasing, manufacturing engineering, finance, quality | One number each for material, labor, overhead and scrap, and what it is based on | Wednesday, 5 pm |
| Management | Read one page: the full quote, the three largest risks, the assumptions. Approve the price, or decide not to quote | Thursday |

| To whom | English |
|---|---|
| The customer | *You'll have our quote by 5 pm on Friday, June 11, your time. To keep that date, I need your answers by 5 pm on Wednesday.* |
| A colleague | *I need your number by 5 pm on Wednesday. Please also tell me what it's based on, and what would change it.* |
| Your manager | *The quote is $17.70 with a gasket. The biggest risk is adhesive: it adds a dollar a unit, so I've listed it as an assumption. Can we send it on Friday?* |

## 3 Give one clear answer

By Wednesday the customer had not replied. The team wrote assumptions, and on Thursday management approved $17.70. Say it in this order: **price → what it includes → what it does not include → what would change it → valid until when.**

| What you want to say | English |
|---|---|
| Price | *It's $17.70 per unit at 10,000 units a month, plus a one-time cost of $60,000 for tooling and test equipment.* |
| Included | *That includes one gasket, a leak test, and a shipping tray for 20 units.* |
| Not included | *It does not include the retail box.* |
| Assumption | *We assumed a gasket. If you choose adhesive, it adds $1.00 per unit, and the first build is three weeks later.* |
| If the volume changes | *If the volume drops below 10,000 a month, we'll need to review the unit price before the next order.* |
| Valid until | *This quote is valid until July 9.* |

### When they put pressure on you

| They say | You answer | Key point |
|---|---|---|
| *Just give me a rough number now.* | *I'd rather not guess, because you may plan around it. You'll have a number you can use on Friday.* | They will remember any number you mention |
| *Drop it by 3%, and you'll get the award today.* | *Thanks, I'd like to make this work. The volume and the spec are the same, so I can't approve that myself. I'll take it to my boss, and you'll have an answer by noon on Monday.* | The volume and the specification are the same, so it comes out of the margin. Management decides |
| *Why so many assumptions? Others just gave us a price.* | *They protect both of us. If one of them is wrong, tell me now, and I'll update the quote.* | You list them so that they can correct them now |

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| What to ask, and by when you need the answers | How to write the assumptions, and what to exclude | Engineering and quality: whether we can make it. Management: the price, and whether to quote |

## Example conversation (your lines are in **bold**)

Monday, June 7, the first call:

> **Lee:** Can you send us a quote by Friday? It's 10,000 units a month.
>
> **PM:** **Friday is what we'll aim for. Before we quote, I have three questions that affect the price. First, the drawing says "waterproof". What's the leak limit?**
>
> **Lee:** I'd have to ask engineering.
>
> **PM:** **Thanks. Second, the drawing shows a gasket, but your DFM file mentions adhesive. Which one do you want?**
>
> **Lee:** Not sure yet.
>
> **PM:** **Okay. And third, does the quote include the retail box?**
>
> **Lee:** No, just the units. Can you give me a rough number now?
>
> **PM:** **I'd rather not guess, because you may plan around it. I'll email you the open questions today, and I'll ask you to confirm the drawing revision. Please answer them by 5 pm on Wednesday. If we don't hear back, we'll quote on our assumptions and list them. One more thing: when will you decide?**
>
> **Lee:** By the end of June.

Friday, June 11, the second call:

> **PM:** **Our quote is in your inbox. It's $17.70 per unit at 10,000 units a month, plus $60,000 one time. We assumed a gasket and a leak limit from a similar product.**
>
> **Lee:** And if we go with adhesive?
>
> **PM:** **Then it's one dollar more per unit, and the first build is three weeks later. It's on page one. Could you ask your engineers to confirm the leak limit before you decide at the end of June? If it's different from ours, I'll update the quote.**

## The email that goes with the quote

> **Subject:** Quote for the handheld sensor, valid until July 9
>
> Hi Lee,
>
> Attached is our quote, version 1, based on drawing revision B.
>
> - **Price:** $17.70 per unit at 10,000 units a month, plus a one-time cost of $60,000.
> - **Included:** one gasket, a leak test, and a shipping tray for 20 units.
> - **Not included:** the retail box.
> - **Assumptions:** (1) A gasket, not adhesive. Adhesive adds $1.00 per unit and three weeks to the first build. (2) The leak limit on page 2. (3) At least 10,000 units a month.
>
> **One thing we need:** please confirm the leak limit by Friday, June 25.
>
> Best regards,<br>
> [name]

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *I will quote you the price in Friday.* | *You'll have our quote **by** Friday.* | Use *on* with a day, and *by* for "no later than". |
| *The price is about 17 dollars, not final.* | *You'll have a number you can use on Friday.* | They will compare that first number with other quotes. |
| *The price doesn't contain the box.* | *The price doesn't **include** the box.* | A box *contains* things. A price *includes* things. |

## Practice

??? question "1. The customer wants a quote on Wednesday, and the drawing does not say which surface finish. Ask, and say what happens if they do not answer."
    Possible answer: *The drawing doesn't say which surface finish you want. Could you tell me by noon tomorrow? If we don't hear back, we'll quote standard black paint and list it as an assumption.*

??? question "2. Say it in two sentences: $9.20 per unit, the test is included, freight is not."
    Possible answer: *It's $9.20 per unit, including the test. It does not include freight.*

??? question "3. The customer says: Everyone else quoted without questions. What do you say?"
    Possible answer: *I understand. The questions help us give you a price that's less likely to change later. If you're short on time, just tell me one thing: gasket or adhesive?*

## Related pages

- [Business PM: three steps for anything the customer raises](../hardware/how-to/business-pm.md): the other situations, and who to turn to
- [Read an RFQ](../hardware/how-to/read-rfq.md) and [price the job](../hardware/how-to/quote-and-handover.md): how to find the gaps and build the price
- [The customer wants 10% off](business-price-down.md): later on, when they come back about the price
