# 018. Skills

Agents can learn how to do a job.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [006 Agents and templates](006-agents-and-templates.md)

## What it does

- A skill is a set of written instructions.
- You can add, edit and remove skills, and choose which agents use each one.
- A skill is a plain text file in the user's [data folder](../PLAN.md#where-user-data-lives), so people can share it without coding.
- A skill gives an agent no extra permissions.
- NetroBots can write a skill from what it learns, and shows it before using it.

## Done when

- [ ] An agent follows a skill that was added from a shared file.
- [ ] You can read a whole skill before adding it.
- [ ] A skill that asks for something the agent may not do is still stopped by its permissions.
- [ ] No skill written by an agent is used before a person accepts it.
