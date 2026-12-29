---
source: hardware/how-to/receipt-to-payment.md
source_sha: a0a1ad00e05f
---

# From receipt to payment: three papers that must match

**Result**: the order, the receipt and the invoice say the same thing, so the customer can pay on the due date.

**The customer pays when three papers match**: the purchase order (PO), the [goods receipt](../../core/reference/glossary.md#goods_receipt) and the [invoice](../../core/reference/glossary.md#invoice). This is a [three-way match](../../core/reference/glossary.md#three_way_match): the invoice's price is compared with the purchase order, and its quantity with the goods receipt.[^match]

<div class="figure" data-figure="three-papers" markdown="1">

What a blue line joins must be the same: the price as on the order, the quantity as on the receipt.

</div>

The figure leaves out some details:

| Look at | Order | Receipt | Invoice |
|---|---|---|---|
| Who issues it | The customer's purchasing team | The customer's warehouse | Your finance team |
| Number | The customer's order number, and the line | The same number | The same number |
| Price | The price agreed | Usually not shown | Same as the order |

## From the truck to the money

| Point | What happens | What you check |
|---|---|---|
| 1 Signed [proof of delivery](../../core/reference/glossary.md#proof_of_delivery) (POD) | The person receiving the goods signs. A complete POD shows the signature, date and time, the items, and any visible damage[^pod] | Count, name, and any note about damage or a shortage. Get a copy the same day |
| 2 Goods receipt | The customer's warehouse enters the delivery in its own system, against the purchase order[^gr] | Order line and quantity are the same as on the POD |
| 3 Invoice | Your finance team sends it. The contract says when: on shipment, on receipt or after acceptance | Order number, part, quantity, price, and the person who handles payment[^invoice] |
| 4 Payment | The customer's finance team matches the three papers and pays by the agreed terms | Finance has a payment date before the due date |

**A signature isn't a goods receipt.** The POD is your proof. The goods receipt is the customer's own record, and that is the one that gets matched.

**In China: reconcile, then invoice.** Usually, you and the customer compare each month's deliveries first. Both sides confirm the quantities and the amount. Then you issue the VAT invoice, and the customer pays after the agreed number of days. This is from practice, no public source.

If an issued invoice has to be reduced, for example after a mistake, a return or a sales allowance (money off after the sale), China uses a red-letter invoice (红字发票).[^red] Finance handles it.

Ask how your customer does it before the first shipment. Some pay approved suppliers from the shipping notice, with no separate invoice.[^asn] For equipment, payment may depend on acceptance: see the [buyoff report](../reference/templates/buyoff-report.md).

## When they don't match

Correct the paper that is wrong. Don't change a correct invoice to fit a wrong receipt.

| What doesn't match | Ask first | Who fixes it, and how |
|---|---|---|
| Quantity | What does the POD say? | Really short: logistics sends the missing parts, or finance issues a [credit note](../../core/reference/glossary.md#credit_note).[^release] Counted wrong: the customer's warehouse corrects the receipt, using your POD |
| Goods are damaged | Which parts? Are there photos? | Tell quality and logistics the same day, and ask the customer to hold those parts and not use them. Quality and the customer judge together if they can be used. If not, agree on one of two: logistics sends new ones, or finance issues a credit note. The contract says who pays for transport damage |
| Price | Was a new price agreed in writing? | Sales asks the customer to update the order, or finance credits the difference[^release] |
| Order number or line | Which order did the customer receive it against? | Finance corrects the invoice, or the customer corrects the receipt |
| Nothing, but it's still blocked | Is an inspection still open? Some systems hold the invoice until it's decided[^quality] | Quality gets the decision. You track it on the [issue list](../../core/how-to/run-mil.md) |

## When the money is overdue

**Finance and sales usually chase it. In some companies the PM does part of it.**

1. **Check your own side first.** Was the invoice correct, and did the right person get it? The customer won't always tell you.[^icaew]
2. **Ask one question**: "Which document doesn't match, who can fix it, and by when?"
3. **Bring what only the project has**: the signed POD, the latest order, and the status of the quality issue that blocks payment.

No answer? Send a [follow-up email](../../english/follow-up-email.md).

## Why the date matters: cash flow

[Cash flow](../../core/reference/glossary.md#cash_flow) is the money coming into and going out of a business, and when it moves. Money in often comes later than money out, so a company needs cash for its staff and suppliers before the customer pays.[^cash] A company that looks profitable can still close because it can't pay its bills on time.[^acca]

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| Which mismatch to follow first, who to ask, when to escalate | Sending missing parts, a credit note | Finance: the invoice and the credit note. **Management: stopping shipments or changing payment terms. Never the PM** |

A contract may allow a supplier to stop work or delay shipments when payment is late, after written notice.[^contract] Until management decides, keep to the agreed delivery plan.

## From practice, not a rule

**Money and orders have to keep moving for both sides.** When invoices stay unpaid, the supplier's cash flow dries up and it can't pay for the next materials. Then the customer's next delivery stops too. This is experience, not a measured result.

??? note "Example"
    The names and numbers are made up.

    The order is for 500 brackets at USD 48.00, packed 20 to a carton: 25 cartons, USD 24,000. The customer's warehouse signs for 24 cartons and writes "1 carton missing". Finance has already invoiced 500.

    | Paper | Quantity | Amount |
    |---|---|---|
    | Purchase order | 500 | USD 24,000 |
    | Goods receipt | 480 | USD 23,040 (480 × 48.00) |
    | Invoice | 500 | USD 24,000 |

    The invoice is 20 pieces and USD 960 too high. The PM sees the note on the POD the same day. The carton is still on your dock.

    The customer wants the parts, so logistics sends it. The customer enters a second receipt: 480 + 20 = 500, and the invoice matches. If the customer hadn't wanted them, finance would have issued a credit note for USD 960.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | "The driver has the signed paper" | Get a photo or scan the same day |
    | Signed for, but no goods receipt | Send the POD to the customer's warehouse and ask for an entry date |
    | Someone on the project says "then we won't ship" | Stop there. Take the facts to management |

## Check yourself

1. The invoice says 500, the receipt says 480, and the signed POD says 500. Which paper do you ask to correct?
2. The three papers match, but the invoice is still blocked. What do you check?
3. An invoice is overdue. The next truck leaves tomorrow. Can you hold it?

??? note "Answers"
    1. Probably the receipt. Send the POD to the customer's warehouse and ask them to check. Leave the invoice alone until you know.
    2. Whether a quality inspection or a quality issue is still open. Ask who will decide, and when.
    3. No. Management decides. Bring them the invoice, the reason it's unpaid, and what holding the truck would do to both sides.

??? note "Sources, and what is this handbook's advice"
    - From sources: the sentences with a footnote. The software pages each describe one vendor's system. Your customer's may work differently.
    - This handbook's advice: what to check at each point, who fixes what, the one question, and what to bring.
    - Experience: reconciling before invoicing in China, and the "From practice" part.
    - This page is a reference to help you decide. It isn't legal or accounting advice. AI has checked it. No working PM has reviewed it yet.

## Next step

Take your last delivery and compare the order number, part number, price and quantity on its three papers. For the whole route, see [from the forecast to the money](forecast-to-payment.md).

[^match]: Microsoft, [Accounts payable invoice matching overview](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching), Dynamics 365 Finance. It calls the goods receipt a "product receipt".
[^pod]: DP World, [Proof of delivery (POD)](https://www.dpworld.com/en/glossary/proof-of-delivery-pod).
[^gr]: SAP Learning, [Processing a goods receipt for a purchase order](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana/processing-a-goods-receipt-for-a-purchase-order).
[^invoice]: UK Small Business Commissioner, [Getting invoices right](https://www.smallbusinesscommissioner.gov.uk/help-and-guidance/all-advice/getting-invoices-right/): the PO number, and who handles payments. The part and quantity checks are our addition.
[^red]: Jiangsu Provincial Tax Service, State Taxation Administration, [explanation of the announcement on fully digital e-invoices](https://jiangsu.chinatax.gov.cn/art/2024/11/12/art_23638_1438.html) (in Chinese), November 12, 2024. It names invoicing errors, returned goods, stopped services and sales allowances.
[^asn]: One example: Adient, [Global Supplier Standards Manual, Supply Chain Management](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf), 2023. For approved suppliers, the advance ship notice (ASN) serves as the invoice.
[^release]: SAP Learning, [Releasing blocked invoices](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana/releasing-blocked-invoices-1): what clears a quantity or price block.
[^quality]: SAP Learning, [Exploring additional reasons for blocking](https://learning.sap.com/courses/exploring-foundations-of-logistics-invoice-verification-in-sap-s-4hana-cloud-private-edition/exploring-additional-reasons-for-blocking).
[^icaew]: ICAEW, [Chasing debtors](https://icaew.com/technical/corporate-finance/business-finance-guide/More-information/Managing-your-cashflow/Chasing-debtors), Business Finance Guide.
[^cash]: nibusinessinfo.co.uk, [Importance of cashflow management](https://www.nibusinessinfo.co.uk/content/importance-cashflow-management).
[^acca]: ACCA, [Working capital management](https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html), technical article.
[^contract]: One example: Flex, [Manufacturing services agreement, blank form](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa), section 3.6(b). Your contract may say something else.
