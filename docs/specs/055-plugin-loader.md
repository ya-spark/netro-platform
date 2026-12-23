# 055. Plugin loader

Every part of NetroBots is a plugin that can be added, replaced or deleted.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [001 Project skeleton](001-project-skeleton.md)

## What it does

- Accounts, agents, runtime, AI providers, memory, gateways and tools, channels, automation and safety are all plugins. The ones that come with NetroBots are loaded the same way as added ones.
- Each type of plugin has one fixed interface, with a set of tests that every plugin of that type must pass.
- Each plugin states its author, what it can access and which NetroBots versions it works with.
- Some types are required, because NetroBots cannot run without them: accounts, agents, runtime, AI providers, memory, gateways and safety. At least one working plugin of each must stay installed.
- Only a small base is fixed: the loader, the database, and the frame of the web app with the Plugins screen and a recovery page.
- If a plugin fails to start, the loader turns it off. If it was a required one, the loader goes back to the last one that worked.

## Done when

- [ ] No plugin that comes with NetroBots uses anything an added plugin could not.
- [ ] For each type, a small test plugin can take the place of the original, and NetroBots still starts.
- [ ] A required plugin that fails to start is replaced by the last working one, without the command line.
- [ ] With every added plugin broken, the owner can still sign in to the recovery page and restore the originals.

## To decide

- Whether an added plugin runs separately from the rest of NetroBots. If it does not, it can reach everything NetroBots can, and the Plugins screen must say so before installing.
- How the owner signs in to the recovery page when the accounts plugin is the broken one.
