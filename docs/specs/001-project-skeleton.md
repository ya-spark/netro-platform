# 001. Project skeleton

A repository that builds, tests and starts.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** nothing

## What it does

- One TypeScript repository with the server, web app and command-line tool.
- Plugins call each other only through shared interfaces.
- A `LICENSE` file with the MIT licence and "Copyright (c) 2026 Yaseen M", and the same licence named in each package.
- The name is NetroBot, singular, everywhere people see it. The saved skeleton still says "NetroBots" in places, so change it first.
- Checks run on every pull request: build, types, lint and tests.
- The folders follow the structure in the [plan](../PLAN.md).

## Done when

- [ ] One command starts an empty server and web page on a clean computer.
- [ ] A plugin that imports another plugin's internals fails the checks.
- [ ] GitHub shows the repository as MIT licensed.
