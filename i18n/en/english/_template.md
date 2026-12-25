---
source: english/_template.md
source_sha: 3a48a5d265e1
search:
  exclude: true
---

# Situation template

Copy the block below into a new file, `docs/english/<short-english-name>.md`. The page in `docs/` is in Chinese. If you don't write Chinese, fill in the block in English and [open an issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md) with it instead. The maintainer writes the Chinese page from it.

- **Length**: aim for 150 lines or fewer, 180 at most. If it is longer, cut exercises and key terms first, and only then think about two pages.
- **There must be an example**: for a call or a meeting, write an example conversation. For email, write example emails instead.
- **The numbers must agree**: the situation, the phrases, the conversation, the exercises and the cards use the same numbers and dates. Work them out once more when you have finished.
- **A deadline says which day, what time, and whose time**: *by 5 pm on Thursday, your time*. Do not write *EOD* (end of day) or *ASAP* (as soon as possible).
- **Flashcards**: pick at most 3 sentences for `docs/practice/decks/english.tsv`. Search the deck first, and do not add a card whose meaning is already there. Each line has three parts, separated by tabs: the prompt in Chinese, the English sentence, the tag. The tag is `english <category>`, with the category copied from the first column of the table in the Chinese version of the [situations page](index.md). If you change a sentence on the page later, change the card too.

```markdown
# <The situation: one sentence that says what happened>

> Category: <speaking practice / suppliers and materials / project meetings / progress reports / email / problems on the line / customer communication / quick reference> · Added: <YYYY-MM-DD>

## Situation

Two or three sentences: what happened, who you are, and who you have to talk to. Do not use the real numbers.

## Goals

After you say these sentences, what should the other person understand, and what should they do?

## Key phrases

⭐ Learn these 3 sentences first. (Mark 3 sentences in the tables below.)

Split this into short sections, in the order you would speak (for example: get the facts → ask for a solution → report the impact → escalate).

| What you want to say | English | Say it to |
|---|---|---|
| … | *…* | Supplier / your manager / customer / team |

## Example conversation

Your lines are in **bold**. For email, change this section to "Example emails".

> **Customer:** …
>
> **PM:** **…**

## Key terms

| Term | What it means | Notes |
|---|---|---|

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|

## Practice

??? question "1. <Give a small, specific situation and ask the reader to respond in English>"
    Possible answer: *…*

## Related pages
- Link to related how-to guides, templates or cases in the handbook.
```
