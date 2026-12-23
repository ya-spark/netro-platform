# 054. Modules screen

You add, switch and delete modules in the web app.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [004 AI model](004-ai-model.md), [007 Web app and chat](007-web-app-and-chat.md), [009 Memory](009-memory.md), [010 Gateways](010-gateways.md)

## What it does

- One screen lists the installed modules in four kinds: memory, AI providers, channels and tools.
- Each kind has one fixed interface, so a module can be replaced without changing the rest.
- Add a module from a file or a link. Before it is installed, the screen shows its author, what it can access and which NetroBots versions it works with.
- Switch the memory module, and your memories move with it.
- Delete a module after confirming. If an agent still uses it, you pick a replacement first.
- Accounts, safety and the agent runtime are built in, and cannot be deleted.
- Only the owner can add, switch or delete modules. Agents cannot. Every change is logged.

## Done when

- [ ] A module of each kind can be added and deleted without editing a file or using the command line.
- [ ] A damaged module, or one for another NetroBots version, is refused with a clear message.
- [ ] A module that fails to start is turned off, and NetroBots still opens.
- [ ] The last working AI provider or memory module cannot be deleted.
- [ ] Deleting a module asks separately whether to delete its data and saved sign-ins.
- [ ] An update that would break an installed module gives a warning first.

## Not in this item

Scanning packages, sharing skills, templates and agents, and the marketplace are in [051](051-plugin-and-agent-packages.md) and [052](052-website-and-agent-marketplace.md).

## To decide

- Whether an added module runs separately from the rest of NetroBots. If it does not, it can reach everything NetroBots can, and the screen must say so before installing.
