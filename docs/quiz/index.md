---
hide:
  - toc
---

# 在线做题与复习

打开就能用，不用注册，不用装软件，手机和电脑都行。

- **今日复习**：题库和自测卡混在一起，按 FSRS 间隔重复算法安排复习时间。记得牢的隔得久，容易忘的很快再出现。每天 10 分钟。
- **自选练习**：按维度、难度、题型挑题，可以只做错题。
- **我的掌握度**：按维度的雷达图（硬件五维、AI 服务器扩展、软件交付与 AI 协作），看哪一块最弱。

做题记录只存在你自己的浏览器里，不会上传。换设备前用页面底部的「导出记录」带走。

<div id="quiz-app" data-src="questions.json" data-fsrs="../assets/vendor/ts-fsrs.umd.js" markdown="0">
  <noscript>在线做题需要开启 JavaScript。也可以去 <a href="all/">全部题目</a> 页直接看题和答案。</noscript>
  <p class="qz-loading">加载中…</p>
</div>

---

- 想直接看题和答案：[全部题目](all.md)
- 习惯用 Anki：[下载卡组](../practice/index.md)（可选，网页复习已经包含同样的内容）
- 标着「待校验」的题还没有经过从业者逐题核对，发现错误欢迎 [提 issue](https://github.com/coo1white/npi-pm-handbook/issues/new?template=question.md)
- 想出题：每道题是 `questions/` 下的一个 YAML 文件，格式见 [贡献指南](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md)
- 复习排程用的是开源项目 [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs)（MIT 许可）
