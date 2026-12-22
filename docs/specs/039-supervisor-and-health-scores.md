# 039. Supervisor and health scores

Problems are noticed early.

- **Step:** 6. Teams and projects
- **Repo:** `netrobots-platform`
- **Needs:** [034 Usage and spending limits](034-usage-and-spending-limits.md), [036 Ways of working](036-ways-of-working.md)

## What it does

- A supervisor agent watches health, spending and loops, including the orchestrator's.
- Each agent's card shows a health score and the reasons behind it.
- The supervisor warns the partner. It pauses an agent only for a loop or a passed spending limit.
- Asking for help does not lower the score.

## Done when

- [ ] A test agent stuck in a loop is paused, and its partner is told.
- [ ] The supervisor cannot do or hand out project work.

## To decide

- How the score is calculated.
