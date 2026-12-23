# 054. Plugins screen

You add, replace and delete any plugin in the web app.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md), [009 Memory](009-memory.md), [013 Schedules](013-schedules.md), [058 Replace and recover](058-replace-and-recover.md)

## What it does

- One screen lists every plugin by type: accounts, agents, runtime, AI providers, memory, gateways and tools, channels, automation and safety.
- Add a plugin from a file or a link. For an MCP server that has no NetroBots package, give its address or the command that starts it. NetroBots makes the package details, and the screen says that its author and access are not known.
- A plugin you add is saved in `plugins/<type>/<name>/` in your [data folder](../PLAN.md#where-user-data-lives), and updates never remove it. Which plugins are on, and their settings, are in the database.
- Before it is installed, the screen shows its author, its tools, what it can access and which NetroBots versions it works with. It also says that adding a plugin is like installing any program.
- An update that asks for more access waits until the owner agrees.
- Delete any plugin after confirming. If NetroBots or an agent needs it, a replacement must be added and working first.
- Replacing the accounts or safety plugin shows a stronger warning and asks for the owner's password, because they protect everything else.
- When a plugin is replaced, its data moves to the new one. If some of it cannot move, the screen says what before anything changes.
- One click goes back to the plugin used before.
- Deleting a plugin you added removes it from the data folder. Deleting a plugin that comes with NetroBots switches it off and hides it. It stays in the list of plugins you can add, so you can bring it back.
- Only the owner can add, replace or delete plugins. The main assistant can prepare a change, but the owner must confirm it with a click. Every change is logged.

## Done when

- [ ] A plugin of every type can be added, replaced and deleted without editing a file or using the command line.
- [ ] A required plugin cannot be deleted until its replacement has started and passed its checks.
- [ ] Going back to the earlier plugin brings back its data.
- [ ] An ordinary MCP server can be added by address and by command, and its tools ask before acting until a rule covers them.
- [ ] A damaged plugin, or one for another NetroBots version, is refused with a clear message.
- [ ] A deleted plugin that came with NetroBots can be added again without a download.
- [ ] Deleting a plugin asks separately whether to delete its data and saved sign-ins.

## Not in this item

Scanning packages, sharing skills, templates and agents, and the marketplace are in [051](051-plugin-and-agent-packages.md) and [052](052-website-and-agent-marketplace.md).
