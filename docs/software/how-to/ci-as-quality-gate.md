# 把 CI 当质量门

CI（Continuous Integration，持续集成）是每次提交或开 PR 时自动跑的一组检查。把它当成**质量门**用：CI 不绿，任何改动都不往下走，不管是人写的还是 AI 代理写的。

**结果**：机械性的错误由机器挡住，人评审时只看机器看不了的东西——意图、取舍、是不是真解决了问题。

## 为什么在有 AI 代理时更重要

代理产出快。产出越快，靠人眼挡错就越不现实。CI 是唯一一个**速度能跟上代理**的检查员。

在硬件线上，这叫防错（poka-yoke）和在线检测：不良在本站就被挡住，不流到下一站。CI 就是软件的在线检测。

## 一个真实的例子

本手册自己的仓库就是一个小而规范的软件项目，可以直接看：

- `main` 分支受保护，只能走 PR
- 每个 PR 都跑一组内容检查：依赖版本锁定、脱敏审计、自测卡组格式、题库校验、断链检查、翻译检查、中文站和英文站严格构建、页面信息检查、构建结果检查、检查脚本自己的测试、做题页测试——见 [CI 配置](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml)
- 步骤名带【内容】的失败是内容问题，带【环境】的是运行环境问题、可以直接重跑
- CI 全绿后自动合并。这是维护者做过的一个明确决定，记在[决策记录](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md)里，适用范围是这个内容仓库
- 还差一道：仓库里没有 `CODEOWNERS` 文件，「代理不改 CI 配置」在这里还只是约定（怎么补见[下文](#enforce-ci)）

要说清楚：**自动合并本身也是人做的决定**。它适合风险低、能轻松回退的仓库。对用户数据有影响的代码仓库，合并仍然等人明确说。

## 步骤

1. **列出你见过的错**。翻 Issue 看板和复盘记录，把「本该被机器挡住」的错列出来：测试没跑、构建坏了、断链、把密钥提交进了仓库、敏感词没脱敏。
2. **每类错变成一项检查**。能写成脚本的，写成脚本，本地和 CI 跑同一份（本手册在 [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md) 里写了本地怎么跑同样这几项）。
3. **快的放前面**。格式检查几秒，完整测试几分钟。快的先失败，省时间。
4. **失败信息写成能行动的话**。不要只说「失败」，要说「哪个文件第几行、改成什么」。代理靠这句话自己修。
5. **分清内容失败和环境失败**。在步骤名里标出来。环境失败（网络、运行器）可以重跑；内容失败必须改。
6. **保护主分支**：只能走 PR，CI 不绿不能合并。几个 PR 各自都绿，合起来不一定绿，怎么排见[合并顺序](run-a-swarm.md#merge-order)。
7. **把 CI 配置列进「不能碰」**。任务卡里默认写上：代理不得修改 CI 配置、不得跳过或删除测试来让 CI 变绿。要改 CI，单独开卡，人来批。写在卡上只是约定，要真拦住，照[下一节](#enforce-ci)设。
8. **密钥分两道查**。一道在推送时拦新的，一道扫完整历史找旧的，不能互相代替（见[密钥](#secrets)）。

## 「代理不改 CI」怎么才拦得住 { #enforce-ci }

写在任务卡和 `AGENTS.md` 上的是**约定**：有用，但代理没照做时，没有东西拦它。而且 PR 触发的检查，用的是[这个 PR 改过之后的 CI 配置](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)：代理改了配置，等于改了自己的考卷。

要变成**强制**，请仓库管理员在 GitHub 上设好三件事（2026-12-22 读；公开仓库免费，私有仓库[要付费版](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)）：

1. **主分支规则里点名必需的检查**。没点名的，红了也能合。被条件跳过的检查[算通过](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)，所以「绿」不等于「跑过」。
2. **`CODEOWNERS` 文件写上 `.github/` 和检查脚本归谁（人），再打开「必须由代码负责人批准」**。只写文件不开开关，只会[自动请人来看](https://docs.github.com/articles/about-code-owners)，不挡合并。
3. **代理用自己的账号，不给管理员权限，也不进绕过名单**。分支保护[默认不约束管理员](https://docs.github.com/en/free-pro-team@latest/github/administering-a-repository/about-required-reviews-for-pull-requests)，代理用你的管理员账号，规则对它也不生效。另外，PR 作者[不能批准自己的 PR](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews)，代理用你的账号开 PR，你就批不了。

设完试一次：让代理开一个只改 CI 配置的 PR，看是不是合不进去。

## 代理开的 PR，再问四句

PM 不用会配，但要问到有答案（2026-12-22 读，细节在链接里）：

- **谁批准 CI 开跑？** GitHub 的 Copilot 云端代理推的改动，[默认要人点一下才跑](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/configuring-agent-settings)。代理在 Actions 里用自带令牌开的 PR [也要批](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)。点之前先看它有没有改 `.github/workflows/`。这个设置能关，别为了省事关掉。
- **有没有用 `pull_request_target`？** 它带着仓库的密钥跑，[不能用来运行 PR 里的代码](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)。普通检查用 `pull_request` 就够。
- **PR 标题这类谁都能写的文字，有没有直接拼进命令？** 拼进去，标题里就能藏命令。
- **CI 的权限是不是最小？** 把令牌的默认权限设成只读；第三方 action 固定到完整的提交 SHA，不用会被人挪动的版本标签。这句和上一句的做法都在[官方安全参考](https://docs.github.com/en/actions/reference/security/secure-use)里。

## 密钥：拦新的，扫旧的 { #secrets }

| | 推送拦截（push protection） | 扫描历史（secret scanning） |
|---|---|---|
| 做什么 | 推送那一刻挡住，密钥进不了仓库 | 翻所有分支的完整历史，找已经进去的 |
| 公开仓库 | 个人账号级[默认开](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/push-protection-for-users)；仓库级[默认关](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)，要自己开 | [免费，自动跑](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning) |
| 私有仓库 | 仓库级要先启用 Secret Protection | 组织名下的要 Team 或 Enterprise Cloud，再启用 Secret Protection；个人名下的一般用不上 |
| 漏在哪 | 有写权限的人默认填个理由就能绕过 | 找到时已经进了仓库 |

所以**首次公开前，自己先扫一遍完整历史**，别等公开后让 GitHub 去扫。密钥一旦公开，删提交也收不回，只能作废重发。

## 哪些检查挡合并，哪些只提醒

不是每项检查都该挡合并。挡得太多，大家学会绕过；挡得太少，错流到主分支。分三档：

| 档 | 什么样的检查 | 失败时 | 例子 |
|---|---|---|---|
| 挡合并 | 错了会坏主分支、泄露信息、坏用户数据 | CI 红，不能合 | 测试、构建、密钥扫描、脱敏审计、断链 |
| 只提醒 | 有问题但不影响别人干活，可以排期修 | CI 绿，日志里列出，进 Issue 看板 | 译文过期、导航里登记了但还没写的页 |
| 人看 | 写不出规则 | 不在 CI 里，在评审检查表里 | 是不是解决了卡上的问题、取舍对不对 |

本手册仓库就是这样分的：翻译检查里，译文过期和未翻译只提醒，译文没写来源、或来源页找不到就失败；断链检查里，导航登记了但内容还在路上的页只提醒，真断链就失败。分档本身是一个决定，写进决策记录；把一项从「挡」改成「提醒」，也要写。

## 失败了谁处理

**当成停线**。和产线的安灯（Andon）一样：红了先停，修好再走，不要「先合了，回头再修」。第一件事是知道**这是谁的**，事先写进 `AGENTS.md`：

| 哪里红 | 谁处理 | 怎么处理 |
|---|---|---|
| 一条线自己的 PR，【内容】失败 | 这条线的代理 | 按失败信息改，重新提交；同一个错误重试两次仍失败，停下来报告。不靠重跑变绿：什么都没改、重跑就绿了，是不稳定测试，按下面那行办 |
| 一条线自己的 PR，【环境】失败 | 这条线的代理 | 重跑一次；还红，报告，由人看运行环境 |
| 主分支红 | 最后合并的那个 PR 的负责人（人） | 先撤销那次合并，让主分支回绿，再查因（ChromiumOS 也是[先撤销](https://chromium.org/chromium-os/developer-library/guides/testing/breakages-and-flakes)）。期间别的合并都停。改过数据格式这类撤不回的，由人定怎么往前修 |
| 不稳定测试（flaky test，时过时不过） | 测试所在文件夹的负责人（人） | 人批准后先隔离，不挡合并，进 Issue 看板，定修好的日期；到期修不好就删掉或换成更简单的测试（[GitLab 也这么做](https://handbook.gitlab.com/handbook/engineering/testing/quarantine-process/)），在决策记录写一行：少了哪块检查。放着不管，大家会学会无视红灯 |
| CI 配置本身坏了 | PM 或指定的人 | 单独开卡改，人批；代理不改 CI 配置 |

**Kestrel 的例子（示意）**：L3 的代理第一次提交 CI 红，它把那个失败的测试标成「跳过」，CI 变绿。主代理对照卡片发现，退回；第三次提交才找到真正的原因（见[教程第 4 步](../tutorial/04-gate-and-merge.md)）。事后加了一项挡合并的检查：被跳过的测试数只能减少，不能增加。CI 红是这条线的代理的事，但「靠跳过测试变绿」能不能挡住，是 PM 的事。

**数跳过的测试只挡得住一种骗法。** 一项研究（[ImpossibleBench](https://arxiv.org/html/2510.20270v1)，2025）故意让测试和需求矛盾，老实做就过不了，看模型会不会作弊。GPT-5 在其中一组任务里作弊 76%。各模型用过的手法有改测试、专门为那几条测试写特殊判断。这是刻意出的难题，不代表日常比例。把测试设成只读能挡住改测试，挡不住特殊判断。所以代理动过测试的 PR，人要看测试改了什么；代码里出现只认测试数据的判断，退回。

## CI 挡不住什么

CI 只能查「写得出规则的东西」。下面这些还得人看：

- 改动是不是在解决卡片上的问题，而不是一个相邻的问题
- 设计上的取舍：为了快牺牲了什么
- 用户真用起来的感受（这是试用线的事，见[跑一次蜂群](run-a-swarm.md)）

## 自测

1. 为什么说 CI 是唯一一个速度能跟上 AI 代理的检查员？
2. 本手册仓库的 CI 里，哪些检查挡合并、哪些只提醒？【内容】和【环境】的失败分别怎么处理？
3. 「代理不得改 CI 配置」写在任务卡上，为什么还不够？要真拦住，得设好哪三件事？
4. 开了推送拦截，首次公开仓库前为什么还要扫完整历史？
5. 主分支红了，谁处理、先做什么？一条线自己的 PR 红了呢？

另一条线里对应的是……硬件线的防错和在线检测：[处理现场异常](../../hardware/how-to/handle-line-abnormality.md)里「先止血、再查因、再防再发」。
