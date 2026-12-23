# 043. Sandboxes

Commands and browsers cannot harm the computer or other workspaces.

- **Step:** 7. Doing more
- **Repo:** `netrobots-platform`
- **Needs:** [022 Files and commands](022-files-and-commands.md), [025 Users and workspaces](025-users-and-workspaces.md)

## What it does

- Each workspace has its own sandbox.
- The core starts every separate plugin process through one place, so the platform can put it in a sandbox.
- It is always used when hosted, and optional on a user's own computer.

## Done when

- [ ] Tests from inside one sandbox cannot reach another workspace, the server's files or its keys.
- [ ] Time, memory and disk limits stop a runaway command.

## To decide

- Which sandbox technology to use.
