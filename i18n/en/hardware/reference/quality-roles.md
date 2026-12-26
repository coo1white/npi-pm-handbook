---
source: hardware/reference/quality-roles.md
source_sha: 993329f0638b
---

# Who's who in quality: PQM, SQE, PQE, DQE, CQE

**PQM isn't one job.** The P can mean project or product, and most job ads don't say what a PQM can sign. So when you meet one, ask two things: what does the P stand for, and what can you sign?

If you only want to look up SQE, DQE, PQE or CQE, go straight to the table under "The other roles".

## Start here: five questions for the first meeting

Handbook advice. Fifteen minutes, before the first build:

1. Are you on this project full time, or do you cover several?
2. Which decisions are yours alone, which need your manager, and which need the customer?
3. What do you need from me before you can release a build or a shipment?
4. Who decides for you at night and on weekends?
5. What went wrong last time that you don't want to see again?

Write the answers to 2 and 4 into the table in [Who decides](quality-decisions.md).

## What PQM means in job ads

Public source: seven job ads, read on 2026-12-25. This is a small sample, not a survey. The first five use the letters PQM. The last two are close relatives.

| Who hired | Full name | The job | Power written in the ad |
|---|---|---|---|
| A carmaker[^car] | Project quality manager | Runs the quality plan from the early phase to six months after production starts | In some cases, final approver of whether the checklists are complete |
| A power equipment maker[^energy] | Project quality manager | Helps the project manager with the quality plan and gate reviews | None stated |
| A chip maker[^chip] | Product quality manager | Answers customer complaints, writes and reviews 8D reports | None stated |
| A smart home brand[^home] | Product quality manager | Runs the qualification of contract factories, sets the key features, watches yield and returns | None stated |
| A robot maker[^robot] | Product quality manager | Leads inspectors and quality engineers, checks that the factory follows the quality plan | None stated |
| A rail company[^rail] | Quality manager in project | Runs the quality plan and the gate process | **Can reject a release at a quality gate** |
| A job in the car industry[^parts] | Project quality engineer | Owns quality until production starts | **In serious cases, can stop a process or a delivery, together with the quality manager** |

Some factories also use PQM for "product quality management", meaning the work or the department and not a person. We found no official document that defines it, so ask.

## The other roles

Public source for the four engineer names.[^cqi][^harman] Who to go to, and when, is handbook advice.

| Short | Full name | Looks after | Go to them when |
|---|---|---|---|
| SQE | Supplier quality engineer | Suppliers and the parts they send | A part fails at incoming inspection, or a supplier wants to change something |
| DQE | Design quality engineer | Design risks and the tests that prove the design | A drawing changes, or you're planning a design review |
| PQE | Product (or process) quality engineer | Defects and yield on the line | The line has a problem, or a first article needs checking |
| CQE | Customer quality engineer | Complaints, returns, customer audits | Before anything about quality goes to the customer |
| IQC, IPQC, OQC | Incoming, in-process and outgoing quality control | Checking parts on arrival, during production and before shipping | You need the record: how many were checked, and how many failed |

In a small factory one person may do all of this. The questions above still work.

## Three names that people often confuse

- **PQE** means product quality engineer in some companies and process quality engineer in others.[^pqe]
- **CQE** on a business card is usually a customer quality engineer. On a résumé it can be Certified Quality Engineer, a certification from ASQ.[^asqg]
- **QA and QC** aren't the same on paper. Quality assurance gives confidence that requirements will be met, and quality control is the work of meeting them. In daily talk people mix them.[^asq]

## Check yourself

1. A new customer contact signs as "PQM". What two things do you ask?
2. A supplier wants to change the resin. Who do you call first?
3. Your weekly report to the customer mentions a defect rate. Who should see it before it goes?

??? note "Answers"
    1. What the P stands for, and what they can sign.
    2. The SQE.
    3. The CQE.

## Next step

Book 15 minutes with your quality contact, ask the five questions above, and write the answers to questions 2 and 4 into the table in [Who decides](quality-decisions.md).

[^car]: Stellantis, [Project Quality Manager, PRS System (PQM)](https://www.careerbuilder.com/job-details/project-quality-manager-prs-system-pqm-auburn-hills-mi--5390ddd1-aaf4-4192-b272-8c498fbb6f5e), a stored copy of the ad.
[^energy]: Siemens Energy, [Project Quality Manager, Mechanical Engineering](https://jobs.siemens-energy.com/en_US/jobs/FolderDetail/Project-Quality-Manager-f-m-d-Mechanical-Engineering/278685), a stored copy of the ad.
[^chip]: NVIDIA, [Senior Hardware Product Quality Manager, PQM](https://freehire.me/jobs/senior-hardware-product-quality-manager-pqm-nvidia-v5tl5d4y), on a job board that copies ads; posted April 2026, now closed.
[^home]: Amazon (Ring), [Product Quality Manager, Taipei](https://www.monster.com.vn/job/product-quality-manager-amazon-alliance-taiwan-63505698).
[^robot]: Apptronik, [Product Quality Manager](https://jobs.gritventures.com/companies/apptronik/jobs/66718803-product-quality-manager).
[^rail]: Siemens Mobility, [Quality Manager in Project](https://jobs.siemens.com/en_US/externaljobs/JobDetail/488542), posted 2025-12-11.
[^parts]: [Project quality engineer, Shenzhen](https://m.zhaopin.com/jobs/CC840972090J40595955512) (Chinese and English), a stored copy of the ad.
[^cqi]: SQE, DQE, PQE and CQE: [article on cqi.org.cn](https://www.cqi.org.cn/news/3446.html) (Chinese). It's an article, not a standard.
[^harman]: SQE: HARMAN, [Supplier Quality Manual](https://www.harman.com/documents/Supplier%20Quality%20Manual_0.pdf), 4th edition, 2016, section 1.2.
[^pqe]: Both readings appear in the [article on cqi.org.cn](https://www.cqi.org.cn/news/3446.html) (Chinese) and in [this 2026 article](https://www.163.com/dy/article/L3LBGFSK0553B85I.html) (Chinese).
[^asqg]: ASQ, [Quality Glossary](https://asq.org/quality-resources/quality-glossary), entry "Certified quality engineer (CQE)".
[^asq]: ASQ, [Quality Assurance vs. Quality Control](https://asq.org/quality-resources/quality-assurance-vs-control). Our wording.
