# 034. Usage and spending limits

Costs never surprise the user.

- **Step:** 6. Teams and projects
- **Repo:** `netro-platform`
- **Needs:** [004 AI model](004-ai-model.md), [033 Projects and task board](033-projects-and-task-board.md)

## What it does

- Usage is tracked by job, agent, project and workspace.
- Limits apply at each of those levels, with a daily limit for projects.
- A job pauses and asks before going over.
- A second AI key can be given to one agent for separate billing.
- It builds on the monthly cap and cost for each agent in [064](064-ai-costs-and-monthly-cap.md).

## Done when

- [ ] A test job stops at its limit.
- [ ] Tracked costs match the provider's own figures closely.
