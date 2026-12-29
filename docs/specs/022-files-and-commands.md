# 022. Files and commands

Agents can work with real files and commands on the user's computer.

- **Step:** 2. After the MVP, in netrobot
- **Repo:** `netro-runtime`, as Netro Code needs it too. It is R10 in [that queue](https://github.com/ya-spark/netro-runtime/blob/main/QUEUE.md)
- **Needs:** [011 Permissions and approvals](011-permissions-and-approvals.md), and the runtime in its own repo

## What it does

- The user picks which folders an agent can use.
- An agent asks before running a command, unless a rule allows that exact command.
- A command that is allowed runs as the user, so it can reach more than the folder. [Sandboxes](043-sandboxes.md) change that later.

The [runtime's notes](https://github.com/ya-spark/netro-runtime/blob/main/docs/FOLDERS.md) say how it works.

## Done when

- [x] An agent cannot read or change files outside its folders.
- [x] A refused command does not run in another form.
