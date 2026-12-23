# 018. Skills

Agents can learn how to do a job.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [006 Agents and templates](006-agents-and-templates.md), [007 Web app and chat](007-web-app-and-chat.md)

## What it does

- A skill is a set of written instructions.
- You can add, edit and remove skills, and choose which agents use each one.
- A skill is a folder with a `SKILL.md` file, in the open [Agent Skills](https://agentskills.io) format that OpenClaw also uses. It is kept in the user's [data folder](../PLAN.md#where-user-data-lives).
- A skill gives an agent no extra permissions. Netro can suggest one, but adding or changing a skill needs your click.
- To add one from the community, on the Skills screen:
  1. Choose a file, a ZIP or a link.
  2. See who wrote it, and read its full text and list of files. Hidden characters are shown, and anything it needs that NetroBot cannot provide is pointed out.
  3. Pick which agents get it. None is picked for you.
- Your copy stays as you read it. A newer version is added only after you see what changed.
- Scripts inside a skill never run in the MVP, because running commands is a later item, [022](022-files-and-commands.md). Text-only skills work in full.
- Netro can write a skill from what it learns, or when you ask, such as "Turn what we just did into a skill". It shows you the draft before anything uses it.
- People share a skill by putting its folder online, such as on GitHub. Good ones can join the starter skills in `netrobot` through a pull request.

## Done when

- [ ] An agent follows a text-only OpenClaw skill, added from a file, a ZIP and a link.
- [x] A ZIP cannot place files outside the skill's own folder, and a link cannot reach your home network.
- [x] A skill with a script can be added with a clear warning, and the script never runs.
- [x] You can read a whole skill before adding it.
- [ ] A skill that asks for something the agent may not do is still stopped by its permissions.
- [x] No skill written by an agent is used before a person accepts it.

## Decided while building

- Skills are kept with the rest of your data in NetroBot's database, not as folders. An agent gets the whole text of its skills.
- Not built yet: Netro drafting a skill for you. The first and fifth boxes wait for a test with a real AI model.

## Not in this item

A catalogue to search for skills is in [052](052-agent-marketplace.md), and scanning is in [051](051-plugin-and-agent-packages.md).
