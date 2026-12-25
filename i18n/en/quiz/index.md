---
source: quiz/index.md
source_sha: 717f2aaeca88
description: "Practice project-management interview questions and flashcards in the browser, with spaced repetition and a list of your mistakes. No account, no install."
hide:
  - toc
---

# Online quiz and review

It works as soon as you open the page, on a phone or a computer. No account, no install.

- **Today's review**: questions and flashcards mixed together, scheduled by the FSRS spaced-repetition algorithm. What you remember well comes back later; what you forget comes back soon. 10 minutes a day.
- **Practice by topic**: choose questions by topic, level and type. You can also practice only the ones you got wrong.
- **My progress**: a radar chart by topic (five hardware topics, the AI server extension, and software delivery and working with AI), so you can see your weakest area.

Your records are stored only in your own browser and are never uploaded. The Chinese site and this site share them, so you can switch language and keep your progress. Before you change device, use "Export records" at the bottom of the page to take them with you.

<div id="quiz-app" data-src="questions.json" data-fsrs="../../assets/vendor/ts-fsrs.umd.js" markdown="0">
  <noscript>The online quiz needs JavaScript. You can also read the questions and answers on the <a href="all/">All questions</a> page.</noscript>
  <p class="qz-loading">Loading…</p>
</div>

---

- To read the questions and answers directly: [All questions](all.md)
- If you prefer Anki: [download the decks](../practice/index.md) (optional; the web review already has the same content)
- The questions were written or rewritten by AI, and a second AI then checked them: one clear answer, consistent with the handbook pages, and every standard they cite exists. **No one who works in the industry has reviewed them yet.** Questions marked "Checked by AI" are new, and the maintainer has not reviewed them either. A new question is marked "Not yet verified" until it has been checked. If you find a mistake, use the link "Something wrong with this question?" on the last line of the explanation to tell us
- To suggest a question: [open an issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=question-en.md) in English (see the [contributing guide](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.en.md)). To add it yourself: each question is one YAML file under `questions/`, and the format is in the [full guide](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md) (in Chinese)
- Review scheduling uses the open-source project [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT license)
