---
source: core/explanation/closed-loop.md
source_sha: 3d4f90a25376
description: Why project issues get found and discussed but never closed, the five steps an issue must go through to count as closed, and a three-question test.
---

# Why issues never seem to close

Job descriptions often ask for "a strong sense of closing the loop on a project". That sounds empty. But the most common failure on a project is exactly this: **an issue never gets closed**. It is found, it is discussed, someone says "I'll look into it", and then nothing more happens.

## What "closing the loop" means

An issue is closed only when it has gone through all five steps:

```mermaid
flowchart LR
  A[Find<br>record it] --> B[Analyze<br>find the root cause]
  B --> C[Act<br>put the action in place]
  C --> D[Verify<br>data shows it works]
  D --> E[Standardize<br>no longer depends on someone remembering]
```

Most issues that "will not close" are stuck at one of these points:

| Where it is stuck | What you see | Why |
|---|---|---|
| Not recorded | Mentioned in a meeting, never added to the MIL (Master Issue List) | People thought it was minor; it was only said out loud |
| No owner | "Mechanical and Controls will look at it together" | Shared ownership = nobody owns it |
| Only a temporary action | 100% inspection stops the bad parts, so people stop caring | No bad parts get out, so the pressure is gone |
| Not verified | "We already changed it" | Changed does not mean it works |
| Not standardized | This person left, and the issue came back | The action lived only in one person's head |

## Why the PM must watch this

- **Issues compound.** An issue that is not closed comes back in the next phase at a higher cost (in your own factory → at the site → as a customer complaint).
- **The customer looks at how many issues you close.** The customer does not expect you to have no issues. They expect your issues **to get closed**. A MIL trend chart that keeps going down convinces them more than any promise.
- **The PM (project manager) is the only person who sees the whole picture.** Each engineer focuses on their own part. Only the PM can see which issues have fallen through the gap between two departments.

## A simple test

Pick any "closed" issue and ask three questions:

1. What is the root cause? Where is the evidence?
2. What is the action? Is it still being done today?
3. If a new person took over tomorrow, would they know to do it this way?

Only if you can answer all three is the loop really closed.
