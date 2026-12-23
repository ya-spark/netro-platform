# 007. Web app and chat

One place to talk to agents and manage them.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [006 Agents and templates](006-agents-and-templates.md)

## What it does

- Chat opens on Netro, the main assistant, once [059](059-main-assistant.md) is built.
- You can attach files to a message. They are kept in the user's [data folder](../PLAN.md#where-user-data-lives), and shown only after sign-in.
- Agents can read PDFs and images you attach, such as a resume or a bill. If the chosen model cannot read one, NetroBot says so.
- The server hands out the web app and the API from one address. Fonts and icons come with the app, so nothing loads from other websites.
- Light and dark mode, following the computer's setting. A simple logo to begin with, which can change later.
- English only at first. All wording is kept in one place, so it can be translated later.
- Browser notifications for approvals that are waiting and scheduled work that is done, while NetroBot is open in the browser. They are off until you turn them on, and show no private details. [Telegram](016-telegram.md) covers the rest.
- Chats stay until you delete them. A setting can clear those older than an age you choose. It is off at first. Deleting a chat does not delete memories, which have their own screen.
- Chat shows each step an agent takes and the tools it calls.
- The left pane is the way to every screen, laid out as in the [draft experience](../EXPERIENCE.md#finding-your-way-around):
  - Top: New chat, Netro, then each agent. Clicking one opens its chat, with past chats inside. Each has its avatar, and the one that is speaking lights up.
  - Middle: Approvals with a count of what is waiting, Activity, Schedules, Memory and Skills.
  - Bottom: Permissions, Plugins and Settings. Gmail, Telegram, AI providers and gateways are all under Plugins, which starts with their settings and sign-ins. [054](054-plugins-screen.md) adds the rest.
  - **Pause everything** is always visible, and pauses all agents with one click. Saying "Stop everything" to Netro does the same.
  - Each entry appears once its item is built. On a phone, the pane folds into a menu button.
- The Activity screen is the history of what Netro, each agent and each plugin did, newest first and in plain words:
  - Each entry shows the time, who did it, the result, and the rule or person that allowed or refused it.
  - Filter by agent, plugin, date and result, or search the text.
  - Open an entry for its steps and the tools used, and for the chat or job it came from.
  - What agents are doing right now is a separate view, [020 Live activity](020-live-activity.md).

## Done when

- [x] Pause everything holds running jobs before their next action and prevents new work, until you press Resume.
- [ ] Every feature can be used from the web app.
- [ ] An agent answers a question about an attached PDF and about an attached photo of a bill.
- [x] After an agent does something, Activity shows it in words that need no technical knowledge.
- [ ] Filters find everything one agent did on one day, and everything that failed.
- [x] Every screen can be read in light and dark mode.
- [ ] It works in a phone's browser and with a keyboard only.

## Decided while building

- Built and merged ([netrobot PR 7](https://github.com/ya-spark/netrobot/pull/7)): chat, approvals, activity, plugin keys and settings, agent editing and Pause everything.
- Until [008](008-sign-in-and-setup.md) there is no sign-in. The app answers only a browser on the same computer.
- Still to do: filtering Activity by plugin, opening an entry to see its job, and checking attached PDFs and photos with a real model.
- Models on Ollama read pictures but not PDFs, and say so.
