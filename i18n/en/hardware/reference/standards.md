---
source: hardware/reference/standards.md
source_sha: ad157695e29c
---

# Industry standards quick reference

Standards often mentioned in the question bank and the handbook. This page lists only "what it is and when you use it". For the actual clauses, read the official version. For the revision, the latest from the publisher applies.

!!! note
    Most standards are paid documents. This page is only an index. It does not quote the original text.

## Electronics assembly (IPC / JEDEC)

| Standard | What it is | When you meet it |
|---|---|---|
| IPC-A-610 | Acceptability of electronic assemblies: whether solder joints and component mounting are acceptable, in Class 1/2/3 | Judging SMT / through-hole defects; aligning judgment criteria with the customer |
| J-STD-001 | Requirements for soldered electronic assemblies (materials, process) | Soldering process specifications; customer complaints about soldering |
| IPC-7711/7721 | Rework, repair and modification of electronic assemblies | Repair process; limits on the number of repairs |
| IPC-7095 | Design and assembly process implementation for BGAs | BGA voids, head-in-pillow and similar problems |
| IPC-7525 | Stencil design guidelines | Insufficient solder, bridging, stencil aperture design |
| IPC-6012 | Qualification and performance specification for rigid PCBs | Incoming PCBs, quality of high-speed boards |
| IPC/WHMA-A-620 | Requirements and acceptance for cable and wire harness assemblies | Cables, wire harnesses, wiring of the complete machine |
| JEDEC JESD22 | A series of reliability test methods for semiconductor devices | Citing methods for reliability tests (temperature cycling, damp heat, drop and so on) |

(SMT: surface-mount technology; BGA: ball grid array; PCB: printed circuit board.)

## Quality systems (AIAG / ASQ / 8D)

| Standard | What it is | When you meet it |
|---|---|---|
| AIAG APQP | Advanced Product Quality Planning | The overall framework for quality work in NPI (New Product Introduction) |
| AIAG PPAP | Production Part Approval Process | Submitting evidence to the customer that mass production is ready |
| AIAG-VDA FMEA | Failure Mode and Effects Analysis (the 2019 edition ranks by AP, Action Priority, instead of RPN, Risk Priority Number) | DFMEA / PFMEA |
| AIAG SPC | Statistical Process Control | Control charts, Cpk |
| AIAG MSA | Measurement System Analysis | GR&R, gauge capability |
| ANSI/ASQ Z1.4 | Sampling procedures for inspection by attributes (AQL sampling tables) | IQC and OQC sampling (incoming and outgoing quality control) |
| 8D | Eight Disciplines problem solving (it started in the automotive industry; there is no single official standard number) | Customer complaints, major quality problems |

## Project management

| Standard | What it is | When you meet it |
|---|---|---|
| PMBOK | The guide to the Project Management Body of Knowledge, published by PMI | Terms such as critical path, earned value (EAC) and risk register |

## Data centers and AI servers (extension)

| Standard | What it is | When you meet it |
|---|---|---|
| OCP | The series of specifications from the Open Compute Project | Open specifications for racks, power and server structure |
| ASHRAE TC 9.9 | Environmental and cooling guidelines published by ASHRAE's data center technical committee | Temperature and humidity in the server room; liquid-cooling requirements |

## "Rules" that are not standards

On the line there are many in-house rules, such as the "3 in a row, not 5" line-stop rule. They are set by the factory or the customer themselves. **They are not public standards.** When someone asks where a rule comes from, keep the two apart: how to judge a defect follows IPC-A-610 and the customer's specification; when to stop the line is an in-house rule, and the threshold can be adjusted by station and by customer requirement. Do not make up a source.
