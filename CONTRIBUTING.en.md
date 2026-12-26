# Contributing in English

[中文](CONTRIBUTING.md) · **English**

You don't need to read Chinese to help. This is a short guide for English readers. The full guide for authors and translators is [CONTRIBUTING.md](CONTRIBUTING.md) (in Chinese).

## What you can do

| You want to | Do this |
|---|---|
| Report a mistake on a page, English or Chinese | [Open a content issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md): the page link, the sentence, what is wrong, and what you base this on |
| Report a mistake in a quiz question, or suggest a new question | [Open a question issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=question-en.md). For a new question: a real work situation, the options (3 or 4 with one right answer, or 4 to 6 with two or more), the answer, and why each other option is wrong |
| Share a case from your own work | Fill in the [case template](https://yokoten.app/en/hardware/cases/_template/), follow the [anonymization rules](#anonymization-rules), and paste it into a [content issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md) |
| Improve the English wording | Open a pull request (PR) that edits the file in `i18n/en/` directly. The glossary page is made from `terms/`: open an issue for that one |

Before you open an issue, search the [existing issues](https://github.com/coo1white/npi-pm-handbook/issues) for the topic. If there is one, add a comment there.

## Chinese is the source

Every page is written in Chinese first, in `docs/`. The English page has the same path in `i18n/en/`: `docs/about.md` is translated in `i18n/en/about.md`. This decides where your change goes:

- **The meaning stays the same** (grammar, an unclear sentence, a typo): edit the file in `i18n/en/` and open a PR. Leave the `source` and `source_sha` lines at the top as they are, and don't run `i18n_check.py --stamp`. They record which Chinese version was translated. If you change the `description` line and the text contains a colon or a `#`, put the whole text in straight double quotes. Without them, the build may stop, or the text after the `#` is lost.
- **The meaning changes** (a fact, a number, a step, a new paragraph): describe it in an issue, or in your PR, in English. The maintainer updates the Chinese page, and then the English page follows. If only the English page changed, the next translation update would overwrite your work.
- **A new page, case or question:** use an issue. A new file in `i18n/en/` with no Chinese page behind it fails the checks.

Not sure which one it is? Open an issue.

For quiz questions (`i18n/en/questions/`) and flashcards (`i18n/en/practice/decks/`), change only the text. Keep the option letters, the order of the cards, the Tab between the two sides of a card, and every line that starts with `source_` or `#source_`. In a question file, if the text after a label such as `A:` contains another colon followed by a space, put that text in quotes: `A: "Reply today: the line is running again"`. Without the quotes, the check cannot read the file.

## Anonymization rules

This repository is public, and so is every issue and PR. Anonymize your text **before** you post it: other people can still open the earlier versions of an issue after you edit it.

- **Companies:** use a code. "Customer A" or "Customer N" for a customer, "CM F" for a contract manufacturer, "Equipment maker T" for an equipment maker, "Supplier S" for a supplier.
- **People and projects:** no personal names, project code names or names of internal systems.
- **Products:** write the category (phone mid-frame, watch back cover, earbud case), never the model.
- **Numbers:** change real numbers before you use them. The parts must still add up to the total. If a number comes from a public source, link the source.
- **Images and files:** no screenshots of internal systems. Check photos, drawings and file names for logos, labels and names. The only Office files allowed are Excel templates (`.xlsx`) in `docs/assets/downloads/`; before you add one, use **File > Info > Inspect Document** in Excel to remove the author and other personal data.

`scripts/audit.py` checks the contents and names of the files in the repository against a word list. It cannot read text inside images, and it does not see issues, PR descriptions or commit messages. It knows only the words on its list, so passing it does not prove that a text is anonymous. Some large brand names are blocked everywhere, even in a neutral sentence. The public list is [`scripts/banned-words.txt`](scripts/banned-words.txt). The maintainer also has a private list, but GitHub does not give it to the checks on a PR from a fork (your own copy of the repository).

## Open a pull request

1. For a small wording fix, edit the file on GitHub. The page `https://yokoten.app/en/core/how-to/run-mil/` is the file `i18n/en/core/how-to/run-mil.md`; the first page of a section is its `index.md`. Open the file and press the pencil: GitHub helps you create a PR. For a quiz question, go to [All questions](https://yokoten.app/en/quiz/all/), open the answer and follow the link to the source file in its last line. For anything bigger, fork the repository and create a branch from `main` in your fork: `fix/<topic>` for corrections, `content/<topic>` for new content, `ci/<topic>` for scripts and CI (continuous integration), `docs/<topic>` for repository documents such as this one.
2. Keep one topic per PR.
3. Fill in the PR template. English is fine. If you only fixed wording, write "wording only" under "Requirement". You don't have to run the commands in the self-check yourself: CI runs them.
4. CI must be all green. On your first PR, GitHub may hold the checks until the maintainer approves the run, so nothing is wrong if they don't start at once. The maintainer then merges the PR, and merging publishes the website. Nobody pushes to `main` directly.

## Run the checks

CI runs these checks on every PR, so for a small wording fix you can skip this section. To run them yourself, use Python 3.12, the version CI uses:

```bash
pip install -r requirements.txt        # first time only
python scripts/audit.py                # anonymization, and leftover merge conflict markers
python scripts/check_cards.py          # flashcard format
python scripts/qb/build.py             # question bank and its translations
python scripts/terms.py                # term index: IDs, sources, both glossary pages up to date, links use the current names
python scripts/check_glossary.py       # glossary: no term in two rows
python scripts/check_links.py          # internal links
python scripts/i18n_check.py           # translation status; an out-of-date page is only a reminder
(cd web && npm ci && npm run build && npm run check)   # the live website; needs Node 22.23.4 or later
# Three real browsers (Chromium, Firefox, WebKit): CI runs them every time, you don't have to. How to run them: tests/browsers/README.md
# The next four lines are for the previous site (MkDocs). It is no longer published, but CI still checks it: it is the way back
mkdocs build --strict                  # Chinese site; build this first. Do not add -q: it hides the warnings, so --strict finds nothing
mkdocs build --strict -f mkdocs.en.yml # English site, written to site/en/
python scripts/check_seo.py            # page descriptions, titles, sitemap; needs both sites built
python scripts/check_site.py           # broken links and anchors, and empty table headers, in the built pages; needs both sites built
```

To see the result, run `python -m http.server -d web/dist` after the build and open <http://localhost:8000/en/>.

Only if you changed code:

```bash
python -m unittest discover -s tests/scripts   # after a change in scripts/
# After a change in docs/assets/quiz.js, overrides/ or the search settings. Needs Node 22.23.4 or later and both sites built:
npm ci --prefix tests/quiz && node --test tests/quiz/quiz.test.js tests/quiz/loading.test.js tests/quiz/search.test.js
```

The scripts print their messages in Chinese. A failure names the file. If the message is not clear, paste it into your PR and ask.

## License

Your contribution is published under the license of the part you change. Text, questions and flashcards: [CC BY-SA 4.0](LICENSE). Scripts and configuration (`scripts/`, `web/`, `.github/`, `mkdocs.yml`): MIT, see [scripts/LICENSE](scripts/LICENSE). Send only what you wrote yourself or have the right to share.
