---
source: hardware/cases/handover-after-site-exit.md
source_sha: fec0b9b3dcf2
---

# The on-site team left, and the line stopped

> Tags: overseas site · handover · training · R10 R11 R18 ([what the R numbers mean](index.md))

## Situation

An assembly line passed acceptance at an overseas customer's factory. After three weeks of ramp-up, OEE (overall equipment effectiveness) reached its target. Head office asked the 4 people on site to come home and support the next project. On the fifth day after they left, a robot arm raised an alarm on the night shift. The local technician could not handle it. The line stopped for 6 hours, until an engineer at home logged in remotely and got it running again. The customer's production line manager emailed the PM (project manager) and the PM's boss: *We were told the team was ready.*

(The situation and the numbers are rewritten or fictional.)

## Decision

Possible options:

1. Send one person back to keep things running, and change nothing else.
2. Send nobody. Rely on remote support and complete the documents. This is the cheapest, and the next project loses no one.
3. **Admit the handover was not done well enough. Send someone back to stop the damage, and at the same time build exit criteria and a handover plan.**

We chose 3. The price: the next project went without one engineer for two weeks. Option 2 would not help the night shift. Nobody there could handle the alarm, so the next one would again wait for someone at home. Option 1 would stop the damage, but the same thing would happen when that person left. Some of us wanted to reply that the customer's people had operated the line wrongly. We did not: leaving the site was our decision, so that argument would not stand up.

## What we did

1. **Replied to the customer the same day**, without making excuses. We explained why the line stopped, that it was running again, and the plan for the next 48 hours (one engineer goes back to the site for two weeks). We promised a full handover plan within one week.
2. **Found out why the local team could not take over:**
    - Skill matrix: on the day shift, one local technician knew how to handle robot alarms. On the night shift, nobody did.
    - The alarm-handling checklist existed only in Chinese. It was a file on a computer, not posted on the machine.
    - While our team was on site, our engineers handled every alarm. The local technicians had only watched; they had never done it themselves.
3. **Completed the handover:**
    - Using a [skill matrix](../../core/how-to/team-and-training.md), we made sure every shift had all the key skills. For each skill, a local person had to **handle it themselves at least twice** while our on-site engineer watched (if no real alarm came up within the two weeks, we simulated one).
    - We translated the alarm-handling checklist into English and the local language. The customer's technicians checked it, and we posted it next to the machine.
    - We agreed on remote support: respond to a night-shift alarm within 30 minutes, and log in remotely when needed (with access approved in advance). Before a robot arm is reset remotely, someone on site must confirm that nobody is inside the safety fence, and must stay on the call the whole time.
4. **Set exit criteria together with the customer**, signed by both sides. See section 5, "Exit criteria", in [Overseas site delivery and on-site support](../how-to/overseas-site-delivery.md).

## Result

- The second exit followed the criteria. For the next three months, the line never stopped because the local team could not handle something.
- The exit criteria became a company template, used on all later overseas projects.

## Lessons learned

- **What we did right**: we admitted the problem the same day and gave a timeline. We did not argue about blame in email.
- **What we would do differently**: the exit date should be set by the exit criteria, not by how many people head office needs for the next project. When head office pushes to get people back, the PM should use the criteria in that discussion.
- **Principle**: the local team having "watched" does not mean they "can do it". The evidence of a handover is that they have handled it on their own.
