# Yokoten design system

White page, thin borders, one blue, two fonts, eight sizes. Every page looks like it comes from the same place.

This file is the one source for how the handbook site looks. The site reads its colours, sizes and spaces from the tables below, `design/check.mjs` reads the same tables and fails a page that breaks a rule a machine can check, except the known cases listed there as `KNOWN`, and `design/system.mjs` turns this file into the design system page. Status: first version, 2026-12-26. A change here needs the maintainer's yes.

**The home page doesn't follow this file.** Since 2026-12-28 it uses the second design system: values in `src/styles/system/values.css`, parts next to it, what only the home page has (its warm black, its two serif fonts, the one photo) in `src/styles/system/cut.css`, rules in `design/system-check.mjs`, one bad example for each rule in `check/system-check.test.mjs`. A page says which system it uses by `<body class="page">`. Every other page keeps every rule below, until it moves over.

## 1. Six rules

1. **One title on a page.** A page people land on uses `display`. A page people read uses `title`.
2. **Eight sizes, three weights.** Nothing in between.
3. **Colours come from the table, by name.** One blue. At most one filled blue button on a screen.
4. **A card stands out by a thin border, not by a grey fill.** Only things that float have a shadow.
5. **Four corners:** 8 for controls, 12 for a track or a menu, 14 for a card, full for a pill or a dot.
6. **Mono is for numbers and code**, never for Chinese or for a sentence.

## 2. Colours

Use a colour by its name, never by its number. Each name has one meaning.

| Name | Light | Dark | Use it for |
|---|---|---|---|
| bg | #ffffff | #000000 | The page |
| card | #ffffff | #0a0a0a | Cards, tables, menus, the question box |
| edge | #11111314 | #fafafa24 | The thin border of a card |
| line | #e4e4e7 | #2a2a2e | Lines that separate: table rows, the header, the menu |
| control | #81818c | #75757f | Edges of things people type in or choose |
| tint | #edf2fd | #0f1830 | The only ground colour: the row you are on, table heads, code, the result, the road in the picture of the nine chapters |
| ink | #111113 | #fafafa | Text, and the border of the second button |
| muted | #5d5d66 | #a1a1aa | Second-level text: the line under a title, labels, hints |
| accent | #2456cf | #92b0ff | The one blue: the main button, where you are, the line under a link |
| on-accent | #ffffff | #0b1020 | Text on the blue |
| accent-hover | #1b45ad | #b3c8ff | The main button under the mouse |
| key | #dfe8fd | #1c2c57 | Behind a key sentence |
| pen | #3a3a42 | #a9a9b4 | Lines of a diagram: boxes, bones, arrows, axes. Softer than text, so a drawing never glares |
| quiet | #81818c | #75757f | Lines of a diagram that step back: a way back, grid lines |
| ok | #14794a | #5fcf97 | Right answer; checked by AI against public sources |
| bad | #c32f18 | #ff8a73 | Wrong answer, danger, recording now |
| mark | #ffe680 | #5a4a00 | The words a search found |
| veil | #0a0b0d80 | #000000b3 | The page behind an open menu or search box |

Colours of the two drawings on the practice page. They are used nowhere else.

| Name | Light | Dark | Use it for |
|---|---|---|---|
| pic-base | #1b3f9c | #2a3c78 | The darkest parts of the machine |
| pic-main | #2456cf | #3f5da8 | The machine, the chosen part |
| pic-light | #6f92e8 | #5877c7 | Lighter parts of the machine |
| pic-pale | #c3d2f7 | #a9bdf0 | Lines on a card, shadow of the tray |
| pic-part | #1b3f9c | #c5d4ff | The parts in the tray |
| pic-paper | #ffffff | #e6edff | The cards |
| pic-ink | #2456cf | #2456cf | The first line on a card |
| pic-tray | #edf2fd | #16213f | The tray |
| pic-cell | #ffffff | #26345c | The boxes in the tray |
| pic-hot | #ffb62e | #ffb62e | The lamp and the tick, the only yellow in the two drawings |

Text needs a contrast of at least 4.5 to 1 on whatever is behind it, and the edge of a control at least 3 to 1, in light and in dark. That is why boxes to type in use `control` and not `line`.

## 3. Type

Letters and numbers use IBM Plex Sans in 400, 500 and 600. Code and counts use IBM Plex Mono in 400 and 500. Chinese uses the reader's system font: PingFang SC, HarmonyOS Sans SC, then Microsoft YaHei.

The font files sit in `/fonts/` on our own site, with their licence (SIL Open Font License 1.1). Nothing comes from a font service. The five files together stay under 120 KB, and text shows at once in the system font while they load. No serif, no all-capitals. Letter spacing is 0.

| Style | Computer | Phone | Line height | Weight | Use it for |
|---|---|---|---|---|---|
| display | 56px | 36px | 1.15 | 500 | Title of a page people land on: chapters, ask, practice, the lists |
| title | 40px | 30px | 1.25 | 500 | Title of a page people read; section titles on the chapters page |
| section | 24px | 24px | 1.35 | 600 | Second-level heading inside a page, card group, a question in the quiz |
| heading | 20px | 20px | 1.4 | 600 | Third-level heading, a group of pages in a chapter, right or wrong in the quiz; on a phone also the question |
| lead | 19px | 17px | 1.6 | 400 | The line under a title, `muted`, at most 680px wide |
| body | 17px | 17px | 1.7 | 400 | Text |
| small | 15px | 15px | 1.6 | 400 | Menu, contents list, buttons, tables, card text |
| caption | 13px | 13px | 1.5 | 400 | Labels, code in a line, small notes. Never smaller |

Weight 500 is for titles, buttons and card titles. Weight 600 is for headings inside a page and the word that matters.

A handbook page has two levels of headings and runs long, so the second level needs a step of its own. Each heading is at least 1.2 times the next one, and the smallest is at least 1.1 times body text.

Centred text breaks into lines of about the same length. Text that reads from the left never ends on one lonely word.

## 4. Space and shape

Everything sits on a 4px grid. Use these steps: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96.

Two things are not steps. An indent that puts words behind a mark, a label or a block is the sum of what stands there: 56px is 20 + 24 + 12. And 2px moves a mark or a ground inside a line of text to where the eye expects it.

| Name | Computer | Phone | Use it for |
|---|---|---|---|
| gutter | 28px | 16px | Left and right edge of a page |
| band | 96px | 48px | Between two parts of a page people land on, and above the first |
| above-section | 64px | 64px | Above a second-level heading |
| above-heading | 48px | 48px | Above a third-level heading: a new step announces itself |
| above-point | 32px | 32px | Above a fourth-level heading, and around a figure or an excerpt |
| card-pad | 24px | 20px | Inside a box that holds controls: the filter, the box to record in |
| card-gap | 16px | 12px | Between cards |

| Name | Value | Use it for |
|---|---|---|
| header | 56px | Height of the bar at the top |
| menu | 268px | Width of the menu on the left |
| measure | 704px | The one text column. Text, tables and diagrams all end at the same right edge |
| toc | 240px | Width of the contents list on the right |
| content | 1200px | Widest content on a page people land on |

| Corner | Value | Use it for |
|---|---|---|
| control | 8px | Buttons, boxes to type in, menu rows, code in a line |
| track | 12px | A track that holds choices, a menu that floats |
| card | 14px | Cards, tables, code blocks, the question box |
| full | 99px | Pills, dots, numbers in a circle |

| Shadow | Light | Dark | Use it for |
|---|---|---|---|
| tab | 0 1px 3px #0000001a | 0 0 0 1px #fafafa52 | The chosen one in a track |
| float | 0 8px 28px #00000024 | 0 8px 28px #00000099 | The search window, the phone menu |
| lift | 0 10px 28px #00000014 | 0 10px 28px #00000080 | The question box |

Lines are 1px. A line under a link is 2px. No gradients.

The page changes at three widths: under 768px type and space take the phone step; under 1024px the menu goes behind a button; under 1280px the contents list moves above the text as one line to open.

## 5. The frame of a page

**Header**, on every page: the name, the three places (Tools, Handbook, Examples), search, light or dark, a language menu, with one thin line below. The place this page belongs to is marked: the question box and practice belong to Handbook. The language menu lists both languages; when a page has no translation, it says that the other one leads to the home page. On a computer, a page to read has its search box at the top of the menu instead. On a phone: the name, search and a menu button.

**A page people land on** (the nine chapters, ask, projects, toolbox, the term index, practice): no menu on the left. The title is centred, with one word in blue, then the lead, then the thing to do. The practice page has its own start screen, described below. Section titles on the chapters page have one word in blue too. A title of one word is blue as a whole.

**A page people read** (a handbook page, a scene, a chapter, a project): menu on the left, text in the middle, contents list on the right. In this order:

1. The chapter or project it belongs to, as a link, when it has one.
2. One title, the same words as in the menu, and the lead when there is one. The build makes both from the page's own title: it splits at the colon, in Chinese and in English. What stands before the colon is the title and the menu row, what stands after it is the lead. So the part before the colon must say what the page is about by itself. A short label, such as "FAT day", is not split off, and the whole title stays in both places. The same goes for a title that would become the same as another page's.
3. One row of facts: the kind of page, the stage, and the review mark. It is never left out on a content page. Lists of pages, the home page, the about page and the software pages that are no longer updated do not carry the mark.
4. The result first, on the tint, when the page states one. Under it, the main structure: a one page report, a figure or a drawing never stands above the result line. A case repeats the first line of its own "Result" section there, with a link to the rest.
5. At the end: one next step, then the previous and the next page as two cards, then a link to report a mistake.

**The review mark** has two states and no third:

| Mark | What it says | What it means |
|---|---|---|
| Green dot | "Checked by AI against public sources", with the date | AI compared the page with sources that anyone can open. It is a machine check, not a review by a person |
| Empty circle | "Not checked yet" | Nobody has compared the page with its sources |

No page says that a person has reviewed it, because no person has.

The menu marks exactly one row: the page you are on. On a chapter page the menu does not list the pages of the chapter, because the text does. On a phone, the menu button in the header opens all pages, and one row of buttons above the text holds the contents of this page and "Copy page". "Copy page" copies the page as text for the reader's own AI.

**Pages that are not ready.** The handbook is written one chapter at a time, and the outline is there from the start. A page is ready, being revised, or not written yet.

- Grey text (`muted`) in an open chapter or in a list of pages means: you can't open it. The state stands at the right end in words, `caption` size. Never by colour alone, no sign, no date.
- A page being revised has one line under its title, between two thin lines, before the result.
- In the menu, pages that are not ready sit in one folded line with a count, after the ready ones. On a chapter page they keep their place.

## 6. Components

Each kind of thing has one look on every page, so the reader learns it once.

| Component | Look |
|---|---|
| Main button | Filled blue, corner 8, 15px/500, 44px high. One on a screen |
| Second button | 1px ink border, same shape |
| Text link | Ink text with a 2px blue line under it |
| Card | White, thin border, corner 14, 16px above and below, 20px at the sides, title 17px/500, one line in muted 15px |
| Card that leads to a page | The same; under the mouse the border turns blue |
| Menu row | 15px, corner 8. A chapter is muted, a page you can open is ink. The row you are on: tint behind, blue text |
| Contents list | A thin line on the left. The part you are reading: blue line, blue text |
| Question box | A card with a shadow, 17px text, the blue button inside it |
| Search window | A floating card. Results are rows with thin lines. First the situation from the chapters page that fits, then the pages that explain the word, the glossary entry with that name among them, then the pages that use it. The two made-up projects, the cases and the exercises come last, under their own heading |
| Result | Tint, corner 14, the word "Result" in blue |
| Key sentence | A light blue marker behind the words. Only a whole bold sentence gets it, from its first word to its full stop, never a part of a sentence, a label or a term. At most one in a section, and none before the first section when the result is there |
| Label in the text | "Published sources:", "Handbook advice:" at the start of a paragraph: 500, `muted`. A label that comes back in every section never looks like a heading |
| Excerpt | Words to put in a report. Folded at the end of its step; the line says "In the report" and which step. Open: the text in `body`, 24px in from the left |
| Note | No box: a thin line above and below, 15px `muted`, the title in ink. A `warning` looks the same: its title says what to watch. Only a real `danger` gets a box, with a red border: someone gets hurt, a law or a contract is broken, or data is lost |
| Folded part | One 15px/500 line: the words on the left, a plus sign at the right end, a minus sign when it is open. A thin line above and below. The same on every page, with two exceptions in size only: a situation on the chapters page is 17px, because that line is what people came to read, and the line that holds pages that are not ready is 400 and `muted`, because nothing in it opens. Inside, the distances are the same as outside. Never a fold inside a fold |
| Footnote | 15px `muted`, links with a 1px line. The way back is the word "Back", not an arrow |
| Quote | A 2px line on the left, normal text colour |
| One page report | One row for each step, a thin line between rows, at least 52px high. A 32px circle with the code, circles joined by a thin line; the name 600; what runs beside is a block on the tint at the right, 92px wide |
| Number | A thin `pen` circle, the number in ink, 600, sans. 20px in the text, 24px in a list, 28px at a step of a case, 32px in a one page report |
| Step in a case | The number in a circle in front of the heading. "Next step" at the end is not a step of the case: no number |
| Code in a line | 13px mono on the tint, thin border, corner 8 |
| Code block | A card, 13px mono. On Chinese pages 15px sans, because the block holds a form or a message; an English message to send is 17px |
| Choice in a track | A track with corner 12; the chosen one is white with a small shadow |
| Filter | A pill with a `control` border, 15px; the chosen one has the tint, a blue border and blue text at 500. The same on the lists and on the practice page |
| Template to copy | A drawn empty form in a card, with a "Copy this form" button. The plain text sits folded below it |
| Previous and next | Two cards side by side |

### One main structure

Every page has one main structure, and everything else hangs on it. This is the first thing to decide, before a word is written.

1. The plan of the page names the main structure in one line, for example "the nine steps D0 to D8".
2. It is on the first screen, under the result.
3. Headings, tables and templates use the same words in the same order.
4. One main figure carries it. Every other figure, example and source hangs on a named part of it, or is folded behind a plus sign.
5. The contents list at the right shows the main structure, nothing else first. The steps or parts are the first second-level headings of the page, in the same order as in the report. A heading may use the official name of a step when it starts with the same code, such as D3.
6. Nothing longer than a few lines stands between the first screen and the first step: at most 3 short paragraphs, together at most 400 Chinese characters or 700 English characters. An example, a table or a figure waits in its step, or behind a plus sign.
7. When one page has two series of numbers, only the main structure has its numbers in circles. The other one is a plain list, or has names instead of numbers.

The kind of page decides what the main structure is:

| Kind of page | Main structure | What the reader sees first |
|---|---|---|
| How-to | The one page report: its steps | The result, then the report |
| Template | The blank form | What the form is for, in one line, then the form with its copy button |
| Checklist | Its groups of checks, in the order of the work | The names of the groups, then the first group |
| Reference | A table that leads from a question to its section | That table |
| Glossary | The filter and the list | Both |
| Explanation | One figure, or a table of 3 to 5 rows | The answer in one line, then the figure or the table |
| Case | Its five steps | The result, then the five steps in one line each |
| Project file, such as Heron | The answer and the key numbers | Both. The data of the document (number, version, who signed) is folded |
| English situation | The sentence to say first | That sentence, then the table of sentences |

When the main structure is a table, the table stands on the first screen.

A page with steps opens with a **one page report**. A loop, a timeline or a table that carries the same steps may take its place. The report is real text in a list, not a picture:

- One row for each step: its code in a circle, its name, what you do, what you hand on. The name leads to the section of that step.
- 4 to 9 steps, in phases or without. The whole report is at most 540px high, so each cell has two short lines at most. The build stops when the text is too long.
- Something that runs beside the steps is one block on the tint, from its first step to its last. It says in words from where to where it runs, and when it ends.
- One line below says where to go back when a step fails.
- On a phone each step is a block, and the block that runs beside is written in the step where it starts. On paper it fits on one A4 page.

### Signs

A sign has one meaning on the whole site. **A sign, a colour or an arrow that the picture, or the line above or below it, does not explain in words is not allowed.** If it needs a legend to be understood, use a word instead.

| Sign | It means | Where the words are |
|---|---|---|
| Number in a circle | This step, cause or question, in reading order. The same number stands in the picture, the table and the text | The name beside it |
| Light blue ground (tint) | Look here: the result, the row you are on, a table head, the name of a phase, the problem and the root cause in a figure, something that runs beside the steps | The word on it |
| Blue word | You can press it, it is where you are, or it is a fixed label such as "Result". In a figure: the one thing its caption names | The word itself |
| Blue line under words | A link | The words name the page it leads to |
| Plus, minus | Press to open, press to fold | The words at the left of the line |
| Small angle | Previous, next, or a list that opens | The name beside it |
| Green dot, empty circle | The review mark | The words beside it |
| Plain line | These two belong together. No order | The words at its two ends |
| Arrow | "Comes next": go from here to there. On the spine of a fishbone it points to the problem. Nothing else | The step names at its two ends, "Yes" or "No" at a decision, "Why?" in five whys |
| Lighter arrow | "Comes next", but back: a check failed, or something changed, so go back to that step | "No" or the reason beside it, and the caption |
| Blue arrow back, in a loop | The way back to an earlier step | Its reason stands on it |
| Green tick, red cross | Do this, not this. After a question: right, wrong | The column heading or the word beside it |
| Ring with a tick, half ring, ring with a cross | Green, yellow, red | The colour word, always written out |
| Star | Learn this one first | The line above the table |
| Triangle with "!" | Careful | The sentence after it |
| Red box | A real danger | The title in the box |

- Numbers have one look: a thin circle with the number inside. No filled, blue or coloured number, and no second style for another meaning.
- A result is a word, such as "confirmed" or "ruled out". It is never only a colour, a weight or a line style.
- An arrow in a sentence means "then". For "comes from", "leads to" or "see", write the words. A change is written in words too: "from 0.50 to 0.45", never a number, an arrow and a number.
- A sign that is not in the table is not used in the text of a page either: no triangle, dot, ring, square, diamond or solid star as a mark, and no arrow that points left, up, down or both ways. Write the word.
- A dashed line needs its meaning in the caption.
- A code is written out where it is used: "class A (line stop, safety, or a defect that got out)", not "class A"; "risk R5: the tool arrives late", not "R5".

### Red, yellow, green

One way to judge, for every report and every template. The colours judge one thing: **will the date we promised the customer hold?** Read the table from the top. The first row that fits is the colour.

| Colour | Word | When: one of these is enough | Always write beside it |
|---|---|---|---|
| Red | Off track | The promised date has moved. Or a trial or a gate missed its target, and the action is not proven yet. Or a class A problem has no interim action that works | The new date, or the day it is decided; the action; who decides |
| Yellow | At risk | The date still holds, but less than half of the buffer is left. Or it holds only if someone else helps or decides in time | Who does what, by which day |
| Green | On track | None of the above | How many days of buffer are left |

Why this rule: a reader wants to know if the date holds and if they must decide something. Evidence comes before the forecast, because a forecast can stay the same while the project is in trouble.

- The colour goes on dates promised to the customer and on the overall line. The overall line takes the worst one that is still open.
- An inner milestone has no colour. It says "done", "7 days late" or "target missed" in words. It may use buffer, and that is what buffer is for.
- Other scales keep their own words and never borrow the three colours: risk is high, medium, low; a problem is class A, B, C; a check is passed or failed.

### Forms and self-checks

- **A form**: the blank form first, with its copy button. The filled example comes after it, with the same fields in the same order.
- **A self-check**: every question has its answer, folded behind a plus sign. One fold only: the questions stand open under their heading, and one press shows the answer. A question without an answer is left out.
- **Sources**: the footnotes stay open at the end of the page. The fold that says what has a source and what is our own advice stays right above them.

### The end of a page

The last section gives one next step, written by hand. It says three things: what to do now, who gets it, and which page helps. One step, not a list. The previous and next cards below it follow the menu and do not replace it.

### Tables

One style: a full thin grid, corner 14, the head on the tint, 15px. The build picks the layout; nobody picks by hand. It also keeps short cells and headings on one line where they fit, breaks a long heading only between words, makes a first column of numbers or codes 56px wide, and lines up amounts on the right.

| Layout | When | What it does |
|---|---|---|
| fit | It fits in the text column | A grid |
| slim | It also fits on a phone: every column has room for four Chinese characters, shorter words stay on one line, and a cell has at most 3 lines | Stays a grid on a phone |
| dense | It does not fit, but most of its cells are short and a cell has at most 4 lines: a schedule, a skill matrix that people read down a column | Letters of 13px and less air, still a grid inside the column |
| cards | It does not fit | Each row becomes a block with its own labels |
| lists | "Who decides what": three or more columns, and every heading says who decides (you decide, you recommend, someone else decides). The rows have no name, and cells beside each other do not belong together | Each column is one cell with a list. On a phone: one block for each column, its heading on the tint, then its items |
| form | An empty template to fill in | A grid, like the paper it becomes. When its headings do not fit in one line of columns, each row becomes labelled boxes, four side by side |

One table has one layout. The Chinese and the English page use the same one, and so do tables with the same headings on one page: the one that needs the most room decides. Only slim is decided for each language, because Chinese words are shorter.

On a phone every table that is not slim becomes blocks: the first cell on top, then one row for each cell, its heading on the left (92px) and its text on the right. In a column with long texts the heading sits above the text. A table of two columns and at least three rows keeps its headings in one line on top. In a table with one row the first cell shows its heading too. Label and value stand in two columns, never in four (label, value, label, value): a phone would read the second label as a value. An empty form may use four; on a phone each label keeps its own value. A number stays beside the first text. A table with more than 9 columns shows the first 4 filled cells of a row, and the rest behind a plus sign; on a computer and on paper all of them are there. A cell with only a dash is left out. Every heading is marked as the heading of its column, and a cell that is all English on a Chinese page is marked as English, for screen readers. A slim table has 12px at the sides of a cell, 8px on a screen under 375px and 4px under 358px. Its letters stay the same size. A table never slides sideways, and no cell is cut off.

### The practice page

The start screen has two halves with one purpose each and no boxes inside boxes.

- Left, on the tint, 1.35 parts wide: today's practice. One drawing, the page name in small blue type, one `display` line that says what to do, one button. The settings sit behind one line of small text.
- Right, white, 1 part wide: choose your own. One row for each topic, thin lines between them, one press to start. The blue part of a line shows the share answered right last time. Level and type sit in one folded part.
- Below, one quiet strip for the reader's records. The button that can't be undone is red and comes last.
- Under 1024px, the halves stack.

A question sits in the middle in the text column. The answer choices are the same cards as in a case. After an answer: right or wrong in words and in colour, the key points on the tint, then the rest in small parts.

## 7. Phone

One column, 16px at the sides. Nothing slides sideways and no text is cut off with dots. One exception: a flow chart that doesn't fit slides inside its own frame once shrinking it further makes its words too small to read (11px, or 10px in a chart taller than it is wide). The smallest thing to tap is 40px high. Between a phone and 768px a diagram keeps its phone drawing, at most 400px wide. Every page is checked at 390px and 1440px, in light and dark, before release. Pages that a script draws are checked after they are drawn.

**On paper** (A4): only the text, in light colours, also when the screen is dark. It uses the computer layout and the wide drawings. A figure, a one page report, an excerpt or a table row is never cut across two pages, and a heading stays with the text below it. Folded parts print open where the browser can do that.

## 8. Pictures and diagrams

No photos and no decorative pictures. The practice page is the one exception: two flat drawings, a line of cards going through inspection and a tray of parts to choose from. Icons are our own thin line icons in one colour. No colour emoji on a page: the build draws a star, tick, cross, light or warning in the text as a line mark in `accent`, `ok`, `bad` or `ink`. Each mark has its own shape and the meaning in the table of signs, and screen readers hear it in words. The page files and the Markdown copies keep the emoji.

### Which diagram

A page gets a diagram only where the text has a relationship to show, and then the standard one that a quality engineer or a project manager already knows. Never a drawing of our own invention.

| Relationship | Diagram |
|---|---|
| What comes first, what runs side by side, where you go back | Flowchart |
| Many possible causes of one problem | Cause-and-effect diagram (fishbone) |
| A cause behind a cause | Five whys |
| Where or when the defect sits | Stratification |
| What to count, and where | Check sheet |
| Which few matter most | Pareto chart |
| How one measurement spreads | Histogram |
| Whether two measurements move together | Scatter diagram |
| Whether a process is stable over time | Control chart |
| Who does what | Responsibility matrix (RACI) |
| How likely and how bad | Probability and impact matrix |
| Which tasks set the end date | Network diagram with the critical path |
| Who hands what to whom, and where it comes back | Swimlane diagram |
| Whether one number goes up or down over time | Run chart |
| Which task runs from which day to which day | Gantt chart |
| What follows what in a chain, and why it comes back | Loop or chain |
| When things happen, and how long each one lasts | Timeline |
| What a price or a time is made of, and does it stay under a limit | Bars with named parts |
| A few things of the same kind that lead to one result | Boxes side by side |
| Whether a few papers say the same, line by line | Papers that must match |
| What each side wants, and what both want | Two circles |
| Which option to pick, or who says what: rows against the same points | No drawing: a table is better, because the reader looks up one cell, not a shape |
| How two settings work together, how a sampling plan lets bad lots through | No drawing yet: a table with the page's 4 to 6 numbers is exact, and a curve would suggest values nobody measured |

How to draw the three that have axes or lanes:

- **Swimlane**: one lane for each role, its name at the left end, time from left to right, one box for one step. An arrow that crosses a lane is a hand-over. Blue is the one step where the decision is made; a way back uses `quiet`. On a phone the lanes stand side by side and time runs down; with more than 3 roles it becomes a list of steps with the role in front.
- **Run chart**: time on the flat axis in even steps, the number on the upright axis with its unit; the axis starts at 0, or says where it starts. At least 6 points. Blue is the line; the target is one `quiet` line with its name and value at the right end. No control limits: with limits it is a control chart. On a phone every second or third date is named, all points stay.
- **Gantt chart**: one row for each task with its name on the left, dates along the top in whole weeks, a bar from start to end, a diamond for a milestone. Blue is the critical path; the first plan is a thin `quiet` line under the bar. It never shows who waits for whom: that is the network diagram. On a phone the name sits above its bar, at most 10 rows.

How to draw the others. Each one is drawn from left to right on a computer, and from top to bottom on a phone when the words don't fit:

- **Flowchart**: a box is a step, and its words start with a verb. A diamond is a decision: one short question, with "Yes" and "No" on its two ways out. The way that goes well runs straight on. A way back uses `quiet`, ends at the step to do again, and the caption says why.
- **Loop or chain**: 3 to 7 boxes in their order. An arrow between two boxes says "comes next". A blue line back in a loop is the way back, and its reason stands on it, such as "this payment buys the next materials". Nothing else goes back.
- **Timeline**: one line for the time. A point is something that happens, with its date and its name. A zone is a time with a name, such as "frozen". A span is how long something takes, with its length in words. All three sit on the same line. The distances are not to scale, and the caption says so. The build adds that sentence when the page doesn't have it.
- **Bars with named parts**: 2 to 4 bars on one base line, at one scale. Every part has its name, and its number when there is one: inside the part from 24px high, beside it when it is lower. The limit is one line across all bars, with its name at the end. Blue is the one part that the caption names. One bar alone shows what a price is made of, with the owner beside each part.
- **Boxes side by side**: 2 to 4 boxes of the same size, with the same points in the same order. No arrow between them. One line or one result below holds them together, and says how in words.
- **Papers that must match**: 3 papers side by side, one row for each entry. A blue line without an arrow joins the entries that must be the same. Below them, in words: what happens when all of them match, and when one doesn't.
- **Two circles**: one circle is what they want, the other is what I want. The part they share is on the tint: what both want. The same example stands in all three places. No arrow and no numbers.
- **Network diagram**: one box for each task, with its name and its days. An arrow says "comes next". Blue is the critical path. The float is written in the box, "3 days of float". At most 10 tasks; more go in a table.
- **Pareto chart**: bars from high to low, each with its count, "other" at the end. One line shows the running total in percent, with its value at each bar. Blue is the few bars that the caption names. The caption says how many pieces, and from when to when.
- **Probability and impact matrix**: probability upright, impact flat, both from 1 to 5, with words at both ends. A risk is a number in a circle, the same as in the table. Each zone has its name in words, such as "act now", and only the highest one is on the tint. Never red, yellow and green.
- **Histogram**: bars that touch, all of the same width, 5 to 12 of them. The flat axis has the unit. A limit is one line with its name and value. The caption says how many pieces were measured.

A new kind of drawing is registered in four places: `KINDS` in `src/figures/index.ts`, the fields it must have in `check/data.test.mjs`, a row in `design/DATA.md`, and, if it has arrows, `ARROWS` in `design/check.mjs`.

### One way of drawing

Every new diagram is made by `src/figures/`, from the numbers below. Older pages still have some made by Mermaid in the browser (`static/mermaid-diagrams.js`): they use the colours of this file, but have their own letter size and no number. The general form and the example are the same drawing: the same lines, the same arrow, the same letters.

| Part | Value | Use it for |
|---|---|---|
| fine | 1.25 | Boxes, branches, axes, arrows |
| spine | 2.5 | The spine of a fishbone |
| arrow | 7 | Length of the one arrowhead, always filled. On the spine a little longer |
| pad | 12 | Between the edge of a box and its words |
| air | 12 | Between words and the line they sit on |
| below | 16 | From the drawing to the line under it |

1. Words use `caption`; names of steps and bones use `small`. Nothing smaller, also on a phone.
2. Lines use `pen`. Blue has one job in each diagram, and the line under the diagram says which. An arrow follows the table of signs. In the dark, a bar filled with blue is drawn at 75%, so it doesn't glare and the word on it still reads.
3. A result is one word under the line it belongs to, so it reads without colour and without a legend.
4. A diagram is drawn 704px wide, and again 342px wide for a phone or for a place beside text. It is never shrunk, and no other width is used. The picture of the nine chapters is drawn 960 wide, 358 wide under 1024px and on paper, and 320 wide on a screen narrower than 358px, with the same letters. Its names are links in HTML.
5. A diagram that is open on the page is at most 460px high on a computer and 560px on a phone, so the whole of it is on one screen. A higher one is split in two, or folded behind a plus sign.
6. Every diagram on the open page has a number; one behind a plus sign has only its name. Each has one line under it and a full description in words for screen readers and AI agents.
7. A general form has no numbers. An example uses only numbers from the page. A cause without evidence is never written as confirmed.
8. With a method come four short lines: when to use it, what to collect, how to read it, what to do next.
9. Text and drawing use the same numbers in the same circles.

How to draw the two that look for causes:

- **Fishbone**: the head at the right is the problem and its count. One arrow in the whole drawing: the spine, pointing to the problem. Six bones with the group names, as plain lines. Each cause is one small plain line with a number in a circle, 1, 2, 3 in reading order: upper row from left to right, then lower row. Under the line stands one word for the result: "confirmed", "most likely", "very unlikely", "ruled out". The first two are blue. A bone without a cause says why in words. The table below it uses the same numbers and the same words. On a phone the head is at the top.
- **Five whys**: one box for each level, from the problem down. The arrow between two boxes carries the word "Why?". In a box: the cause in 600, then its evidence. The last box is on the tint, with the words "Root cause" under it. An action sits level with the box it acts on, joined by a plain line without an arrow, and says that it is for this level. A cause that is also on the fishbone keeps its number.

### Steps that hand over

On a page with steps, each step opens with one line in the same form: what it takes over from the step before, and what it hands on. Two short lines on top of each other, 15px, the labels in blue, one thin line below. The words are the same as in the one page report.

## 9. Not allowed

- A colour, size, weight, corner or space that is not in the tables.
- A colour or size written inside a page.
- Anything loaded from another site.
- Another company's logo, artwork or text.
- Text cut off with dots, or a content page without the review mark.
- A sign that nothing explains or that is not in the table, a colour that carries the meaning alone, or an arrow that does not mean "comes next".

## 10. Easy to use, for people and for AI agents

This is a rule for the whole site, not for one page.

For people:

- From the home page, a new reader reaches the answer to a common question in at most 3 presses.
- The home page asks one question: where are you stuck? The reader types one line, and the first step appears in the same place, with who decides, a tool, and the words to say. When it isn't sure, it asks back once, with at most five choices. When someone is hurt, or talks about suicide, it says who to call before anything else, also offline. Everything else is on the chapters page, one press away. The question box has its own page, and every page links to it.
- The menu, the contents list and the page title use the same words.
- Headings go down one level at a time. Search and the question box can be reached from every page.
- The question box says how sure it is: "What the handbook says", "These pages may help", or "I couldn't find this" with a way on. It never dresses up a weak match as an answer.
- Questions typed by people who did not build the site are kept as tests. At least 17 in 20 must find a right page in the first three results. The test also counts pages that are being revised; a reader sees only the ready ones.

For AI agents of any vendor:

- Every content page has a Markdown copy. Its address is the page address without the last `/`, plus `.md`. The page links to it.
- `/llms.txt` lists every one of these pages that is ready, by chapter, one line each, in English and Chinese. A page being revised keeps its copy but is not listed. `/llms-en.txt` and `/llms-zh.txt` hold one language each, short enough to fetch in one go.
- Every copy says at the top whether AI has checked the page against public sources, that the handbook is only a reference, and where the web page is. `/llms.txt` says the same.
- Both are made by the same command and from the same text as the web pages, so they cannot go out of date.
- Templates for contributors and pages that are no longer updated have no copy and are not listed.

Before a release, a person or an agent who did not build the site tries ten real questions in each language, both ways.

## 11. Changing this file

1. Write the reason and show the page before and after.
2. The maintainer says yes.
3. Change the table here, and its Chinese in `design/system/`. Colours, type, named spaces, widths, corners, shadows and the numbers for drawing follow with the next build. Look for other numbers in the style sheets and in `src/figures/` too. After `npm run build`, `node design/system.mjs <output folder>` makes the design system page again.
