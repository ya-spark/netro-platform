# 023. Platform skeleton

A platform that starts the core and adds its own modules around it.

- **Step:** 3. Platform base
- **Repo:** `netrobots-platform`
- **Needs:** [015 Safe updates](015-safe-updates.md)

## What it does

- The core, `netrobot`, is a git submodule in `core/`, pinned to an exact version.
- The platform's server starts the core, and the module loader adds the platform's modules.
- The platform's web app shows the core's screens plus its own.

## Done when

- [ ] One command starts the platform with the core inside it.
- [ ] A check fails if the core refers to the platform.
- [ ] Moving to a newer core version is one small pull request, and all tests run on it.
