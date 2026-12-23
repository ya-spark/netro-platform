# 051. Plugin and agent packages

Plugins, skills, templates and agents can be shared safely.

- **Step:** 8. Community and hosting
- **Repo:** `netro-platform`
- **Needs:** [018 Skills](018-skills.md), [023 Platform skeleton](023-platform-skeleton.md), [043 Sandboxes](043-sandboxes.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- Agents, skills and templates can be packaged together with the plugins they need, and state the same details.
- Every package is scanned before it is installed.
- Added plugins can run in a sandbox, so they cannot use anything they did not declare.
- With several users, only the admin can add, replace or delete plugins. Workspaces can add their own tools.

Adding and deleting plugins in the web app comes earlier, in 054, and adding agents made only of text in [065](065-starter-and-community-agents.md).

## Done when

- [ ] A package never contains passwords, chats or private memories.
- [ ] A package that fails the scan is refused.
- [ ] A package cannot use anything it did not declare.

## To decide

- Whether shared plugins also need a manual review.
