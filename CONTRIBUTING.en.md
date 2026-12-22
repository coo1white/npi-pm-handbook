# Contributing in English

[中文](CONTRIBUTING.md) · **English**

You don't need to read Chinese to help. This is a short guide for English readers. The full guide for authors and translators is [CONTRIBUTING.md](CONTRIBUTING.md) (in Chinese).

## What you can do

| You want to | Do this |
|---|---|
| Report a mistake on a page, English or Chinese | [Open a content issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md): the page link, the sentence, what is wrong, and what you base this on |
| Report a mistake in a quiz question, or suggest a new question | [Open a question issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=question-en.md). For a new question: a real work situation, the options, the answer, and why each other option is wrong |
| Share a case from your own work | Fill in the [case template](https://yokoten.app/en/hardware/cases/_template/), follow the [anonymization rules](#anonymization-rules), and paste it into a [content issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=content.md) |
| Improve the English wording | Open a pull request (PR) that edits the file in `i18n/en/` directly |

Before you open an issue, search the [existing issues](https://github.com/coo1white/npi-pm-handbook/issues) for the topic. If there is one, add a comment there.

## Chinese is the source

Every page is written in Chinese first, in `docs/`. The English page has the same path in `i18n/en/`: `docs/about.md` is translated in `i18n/en/about.md`. This decides where your change goes:

- **The meaning stays the same** (grammar, an unclear sentence, a typo): edit the file in `i18n/en/` and open a PR. Leave the `source` and `source_sha` lines at the top as they are. They record which Chinese version was translated.
- **The meaning changes** (a fact, a number, a step, a new paragraph): describe it in an issue, or in your PR, in English. The maintainer updates the Chinese page, and then the English page follows. If only the English page changed, the next translation update would overwrite your work.
- **A new page, case or question:** use an issue. A new file in `i18n/en/` with no Chinese page behind it fails the checks.

Not sure which one it is? Open an issue.

For quiz questions (`i18n/en/questions/`) and flashcards (`i18n/en/practice/decks/`), change only the text. Keep the option letters, the order of the cards, and every line that starts with `source_` or `#source_`.

## Anonymization rules

This repository is public, and so is every issue and PR. Anonymize your text **before** you post it: other people can still open the earlier versions of an issue after you edit it.

- **Companies:** use a code. "Customer A" or "Customer N" for a customer, "CM F" for a contract manufacturer, "Equipment maker T" for an equipment maker, "Supplier S" for a supplier.
- **People and projects:** no personal names, project code names or names of internal systems.
- **Products:** write the category (phone mid-frame, watch back cover, earbud case), never the model.
- **Numbers:** change real numbers before you use them. The parts must still add up to the total. If a number comes from a public source, link the source.
- **Images and files:** no screenshots of internal systems. Check photos, drawings and file names for logos, labels and names.

`scripts/audit.py` checks the contents and names of the files in the repository against a word list. It cannot read text inside images, and it does not see issues, PR descriptions or commit messages. It knows only the words on its list, so passing it does not prove that a text is anonymous. Some large brand names are blocked everywhere, even in a neutral sentence. The public list is [`scripts/banned-words.txt`](scripts/banned-words.txt).

## Open a pull request

1. For a small wording fix, use the edit button at the top of the page on the [English site](https://yokoten.app/en/). GitHub opens the right file and helps you create a PR. For anything bigger, create a branch from `main`: `fix/<topic>` for corrections, `content/<topic>` for new content, `ci/<topic>` for scripts and CI (continuous integration), `docs/<topic>` for repository documents such as this one.
2. Keep one topic per PR.
3. Fill in the PR template. English is fine. If you only fixed wording, write "wording only" under "Requirement".
4. CI must be all green. The maintainer then merges the PR, and merging publishes the website. Nobody pushes to `main` directly.

## Run the checks

CI runs these checks on every PR, so for a small wording fix you can skip this section. To run them yourself, use Python 3.12, the version CI uses:

```bash
pip install -r requirements.txt        # first time only
python scripts/audit.py                # anonymization
python scripts/check_cards.py          # flashcard format
python scripts/qb/build.py             # question bank and its translations
python scripts/check_links.py          # internal links
python scripts/i18n_check.py           # translation status; an out-of-date page is only a reminder
mkdocs build --strict                  # Chinese site; build this first. Do not add -q: it hides the warnings, so --strict finds nothing
mkdocs build --strict -f mkdocs.en.yml # English site, written to site/en/
python scripts/check_seo.py            # page descriptions, titles, sitemap; needs both sites built
python scripts/check_site.py           # broken links and anchors in the built pages; needs both sites built
```

To see the result, run `python -m http.server -d site` after both builds and open <http://localhost:8000/en/>.

Only if you changed code:

```bash
python -m unittest discover -s tests/scripts   # after a change in scripts/
# After a change in docs/assets/quiz.js, overrides/ or the search settings. Needs Node 22 and both sites built:
npm ci --prefix tests/quiz && node --test tests/quiz/quiz.test.js tests/quiz/loading.test.js tests/quiz/search.test.js
```

The scripts print their messages in Chinese. A failure names the file. If the message is not clear, paste it into your PR and ask.

## License

Your contribution is published under the license of the part you change. Text, questions and flashcards: [CC BY-SA 4.0](LICENSE). Scripts and configuration (`scripts/`, `.github/`, `mkdocs.yml`): MIT, see [scripts/LICENSE](scripts/LICENSE). Send only what you wrote yourself or have the right to share.
