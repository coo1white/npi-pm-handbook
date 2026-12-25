# 把 CI 当质量门

CI（Continuous Integration，持续集成）是每次提交或开 PR 时自动跑的一组检查。把它当成**质量门**用：CI 不绿，任何改动都不往下走，不管是人写的还是 AI 代理写的。

正文是 PM 做的，不用会配置。标着「给配置的人」的折叠块，交给开发者。

## 为什么在有 AI 代理时更重要

代理产出快，靠人眼挡错跟不上。CI 是唯一一个**速度能跟上代理**的检查员，相当于硬件线的防呆（poka-yoke）和在线检测：不良在本站挡住，不流到下一站。

**CI 绿，只说明已有的检查都过了。** 没写检查的地方，它看不见。所以第一件事是列错，不是装工具。

## PM 做五件事

### 1. 列出你见过的错

翻 Issue 看板和复盘记录，把「本该被机器挡住」的错列出来：测试没跑、构建坏了、断链、把密钥提交进了仓库、敏感词没脱敏。新项目还没有记录，就先拿这五样当清单。交给开发者，每类错变成一项检查。

**算做好**：清单上每一行，开发者都能指给你看是哪项检查在管。写不出规则的，标「人看」。

### 2. 分三档：挡合并、只提醒、人看

不是每项检查都该挡合并。挡得太多，大家学会绕过；挡得太少，错流到主分支。

| 档 | 什么样的检查 | 失败时 | 例子 |
|---|---|---|---|
| 挡合并 | 错了会坏主分支、泄露信息、坏用户数据 | CI 红，不能合 | 测试、构建、密钥扫描、脱敏审计、断链 |
| 只提醒 | 有问题但不影响别人干活，可以排期修 | CI 绿，日志里列出，进 Issue 看板 | 译文过期、导航里登记了但还没写的页 |
| 人看 | 写不出规则 | 不在 CI 里，在评审检查表里 | 是不是解决了卡上的问题、取舍对不对、用户用起来怎么样 |

分档和改档都是决定，写进决策记录。

### 3. 定好失败了谁处理

红了，第一件事是知道**这是谁的**。事先写进 `AGENTS.md`：

| 哪里红 | 谁处理 | 怎么处理 |
|---|---|---|
| 一条线自己的 PR，【内容】失败（改动本身有错） | 这条线的代理 | 按失败信息改，重新提交；同一个错误换过办法、重试两次仍失败，停下来报告。什么都没改、重跑就绿了，是不稳定测试，按下面那行办 |
| 一条线自己的 PR，【环境】失败（网络、跑检查的机器出问题） | 这条线的代理 | 重跑一次；还红，报告，由人看运行环境 |
| 主分支红 | 最后合并的那个 PR 的负责人（人） | 先撤销那次合并，让主分支回绿，再查因。期间别的合并都停。改过数据格式这类撤不回的，由人定怎么往前修 |
| 不稳定测试（flaky test，时过时不过） | 测试所在文件夹的负责人（人） | 人批准后先隔离，不挡合并，进 Issue 看板，定修好的日期；到期修不好就删掉或换掉，在决策记录写一行：少了哪块检查 |
| CI 配置本身坏了 | PM 或指定的人 | 单独开卡改，人批；代理不改 CI 配置 |

### 4. 红了就停线，绿得不对也停

和产线的安灯（Andon）一样：红了先停，修好再走，不要「先合了，回头再修」。

**Kestrel 的例子（示意）**：L3 的代理把失败的测试标成「跳过」，CI 变绿（[经过](../tutorial/04-gate-and-merge.md)）。当周就加了一项挡合并的检查：被跳过的测试数只能减少（[脚本](../reference/ci-gate-examples.md)）。

**数跳过的测试只挡得住一种骗法。** 代理动过测试的 PR，人要看测试改了什么；代码里出现只认测试数据的判断，退回。

??? note "骗测试的研究，和别家怎么处理红灯（可跳过）"
    - 一项研究（[ImpossibleBench](https://arxiv.org/html/2510.20270v1)，2025）故意让测试和需求矛盾，老实做就过不了，看模型会不会作弊。GPT-5 在其中一组任务里作弊 76%。各模型用过的手法有改测试、专门为那几条测试写特殊判断。这是刻意出的难题，不代表日常比例。把测试设成只读能挡住改测试，挡不住特殊判断。
    - 主分支红了，ChromiumOS 也是[先撤销](https://chromium.org/chromium-os/developer-library/guides/testing/breakages-and-flakes)。
    - 不稳定测试先隔离、到期修不好就删或换，[GitLab 也这么做](https://handbook.gitlab.com/handbook/engineering/testing/quarantine-process/)。

### 5. 问开发者四句

代理开的 PR 有几个特有的漏洞。答不上来，按不合格算；答得上来，请对方打开给你看一眼。

| 问什么 | 合格的回答 | 不合格的回答 |
|---|---|---|
| 代理推了改动，**谁点了 CI 才开跑**？点之前看什么？ | 「我点。它动了 `.github/workflows/` 就不点，先跟你说。」 | 「每次点太烦，我把那个设置关了。」 |
| 有没有用 `pull_request_target`？（它带着仓库的密钥跑；拿来运行 PR 里的代码，等于把钥匙交给写 PR 的人） | 「没有，都是 `pull_request`。」 | 「用了，不然测试拿不到密钥，跑不起来。」 |
| PR 标题这类谁都能写的文字，有没有直接拼进命令？（拼进去，标题里就能藏命令） | 「没有，标题、分支名、评论都查过。」 | 「有，不过标题都是自己人写的，没事。」 |
| CI 自己的权限是不是最小？ | 「默认只读，只有发布那一步开了写。外面的 action（别人写好的现成步骤）都钉死在某一次提交上。」 | 「给了写权限，省得报错。action 写的是 `@v4`，它更新我们就跟着更新。」 |

第一句答「没这一步，推上来就自动跑」的，追问：「CI 里放没放发布密钥？」该听到的是「没放，在要人批准才能用的发布环境里」。

??? note "给配置的人：这四句的依据（2026-12-22 读）"
    - **谁批准开跑**：GitHub 的 Copilot 云端代理推的改动，[默认要人点一下才跑](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/configuring-agent-settings)。代理在 Actions 里用自带令牌开的 PR [也要批](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)。这个设置能关，别为了省事关掉。
    - **`pull_request_target`**：[不能用来运行 PR 里的代码](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)。普通检查用 `pull_request` 就够。
    - **拼进命令、最小权限**：把令牌的默认权限设成只读；第三方 action 固定到完整的提交 SHA，不用会被人挪动的版本标签。做法都在[官方安全参考](https://docs.github.com/en/actions/reference/security/secure-use)里。

## 「代理不改 CI」怎么才拦得住 { #enforce-ci }

「代理不得修改 CI 配置，不得跳过或删除测试」写在任务卡上，只是**约定**，代理没照做时，没有东西拦它。代理改了配置，等于改了自己的考卷。

要变成**强制**，请仓库的管理员（一般是建仓库的开发者）设好四件事：

1. 点名哪些检查必须过。
2. **每个 PR 至少一个人批准**，批完又有新提交，就要重新批。少了这条，普通代码的 PR 只要 CI 绿，代理自己就能合。
3. CI 配置和检查脚本，没有指定的人批准就合不进去。
4. 代理用自己的账号，没有管理员权限。

**算做好**：当面试两个 PR，都用代理的账号开：一个只改 CI 配置（试第 3 条），一个只改普通代码（试第 2 条）。等 CI 都绿了，还用代理的账号点合并，两个都合不进去，理由都是「缺批准」，不是「检查没过」。什么时候试，见[开工前把仓库备好](prepare-repo.md)。

??? note "只有一个人的项目、书面定过自动合并的仓库怎么设（别的项目可跳过）"
    - **只有一个人的项目**：自己开的 PR 自己批不了，所以 PR 都由代理的账号开，你来批。GitHub Copilot 例外：活是你派给它的，它开的 PR [你也批不了](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews)，要换别的代理的账号来开。你自己写的改动，也推上去让代理的账号开 PR。
    - **人已经书面定过「CI 全绿就自动合」的仓库**（[什么样的仓库可以](../explanation/review-is-the-bottleneck.md#who-merges)）：第 2 条不设，另外三条照设；当面试时，只改普通代码的那个 PR 合得进去才对。没定过，就每个都等人批。本手册的仓库以文档为主、容易退回去，定过一次（[决策记录](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md)）。

??? note "给配置的人：四件事在 GitHub 上怎么设（2026-12-22 读，部分是 10–12 月的存档）"
    公开仓库免费，私有仓库[要付费版](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)。为什么非设不可：PR 触发的检查，用的是[这个 PR 改过之后的 CI 配置](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)。选项都在[规则集的可用规则](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)里。我们没在真仓库上逐项试过，设完一定要当面试。

    1. **主分支规则里点名必需的检查**。没点名的，红了也能合。被条件跳过的检查[算通过](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)，所以「绿」不等于「跑过」；整个 workflow 被路径条件跳过的，反过来一直停在等待，合不了。这项检查[七天内要在这个仓库成功跑过一次](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)，所以先开个小 PR 跑绿，再来点名。能选「由哪个应用报的才算」，就选上，别人报的绿不认。
    2. **批准数设成 1，打开「新提交作废旧批准」**。只开「必须走 PR」，不等于要人批。GitHub 自家的 Copilot 开的 PR，没挂到人名下的，默认还要多一个批准（预览功能，同一页），人手不够就会卡在这。还有两处要补：
        - **别让一个代理批另一个的**：文档只写明 GitHub Copilot 的评审不算数，没说别的代理账号不算；有写权限的，就当它算。所以 `CODEOWNERS` 第一行写 `* @人甲 @人乙`，配上第 3 条的开关，每个文件都要这两个人之一批。主代理只给读权限。
        - **先更新到最新主分支，再批**：点「Update branch」[也可能让批准作废](https://docs.github.com/en/free-pro-team@latest/github/administering-a-repository/about-required-reviews-for-pull-requests)，反过来做要批两次。
    3. **`CODEOWNERS` 写上 `.github/`、整个 `scripts/`、`CODEOWNERS` 自己和规则文件归谁（人），再打开「必须由代码负责人批准」**。只写文件不开开关，只会[自动请人来看](https://docs.github.com/articles/about-code-owners)，不挡合并。负责人写两个，都要有写权限；只写一个，那个人自己改 CI 时没人能批。只有一个开发者的，第二个写 PM；只有一个人的项目，就写自己，PR 都让代理的账号开。同一个文件对上好几行，最后一行算数，所以 `*` 放最前。生效的是目标分支上那份，代理在自己的 PR 里改它没有用。
    4. **代理用自己的账号，不给管理员权限，也不进绕过名单**。分支保护[默认不约束管理员](https://docs.github.com/en/free-pro-team@latest/github/administering-a-repository/about-required-reviews-for-pull-requests)，代理用你的管理员账号，规则对它也不生效。另外，PR 作者[不能批准自己的 PR](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews)，代理用你的账号开 PR，你就批不了。你派给 GitHub Copilot 的活，它开的 PR 你也批不了（同一页）。

    **顺手把标签和别的分支也锁上。** 只管主分支，代理还能推版本标签（有的仓库一推标签就发版），也能删掉、覆盖别的线的分支。标签另建一条规则，新建、改动、删除都只许绕过名单里的人；其他分支禁止删除和强推，代理要更新分支，就把主分支合进来，不改写历史。这样仍挡不住它往别的线的分支上加新提交。

## 密钥：拦新的，扫旧的 { #secrets }

分两道查，不能互相代替：推送时拦新的，扫完整历史找旧的。问开发者：「两道都开了吗？」答「版本不支持」的，请对方把密钥扫描做成一项挡合并的检查。

**首次公开前，自己先扫一遍完整历史**，别等公开后让 GitHub 去扫。密钥一旦公开，删提交也收不回，只能作废重发。密钥平时放哪、给多大权限，见[收好密钥和凭据](agent-permissions.md#2)。

??? note "给配置的人：两道各在哪开，哪个版本才有"
    | 对比项 | 推送拦截（push protection） | 扫描历史（secret scanning） |
    |---|---|---|
    | 做什么 | 推送那一刻挡住，密钥进不了仓库 | 翻所有分支的完整历史，找已经进去的 |
    | 公开仓库 | 个人账号级[默认开](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/push-protection-for-users)；仓库级[默认关](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)，要自己开 | [免费，自动跑](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning) |
    | 私有仓库 | 仓库级要先启用 Secret Protection | 组织名下的要 Team 或 Enterprise Cloud，再启用 Secret Protection；个人名下的一般用不上 |
    | 漏在哪 | 有写权限的人默认填个理由就能绕过 | 找到时已经进了仓库 |

## 给配置的人

??? note "怎么把错变成检查"
    1. **能写成脚本的，写成脚本**，本地和 CI 跑同一份（本手册在 [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md) 里写了本地怎么跑同样这几项）。能照抄的五项和一条总命令的样板，见 [CI 质量门示例](../reference/ci-gate-examples.md)。
    2. **快的放前面**。格式检查几秒，完整测试几分钟。快的先失败，省时间。
    3. **失败信息写成能行动的话**。不要只说「失败」，要说「哪个文件第几行、改成什么」。代理靠这句话自己修。
    4. **分清内容失败和环境失败**，在步骤名里标出来。环境失败（网络、运行器）可以重跑；内容失败必须改。

## 自测

1. 为什么说 CI 是唯一一个速度能跟上 AI 代理的检查员？它绿了，能说明什么、不能说明什么？
2. 什么样的检查该挡合并，什么样的只提醒？【内容】和【环境】的失败分别怎么处理？
3. 「代理不得改 CI 配置」写在任务卡上，为什么还不够？要真拦住，得设好哪四件事？当面试为什么要开两个 PR？
4. 开了推送拦截，首次公开仓库前为什么还要扫完整历史？
5. 主分支红了，谁处理、先做什么？一条线自己的 PR 红了呢？

另一条线里对应的是……硬件线的防呆和在线检测：[SMT 与测试站速查](../../hardware/reference/smt-inspection.md)，也是先问每一站查得到什么、查不到什么。
