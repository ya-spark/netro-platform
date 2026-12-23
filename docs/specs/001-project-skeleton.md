# 001. Project skeleton

A repository that builds, tests and starts.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** nothing

## What it does

- One TypeScript repository with the server, web app and command-line tool.
- Plugins call each other only through shared interfaces.
- Checks run on every pull request: build, types, lint and tests.
- The folders follow the structure in the [plan](../PLAN.md).

## Done when

- [ ] One command starts an empty server and web page on a clean computer.
- [ ] A plugin that imports another plugin's internals fails the checks.
