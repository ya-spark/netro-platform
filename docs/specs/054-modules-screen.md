# 054. Modules screen

You add, replace and delete any module in the web app.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md), [009 Memory](009-memory.md), [013 Schedules](013-schedules.md), [055 Module loader](055-module-loader.md)

## What it does

- One screen lists every module by kind: accounts, agents, runtime, AI providers, memory, gateways and tools, channels, automation and safety.
- Add a module from a file or a link. Before it is installed, the screen shows its author, what it can access and which NetroBots versions it works with.
- Delete any module after confirming. If NetroBots or an agent needs it, a replacement must be added and working first.
- Replacing the accounts or safety module shows a stronger warning and asks for the owner's password, because they protect everything else.
- When a module is replaced, its data moves to the new one. If some of it cannot move, the screen says what before anything changes.
- One click goes back to the module used before.
- Only the owner can add, replace or delete modules. Agents cannot. Every change is logged.

## Done when

- [ ] A module of every kind can be added, replaced and deleted without editing a file or using the command line.
- [ ] A required module cannot be deleted until its replacement has started and passed its checks.
- [ ] Going back to the earlier module brings back its data.
- [ ] A damaged module, or one for another NetroBots version, is refused with a clear message.
- [ ] Deleting a module asks separately whether to delete its data and saved sign-ins.
- [ ] An update that would break an installed module gives a warning first.

## Not in this item

Scanning packages, sharing skills, templates and agents, and the marketplace are in [051](051-plugin-and-agent-packages.md) and [052](052-website-and-agent-marketplace.md).
