---
source: practice/index.md
source_sha: b7ba828b0345
description: "What to practice each day in 15–20 minutes: review cards, one page to read, and spoken English. Use the online review, or download the Anki decks."
---

# Practice: what to do each day

**15–20 minutes a day, three things: 5 minutes of review cards, 5 minutes of reading one page, 8 minutes of speaking English.**

- You start the job in a few weeks: follow the [daily practice plan for the 4 weeks before you start](daily-plan.md). It says which page to read and which sentences to say each day.
- You already have the job: do only the review cards each day. On the day before a meeting, or before you report a delay, go to [Workplace English](../english/index.md) and practice the matching page.
- You are preparing for an interview: first read [How to answer in an interview](interview.md). Then write down 3 or 4 real things you did, using its four steps, and practice them out loud.

## The web page or Anki

Start with the web page. The [online quiz and review](../quiz/index.md) already includes the cards and questions below, except the software part. It also uses spaced repetition to decide which day you review each card. The two do not share progress, so **review your cards in only one of them**.

| What to compare | Web page | Anki |
|---|---|---|
| Installation | None. Open it and start | Install the software and import the files |
| Marks choice questions for you, keeps a list of your mistakes, shows your strong and weak topics | Yes | No. You rate yourself |
| Review only one deck (for example, only English) | No. You can only choose "questions" or "flashcards" | Yes |
| Add your own cards | No | Yes |
| Where your progress is stored | Only in this browser on this device | In the software. You can sync it with an AnkiWeb account |

!!! warning "The web records can be lost. Export them once a week"
    If you change your phone or browser, clear the browser data, or use private browsing, you will not see your old progress. At the bottom of the quiz page, press "Export records" and save the file. On the new device, press "Import records". Importing **replaces everything**; it does not merge. So don't switch back and forth between two devices.

**Settings to start with**: open the [online quiz and review](../quiz/index.md), press "Change" below the start button, set "New per day" to **5**, and under "Take from" keep only the flashcards. The default of 10 is a little too many. If each card takes 10 seconds and you forget 15%, then by week 4 you turn over about 60 cards a day, which is 10 minutes. With 5 new cards it is about 30 cards and 5 minutes.

## What works best

- **Read first, then review**: cards help you remember; they do not teach you. If a card covers something you have not read, press "Again" and read that page the same day.
- **Say it out loud**: say your answer first, then turn the card over. This matters most for the English cards.
- **Rate honestly**: if you did not remember it, press "Again". Don't press "Good" because it "looks familiar".

Why review with cards, and not by reading the page again? A 2013 paper by Dunlosky and colleagues compared many ways of studying. Testing yourself and spreading your review over several days got the highest ratings. Reading again and underlining got low ratings ([introduction by the Association for Psychological Science (APS)](https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html)).

## The self-test on each page

Every tutorial page in both lines and every how-to guide ends with 3–7 questions to check yourself. Some reference pages have them too. After you read a page, answer them yourself first, and then open "Answers" below the questions. If a page has no "Answers", look for them in its text. The most important questions are also in the decks, but not every question is.

## Download the Anki decks (optional) { #decks }

| Deck | What it covers | Download |
|---|---|---|
| NPI process and acceptance | Phases, FAT/SAT (factory / site acceptance test), DFM (design for manufacturing), metrics | [npi.tsv](decks/npi.tsv) |
| Schedule, cost, risk, SOPs and team | Schedule, changes, EAC (estimate at completion), risk report, SOP (standard operating procedure), training | [pm.tsv](decks/pm.tsv) |
| MIL, FACA, abnormalities and root cause | Closing issues in the MIL (master issue list), FACA (failure analysis and corrective action), 8D (eight-step problem solving), 4M1E (people, machine, material, method, environment), root cause | [quality.tsv](decks/quality.tsv) |
| Customer communication in English | Phrases for meetings, progress updates, FACA and clarifying questions, plus the key phrases from each Workplace English situation (situation on the front, English sentence on the back) | [english.tsv](decks/english.tsv) |
| Software delivery and working with AI | Product definition, task cards, parallel work, CI (continuous integration), release, incidents, review (only if you work on the software line; not in the web review) | [software.tsv](decks/software.tsv) |
| Question bank (all questions) | Single-answer, multiple-answer and open questions. The back has the answer, the key points and the interviewer's follow-up | [question-bank.tsv](decks/question-bank.tsv) |

### If you imported an older deck: delete it first, then import { #old-decks }

The English decks are new in the version of December 22, 2026. If you imported nothing before that day, skip this section. It is for people who imported the older Chinese decks, and for anyone who imports a later update.

That version changed a lot. Compared with the decks before it, about 30 Chinese flashcards were removed or got a new front, and 105 of the 118 old questions got a new question text or new options. **Anki recognizes a card by the text on its front.** If the front is the same, a new import updates the card. If the front has changed, Anki adds a new card and keeps the old one. So if you do not delete the old deck first, you will see two cards for the same thing, and the old one may be wrong.

1. If you added your own cards to the old deck, move them to another deck first.
2. Delete the old deck. **Your review progress for those cards is deleted with it**, so you start again from zero. If you want to keep it, first export a backup in Anki.
3. Import the new decks with the steps below.

If you review only on the web page, you don't have to do anything. Removed cards no longer appear, and you keep your progress on every question and on every card whose front did not change.

### How to import

1. Install [Anki](https://apps.ankiweb.net/) on a **computer**, and download the `.tsv` files above.
2. For each file, first create a deck with the same name, for example "Customer communication in English".
3. Choose "File → Import" and select the file. The file header already sets the separator (tab) and the tags column, so leave those as they are. **You have to choose the deck yourself**, because the file does not name one. For the note type, choose "Basic": column 1 goes to the front and column 2 to the back.
4. After the import, turn over one card and check that the front and the back are the right way around.
5. To review on your phone, sign in to the same AnkiWeb account on the computer and the phone, and sync once on each. AnkiDroid, for Android, is free. AnkiMobile, for iOS, is a paid app; if you don't want to pay, use the web page.

If the import window does not match the steps here, follow the [text import page in the official Anki manual](https://docs.ankiweb.net/manual/importing/text-files).

When you meet a new term or phrase at work, add it to your own deck in the same format. Pull requests with new cards are welcome.
