# Data design

What the site keeps, where it lives, what each thing must have, and how things connect. There is no database: everything is a text file in this repository, and the build turns it into pages. `check/data.test.mjs` and, for the ready list, `check/reader.test.mjs` refuse data that breaks section 3.

Two rules hold everything together:

- **An ID never changes.** A name, a title or a translation may change. Links use the ID.
- **A fact lives in one place.** A number in a figure is written once for both languages. Lists that can be worked out are not written down.

## 1. What we keep

| Thing | Where it lives | ID and an example | Must have | May have |
|---|---|---|---|---|
| Page | Text: `docs/<ID>` (Chinese), `i18n/en/<ID>` (English). Place: `src/config/pages.json` | File path: `core/how-to/run-8d.md`. The address follows from it | id, title, chapter, kind; a page with content also has a question, zh and en | group, order, also (related chapters), next (one or two pages), stage, line, English text |
| Chapter | `src/config/taxonomy.json`, `chapters` | `8-quality-issues` | id, number, name and one line, zh and en; `on`: `path` (1 to 5) or `all` (6 to 9). A chapter on the path also has steps, risk and rights | groups (small headings) |
| Appendix | `taxonomy.json`, `beside` | `heron` | id, name, zh and en, address | |
| Stage | `taxonomy.json`, `stages` | The Chinese word: `试产或试用` | id, zh, en | |
| Project | `taxonomy.json`, `projects` | `heron` | id, name and one line, zh and en | |
| Term | `terms/<ID>.yml` | `control_plan` | id, label, en, zh, category, status, definition in zh and en, date added | short form, other names, source IDs |
| Question | `questions/<ID>.yml`, English in `i18n/en/questions/` | `q004` | id, topic, type, level, stem, pages, status | options and answer, standards |
| Card | `docs/practice/decks/<deck>.tsv` | Made from the words on the front: `c-npi-ec3e7621`. New front, new ID | front, back, tag | |
| Scene | `src/content/scenes/<ID>.json` | `no-reply`. It is also a page: `scenes/no-reply.md` | id, chapter, question, zh, en, more (pages to read) | group, also, sample |
| Figure | `src/content/figures/<ID>.json` | `8d-fishbone` | id, kind, mark, description in zh and en (not for `path` and five whys examples), the fields of its kind | numbers, source IDs |
| Source | `terms/_sources.yml` | `asq_8d` | name, title, how much of it was read, date | address |
| Check record | `src/config/review.json`, one line for each page | The ID of the page, then `zh` or `en` | status, against, date and fingerprint of the text | |
| Ready list | `src/config/ready.json` | The ID of the page, then `zh` and `en` | true or false for each language | |
| Planned page | `taxonomy.json`, `planned` | The ID the page will have | id, chapter, zh and en title | group |

What to know before you change one:

- `chapter` is one of the nine chapters, or a place beside them: `beside:heron`, `beside:falcon`, `beside:toolbox`, `beside:cases`, `beside:terms`, `beside:practice`, `beside:home`, `beside:about`, `beside:software` (old pages, no longer updated). A page has exactly one.
- `question` is the one question the page answers. Two pages never answer the same one. If a page already answers it, add to that page.
- `next` is written by hand. Leave it empty when no page clearly comes next.
- The order in a chapter is the order in `pages.json`, inside its groups. A set (Heron, Falcon) uses `order`; its index page is 0.
- A step names its page in `page`; it may be a planned one. A page has one of three states in each language: ready (true in `ready.json`), being revised (it has text, not ready), not written yet (no text). The quiz pages, the glossary, home, About and the templates for contributors have no state and need no line. Old software pages say that they are no longer updated. Menu, home, search, question box and `llms.txt` lead to ready pages only. An index page, such as the list of cases, shows a page that is not ready in grey, without a link; a link inside a sentence stays.
- `risk` and `rights` of a chapter hold the early risks and the decision rights. No page shows them yet.
- `moved` in `taxonomy.json` sends the old addresses under `/skills/` to a chapter.
- A new topic: does the question come up in one part of the path, or all the way? One part goes to chapters 1 to 5, all the way to 6 to 9. There are at most nine chapters.
- The glossary page is made from `terms/`. Nobody edits it by hand.
- `read/read.py` works out which three pages use a term most. That list is not kept.
- The sources of a page are footnotes in its text. They have no ID, because each one belongs to one sentence. Only terms and figures point to `terms/_sources.yml`. `scripts/terms.py` refuses a source that no term uses, so a figure can only use a source that a term already has. Change that when the first figure needs its own.
- A page without a check record shows "Not checked yet". Add a record with `read/approve.py`, only after a real check against public sources. The mark says that AI checked it. It never says that a person did. When the text changes later, the date stays and the check prints a reminder.

## 2. How things connect

The same diagram as a picture is the figure `erd` (`src/figures/erd.ts`). It is on no page. It still says skill where this file says chapter.

```mermaid
erDiagram
  CHAPTER |o--o{ PAGE : "holds"
  CHAPTER }o--o{ PAGE : "is related to"
  STAGE |o--o{ PAGE : "is used in"
  PROJECT |o--o{ PAGE : "is home of"
  PAGE ||--o| SCENE : "is made from"
  QUESTION }o--|{ PAGE : "points to"
  PAGE }o--o{ FIGURE : "uses"
  PAGE }o--o{ TERM : "mentions"
  FIGURE }o--o{ SOURCE : "comes from"
  TERM }o--o{ SOURCE : "comes from"
  PAGE ||--|{ PAGE_TEXT : "is written as (zh, en)"
  PAGE_TEXT ||--o| CHECK_RECORD : "was checked"
```

Each link is written at one end only:

- A page names its figures in the text (`data-figure="8d-fishbone"`), and links to terms and other pages there.
- A page names its chapter, its related chapters and the pages to read next.
- A question of the quiz names its pages. A scene names the pages to read next. A term and a figure name their sources.
- Chinese and English are two texts of one page, with the same ID and the same figures in the same order. Chinese is the original. A page may have no English yet.

## 3. What the check refuses

1. A required field that is missing or empty.
2. A link to a page, chapter, group, stage, scene, figure, step or source that does not exist.
3. An ID used twice, or a file name that is not the ID. A page with two chapters, two pages that answer the same question, or two pages of a set with the same number.
4. A figure without a description in both languages, or with words in only one language. Different numbers in the two languages.
5. A figure with numbers and no data mark. A general form with numbers. Public data without a source.
6. A cause marked as confirmed (`"state": "yes"`) without its evidence text, and a level of five whys without evidence.
7. A figure that cannot be drawn: a number that is not given, or flowchart words that do not fit their box.
8. A step or a situation that points to a page that is neither in `pages.json` nor in `planned`. A `ready.json` line for a page that does not exist, or true for a language without text.
9. A check record without its status, what it was checked against, a date or a fingerprint.
10. More than nine chapters, more than two pages in `next`, or more than 12 pages in a chapter without small headings.
11. A figure of the kinds `loop` to `circles`, or a swimlane, that is higher than 460px on a computer or 560px on a phone.

`scripts/terms.py`, `scripts/qb/build.py` and `read/read.py` already check terms, questions and links between pages. This check repeats only the required fields, an ID used twice, and the links from a question or a term to a page.

## 4. Figures

The words and numbers are data. The drawing code only knows how to draw a kind. **A new figure of a kind below needs one JSON file and no code.** Copy the example and change the words.

- `kind` picks the drawing.
- `mark` says where the numbers come from: `made-up`, `adapted` (a real case, changed), `public` (then `sources` is needed), or `general` (the form alone, no numbers). The line under the figure on the page says the same in words.
- Words are `{"zh": …, "en": …}`; a list is a list of lines. `textPhone` is used on a phone, when it must break differently (`namePhone` for a name, `outPhone` for a box beside a decision, `untilPhone` for the question of a lane, `gapPhone` for a gap on a timeline). In the seven kinds from `loop` to `circles`, a text written as one sentence breaks into lines by itself, and a word that doesn't fit stops the build.
- `numbers` holds each number once. Words use it as `{bad}`. A number next to the words, such as `count` or `of`, works the same way.
- `alt` is the description for screen readers and AI agents. Five whys examples and the kind `path` have none: theirs is built from the same data.

| Kind | Example | Fields | Limits today |
|---|---|---|---|
| path | `8d-path`, `check/figures/change-control-path.json` | `title`; `phases`, each with `steps`, and a `name` when there are phases. A step has `code` (up to 3 signs), `link` (the section it leads to), `name`, `does`, `gives`. `beside`: what runs at the same time, `from` a step `to` a step, `name`, `text`. `back`: where to go when a step fails | 4 to 9 steps, at most 540px high. It is text on the page, so it has no figure number |
| flowchart | `8d-flow` (3 columns), `check/figures/change-control.json` (1 column) | `columns`, each with `nodes` from top to bottom, and a `title` and `steps` (such as D0–D3) for a phase. A node has `id`, `text`, maybe `name` (D4), and `shape`: `end` or `decision`. A decision names the side that does not go straight down, `no` or `yes`: `back` (return to a step) or `out` (a box beside it, `then` to join again). `lane`: a part that runs at the same time, `from` a step `to` a step, its words in `text`, `until` a question. `rfq-gaps`: three questions, four ways out | 1 or 3 columns; a lane only with 3. Two answers to a question. Five results (stage gates) need a list of answers first |
| fishbone | `8d-fishbone`, `fishbone-plain` | `head`, six `bones` with `name`, and `cause` (`number`, `state`, `text`, `tag`, `evidence`) or `note`. In the general form a bone has `any` instead | One cause on a bone. The Heron leak and the line transfer need more |
| five-whys | `8d-five-whys`, `five-whys-plain` | `problem`, two `chains`, each with `name`, `asks` (the question under the name) and `levels`: `text`, `evidence`, maybe `number`, `rows`, `action`. The general form has `levels` (words only) and `evidence` (one word) instead | Two chains. The Heron leak has four: draw two figures |
| loop | `payment-loop` (7 steps, a way back), `grey-steps` (4 steps, no way back) | `steps` in order: `number`, `name`, maybe one line of `text`. `back`: `to` a step, with its reason in `text` | 3 to 7 steps. The only new kind with arrows: they mean "comes next". Blue is the way back |
| timeline | `line-down-clock` (points and spans), `delivery-count-back` (counted back), `material-zones` (zones) | Points: `points`: `name`, `text`, `number` (none for the starting point), `gap` (what takes time before the next point). `spans`: `from` and `to` a point (0 is the first), `name`. `back`: the words at the `start` and at the `end`, when you count from the last day. Zones: `zones`: `number`, `name`; `rows`: a `label` and one cell for each zone; `reach`: a length of time from today `to` a zone; `today`, `later` | No arrows: words say which end is today. Up to 6 points and 2 spans, or 3 zones. Not to scale |
| price-bars | `price-ways`, `price-ways-example` | `price` (the new price), `bars`: `name`, `cost`, `ways` (the numbers of the ways used), and `price` for the bar of today; the words for cost, margin and loss; `today`, `next`; maybe `below`: who decides. Margin and loss are worked out | 4 bars. In a general figure `cost` and `price` only set the heights and are not shown |
| load-chart | `load-capacity` | `weeks`: how many units each week. `rate`: good units per hour. `shared`: hours each week for other products on the line. `normal`, `limit`: hours of the two lines. `fixed`: the first weeks that are frozen, `to` a week, `name`. `words`: `normal`, `limit`, `week` (# is the number), `axis`. The hours of a bar are worked out: units ÷ rate + shared | 6 to 12 weeks, whole hours. Blue is the part above the normal line. The hours in `alt` must match |
| stack | `quote-stack` | `blocks` from the bottom up, each with `name` and `owner`; the last one is the margin. `owner`: the word above the owners. `total`, `decision`, `apart` (counted separately), `outside` (above the decision) | 6 blocks of the same height |
| boxes | `scope-boxes` | `boxes`: `title`, `text`, maybe `example`; `below`: one bar under all of them | 2 to 4 boxes |
| papers | `three-papers` | `papers`: `title`, `text`; `rows`: one cell for each paper, and `same`: which papers must agree (0 is the first); `ends`: `when`, `then` | 3 papers. A line joins what must agree, without an arrow |
| circles | `exchange` | `left`, `right`, `both`: `title`, `example`; `both` also has `start` | Two circles |
| swimlane | `price-lanes` | `lanes`: `name` (`namePhone`); `nodes` in the order of time: `number`, `lane` (0 or 1), `name`, `text`, and `decides` on the one step with the blue frame; `links`: `from` a step `to` a step, maybe `text` (what is handed over); `gap`: the stretch between the lanes, `from` a step in one lane `to` a step in the other, `name`, maybe `text` (computer only) | 2 lanes, 3 to 5 steps, the first lane is done before the second. No way back. PPAP and "who decides" need more |
| stratification | `8d-layer`, `layer-plain` | `top` (highest value on the axis), two `panels`, each with `title`, `unit` and `bars`: `name`, `count`, `note`. The general form has `together`, `split`, `axis` and two `groups` (`name`, `shape`) instead | Two panels, whole numbers |

`evidence` on a fishbone is not drawn, because it doesn't fit. It is there so that nobody can mark a cause as confirmed without writing down why. The text of the page gives it too.

The entity relationship diagram stays in code. There is one, and its words and places belong together, so a data file would only move the same lines.

### Kinds we need and cannot draw yet

From the list of 36 pages. No code until the page is made. Every one also has `id`, `kind`, `mark` and `alt`.

| Kind | First page | Fields it needs |
|---|---|---|
| Pareto chart | Trial NG daily report | `unit`, `bars`: `name`, `count`. Order, share and running total are worked out |
| Run chart | Heron MIL | `unit`, `points`: `at`, `value`; maybe `target`, `notes` on a point |
| Gantt chart | NPI phases, transfer schedule | `scale` (week or day), `rows`: `name`, `bars` with `from`, `to`; `gates`: `name`, `at` |
| Network diagram | Project schedule | `tasks`: `id`, `name`, `days`, `after` (task IDs). Earliest, latest, float and critical path are worked out |
| Probability and impact matrix | Mass production risk report | `size` (5), `limits` (two cut-off scores), `risks`: `number`, `name`, `before` and `after` as [probability, impact] |
| Swimlane with a way back, or with 3 lanes | Who decides, PPAP | `price-lanes` has two lanes and no way back. Still needed: `lanes`: `id`, `name`; `nodes` as in a flowchart, plus `lane` |
| Histogram | Heron capability | `unit`, `edges` of the classes, `series`: `name`, `counts`; maybe `limits` (specification) |
| Control chart | Quality tools | `unit`, `points`: subgroup `mean` and `range`; `center`, `upper`, `lower`, worked out from at least 20 subgroups |
| Scatter diagram | Quality tools | `x` and `y`: `name`, `unit`; `points` as [x, y] |
| Check sheet | Quality tools | `rows` (defects), `columns` (days or stations), `counts` |
| Interaction plot | Worked examples (DOE) | `x`: `name`, `levels`; `lines`: `name`, raw `values` at each level. The means are worked out |
| OC curve | Quality tools, AQL | `plans`: `sample`, `accept`. The curve is worked out; `sources` for the plan |
