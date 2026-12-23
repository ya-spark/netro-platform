# 065. Starter and community agents

You start with useful agents, and can add ones that other people made.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [011 Permissions and approvals](011-permissions-and-approvals.md), [012 Gmail](012-gmail.md), [013 Schedules](013-schedules.md), [017 Web search](017-web-search.md), [018 Skills](018-skills.md)

## Starter agents

Three templates come with NetroBot:

| Agent | What it does | Uses |
| --- | --- | --- |
| Inbox | Sorts your email and drafts replies | Gmail |
| Job search | Finds jobs that fit you, and helps with your resume and applications. You send them yourself | Web search, a schedule |
| Daily briefing | Tells you each morning what needs you: email, waiting approvals, and what your agents did | Gmail, a schedule |

You can change them, or make your own from nothing. A tool that is not connected yet is left out, not an error.

## Community agents

- An agent package is a folder of plain text: its name, avatar, role, instructions, suggested model and schedule, and the tools and skills it needs. It holds no code.
- Adding one works like adding a [skill](018-skills.md): choose a file, a ZIP or a link, read everything in it, then click to add it.
- It arrives with no permissions. NetroBot lists the tools it asks for, and you choose which to give. Its schedule is off until you turn it on.
- Your copy stays as you read it. A newer version is added only after you see what changed.
- You can save your own agent as a package to share. Passwords, memories, chats and permissions are never in it, and you see the whole package before it is saved.
- Community agents are kept in `community/agents/` in `netrobot`, where people add theirs by pull request. The [GitHub Pages site](067-github-pages-site.md) lists them.
- The first one is **Study tracker**, which plans your study, reminds you, and keeps track of what you have covered.

## Done when

- [ ] Each starter agent does its job from start to finish on a test account.
- [ ] Study tracker can be added from its link on the list, and used.
- [x] A package cannot give itself a permission, a schedule or a tool.
- [x] A ZIP cannot place files outside the agent's own folder, and a link cannot reach your home network.
- [x] An agent saved as a package and added again works the same, and a planted key and memory are not in it.

## Not in this item

Packages with code, and scanning, are in [051](051-plugin-and-agent-packages.md). Searching for agents inside NetroBot is in [052](052-agent-marketplace.md).

## Decided while building

- An agent package is `AGENT.md` (name, role, tools and schedule at the top, instructions below) with skills in `skills/<name>/`.
- A suggested model is not followed: an added agent uses the model your other agents use.
- The other boxes wait for a real account and AI model. The GitHub Pages list comes with 067.

