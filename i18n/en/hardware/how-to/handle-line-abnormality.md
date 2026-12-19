---
source: hardware/how-to/handle-line-abnormality.md
source_sha: ac3cd2e26a91
---

# Handle an abnormality on the line

Yield on the line suddenly drops, the equipment stops again and again, or the customer complains about defects.

**Result**: stop the damage in the shortest time, find the cause, make sure the problem does not happen again, and keep the customer informed.

## Steps: stop the damage first, then find the cause, then prevent it from coming back

```mermaid
flowchart TD
  A[Abnormality found] --> B{Affects product quality?}
  B -- Yes --> C[Stop the line or quarantine<br>suspect parts]
  B -- No --> D[Record it, keep producing<br>and watch]
  C --> E[Tell the customer and the team<br>within 30 minutes]
  E --> F[Collect data<br>4M1E change points]
  D --> F
  F --> G[Temporary action<br>restart production]
  G --> H[Root-cause analysis<br>FACA]
  H --> I[Permanent action<br>verify · standardize]
  I --> J[Close in MIL]
```

1. **Decide whether to stop the line**: if bad parts could get out, stop or quarantine first. Agree the line-stop criteria with the customer in advance (for example, 3 parts in a row with the same defect, or a defect rate above 2% in one hour).
2. **Notify within 30 minutes**: the customer's line owner + your internal team. State clearly: what you see, how far the impact reaches, what you have already done, and when the next update will come.
3. **Find the change points** (4M1E): what changed before and after the abnormality?
    - Man (people): shift change, new operators
    - Machine: repair, part replacement, parameter changes, program updates
    - Material: new batch, new supplier
    - Method: SOP (standard operating procedure) change, process parameter adjustment
    - Environment: temperature and humidity, air pressure, voltage
    - (Measurement: calibration of inspection equipment, change in judgment criteria)
4. **Use a temporary action to restart production**: for example, roll back parameters, switch back to the old material batch, or add 100% inspection.
5. **Root-cause analysis and permanent action**: put it in the MIL (Master Issue List) and use the method in [Write a FACA report](../../core/how-to/write-faca.md).
6. **Standardize**: update routine check sheets and SOPs and add mistake-proofing, so the same kind of problem does not happen again.

!!! warning "Two red lines"
    - **Do not hide it**: the customer will find out sooner or later. If you tell them yourself, it is "handling an abnormality". If they discover it, it is "a trust problem".
    - **Do not draw conclusions without data**: with pressure on site, it is easy to guess. Say first: "Right now we suspect X, and we are checking it."

## Check yourself

1. What does 4M1E stand for? Why do you look for change points first when handling an abnormality?
2. When you notify the customer of an abnormality, what four things must you state clearly?
3. Why should the line-stop criteria be agreed with the customer in advance?
