---
hide:
  - toc
---

# 在线做题与复习

<div id="quiz-app" data-src="questions.json" data-fsrs="../assets/vendor/ts-fsrs.umd.js" markdown="0">
  <noscript>在线做题需要开启 JavaScript。也可以去 <a href="all/">全部题目</a> 页直接看题和答案。</noscript>
  <p class="qz-loading">加载中…</p>
</div>

## 关于这些题

- 不用注册，不用装软件，手机和电脑都行。中文站和英文站共用一份记录，换语言可以接着做
- 想直接看题和答案：[全部题目](all.md)
- 习惯用 Anki：[下载卡组](../practice/index.md)（可选，网页复习已经包含同样的内容，只少软件部分）
- 题目由 AI 出题或改写，再由另一个 AI 独立核对过：答案唯一、和手册页面一致、引用的标准存在。**还没有从业者看过**。标着「AI 已核对」的是新题，维护者也还没看过；刚加的题，核对之前标着「待校验」。发现题目有错，点解析最后一行的「题目有错？」告诉我们
- 想出题：每道题是 `questions/` 下的一个 YAML 文件，格式见 [贡献指南](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md)
- 什么时候再出现，由开源的 FSRS 间隔重复算法决定，用的是 [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs)（MIT 许可）。每天 10 分钟就够
