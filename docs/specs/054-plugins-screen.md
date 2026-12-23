# 054. Plugins screen

You add, replace and delete any plugin in the web app.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md), [009 Memory](009-memory.md), [013 Schedules](013-schedules.md), [058 Replace and recover](058-replace-and-recover.md)

## What it does

- One screen lists every plugin by type: accounts, agents, runtime, AI providers, memory, gateways and tools, channels, automation and safety.
- Add a plugin from a file or a link. For an MCP server that has no NetroBot package, give its address or the command that starts it. NetroBot makes the package details, and the screen says that its author and access are not known.
- A plugin you add is saved in `plugins/<type>/<name>/` in your [data folder](../PLAN.md#where-user-data-lives), and updates never remove it. Which plugins are on, and their settings, are in the database.
- Before it is installed, the screen shows its author, its tools, what it can access and which NetroBot versions it works with. It also says that adding a plugin is like installing any program.
- An update that asks for more access waits until the owner agrees.
- Delete any plugin after confirming. If NetroBot or an agent needs it, a replacement must be added and working first.
- Replacing the accounts or safety plugin shows a stronger warning and asks for the owner's password, because they protect everything else.
- When a plugin is replaced, its data moves to the new one. If some of it cannot move, the screen says what before anything changes.
- One click goes back to the plugin used before.
- Deleting a plugin you added removes it from the data folder. Deleting a plugin that comes with NetroBot switches it off and hides it. It stays in the list of plugins you can add, so you can bring it back.
- Only the owner can add, replace or delete plugins. The main assistant can prepare a change, but the owner must confirm it with a click. Every change is logged.

## Done when

- [ ] A plugin of every type can be added, replaced and deleted without editing a file or using the command line.
- [ ] A required plugin cannot be deleted until its replacement has started and passed its checks.
- [ ] Going back to the earlier plugin brings back its data.
- [ ] An ordinary MCP server can be added by address and by command, and its tools ask before acting until a rule covers them.
- [ ] A damaged plugin, or one for another NetroBot version, is refused with a clear message.
- [ ] A deleted plugin that came with NetroBot can be added again without a download.
- [ ] Deleting a plugin asks separately whether to delete its data and saved sign-ins.

## Not in this item

Scanning packages, sharing agents together with plugins, and the marketplace are in [051](051-plugin-and-agent-packages.md) and [052](052-agent-marketplace.md).

## Decided while building
- Plugins are added from a ZIP or link into the data folder's plugins folder. Nothing in it runs before the owner adds it.
- Replacing the sign-in or permissions plugin, or going back on one, asks for the password.
- A model provider that an agent uses cannot be deleted until the agent uses another.
- Deleting asks separately whether to delete the plugin's data and saved keys.
- Not built yet: showing the versions of an installed plugin and updating one in place (delete and add again).

