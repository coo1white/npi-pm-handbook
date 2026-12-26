---
source: core/how-to/supplier-price-hike.md
source_sha: 13202813a917
---

# The supplier wants a higher price: sign, or no deliveries

First protect the line, then argue. On the same day, do four things: **bring in purchasing, read the contract, work out how many days you can last, and start the second source**. For what the contract means, or whether you can claim the difference back, **ask purchasing and legal first**. Do not decide that yourself. This page is not legal advice.

**Result**: within two days, your manager has one page: how many days you can last, what each way out costs, which one you recommend, and who approves it.

The methods and the numbers of days on this page are rules of thumb. If the parts are only late, see the [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md).

## When the call comes, do not take a position

- **Do not agree.** "Ship first, we can talk about the price" may also be taken as a yes.
- **Do not threaten**, and do not say how much stock you have left. When a supplier is only late, you can tell them, so that they ship in batches. When they use the delivery to push the price, you do not.
- Ask for only three things: how much, from which order, and why.

You can say:

> *Got it. Please email me three things today: how big the increase is, which order it starts from, and the cost breakdown. I'll go over it with purchasing and reply by noon on Thursday. Until then, please keep shipping the confirmed orders.*

For the whole phone call, see [The supplier wants a higher price, or will not ship](../../english/supplier-price-increase.md). It uses the same example.

## Steps

1. **Read the contract and the orders with purchasing.** Until when is the price fixed? Is there a clause for price changes? How many days' notice must they give before they stop deliveries? What is the price on the confirmed orders? Do we owe them money? If you are not sure what something means, ask legal.
2. **Work out three numbers.** How many days the stock lasts (count it on site, do not only look at the system). How soon the second source can be used (with approval, validation and transport). What one day of line stop costs.
3. **Find out whether the increase is real or they are just taking advantage**, and then **list what you have to bargain with**. See the two tables below.
4. **Go two ways at once.** Short term: sign a temporary price to protect the line. Long term: bring in the second source, and start that the same day; do not wait until the temporary price is signed. If you only sign and never look for a second source, it will happen again.
5. **Get approval, then answer in writing.** If the date or the price for the customer is affected, tell the customer early.

## A real increase, or are they taking advantage?

| What to look at | Looks real | Looks like they are taking advantage |
|---|---|---|
| Evidence | They can show the material price and its share of the cost | They only say "everything is going up" |
| Size | The numbers work: material is up 20% and is 40% of the price, so the price goes up about 8% | Much higher than what you calculate |
| Timing | They warned you early, and other customers pay more too | Only for us, and just before the build |
| Attitude | They will discuss an end date, and lower the price when material gets cheaper | Sign by tomorrow, or we stop |

Often it is a bit of both. You can discuss the part with evidence. Do not accept the part without it.

## What do you have to bargain with?

| What you have | How to use it | Be careful |
|---|---|---|
| Stock | If it lasts until the second source delivers, you can insist on the contract | If it does not last, do not push too hard |
| Second source | Already approved: ask purchasing to order the same day. Not approved: start the approval the same day | Material must not go onto the line before it is approved |
| Payment | Pay earlier in return for a better price or for delivery | Finance approves first; write down how much they ship and on which day. Do not hold back money on your own, or we may be the first to break the contract |
| Future volume | A long-term order, a share of a new project | Only someone with the authority can promise it |
| The customer | If the customer chose this material, ask them to talk to the supplier with you | First agree on the message with your manager |

## Who has the authority to agree?

The PM (project manager) does the numbers and gives a recommendation, but **cannot agree to a price increase alone**. For the limits, follow your company's rules:

| What | Who decides |
|---|---|
| A new price, or a temporary price | Purchasing negotiates and signs; above their limit, finance or the general manager approves |
| The wording of the contract, claiming the difference back | Legal |
| Changing to a supplier that is not approved, changing the material, or asking the customer to share the increase | The customer agrees in writing, through [change control](change-control.md) |

## Example: the numbers for your manager

The numbers and the table below, plus who approves it, make the one page for your manager. The numbers are made up. The price of a connector goes up 12%, or they stop deliveries. The stock lasts 8 days. The second source is already approved, has the same old price, and needs 20 days at the fastest. So the **gap is 12 days**. One day of line stop costs RMB 200,000. At the new price, you pay RMB 3,000 more per day.

| Way out | Extra cost, worst case | Verdict |
|---|---|---|
| Refuse, and only order from the second source | Line stop: 12 days × 200,000 = RMB 2.4 million | No |
| **Sign a temporary price for 20 days of parts, and order from the second source at the same time** | 20 × 3,000 = RMB 60,000 | **Recommended**: it covers the 12-day gap and leaves 8 days to spare |
| Sign the new price for one year (300 days) | 300 × 3,000 = RMB 900,000 | No. You still depend on one supplier |

If the stock lasted 30 days, the answer would be the opposite: no hurry to sign, and insist on the contract.

A temporary price must state the quantity, the end date and the delivery date. It must also say that the original contract stays in force, that this does not change the contract price, and how you will settle the difference later. **Let legal read the wording before anyone signs.** Ask legal to decide on two more points:

- **State in writing that you reserve the right to claim the difference back.** Write it when you sign the temporary price, when you accept the goods and when you pay. In some US states, the words *under protest* are enough, and the other side does not have to agree[^1]. In other countries, this may not work.
- **The supplier asks you to give up that claim in writing**: do not sign yet. Pass it to legal.

## After the line is safe

- Give the second source a fixed share of the volume. Do not call them only in an emergency.
- In the next contract, write down how prices can change and how much notice they must give before they stop deliveries.
- Put this part into the [risk report](mass-production-risk-report.md), and set a minimum stock.

It is the same in a software project. When a cloud service suddenly raises its price or shuts down, you also read the contract, count the days, and look for a second provider.

## Check yourself

1. On the phone, the supplier says: "Agree to the new price first, and we ship today." What do you say on the spot?
2. Material is up 30% and is 20% of the price of this part. They want 15% more. About how much of that has evidence?
3. The stock lasts 10 days. The second source delivers in 25 days. If you only refuse, based on the contract, and order from the second source the same day, how many days of line stop is the worst case? What should you do?

??? note "Answers"
    Question 1: do not agree, and do not threaten. Ask only three things: how much, from which order, and why. Say by what day and time you will reply, and ask them to ship the confirmed orders until then.

    Question 2: 30% × 20% = 6%. Ask them for evidence for the other 9%. If they have none, do not accept it.

    Question 3: 25 − 10 = 15 days. Sign a temporary price to cover the gap, and order from the second source the same day. Purchasing and the people with the authority approve it.

## Next step

Today, check one part that has only one supplier, together with purchasing: until when the contract price is fixed, how many days the stock lasts, and how soon you could use a second source.

- The new price is signed, when can the customer's price follow: [price review](../../hardware/how-to/price-review.md)
- What to say on the phone: [the supplier wants a higher price, or will not ship](../../english/supplier-price-increase.md)

[^1]: An article by a US law firm, about the law in Michigan: [I Protest: Escaping the Offer You Can't Refuse](https://www.wnj.com/updates/i-protest-escaping-the-offer-you-cant-refuse/) (Warner Norcross + Judd, 2019-02-05).
