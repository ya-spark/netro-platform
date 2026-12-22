# 025. Users and workspaces

Several people use one installation, each inside their own walls.

- **Step:** 3. Platform base
- **Repo:** `netrobots-platform`
- **Needs:** [023 Platform skeleton](023-platform-skeleton.md), [024 PostgreSQL](024-postgresql.md)

## What it does

- The admin creates and removes users.
- Every user gets a workspace, and can create more.
- Each agent, gateway, memory, chat, file and key belongs to exactly one workspace.
- Each workspace has its own encryption key.
- A switcher moves between workspaces.

## Done when

- [ ] Tests that ask for another workspace's records get nothing back, for every record type.
- [ ] Nothing is shared between two workspaces of the same user.
