# 扩展：AI 服务器

这一页是**扩展内容**，不属于 3C 自动化设备 PM 的核心范围。它服务一个常见的转岗方向：从消费电子 NPI 转到 AI 服务器（GPU 服务器、整柜）的 NPI 或制造项目管理。数字随产品代际变化很快：下面都是 2026-12-22 查的，报给客户前按当期的厂商规格再核一遍。

## L6 / L10 / L11 / L12

| 级别 | 是什么 | 测试重点 |
|---|---|---|
| L6 | 准系统（barebone）：主板装进机箱，配好电源、散热、背板，CPU、GPU、内存、存储可能还没装 | 板子先过 ICT、FCT、高速信号；装成准系统后测什么，按供应商和项目约定 |
| L10 | 整机级：一台服务器装好 CPU、GPU、内存、存储、电源、散热 | 系统测试、单机 burn-in |
| L11 | 整柜级：多台服务器加交换机、电源架、线缆、液冷分配单元，整合成一个机柜 | 液冷检漏、整柜上电、互连验证、满载 burn-in |
| L12 | 集群级：多个整柜连成一套系统 | 跨柜网络和集群测试；在工厂做还是在客户机房做，接单时谈清 |

各级的范围没有统一标准，每家不完全一样。上表的分级按[技嘉的说明](https://www.gigabyte.com/glossary/server-manufacturing-levels)。L6 分歧最大：也有人用 L6 指主板、GPU 板、交换板这些 PCBA（板级）。报价和接单前，先和客户对清这一级交付什么、测到哪一步。

价值和难点越来越集中在 L11：一个柜子的物料价值高，一次失效的排查成本也高。

## 一个柜子多少电、多少热

| 72 颗 GPU 的整柜 | 整柜功耗 | 热量怎么分 |
|---|---|---|
| GB200 NVL72（2024 年发布） | 约 120 kW[^gb200] | CPU、GPU 走液冷；计算 tray 里的网卡、存储，还有电源架走风冷 |
| GB300 NVL72 | 135 kW，峰值 155 kW[^gb300] | 约 90% 进液冷，10% 进空气 |
| Vera Rubin NVL72（2026 年第四季度开始放量[^vr]） | 高功率档（MaxP）最高 227 kW，节能档（MaxQ）187 kW[^vr] | 约 96% 进液冷，4% 进空气 |

对比：普通机柜多在 10 kW 以下[^uptime]。所以：

- **光靠风冷带不走，必须液冷，但空调也不能省**。GB300 的 10% 就是 13.5 kW，一个柜子进空气的热比一个普通机柜还多。
- **测试线的电力和冷却按下一代算**。同样 500 kW 电力，120 kW 的柜能同时跑 4 台，227 kW 的只能跑 2 台。改厂房的电和水很慢，立项时就问客户下一代是哪款。

## 和消费电子 NPI 不一样的地方

- **供电**：现在的整柜多是交流进柜，柜内电源架转成约 50 V 直流，再由母排（busbar）分给各个 tray。行业正在转向 800 V 直流，还没普及[^800v]：把电源搬到旁边单独的电源柜，IT 柜只进直流。OCP 2026-10 发布了这种电源柜的规范 1.0.0，每柜 800 kW 到 1 MW 以上[^diablo]。这种柜子要上线时，测试线的配电、安全防护和人员资质都要重新评估。
- **机柜规格**：不止一种。NVIDIA 用 MGX 机柜，AMD 的 Helios 用 OCP 的双倍宽机柜 Open Rack Wide[^helios]。换一种机柜，搬运车、包装、门宽、地面承重和水电接口都要重核。引用 OCP 时写到哪一份、哪一版，见[行业标准速查](../reference/standards.md)。
- **液冷**：冷板回路在产线上用保压检漏（压力衰减法，pressure decay）或氦气检漏，氦气更容易查出微漏。保压用干燥氮气，不要直接接普通空压机：压缩空气里有水分和颗粒，会弄脏回路[^leak]。充多少压、保多久、最多掉多少，按设备商的规范写进作业指导书。例如 NVIDIA 一款液冷交换机的复检：充氮到 50 psi，等 12 小时，仍高于 48 psi 才算过[^sn6000]。保压时要记温度：降温也会让压力往下掉，看着像漏。还要管快接头、冷却液洁净度。

    换过 tray、拔插过快接头，液路就算动过：按设备的维护步骤补液、排气、重新检漏，合格后再重跑整柜满载测试。还要看各支路的流量，只看整柜总流量会漏掉某一路不足（[换 GPU 后怎么验证](https://www.achrnews.com/articles/166902-after-a-gpu-swap-proving-the-rack-is-back-in-balance)，2026-12-22 读）。

- **高速互连**：现在常见的是 PCIe Gen5/Gen6、112G/224G SerDes（PCIe 7.0 规范 2025 年已发布，接单时问清是哪一代[^serdes]），对 PCB 要求高：低损耗板材、背钻、阻抗控制。其中阻抗在测试条（coupon）上用 TDR（时域反射法）验证；插入损耗要另外测，板材的介质损耗和铜箔粗糙度都会影响它（[Polar 的说明](https://www.polarinstruments.com/support/si/AP8196.html)，2026-12-22 读）。所以换板材后，阻抗和损耗两项都要重测，不能只看规格书。
- **整柜测试**：长时间跑 GPU 负载的 burn-in 和压力测试，验证 NVLink 等 GPU 互连，检查满功率下的散热。只有某几个位置过热时，把那里的节点和别的位置对调再跑：问题跟着节点走，查节点；**留在原位置，查那里的冷却**，看支路流量够不够、有没有积气、快接头有没有插到位。
- **追溯**：整柜失效要能从柜追到节点、tray、板、GPU，再追回 L6/L10 的工站、物料批次和供应商。需要父子序号（genealogy）结构，单板序号的追踪表不够用。
- **运输**：整柜运输的振动和冲击可能导致连接器、线缆、散热模组松动。出厂前加固，运输加监测，到现场对照出厂测试记录。

## 可以迁移的能力

从消费电子过来，这些能力直接能用：NPI 阶段管理和进出标准、良率爬坡、FA/8D 闭环、ECN 和物料管理、客户沟通。要补的主要是：整柜集成和测试、液冷、高速信号、数据中心环境。

## 自测

1. L6、L10、L11 分别是什么？这三级里，哪一级的测试最贵？
2. 液冷整柜在产线上怎么检漏？
3. 整柜 burn-in 后一张 GPU 识别不到，要能追溯到哪些信息？

[^gb200]: [NVIDIA DGX GB200 用户手册：硬件](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html)。
[^gb300]: [Lenovo 的 GB300 NVL72 产品指南](https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai)。不同资料口径不同：NVIDIA 的[参考架构](https://docs.nvidia.com/enterprise-reference-architectures/nvl72-ai-factory/latest/components.html)写最高 142 kW。
[^vr]: 最高 227 kW 见 [NVIDIA 参考架构](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware)；两档功耗和热量分配见 [Lenovo 的 Vera Rubin NVL72 产品指南](https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72)；放量时间见[华硕 2026-11 的新闻稿](https://press.asus.com/news/press-releases/asus-ramps-up-nvidia-vera-rubin-nvl72-shipments-sc26/)，这是一家厂商的说法。
[^uptime]: [Uptime Institute 2026 年全球数据中心调查](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0)：各机房最常见的机柜功率，不算高密度机房平均 7.8 kW，全部算上刚超过 11 kW。
[^diablo]: [OCP Mt. Diablo 电源柜规范 1.0.0](https://www.opencompute.org/wp-content/uploads/2026/10/OCP-Specification-Mt.-Diablo-Disaggregated-Power-Rack-Specification-v1.0.0.pdf)（2026-10-08 生效）：输出 ±400 V 直流，也可以做成 800 V。现役柜内电压见 NVIDIA [DGX GB200](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html)（50–51 V）和 [DGX Vera Rubin](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html)（54 V）的手册。
[^800v]: [NVIDIA 800 VDC 架构页](https://www.nvidia.com/en-sg/data-center/technologies/800-vdc-architecture/)、[Dell'Oro 对 2026 年 OCP 峰会的总结](https://www.delloro.com/inside-ocp-global-summit-2026-cold-plates-800-vdc-sidecars-and-a-buildout-at-full-steam/)：柜旁的电源柜已经大量展出，机房上游的 800 V 还在规划。
[^helios]: [AMD Helios 产品页](https://www.amd.com/en/products/rackscale-solutions/helios.html)。
[^leak]: [OCP 冷板检漏白皮书](https://opencompute.org/documents/acs-cold-plate-leak-detection-and-intervention-white-paper-pdf-1)。
[^sn6000]: [NVIDIA SN6000 液冷交换机手册](https://networking-docs.nvidia.com/sn6000hw/liquid-cooled-systems-deployment)：到货时充的氮气压力低于 1 psi 才做这项复检。这是安装时的检查，不是整柜出厂标准。温度影响按理想气体估：50 psi 表压约等于 64.7 psi 绝对压力，2 ÷ 64.7 × 295 K ≈ 9 K，所以从 22 ℃ 降约 9 ℃，不漏也会掉 2 psi。
[^serdes]: [PCI-SIG 发布 PCIe 7.0 的新闻稿](https://www.businesswire.com/news/home/20250611299049/en)。224G 的通用电气规范 CEI 6.0 在 2026-11 发布，见 [OIF 协议清单](https://www.oiforum.com/technical-work/implementation-agreements-ias/)。
