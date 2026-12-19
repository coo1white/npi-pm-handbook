---
source: hardware/reference/materials-and-changes.md
source_sha: 867abba53e47
---

# Materials and change management quick reference

In the NPI (New Product Introduction) phase, what most often stops a build from starting on the line is not the equipment. It is **materials** and **changes**.

## Terms

| Term | Meaning |
|---|---|
| BOM | Bill of Materials |
| AVL / AML | Approved vendor list / approved manufacturer list. You may only buy from sources on the list |
| Long-lead parts (long lead time) | Parts whose lead time is longer than the margin in the plan; they must be ordered, or capacity reserved, before the design is frozen |
| ECR / ECN | Engineering change request / engineering change notice |
| EOL | End of Life: the part is no longer made |
| IQC | Incoming quality control (incoming inspection) |
| MRB | Material Review Board: decides what to do with nonconforming material (return, sort, or accept by concession) |
| Deviation | The customer agrees in writing to accept material or a method that does not meet the specification, for a limited quantity or time |

## Four questions for putting an ECN in place

When the customer issues an ECN, the PM (project manager) must answer at once:

1. **Effective point**: from which build, which serial number, which day does the new revision start?
2. **What happens to old stock**: work in progress, inventory, goods in transit: use them up, rework them or scrap them? Who pays?
3. **Document sync**: were the BOM, drawings, programs, SOPs (standard operating procedures) and inspection standards all updated together?
4. **Traceability**: can you find out which serial numbers are the old revision and which are the new one?

## Substitute parts (including "pin-to-pin compatible" parts the original maker recommends after EOL)

"Compatible" is only what the original maker says. Before using it on the line, at least:

- Compare the datasheets item by item (electrical parameters, package dimensions, temperature range, moisture sensitivity level)
- Verify with a small batch (function, and reliability if needed)
- Get the customer's written approval, and update the AVL and BOM

## A supplier's lead time goes wrong

1. First confirm the impact: how big is the shortage, which build does it affect, and is there float (spare time) on the critical path?
2. Push several paths at once: the supplier expedites or delivers in parts, alternative sources, transfer stock from other projects, change the build order.
3. Tell the customer early: the current status, the impact, your plan, and what the customer needs to decide.

## Incoming material fails, but the line needs it urgently

- Do not release it quietly. Go through the MRB: assess the risk and decide whether to sort and use it, tighten inspection, or return it.
- If you need to deviate from the specification, get a written deviation from the customer, with the quantity and time limit, and label the parts for traceability.
- For material the customer specified, also tell the customer, and have the customer push the supplier with you.

## Check yourself

1. When an ECN takes effect, there are 2 weeks of work in progress on the line. Which four questions must you answer?
2. The original maker says the part is pin-to-pin compatible. Why must you still verify it?
3. Incoming material fails AQL (acceptance quality limit) inspection, and the line will run out of material soon. What can you do? What must you not do?
