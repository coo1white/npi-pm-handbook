---
source: practice/index.md
source_sha: 8e31015f82df
---

# Practice: what to do each day

**15–20 minutes a day, three things: 5 minutes of review cards, 5 minutes of reading one page, 8 minutes of speaking English.**

- You start the job in a few weeks: follow the [daily practice plan for the 4 weeks before you start](daily-plan.md). It says which page to read and which sentences to say each day.
- You already have the job: do only the review cards each day. On the day before a meeting, or before you report a delay, go to [Workplace English](../english/index.md) and practice the matching page.

## The web page or Anki

Start with the web page. The [online quiz and review](../quiz/index.md) already includes all the cards below and the whole question bank, and it also decides which day you review each card. The two do not share progress, so **review your cards in only one of them**.

| | Web page | Anki |
|---|---|---|
| Installation | None. Open it and start | Install the software and import the files |
| Marks choice questions for you, keeps a list of your mistakes, shows your strong and weak topics | Yes | No. You rate yourself |
| Review only one deck (for example, only English) | No. You can only choose "Questions" or "Flashcards" | Yes |
| Add your own cards | No | Yes |
| Where your progress is stored | Only in this browser on this device | In the software. You can sync it with an AnkiWeb account |

!!! warning "The web records can be lost. Export them once a week"
    If you change your phone or browser, clear the browser data, or use private browsing, you will not see your old progress. At the bottom of the quiz page, press "Export records" and save the file. On the new device, press "Import records". Importing **replaces everything**; it does not merge. So don't switch back and forth between two devices.

**Settings to start with**: open "Today's review", include only "Flashcards", and set new cards per day to **5**. The default of 10 is a little too many. If each card takes 10 seconds and you forget 15%, then by week 4 you turn over about 60 cards a day, which is 10 minutes. With 5 new cards it is about 30 cards and 5 minutes.

## What works best

- **Read first, then review**: cards help you remember; they do not teach you. If a card covers something you have not read, press "Again" and read that page the same day.
- **Say it out loud**: say your answer first, then turn the card over. This matters most for the English cards.
- **Rate honestly**: if you did not remember it, press "Again". Don't press "Good" because it "looks familiar".

Why cards and not reading the page again? A 2013 paper by Dunlosky and colleagues compared many ways of studying. Testing yourself and spreading your review over several days worked well. Reading again and underlining worked poorly ([introduction by the Association for Psychological Science (APS)](https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html)).

## The self-test on each page

Every tutorial page in both lines and every how-to guide ends with 3–5 questions to check yourself. Some reference pages have them too. The answers are in the text of the same page. After you read a page, close it and answer them once. If you can't answer one, go back and read that part again. The most important questions are also in the decks, but not every question is.

## Download the Anki decks (optional) { #decks }

| Deck | What it covers | Download |
|---|---|---|
| NPI process and acceptance | Phases, FAT/SAT (factory / site acceptance test), DFM (design for manufacturing), metrics | [npi.tsv](decks/npi.tsv) |
| Schedule, cost, risk, SOPs and team | Schedule, changes, EAC (estimate at completion), risk report, SOP (standard operating procedure), training | [pm.tsv](decks/pm.tsv) |
| MIL, FACA, abnormalities and root cause | Closing issues in the MIL (master issue list), FACA (failure analysis and corrective action), 8D (eight-step problem solving), 4M1E (people, machine, material, method, environment), root cause | [quality.tsv](decks/quality.tsv) |
| Customer communication in English | Phrases for meetings, progress updates, FACA and clarifying questions, plus the key phrases from each Workplace English situation (situation on the front, English sentence on the back) | [english.tsv](decks/english.tsv) |
| Software delivery and working with AI | Product definition, task cards, parallel work, CI (continuous integration), release, incidents, review (only if you work on the software line) | [software.tsv](decks/software.tsv) |
| Question bank (all questions) | Single-answer, multiple-answer and open questions. The back has the answer, the key points and the interviewer's follow-up | [question-bank.tsv](decks/question-bank.tsv) |

### How to import

1. Install [Anki](https://apps.ankiweb.net/) on a **computer**, and download the `.tsv` files above.
2. For each file, first create a deck with the same name, for example "Customer communication in English".
3. Choose "File → Import" and select the file. The file header already sets the separator (tab) and the tags column, so leave those as they are. **You have to choose the deck yourself**, because the file does not name one. For the note type, choose "Basic": column 1 goes to the front and column 2 to the back.
4. After the import, turn over one card and check that the front and the back are the right way round.
5. To review on your phone, sign in to the same AnkiWeb account on the computer and the phone, and sync once on each. AnkiDroid, for Android, is free. AnkiMobile, for iOS, is a paid app; if you don't want to pay, use the web page.

If a button has a different name from the one here, follow the [text import page in the official Anki manual](https://docs.ankiweb.net/manual/importing/text-files).

When you meet a new term or phrase at work, add it to your own deck in the same format. Pull requests with new cards are welcome.
