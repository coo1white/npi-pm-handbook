# 测试计划与缺陷台账模板

三张表放在同一个表格文件里：测试计划管进度，缺陷台账管问题，分级标准管口径。用法见[统筹一个测试项目](../../how-to/manage-test-project.md)。示例数字均为虚构。

## 1. 测试计划

一行一个测试项。

| 列 | 说明 | 示例 |
|---|---|---|
| Test ID | 唯一编号 | T-014 |
| Test Item 测试项 | | 防水测试 |
| Build / Config 阶段与配置 | | DVT / 配置 B |
| Spec & Rev 规格与版本 | 判定标准写明版本 | 防水规格 Rev 03 |
| Sample Size 样本量 | 含备用 | 20 + 2 |
| Destructive 是否破坏性 | 决定先后顺序 | Y |
| Station Hours 机时 | 样机数 × 时长 ×（1 + 重测率） | 22 |
| Plan / Actual 计划与实际 | 开始和完成日期 | 03-04 / 03-05 |
| Result 结果 | Pass / Fail / Pending / Waived（客户书面同意不测） | Fail 1/20 |
| Bug ID 关联问题 | fail 必填 | BUG-031 |

## 2. 缺陷台账

一行一个问题。

| 列 | 说明 | 示例 |
|---|---|---|
| Bug ID | 唯一编号，不复用 | BUG-031 |
| Description 现象 | 现象 + 数据，不写猜测 | 防水测试后按键无反应，1/20 |
| SN / Config / Version | 样机、配置、软硬件版本 | SN 尾号 0117 / B / HW 2.1、SW 0.8.3 |
| Reproduce 复现 | 步骤和复现率 | 同机 3 次重测，3 次都出现 |
| Severity 等级 | 按下表 | P1 |
| Owner / Due 负责人与日期 | 一个人，一个日期 | ME 李工 / 03-08 |
| Root Cause 根因 | 未确定写 TBD | 按键密封圈压缩量不足 |
| Why Not Detected 为什么没早发现 | | 上一阶段样机没有覆盖公差下限 |
| Fix Version 对策版本 | | HW 2.2 |
| Regression 回归结果 | 样本量和结果 | 20/20 pass |
| Status 状态 | Open / Analyzing / Verifying / Closed / Won't Fix（不修，客户书面接受） | Closed |
| Evidence 关闭证据 | 报告或数据链接 | 回归报告 |

## 3. 分级标准

下面是起点，**不是行业标准**，项目开始时和客户逐条确认。

| 等级 | 判断 | 响应 | 对节点的影响 |
|---|---|---|---|
| P0 | 涉及安全，或测试无法继续 | 立即停测、上报 | 不关闭不放行 |
| P1 | 主要功能失效，或规格不满足 | 24 小时内给围堵和分析计划 | 关闭后放行，例外要客户书面同意 |
| P2 | 次要功能异常，有替代办法 | 3 个工作日内给计划 | 可带对策和日期放行 |
| P3 | 轻微外观或体验问题 | 排进版本计划 | 不影响放行 |

发生率低不能单独当作降级理由。涉及安全的问题，出现一次也是 P0。

## 每日汇报（中英对照）

> **DVT 测试日报，第 3 天**：计划 60 项，完成 54 项，fail 2 项，待判定 1 项。最大风险是一台设备停机，预计影响 1 天，明天 10 点前更新。

> **DVT test update, day 3**: 54 of 60 planned tests are done, with 2 fails and 1 pending. The top risk is one station down. It may cost us one day. Next update by 10 a.m. tomorrow.
