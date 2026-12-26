---
source: hardware/reference/standards.md
source_sha: 9286c4dbe856
---

# Industry standards quick reference

Standards often mentioned in the question bank and the handbook. This page lists only "what it is, which edition is current, and when you use it". For the actual clauses, read the official version.

There are six tables by use: electronics assembly, protection against static electricity, quality systems, project management, machine safety, and data centers. In-house rules such as the line-stop rule are not standards; they follow after the tables.

**First check which edition the contract names, then which edition is current.** After a new edition comes out, the customer's drawings and quality agreements often still name the old one, and acceptance follows the edition that is written down. If the contract only says "per IPC-A-610", with no revision or class, ask in writing before work starts, for example "IPC-A-610J, Class 2".

The "Current edition" column was checked on **2026-12-22**. If more than six months have passed, check the publisher's website again first (see [How to maintain this page](#maintain)).

!!! note
    Most standards are paid documents. This page is only an index. It does not quote the original text.

## Electronics assembly (IPC / JEDEC)

In June 2025 the association IPC changed its name to Global Electronics Association. The standards are still called IPC-xxx, so you do not need to change how you cite them.[^ipcname] The letter at the end is the revision: IPC-A-610**J** is revision J.

| Standard | What it is | Current edition[^ipc] | When you meet it |
|---|---|---|---|
| IPC-A-610 | Acceptability of electronic assemblies: whether solder joints and component mounting are acceptable, in Class 1/2/3 | Revision J (2024) | Judging SMT / through-hole defects; aligning judgment criteria with the customer |
| J-STD-001 | Requirements for soldered electrical and electronic assemblies (materials, process, acceptance criteria) | Revision J (2024) | Soldering process specifications; customer complaints about soldering |
| IPC-7711/7721 | How to rework, modify and repair electronic assemblies | Revision D (2024) | How to write the repair process |
| IPC-7095 | Design and assembly process guidance for BGAs | Revision E (2024) | BGA voids, head-on-pillow (HoP, also called HiP) and similar problems |
| IPC-7525 | Stencil design guidelines | Revision C (2021) | Insufficient solder, bridging, stencil aperture design |
| IPC-6012 | Qualification and performance specification for rigid PCBs | Revision F (2023)[^6012] | Incoming PCBs, quality of high-speed boards |
| IPC/WHMA-A-620 | Requirements and acceptance for cable and wire harness assemblies | Revision F (2025) | Cables, wire harnesses, wiring of the complete machine |
| IPC/JEDEC J-STD-020 | Sets the moisture sensitivity level (MSL) of surface-mount devices | Revision F (2022) | Reading the MSL on the reel label; checking the highest reflow temperature the part can take |
| IPC/JEDEC J-STD-033 | Packing, storage, use and baking of moisture-sensitive devices | Revision D (2018) | How long parts can stay out after the bag is opened, and how to bake them when the time is exceeded; devices that delaminate or crack after reflow |
| JEDEC JESD22 | A series of reliability test methods for semiconductor devices | No single edition; each method has its own number and revision | Citing methods for reliability tests (temperature cycling, damp heat, drop and so on) |

(IPC and JEDEC: electronics industry standards bodies; SMT: surface-mount technology; BGA: ball grid array; PCB: printed circuit board.)

J-STD-001 mainly covers "how to solder", and it also gives acceptance requirements for solder joints. IPC-A-610 only covers "whether the result is acceptable" and does not specify the process. The two refer to each other and are often used together.[^jstd] The limit on the number of repairs is set by the customer and in-house rules.

### What Class 1/2/3 mean { #ipc-class }

| Class | For which products[^class] |
|---|---|
| Class 1, general | The main requirement is that the finished product works, but it still has acceptance criteria |
| Class 2, dedicated service | Must work reliably for a long time. Uninterrupted service is wanted but not critical |
| Class 3, high performance | Must always work, or work whenever it is called on. Downtime is not acceptable, for example life-support equipment |

- The higher the class, the stricter the requirements. What is a defect in Class 1 is also a defect in Class 2 and 3. What is acceptable in Class 1 may not be acceptable in Class 3.
- **The customer decides the class** and writes it into the contract or drawing. If the customer has not decided and nothing is written down, the standard lets the manufacturer decide. So ask before work starts.

## Protection against static electricity (ESD) { #esd }

The anti-static wrist straps and workstation grounding in an SOP (standard operating procedure) are commonly based on one of these two standards. If the customer or the factory has its own rules, follow those.

| Standard | What it is | Current edition[^esd] | When you meet it |
|---|---|---|---|
| ANSI/ESD S20.20 | How to set up and audit an ESD (electrostatic discharge) control program, US standard | 2021 edition | Customer factory audits; checking whether a factory has an ESD certificate |
| IEC 61340-5-1 | International standard on the same subject. The ESD Association says the two are technically equivalent; which one an audit accepts depends on the contract | 3rd edition (2024-05) | When the contract or the customer's site rules name IEC |

Both apply to parts that withstand at least 100 V HBM (Human Body Model) and 200 V CDM (Charged Device Model). More sensitive parts need extra measures. The Chinese standard GB/T 37977.51-2023 is older than the 3rd IEC edition. According to its foreword, as quoted by a reseller, it corresponds to the 2016 IEC edition. Check before you use it.

## Quality systems (AIAG / ASQ / 8D)

| Standard | What it is | Current edition[^aiag] | When you meet it |
|---|---|---|---|
| AIAG APQP | Advanced Product Quality Planning | 3rd edition (2024-03) | The overall framework for quality work in NPI (New Product Introduction) |
| AIAG Control Plan | Control plan; split out of the APQP manual in 2024 | 1st edition (2024-03) | Writing a control plan; tighter controls early in mass production |
| AIAG PPAP | Production Part Approval Process | 4th edition (2nd printing, 2009) | Submitting evidence to the customer that mass production is ready |
| AIAG-VDA FMEA | Failure Mode and Effects Analysis (the 2019 edition ranks by AP, Action Priority, instead of RPN, Risk Priority Number) | 1st edition (2019), 2nd printing 2022 | DFMEA / PFMEA (design / process FMEA) |
| AIAG SPC | Statistical Process Control | 1st edition by AIAG and VDA together (2026-07) | Control charts, Cpk (process capability index) |
| AIAG MSA | Measurement System Analysis | 4th edition (2010) | GR&R (gage repeatability and reproducibility), gauge capability |
| ANSI/ASQ Z1.4 | Sampling procedures for inspection by attributes (AQL sampling tables), US standard | 2003 edition, reaffirmed in 2018 (still valid)[^z14] | IQC and OQC sampling (incoming and outgoing quality control) |
| ISO 2859-1 | Sampling procedures for inspection by attributes (AQL sampling tables), international standard | 3rd edition (2026-01) | When the customer's drawing or inspection agreement names ISO sampling |
| 8D | Eight Disciplines problem solving (it started in the automotive industry; there is no single official standard number) | None | Customer complaints, major quality problems |

(AIAG: Automotive Industry Action Group; VDA: German Association of the Automotive Industry; ASQ: American Society for Quality; AQL: acceptance quality limit.)

**Give the full name and year of a sampling standard.** The basic sampling tables in Z1.4 and ISO 2859-1 come from the same source, the withdrawn US military standard MIL-STD-105. But the two are revised separately: ISO 2859-1 got its 3rd edition in 2026, and Z1.4 has not followed yet. GB/T 2828.1-2012, the national standard commonly used in China, is identical to the **1999 edition** of ISO 2859-1, not the 2026 edition.[^z14]
{ #sampling }

**SPC has just changed edition.** Before the joint 2026 edition, the manual in use was AIAG's 2nd edition (2005). **The same Cpk may be calculated differently in the two editions**: the old one uses within-subgroup variation; the public review draft of the new one uses total variation, and calls the index that uses only within-subgroup variation Cwk.[^spc26] The customer decides when to switch. Before you report Cpk, ask which edition to use. Wherever this handbook does not say, it follows the old one; for a comparison table and a worked example, see the [quality tools quick reference](quality-tools.md#cpk-example).

## Project management

| Standard | What it is | Current edition[^pmi] | When you meet it |
|---|---|---|---|
| PMBOK | The guide to the Project Management Body of Knowledge, published by PMI (Project Management Institute) | 8th edition (2025-11) | Terms such as critical path, earned value (EV), estimate at completion (EAC) and risk register |

## Machine safety (ISO / IEC) { #machine-safety }

FAT and SAT (factory and site acceptance tests) of an automation line check the emergency stop, light curtains, door locks and grounding. These requirements come from the standards below. Use them to **talk with the equipment maker and ask for evidence**. Do not design a safety circuit yourself from this table. Local law and the customer's site rules come first.

| Standard | What it is | Current edition[^safety] | When you meet it |
|---|---|---|---|
| ISO 12100 | The general standard for machine safety: risk assessment and risk reduction | 2010 edition, under revision | At the design review, asking the equipment maker for the risk assessment report |
| ISO 13849-1 | How to design the safety-related parts of a control system, graded by Performance Level (PL), a to e | 4th edition (2023) | Asking which PL the emergency stop, light curtain and door lock circuits need, and which PL they actually reach |
| IEC 60204-1 | General requirements for the electrical equipment of machines | Edition 6.1 (2021) | Checking electrical cabinets, grounding and insulation; reviewing electrical drawings |
| ISO 13850 | Design principles for the emergency stop function | 3rd edition (2015), under revision | Position and function of emergency stop buttons |
| ISO 13855 | How far protective devices must be from the danger point | 3rd edition (2024) | Mounting distance of light curtains and two-hand buttons |
| ISO 14119 | Design and selection of interlocking devices for guard doors | 3rd edition (2024) | Choosing door locks; preventing people from bypassing them |
| ISO 13851 | Design and selection of two-hand control devices | 2nd edition (2019) | Stations with two-hand start |
| ISO 10218-2 | Safety requirements for industrial robot applications and robot cells | 2nd edition (2025) | Stations on the line that have a robot arm |

When a quote or drawing gives a Chinese national standard number, it corresponds like this:

- GB/T 15706-2012 is identical to ISO 12100:2010
- GB/T 16855.1-2025 is identical to ISO 13849-1:2023
- GB/T 5226.1-2019 is identical to IEC 60204-1:2016, without the 2021 amendment

Example: a light curtain that is installed and stops the machine when blocked is not automatically acceptable. The machine needs time to come to a full stop, and a hand may reach the danger point first. So the equipment maker must also give you the safety distance calculated by ISO 13855, and the measured stopping time. For whom to ask and how to read them, see the [machine safety quick reference](machine-safety.md).

## Data centers and AI servers (extension)

| Standard | What it is | Current edition[^dc] | When you meet it |
|---|---|---|---|
| OCP | The series of specifications from the Open Compute Project | No single edition; each specification has its own version | Open specifications for racks, power and server structure |
| ASHRAE TC 9.9 | The data center technical committee, which publishes environmental and cooling guidelines | Thermal guidelines, 5th edition (2021) | Recommended ranges for server room temperature and humidity and for liquid cooling |

- **When you cite OCP, name the exact specification.** Examples: Open Rack V3 base specification 1.0 (2022); Open Rack Wide base specification 1.0.1 (2026-05), for a wider rack; it only updates the dimension drawings of 1.0.0.
- **ASHRAE TC 9.9 is the name of the committee, not a document number.** Cite the title: *Thermal Guidelines for Data Processing Environments*, 5th edition. Later updates move to the online Datacom Encyclopedia. These are guidelines, not mandatory requirements.

## "Rules" that are not standards { #house-rules }

On the line there are many in-house rules, such as the "3 in a row or 5 in total" line-stop rule: **stop the line after 3 defective parts in a row, or after 5 defective parts in total within 1 hour (not necessarily in a row), counting only the same defect at the same station.** This is a shop-floor rule of thumb. It has no public source.

Rules like this are set by the factory or the customer themselves. **They are not public standards.** When someone asks where a rule comes from, keep the two apart: how to judge a defect follows IPC-A-610 and the customer's specification; when to stop the line is an in-house rule, and the thresholds can be adjusted by station and by customer requirement. If you agreed something else with the customer, follow that. Do not make up a source.

**Also write down in advance how you count**: this handbook adds up only the same defect at the same station. If the customer wants to count for the whole line, or to include AOI false calls, agree on that separately. If this is not written, some people will say stop and others will say go on, with the same hour of data. For how to try the numbers first, see step 1 of [Handle an abnormality on the line](../how-to/handle-line-abnormality.md).

## How to maintain this page { #maintain }

- **Check the whole page every six months.** Change the check date at the top only after everything has been checked. If you update only one row in between, write that day's date in that cell and leave the date at the top alone.
- Trust only the publisher's website or official store. Treat what forums, training companies and resale sites say only as a lead.
- When an edition changes, update the edition, and also check that the "What it is" cell is still right. For example, when the control plan was split out of APQP, the table needed one more row.

## Next step

List the standards, editions and classes named in your contract, and go through the list with quality. If an edition is missing, ask the customer in writing today. For the machine safety standards, use the "Safety" items in the [technical design review checklist](checklists/tech-review.md) at the design review.

[^ipcname]: [ANSI: IPC Becomes the Global Electronics Association](https://www.ansi.org/standards-news/member-updates/6-26-25-ipc-becomes-the-global-electronics-association)
[^ipc]: Publisher's pages: [recently released standards](https://www.electronics.org/recently-released-ipc-standards-and-documents), [document revision table](https://www.electronics.org/ipc-document-revision-table) (includes J-STD-001, J-STD-020 and J-STD-033; J-STD-033 is marked "No Longer Maintained", which the table explains as no revision expected at this time; obsolete documents are marked "Obsolete" instead), [IPC-7095E table of contents](https://www.electronics.org/TOC/IPC-7095E_toc.pdf), [IPC-7525C table of contents](https://www.electronics.org/TOC/IPC-7525C_TOC.pdf), [IPC-6012 store page](https://shop.electronics.org/taxonomy/term/760), [A-620 store page](https://shop.electronics.org/taxonomy/term/605). Years are those of the English edition; the Chinese edition usually comes out a few months to almost two years later.
[^jstd]: The publisher's [introduction page](https://www.electronics.org/meetyourstandards): J-STD-001 covers materials, process and acceptance; IPC-A-610 says that it does not specify the assembly process and should be used with J-STD-001.
[^class]: In our own words, from the classification section in the [public table of contents of J-STD-001J](https://www.electronics.org/TOC/IPC-J-STD-001J_TOC.pdf). IPC-A-610 uses the same three classes. For Class 1 defects also counting as defects in Class 2 and 3, see [ANSI on IPC-A-610J](https://blog.ansi.org/ansi/acceptability-electronic-assemblies-ipc-a-610j-2024/).
[^esd]: [ESD Association store page](https://www.esda.org/store/standards/product/314/ansiesd-s20-20-2021), [ANSI on S20.20-2021](https://blog.ansi.org/ansi/ansi-esd-s20-20-2021-protection-electronic-parts/), [IEC store page](https://webstore.iec.ch/en/publication/74748), [GB/T 37977.51-2023](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=33808F2781FA3E06AA1D5A81105B14C0). The official Chinese site does not say which IEC edition it matches; the 2016 edition comes from the foreword quoted on a [reseller's page](https://www.chinesestandard.net/PDF/English.aspx/GBT37977.51-2023). The 100 V and 200 V limits are on the ANSI and IEC pages; "technically equivalent" is on the ESD Association page.
[^6012]: DIN Media, the German publisher of standards, sells an [Amendment 1 to IPC-6012F (2026-09)](https://www.dinmedia.de/en/standard/ipc-6012f-amd-1/408523526), but neither IPC's own release list nor its store page lists it. Ask the customer first whether the contract should include this amendment.
[^aiag]: [AIAG quality manuals store page](https://aiag.org/store/quality/publications), [AIAG core tools page](https://www.aiag.org/expertise-areas/quality/quality-core-tools); for the joint SPC edition, see the [VDA press release](https://www.vda.de/en/press/press-releases/2026/230701_PM_International_cooperation_for_enhanced_quality_VDA_and_AIAG_publish_joint_standard); for ISO 2859-1, see the [ISO website](https://www.iso.org/standard/85464.html).
[^z14]: For the US standard, see the [Z1.4 page in the ASQ store](https://asq.org/quality-press/display-item?item=T1164); for its relation to MIL-STD-105, see this [ASTM article](https://www.astm.org/news/preservation-of-the-military-standards-for-acceptance-sampling); for the changes in the 3rd ISO edition and the plan to revise Z1.4, see [Quality Magazine](https://www.qualitymag.com/articles/99511-third-revision-of-iso-2859-1); for the Chinese standard, see [GB/T 2828.1-2012](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E146D3A7E05397BE0A0AB82A).
[^spc26]: [AIAG-VDA SPC review draft](https://vda-qmc.de/wp-content/uploads/2026/01/AIAG-VDA-SPC-Yellow-Volume.pdf), sections 7.2 and 7.8.2.5. The final edition is a paid document, and we have not checked its text; we only saw that the [German table of contents published by DIN Media](https://www.dinmedia.de/en/key-industry-sectors/quality-services-management/fachdaten-einzelsicht-pub/wdc-beuth:din21:404565847/toc-3717866/download) has these two sections too.
[^pmi]: [PMI: PMBOK Guide](https://www.pmi.org/standards/pmbok); for the release of the 8th edition, see also [the announcement on ProjectManagement.com](https://www.projectmanagement.com/articles/1134510/pmi-launches-the-pmbok--guide---eighth-edition), a PMI site
[^safety]: ISO website: [12100](https://www.iso.org/standard/51528.html) (the 2nd edition is still a [draft](https://www.iso.org/standard/88578.html); its third vote ended in 2026-09), [13849-1](https://www.iso.org/standard/73481.html), [13850](https://www.iso.org/standard/59970.html), [13855](https://www.iso.org/standard/80590.html), [14119](https://www.iso.org/standard/75942.html), [13851](https://www.iso.org/standard/70295.html), [10218-2](https://www.iso.org/standard/73934.html); IEC store: [60204-1](https://webstore.iec.ch/en/publication/71256); Chinese standards: [GB/T 15706-2012](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E121D3A7E05397BE0A0AB82A), [GB/T 16855.1-2025](https://std.samr.gov.cn/gb/search/gbDetailed?id=3DBA213286C30D16E06397BE0A0A8119), [GB/T 5226.1-2019](https://std.samr.gov.cn/gb/search/gbDetailed?id=NWLP8eGE058%3D&mode=p).
[^dc]: OCP: [Open Rack V3](https://www.opencompute.org/documents/open-rack-base-specification-version-3-pdf/), [Open Rack Wide](https://www.opencompute.org/documents/open-rack-wide-orw-base-specification-v1-0-1-final-pdf/); ASHRAE: [5th edition reference card](https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf), [about the online version](https://www.ashrae.org/technical-resources/topics-and-initiatives/ai-data-center/tools-standards-and-resources).
