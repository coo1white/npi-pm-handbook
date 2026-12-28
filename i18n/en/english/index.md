---
source: english/index.md
source_sha: f6c7158d1c75
---

# Workplace English

The English that PMs (project managers) in manufacturing and NPI (New Product Introduction) really use at work, **organized by situation**: supplier delays, project meetings, progress reports, emails and so on. Each situation has its own page, with sentences you can say right away, other ways to say the same thing, and common mistakes.

These pages are written for people whose first language is not English. The explanations use plain English, and the sentences are short enough to say on a call. The mistakes were chosen with Chinese speakers in mind, but speakers of other languages often make them too.

How this differs from [English phrases for customer communication](../core/reference/english-phrases.md): that page is a quick reference with one line per phrase. Here, each situation is covered in detail: **who you are talking to, what you want to achieve, and where people often go wrong**. Each situation also has exercises.

**If you know the work but translate in your head when you speak**, start with [Talk about your own work](tell-your-work.md), 10 minutes a day. Keep the [word table for talking to customers](customer-word-table.md) at hand, and look through it before a meeting.

## How to use these pages

1. Read "Situation" and "Goals" first. Cover the phrases below them and say it in English yourself.
2. Compare with "Key phrases". Write down the ones you did not think of. If you are short of time, first learn the 3 sentences marked ⭐.
3. Read "Common mistakes". These are mistakes that learners easily make.
4. Do the exercises under "Practice". The answers stay hidden until you click the question. The most important sentences are also in the [flashcards](../practice/index.md) for spaced review.

## Situations

| Category | Situation | Date added |
|---|---|---|
| Speaking practice | [Talk about your own work in English, without translating in your head](tell-your-work.md) | 2026-12-25 |
| Speaking practice | [Word table for talking to customers: say what they will understand](customer-word-table.md) | 2026-12-25 |
| Suppliers and materials | [The supplier says the parts will be one week late](supplier-delay.md) | 2026-12-16 |
| Suppliers and materials | [The supplier wants a higher price, or will not ship](supplier-price-increase.md) | 2026-12-22 |
| Project meetings | [The first kickoff meeting: agree on scope, acceptance, dates and rules on the spot](kickoff-meeting.md) | 2026-12-22 |
| Project meetings | [DFM review: tell the customer's designer "this is hard to make", and get a decision](dfm-review.md) | 2026-12-22 |
| Project meetings | [Go through the issue list with the customer: run a 15-minute MIL meeting in English](mil-review-meeting.md) | 2026-12-22 |
| Project meetings | [FAT day: go through the results with the customer item by item, and get the signature](buyoff-meeting.md) | 2026-12-22 |
| Progress reports | [We are going to be late: tell the customer yourself](report-a-delay.md) | 2026-12-22 |
| Email | [The customer is not replying: chase by email and get a clear answer](follow-up-email.md) | 2026-12-22 |
| Problems on the line | [The line has just stopped: tell the customer in English within 30 minutes](line-stop-notice.md) | 2026-12-22 |
| Customer communication | [The customer wants a quote by Friday: ask about the gaps, write down the assumptions](business-quote.md) | 2026-12-28 |
| Customer communication | [The customer wants 10% off: do not agree on the call, give with a condition](business-price-down.md) | 2026-12-28 |
| Customer communication | [The customer wants the goods two weeks earlier: first ask for the minimum](business-pull-in.md) | 2026-12-28 |
| Customer communication | [The customer got bad parts and asks who pays: answer parts and money separately](business-complaint.md) | 2026-12-28 |
| Customer communication | [The customer raises a concern: explain the fix, or buy time](customer-concern-response.md) | 2026-12-17 |
| Customer communication | [Customer call: yield suddenly dropped, and you have to explain the FACA in English](yield-drop-faca-call.md) | 2026-12-17 |
| Customer communication | [The customer casually says "add one small feature": welcome it, but use change control](customer-change-request.md) | 2026-12-22 |
| Customer communication | [An issue is stuck: escalate it in English and get a decision](escalate-an-issue.md) | 2026-12-22 |
| Customer communication | [The customer's boss calls: "This is the third time!"](customer-escalates-to-you.md) | 2026-12-22 |
| Customer communication | [Taking over a project midway: the first call with the customer](take-over-a-project.md) | 2026-12-22 |
| Quick reference | [How to say numbers and terms: a quick look before a meeting](say-numbers-and-terms.md) | 2026-12-22 |

DFM = design for manufacturing. MIL = master issue list. FAT = factory acceptance test. FACA = failure analysis and corrective action.

Grammar and word-choice mistakes that come up in more than one situation are collected in [Common mistakes](common-mistakes.md).

??? note "Want to add a situation? (for people who help write this handbook)"
    The handbook is written in Chinese first and then translated, so a new situation starts as a Chinese page. If you don't write Chinese, fill in the [situation template](_template.md) in English and [open an issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md) with it. If you do write Chinese, copy the template to a new file, `docs/english/<short-english-name>.md`. Then:

    - Add a row to the table of situations in the Chinese version of this page, a line under the matching category of the Workplace English section in `mkdocs.yml`, and a line in `web/src/config/pages.json`.
    - Add the common mistakes to the Chinese version of [Common mistakes](common-mistakes.md) as well.
    - Pick at most 3 key phrases and add them to `docs/practice/decks/english.tsv`. If the deck already has a card with nearly the same meaning, do not add another. The tag is `english <category>`, with the category copied from the first column of the table in the Chinese page.

    The anonymization rules are the same as in the rest of the handbook: no real company names, personal names or project code names. Write "Supplier S" for a supplier and "Customer A" for a customer. The sentences should also work in another industry, so put industry-specific terms in parentheses, as examples.
