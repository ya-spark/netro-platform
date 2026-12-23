# 007. Web app and chat

One place to talk to agents and manage them.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [006 Agents and templates](006-agents-and-templates.md)

## What it does

- Chat shows a card for each agent, and opens on Netro, the main assistant, once [059](059-main-assistant.md) is built. The card of the agent that is speaking lights up.
- Chat shows each step an agent takes and the tools it calls.
- Screens for chat, agents, tools, memory, permissions and approvals, activity, and settings.
- The Activity screen is the history of what Netro, each agent and each plugin did, newest first and in plain words:
  - Each entry shows the time, who did it, the result, and the rule or person that allowed or refused it.
  - Filter by agent, plugin, date and result, or search the text.
  - Open an entry for its details, and for the chat or job it came from.
  - What agents are doing right now is a separate view, [020 Live activity](020-live-activity.md).

## Done when

- [ ] Every feature can be used from the web app.
- [ ] After an agent does something, Activity shows it in words that need no technical knowledge.
- [ ] Filters find everything one agent did on one day, and everything that failed.
- [ ] It works in a phone's browser and with a keyboard only.
