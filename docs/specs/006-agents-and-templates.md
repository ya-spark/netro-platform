# 006. Agents and templates

You can create an assistant for a role in under a minute.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [005 Agent runtime, on LangGraph](005-agent-runtime.md)

## What it does

- A template presets instructions, tools and model. Everything can be changed later.
- Each agent has a card with a name, avatar and role.
- Three templates are planned: Inbox, Job search and Daily briefing. They are finished in [065](065-starter-and-community-agents.md), once their tools exist.
- You can also make an agent from nothing.
- A first agent is created automatically. It becomes the main assistant in [059](059-main-assistant.md).

## Done when

- [x] You can create, edit and delete an agent.
- [x] Editing an agent does not change its template.

## Decided while building

- Built and merged ([netrobot PR 5](https://github.com/ya-spark/netrobot/pull/5)). The screen for agents comes with [007](007-web-app-and-chat.md).
- The first agent is called Netro. It is made once, so deleting it does not bring it back.
- Templates name no AI model and no gateway, because those differ for each user. Setup chooses them.
