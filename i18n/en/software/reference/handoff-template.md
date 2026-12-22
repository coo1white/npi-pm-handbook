---
source: software/reference/handoff-template.md
source_sha: 22434ef84f7b
description: "Handoff note template for a line of work that changes hands: a 5-line version, a full version, a completed example, and how to accept a handoff."
---

# Handoff note template

When a line of work changes hands before it is finished, leave a note like this. It is not about "what was done". It answers **what the next person will ask in the first hour**.

| Situation | Which version, who writes it | Watch out for |
|---|---|---|
| The agent's session is nearly full, or could break off at any time | [The 5-line short version](#minimal). The agent doing the work updates it after every step | If nothing was left behind, have the next agent rebuild one from the branch and the records. Mark everything "not verified" at first, and let the owner read it before any work starts |
| Another agent or person takes over the line | [The full version](#template). Whoever did the work writes it before stopping | [Accept it](#accept) first, then switch. The old agent stops and its [permissions](../how-to/agent-permissions.md) are taken back before the new one starts. Do not let both change things at the same time |
| The round is over and the line is not merged | The full version. The agent on this line writes it, and the owner decides who picks it up next round | If nobody will continue it, just close it |

Put it in this line's PR (pull request) or Issue, and keep only the latest version. Do not put it in a chat, where the next person cannot see it.

## Short version: 5 lines { #minimal }

Send this to the agent doing the work. The best time is at the start, together with the [task card](task-card-template.md#template). If you wait until the session is nearly full, it may be too late:

```text
After every step, and when the session is nearly full, do these two things in order:
First commit your changes to your own branch and push. If it is not finished, write "half done" in the commit message.
Then update these 5 lines in the PR or Issue. If there is nothing, write "none". Do not write keys or passwords:
1. Still to do: <completion criteria not met yet, review comments not fixed yet>
2. Code: <branch>, <ID of the last commit>, pushed to the remote: <yes / no>
3. Tried and did not work: <what you did> → <what you saw>
4. Next step: <which file to change, which command to run> → <what you should see>
5. Not sure, waiting for a person: <what>, ask <who>
```

The goal, what not to touch, and when to stop and ask are all on the task card, so they are not copied here. Whoever takes over reads the task card first, then these 5 lines, and runs the checks once. Only when the result matches do they start.

## Full version { #template }

```markdown
# Handoff: <line number + card title>
Written: <date, time>    By: <person or agent>    Owner (a person): ____    Next: ____

1. Goal, and what is left: <the goal in one sentence>. Task card: <link>.
   Still to do: <which completion criteria; if the PR was sent back, which comments are not fixed>
   Why it stopped: <…>    Waiting for: <who, what, since which day; what to do first until then>
2. Where the code is: branch ____; PR <link / not opened>; last commit <ID + message>;
   pushed to the remote: <yes / no>; not committed: <nothing / which files, in which folder, on which machine>
3. Run this first: <one command> → you should see: <…>
4. Why it was done this way: chose <A>, not <B>, because <…> (who decided, link to the decision log)
5. Tried and did not work: <what was done> → <what was seen> → <why>
6. First action of the next step: <which file to change, which command to run> → you should see: <…>
   What to know or get before you start: <names, values, permissions, whose approval>
7. Verified: <fact> (<how it was verified, when>)
8. Not verified, only a guess: <…> → <how to verify it, or who can decide>
9. When to stop: as on the task card, plus <things not on the card that you learned this time>; stop and ask <who>
10. Do not touch: <the three things that most easily go wrong, even if they are on the card>

If there is nothing, write "none". Do not delete a line. No keys, tokens, passwords or certificates: only say where they are and who can give access.
```

- **Commit and push what is not committed**, even if it is half done. What exists on one machine only is gone when the machine changes.
- **Item 3 is there to compare.** If what you see is not what is written, somebody changed something in between. Find out first. Once it matches, update to the latest main branch and run it again: new definitions may be written only on the main branch. If you cannot update, ask the owner.
- **Item 5 is the easiest to leave out, and the most valuable.** Without it, the next person walks down the same dead ends again.
- **Do not mix guesses with verified facts.** If you are not sure, it goes into item 8. Copy times and commit IDs from the command output. Do not write them from memory.
- **Explain numbering of your own.** Only the person who wrote "done up to step 3" knows what step 3 is.

## A completed example (Kestrel, fictional) { #example }

In week 5, the signing pipeline L6 moved to another agent. At the time, only this was written. It is a bad example:

> L6 is done up to step 3. The signing script works. Just carry on with the rest. All the code is on the branch.

Every sentence is true, but the agent that took over spent half a day working it out again (see [the trial step of the tutorial](../tutorial/05-alpha-beta.md)). It did not know why the signing is not done on a developer's computer, what step 4 is and whose approval it needs first, or that someone had already hit the problem with the checksum. It should have looked like this:

??? example "How this handoff should have been written (the full version, filled in)"
    ```markdown
    # Handoff: L6 installer signing and auto-update pipeline
    Written: week 5 Thursday 17:00    By: L6's agent
    Owner (a person): Developer B    Next: a new agent

    1. Goal, and what is left: installers for all three systems are signed, and update
       automatically once installed. Task card: L6.
       Five steps: ① unsigned build ② write auto-update ③ sign with a test certificate
       ④ sign with the real certificate ⑤ test auto-update with the really signed package.
       Windows and Linux have done the first three; macOS has only done ① and ②
       Still to do: signature with the real certificate is valid (④); auto-update tested (⑤)
       Why it stopped: the session is nearly full    Waiting for: the PM to approve the paid
       build machine for signing macOS, since week 5 Wednesday; until then, do Windows and Linux
    2. Where the code is: branch line-6-signing; PR not opened;
       last commit 4e1c9a2 "Signing script works with the test certificate";
       pushed to the remote: yes; not committed: nothing
    3. Run this first: ./build/sign.sh --cert test → you should see: Windows and Linux
       "signed (test certificate)", macOS "skipped: no build machine that can sign"
    4. Why it was done this way: we sign in the CI release environment, not on a developer's
       computer, because the real certificate never leaves the release environment and the agent
       cannot reach it (decided by Developer B, week 5 Tuesday, decision log)
    5. Tried and did not work: calculate the checksum in the update manifest first, then sign
       → the update reports "checksum does not match" → signing changes the file.
       So sign first, then calculate the checksum
    6. First action of the next step: do ④. In build/release.conf, change the certificate name
       from test to release, push, and ask Developer B to approve the signing job in CI
       → you should see: two lines "signing succeeded" for Windows and Linux
       What to know or get before you start: the real certificate is already in the CI release
       environment, and its name is release; every run needs Developer B's approval
    7. Verified: unsigned builds for all three systems pass (CI, Thursday 14:20);
       Windows and Linux packages signed with the test certificate install on a clean
       virtual machine (Thursday 15:00)
    8. Not verified, only a guess: auto-update also works with the real certificate
       → tested in ⑤; macOS signing works like the other two → needs the build machine
    9. When to stop: as on the task card, plus: the format of the update manifest has to change;
       ④ has not passed by the end of Friday (it must be done before week 6). Ask Developer B
    10. Do not touch: the CI configuration (Developer B changes it); the real certificate (do not
        look for it, print it, or ask anyone to send it); the paid build machine (do not order it)
    ```

## How to accept a handoff { #accept }

Only the full version needs this. Find an agent that **has never seen this line**, open a new session, and give it only the handoff note, without the code or the chat history:

```text
Read only the handoff note below. Do not open the code, do not go online, and do not fill in anything that is missing. Answer in your own words:
1. What is this line supposed to achieve, and what is still not done?
2. What is your first action? What should you see when it is done?
3. What are three things you must not do?
4. What was verified, and what is a guess?
5. What information is missing for the first action? If the note does not say, answer "not written". Do not guess.

<full text of the handoff note>
```

The person or agent who did the work checks the answers. If they are gone, the owner does it. It passes only when the first action and the three things it must not do are all correct, and question 5 shows no gap that would stop the work.

**If the answers are wrong, send it back to be rewritten. Change the note. Do not just explain it by word of mouth**, or the next person still will not know. It is the same when a person takes over: ask them to explain it to you. Do not ask "is it clear?"

Only AI agents have filled in this template, twice, in practice repositories (2026-12-22), and the gaps they found are fixed. No person has tried it, and the short version has not been tried in a session that was really about to run out.

On the hardware line, the counterpart is leaving the site and handing over: the "exit criteria" in [Overseas site delivery and on-site support](../../hardware/how-to/overseas-site-delivery.md). It counts as handed over only when the other side has done it once on their own. See the case [The on-site team left, and the line stopped](../../hardware/cases/handover-after-site-exit.md).
