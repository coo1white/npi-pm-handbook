---
source: software/reference/product-definition-template.md
source_sha: fcd396f01d26
---

# Product definition template

One page. The PM (project manager) writes it personally and finishes it before work starts. Every later task card, review and stage gate goes back to this page. For how to write it, and why it is not handed to an agent, see [Tutorial step 1: Define the product and acceptance criteria](../tutorial/01-define.md).

**How to use it**: copy the block below and fill in the blanks. Any blank you cannot fill is something you have not thought through, so do not start work yet. When it is written, give it to one or two read-only review agents to look for gaps (only what is vague, contradictory or missing, no new features). The PM decides which of their points to accept.

## Template

```markdown
# Product definition: <product name>  v0.1 (YYYY-MM-DD)

Owner (PM): ____    Decision maker: ____    Last changed: YYYY-MM-DD

## 1. In one sentence
<Who it is for and what problem it solves. One sentence, no feature list.>

## 2. Users
| Who | What they do now | Where they get stuck |
|---|---|---|
| <user type 1> | <how they do it today> | <the one thing that hurts most> |

## 3. What we will do (this version)
- <feature 1: describe the result, not the action>
- <feature 2>

## 4. What we will not do (this version)
- <won't-do 1: why not, and which version it is left for>
- <won't-do 2>
<Agents like to "add a little extra while they are at it". This section is their boundary.>

## 5. Key definitions (each must produce a number you can calculate)
| Term | Definition | How edge cases count |
|---|---|---|
| <term 1> | <definition> | <example: does a dropped and reconnected session count as one or two?> |

## 6. Acceptance criteria (each one: testable, with a test method and a data source)
| Feature | Acceptance criterion | Test method | Data source |
|---|---|---|---|
| <feature 1> | <a number, not an adjective> | <who tests, under what conditions, how many times> | <where the data is exported from, with the date> |

## 7. First stage gate (entering alpha, the internal trial)
- Must be ready: <what the internal users need to have, for example a package they can install>
- Must be proved: <item by item; each item matches an acceptance criterion above>
- Decision maker: <one person>
- Items that do not pass: fix them and then pass the gate, or the decision maker accepts the risk in writing (see How to set up stage gates)

## 8. Not features, but you cannot release without them
- <signing certificate, installer, auto-update, app store review… write the date you apply for each>

## 9. Risks (v0.1, at least three kinds)
| Kind | Risk | Early sign | Owner |
|---|---|---|---|
| Technical | | | |
| External dependency | | | |
| Data / privacy | | | |

## 10. Change log
- YYYY-MM-DD <which section changed, and why>  ← link to the matching line in the decision log
```

## A filled-in example (Kestrel, excerpt, illustrative numbers)

```markdown
# Product definition: Kestrel  v0.4 (week 3, Monday)

Owner (PM): PM    Decision maker: PM

## 1. In one sentence
Help solo developers and small teams who use 2–6 AI coding agents at the same time see how much each agent costs, and whether its work really landed.

## 2. Users
| Who | What they do now | Where they get stuck |
|---|---|---|
| Solo developer | Looks at the provider's bill at the end of the month | It shows only a total. They do not know which session the money went to, or what they got for it |
| Small team lead | Asks each person "how much did you use this month?" | Nobody can say for sure, and they have to open PRs (pull requests) one by one to see which were merged |

## 3. What we will do (this version)
- Read the session records of three kinds of agent on the user's machine, and work out the cost of each session
- Link sessions to commits and PRs, and show whether the work landed within 7 days
- Export a monthly CSV that can be checked against the bill

## 4. What we will not do (this version)
- No team billing management: first get the cost right for one person, then look at it again for the next version
- No sending of session or cost data to any server: session records may hold sensitive information. There are only three kinds of outgoing request: checking PR status, checking for updates, and crash reports. None of them carries session content, and each can be turned off
- No reading of code content, only session metadata and commit records: working out cost and landing does not need the code

## 5. Key definitions
| Term | Definition | How edge cases count |
|---|---|---|
| Cost | Usage in the session record × the unit price the user enters in settings | Flat-rate subscribers see the "equivalent pay-as-you-go cost", marked "estimate" |
| Landed | The commits a session produced enter the main branch within 7 days and are not reverted | For a squash merge, check whether the PR was merged within 7 days; only a revert commit, or a PR with "Revert" in the title, counts as a revert (added in week 3, see the decision log) |
| Session | One agent process, from start to exit | A dropped and reconnected session counts as the same session |

## 6. Acceptance criteria
| Feature | Acceptance criterion | Test method | Data source |
|---|---|---|---|
| Cost calculation | Monthly error against the real bill ≤ 3% | One month's bill from each of 3 internal users, compared month by month | Bills exported by users + Kestrel export |
| Reading session records | The cost can be read from the session records of all three kinds of agent | One test data set per kind of agent, plus real records from 3 internal users | Test results, with the date |
| First use | A new user, without reading the docs, sees their first cost within 10 minutes | 5 first-time users, screen recording with a timer; at least 4 make it | Trial records |

## 7. First stage gate (entering alpha, week 4)
- Must be ready: the unsigned internal package can be installed on the machines of 3 internal users
- Must be proved: records from all three kinds of agent can be read; cost error ≤ 5% (tightened to 3% for beta); 2 new people see their first cost within 10 minutes; zero blocker issues
- Decision maker: PM
- Items that do not pass: fix them and then pass the gate, or accept the risk in writing and put it on the issue board

## 8. Not features, but you cannot release without them
- Signing certificate: apply in week 1, expected in week 5
- App store review: submit in week 8

## 9. Risks
| Kind | Risk | Early sign | Owner |
|---|---|---|---|
| Technical | Each kind of agent writes records in a different format, and the formats change | The cost of one type of session suddenly shows as 0 | Developer A |
| External dependency | There is a queue for the certificate and the review | The certificate has not arrived in week 5 | Developer B |
| Data / privacy | Session records may hold sensitive information | A network capture shows an outgoing request other than those three | PM |
```

## Check after writing

- [ ] "In one sentence" has no feature names, only the users and the problem
- [ ] "What we will not do" has at least 3 items, and each says why
- [ ] Every key definition produces a number you can calculate, and the edge cases are written down
- [ ] Every acceptance criterion is a number, with a test method and a data source; there are no adjectives such as "smooth" or "accurate"
- [ ] Each item that must be proved before alpha matches an acceptance criterion, and the decision maker is one person
- [ ] Anything with a queue, such as certificates and reviews, has an application date
- [ ] There are at least three kinds of risk, and each risk has an owner
- [ ] The change log links to the decision log; when a definition changes, task cards link here and do not keep their own copy

On the hardware line, the counterpart is [Kickoff and requirements](../../hardware/tutorial/01-kickoff.md): it turns the customer's spoken, scattered requests into a specification that can be used for acceptance. How UPH (units per hour) is measured, and whether defects from incoming material count in yield, are written down at kickoff. The key definitions table in software does the same job as the acceptance definitions in hardware.
