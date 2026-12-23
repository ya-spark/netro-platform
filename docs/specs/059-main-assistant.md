# 059. Netro, the main assistant

Netro is the one assistant you chat with, and it can run NetroBot for you.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md), [011 Permissions and approvals](011-permissions-and-approvals.md), [013 Schedules](013-schedules.md), [016 Telegram](016-telegram.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- It offers the [starter agents](065-starter-and-community-agents.md) when one fits what you ask for.
- Setup creates Netro, and chat opens on it. You can rename it. Your other agents are beside it, and you can still talk to them directly.
- It says hello after setup, and asks what you would like help with first.
- When an agent finishes scheduled work, Netro tells you in the same chat what was done and what needs you.
- You can ask it things such as "Create an agent for job applications", "Add the Telegram plugin", "Stop the inbox agent sending emails" or "What did my agents do today?" It should feel like the [draft experience](../EXPERIENCE.md).
- It manages agents, plugins, schedules and permissions. Anything it can do can also be done on a screen.
- It passes a simple task to the right agent, and brings back the result. If no agent fits, it offers to create one.
- An agent it passes work to keeps its own permissions, and cannot pass the work on again.
- At first it can only manage NetroBot, and has no access to email or other accounts. That keeps the agent that reads outside messages apart from the one that can change settings.

## What it can do alone

| Without asking | Asks first, and you can choose Allow always | Always needs your click |
| --- | --- | --- |
| Look things up | Create or change an agent, with no extra access | Add, replace or delete a plugin |
| Pass on a task | Create or change a schedule | Give an agent more access or permission, such as a gateway |
| Pause or stop work | | Delete anything else |
| Take away a permission | | Change sign-ins, keys or settings |
| | | Add or change a skill |
| | | Resume after Pause everything |

A click is a button in the web app, pressed by the signed-in owner, that shows exactly what will change. Creating an agent that needs a gateway shows both on one card, for one click. Typing "yes" in chat does not count, and no rule can replace it. The [core](../design/CORE.md#changes-to-netrobot-itself) enforces this, so a harmful email or web page cannot change your settings through the assistant.

## How it differs from the platform's agents

| Agent | Job | Where |
| --- | --- | --- |
| Netro | Talks with you, manages NetroBot, and passes on one simple task at a time | MVP |
| Orchestrator | Plans one project's work and hands it out among its members | Platform, [036](036-ways-of-working.md) |
| Supervisor | Watches health, spending and loops, and does no work itself | Platform, [039](039-supervisor-and-health-scores.md) |

On the platform, you can ask Netro to start a project. The project's own orchestrator then runs it.

## Done when

- [ ] Each of the four example requests above works from chat, and so does "Stop everything".
- [ ] A change that needs a click does not happen without one, even if a rule, a plugin or the assistant says it was agreed.
- [ ] Deleting a rule that says deny or ask needs a click, because it would allow more.
- [ ] If the change is different from what was shown, the click does not count.
- [ ] A test email that tells an agent to add a plugin or loosen a permission changes nothing.
- [ ] A task it passes on cannot do anything the receiving agent could not do itself.
- [ ] The activity log shows which changes it made, and who confirmed them.
- [ ] If it is deleted, NetroBot still works from its screens, and it can be created again.

## Decided while building
- Netro's tools are a plugin that comes with NetroBot. The core lets only Netro ask for changes.
- Stricter than the table above: creating or changing an agent or schedule also needs a click, with no Allow always.
- New agents made by Netro use the same AI model as Netro.
- Not built: adding or changing a skill and changing plugin settings from chat. Netro says to use the screen.
- Not yet tried with a real AI model, so the example requests are only tested at the tool level.
