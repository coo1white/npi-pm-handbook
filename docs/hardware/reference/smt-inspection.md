# SMT 与测试站速查

电子组装线上每一道检测各管一段。面试和现场最常被问的是：**这个不良应该在哪一站被抓到？为什么没抓到？**

## 各站能查什么、查不到什么

| 站 | 全称 | 能查到 | 查不到 |
|---|---|---|---|
| SPI | Solder Paste Inspection，锡膏检测 | 印刷后锡膏的体积、面积、高度、偏移、桥连（体积和高度要 3D SPI） | 回流后的焊接质量、贴装和来料问题 |
| AOI | Automated Optical Inspection，自动光学检测 | 可见焊点的少锡、桥连、偏移、缺件、极性反、立碑。3D AOI 能量高度，翘脚、浮高看得更准[^aoi3d] | BGA、QFN 等底部焊点（光线照不到，2D、3D 都一样）；没有丝印的错值料 |
| AXI | Automated X-ray Inspection，X 光检测 | BGA/QFN 底部的空洞、桥连、少锡；一部分[枕头效应](../../core/reference/glossary.md#head_on_pillow)（HoP, Head-on-Pillow，也叫 HiP） | 电气功能；HoP 和细微开路容易漏，用 2D 从正上方看，HoP 常常和好焊点一样[^hip-2d] |
| ICT | In-Circuit Test，在线测试 | 开路、短路、元件值、一部分元件的方向（靠探针接触测试点） | 整板功能和性能；没有测试点的网络；并联多颗同类元件时少一颗（合起来当一个测，差值可能落在公差里）；接在电源上的电解电容装反，要加专用传感器才测得到[^ict] |
| FCT | Functional Circuit Test，功能测试 | 整板按设计跑功能、通信、电源时序 | 具体是哪颗料、哪个焊点坏了（定位要靠 FA） |
| 老化 / burn-in | — | 早期失效（婴儿期失效）：通电、加温跑一段时间，让弱件先坏 | 设计余量不够（要在设计阶段靠 HALT 和可靠性测试找） |

几条容易说错的：

- **QFN 侧面没爬锡，不等于焊接不良。** 普通 QFN 的侧面是露出来的铜，容易氧化，不保证上锡；主要的焊点在底部。想让 AOI 从侧面判，选料时就要选侧面镀锡的**可润湿侧翼（wettable flank）**封装[^qfn]。侧面合格也只是间接证据，底部脱焊和空洞还是要靠 AXI。
- **HoP 是焊球和锡膏碰上了，但没融在一起。** 常见成因是回流时器件或板子翘曲，焊球离开锡膏、表面氧化，降温后再压回来已经融不进去。它有时还能导通，ICT、FCT 会过，用一段时间才断[^hip]。
- **上了 3D AXI 也要验证漏杀。** 一项对比拿两块共有 47 个 HoP 焊点的板子去测四种 3D AXI：最好的一次只漏 1 个，最差的一次（用默认阈值）漏 46 个，设备和算法阈值影响都很大[^hip-axi]。先用已知有 HoP 的板子调好，再上线。
- **ICT 没有测试点怎么补**：芯片支持 IEEE 1149.1 的，用**边界扫描（Boundary Scan / JTAG）**从芯片内部测引脚之间的连接；打样和小批用**飞针（Flying Probe）**，不用做治具，但慢，也一样要有能碰到的点[^bscan]。最省事的是在 DFM 阶段就把测试点留够。
- **老化不是 HASS。** 老化多是恒温通电；HASS（Highly Accelerated Stress Screen，高加速应力筛选）用快速温变加振动，应力超过规格。HASS 的上限要先在设计阶段做 HALT（Highly Accelerated Limit Test，高加速极限试验，常写成「高加速寿命试验」）找出来，没做过 HALT 就上 HASS，可能把好板子筛坏[^hass]。

### 老化、HASS、ORT、HALT 怎么分 { #burn-in-hass-ort-halt }

| 试验 | 什么时候做 | 测哪些件 | 应力 | 回答什么问题 |
|---|---|---|---|---|
| HALT | 设计阶段 | 几台样机，加到坏为止 | 一级级往上加，超过规格 | 最先坏的是哪里？离规格还有多少余量？ |
| 老化（burn-in） | 量产 | 每件，或按客户约定 | 规格以内，通电、加温 | 这一件会不会用不久就坏？ |
| HASS | 量产 | 每件；只抽一部分的叫 HASA（A = Audit，抽查） | 超过规格，但低于 HALT 找到的极限 | 这一件有没有制造缺陷？ |
| ORT（Ongoing Reliability Test，持续可靠性测试） | 量产 | 定期从产线随机抽几件 | 按双方约定的可靠性测试条件 | 现在做的，还和刚量产时一样可靠吗？ |

- **HALT 没有「通过」这条线**，找到弱点、改掉才算做完。不能写「HALT 通过」，也不能拿它算寿命或 MTBF[^halt]。要证明达标，靠 DVT 的可靠性测试。
- **老化和 HASS 查单件，ORT 查过程。** 老化全过，不能说明这一批的寿命没变差；ORT 抽到一台不合格，要追同期做的整批[^ort]。

## 不良类型对检测站

● 主要靠这一站 · ○ 有机会抓到，不能只靠它 · — 基本抓不到

| 不良 | SPI | AOI | AXI | ICT | FCT |
|---|---|---|---|---|---|
| 锡膏少印、偏印 | ● | ○ | ○ | ○ | ○ |
| 缺件、偏移、立碑 | — | ● | ○ | ○ | ○ |
| 极性反、贴错料（有丝印） | — | ● | — | ○ | ○ |
| 错值的电阻电容（没丝印） | — | — | — | ● | ○ |
| 并联去耦电容少一颗 | — | ● | ○ | ○ | — |
| 引脚桥连（看得见） | ○ | ● | ○ | ● | ○ |
| 引脚翘起、虚焊（看得见） | — | ● | ○ | ○ | ○ |
| BGA/QFN 底部桥连 | ○ | — | ● | ○ | ○ |
| BGA 枕头效应（HoP） | ○ | — | ●（3D） | ○ | ○ |
| BGA/QFN 空洞超标 | — | — | ● | — | — |
| 芯片内部坏、固件烧错 | — | — | — | ○ | ● |
| 用几十小时后才坏 | — | — | — | — | — |

- 这张表按常见配置整理（经验判断），用之前按自己板子的测试点、相机和程序改一遍。
- 有两个 ● 的，先看哪一站**更靠前**。越早抓到，返修越便宜。
- 锡膏少印、偏印，ICT 和 FCT 只有在已经造成开路或短路时才抓得到。并联电容少一颗，并得越多，ICT 越难看出来。
- 最后一行五站都抓不到，要靠老化和可靠性测试。

## 例子：这个不良该在哪一站被抓到

代工厂 F 试产一款耳机仓主板，1,000 片全部走到 FCT，12 片开机失败。FA 切片确认：9 片是主芯片 BGA 角落焊球 HoP，3 片是固件没烧进去。（虚构，数字为示意）

**第一步，一站一站问：能不能抓到？为什么没抓到？**

| 站 | 本来能抓到吗 | 为什么没抓到 | 对策 |
|---|---|---|---|
| 来料 | 能预防 | 没要 BGA 高温翘曲数据 | 向原厂要回流温度下的翘曲曲线，换批次时复核 |
| SPI | 能预警 | 角落焊盘体积只有目标的 60%，但下限设在 50%，没报警 | 角落焊盘单独设下限 75%，同时查钢网开孔 |
| AOI | 不能 | 光线照不到底部 | 不用在这一站花力气 |
| **AXI** | **能，该在这里抓到** | 只抽检，每 2 h 抽 5 片，用 2D 垂直看，角落球看起来是圆的 | 试产期这颗 BGA 改成 3D 全检，先用切片确认过的 HoP 板验证抓得到 |
| ICT | 部分能 | 角落球那几个网络没有测试点，也没做边界扫描 | 先加边界扫描，下一版板子补测试点 |
| FCT | 部分能 | 抓到 9 片 | 见第二步 |

**第二步，查有没有漏过去的。** 通过 FCT 的 988 片用 3D X 光重新全检，挑出的可疑板再用 CT（断层扫描）复核，又确认 4 片 HoP：焊球压着锡膏，暂时导通。

- HoP 一共 9 + 4 = 13 片，占 1.3%
- FCT 对 HoP 的漏杀率 = 4 ÷ 13 ≈ **31%**。3D X 光自己也可能漏，所以这是下限。只看「FCT 抓到了 9 片」，会以为它管用

**第三步，结论写成一句话。** 「HoP 该在 AXI 抓到；没抓到是因为只抽检、又是 2D。已改 3D 全检，角落锡膏下限改 75%，988 片已复查，4 片隔离。」

检测只能挡住不良，降不下来 1.3%。要降，得改翘曲、锡膏量和回流曲线，再看 AXI 的 HoP 比例有没有掉。

## 设备线的视觉检测

自动化设备里的视觉检测（外观、尺寸、有无、方向）有同样的问题：

- **过杀**（false reject）：好品判 NG，吃产能和成本。
- **漏杀**（escape）：不良判 OK，**流到客户**，通常要求为 0。但样本只能证明漏杀率低于某个值：59 件已知不良一件没漏，95% 置信度下也只能说 ≤ 5%（0.95 的 59 次方 ≈ 4.8%）。更多见[漏杀怎么验证](metrics.md#escape-zero)。
- 调参数前先建一套**已知好坏的样本**：确认是好的金样（golden sample）、每种缺陷的已知不良件、刚好卡在合格边缘的限度样本（limit sample）。改完同时验证过杀和漏杀，不能拿漏杀换过杀。用 50 件样本从头算一遍，见[算例](worked-examples.md#aoi-agreement)。

## 判定标准

焊点能不能接受，看 IPC-A-610（电子组件可接受性）和客户规格，按产品等级（Class 1/2/3）判，等级由客户定。见[三个等级怎么分](standards.md#ipc-class)。

## 自测

1. AOI 为什么查不到 BGA 的 head-in-pillow？要用哪一站？
2. ICT 全过、FCT fail，下一步怎么定位？
3. 过杀和漏杀，哪个影响客户？调阈值时怎么同时看两者？
4. QFN 侧面没爬锡，能直接判 NG 吗？
5. 上面的例子里，如果只复查出 1 片 HoP，FCT 的漏杀率是多少？

[^aoi3d]: 2D 靠图像对比和颜色，3D 直接量高度、体积和共面性，见 [Koh Young: 3D AOI vs 2D AOI](https://kohyoungamerica.com/3d-aoi-vs-2d-aoi-comparison/)（设备厂商资料）。
[^hip-2d]: 见 [Circuitnet 专家问答](https://www.circuitnet.com/experts/76178.html)：从正上方看，HoP 焊点会显得正常；斜角度看更容易分辨。
[^ict]: 见 [In-circuit testing](https://en.wikipedia.org/wiki/In-circuit_testing) 的 Limitations 一节。
[^qfn]: 见[德州仪器 SSZTBN6](https://ti.com/lit/pdf/ssztbn6)：侧面露铜易氧化、难上锡；侧面镀锡后可以目视判断，但底部仍可能脱焊，要做到零漏杀还得靠 X 光。
[^hip]: 成因，以及能通过 ICT 和功能测试、之后才失效，见 [IPC APEX 论文 E7-S15-01](https://www.electronics.org/system/files/technical_resource/E7%26S15_01.pdf)。
[^hip-axi]: 见 [IPC APEX EXPO 2013 论文 E2-S19-01](https://www.electronics.org/system/files/technical_resource/E2%26S19_01.pdf)：漏检率从 2.13%（1/47）到 97.87%（46/47），47 个是按 2D X 光图数的，其中 45 个在同一块板上；论文没写清每台设备是不是两块板都测了。断层合成（tomosynthesis）的三台好于分层摄影（laminography）的那台。样本少、论文早，新设备要重新验证。
[^bscan]: 测试点不够时用边界扫描补，见 [Keysight: Enhancing Board Test Coverage with Boundary-Scan](https://www.keysight.com/blogs/en/tech/bench/2024/08/13/enhancingboardtestcoveragewithboundary-scan)；针床要按每款板子定做治具，见 [Keysight: In-Circuit Test](https://www.keysight.com/blogs/en/tech/educ/2024/in-circuit-test)。飞针不用治具、单板测得慢，是通行说法，这篇没有直接写。
[^hass]: 先做 HALT 再做 HASS，见 [ESPEC: Performing HASS Testing](https://espec.com/na/chamber_faq/answer/performing_hass_testing)；老化不超出设计限值，见 [PCBSync: HALT & HASS](https://pcbsync.com/halt-hass-testing/)。
[^halt]: HALT、HASS、HASA 的定义见 [IEC 62506:2023 公开页](https://standards.iteh.ai/catalog/standards/iec/22d810c5-0dd8-4cb9-b4da-f4c424649ca1/iec-62506-2023)第 3.1.4–3.1.6 条，那里注明 L 是 Limit（极限），写成 Life（寿命）是早年叫错的；HALT 和 DVT 的分工见 [ESPEC](https://espec.com/na/chamber_faq/answer/accelerated_reliability_getting_started)。
[^ort]: 量产期间从产线随机抽，见 [Ongoing reliability test](https://en.wikipedia.org/wiki/Ongoing_reliability_test)；抽多少、多久抽一次由客户定。追整批是经验做法。
