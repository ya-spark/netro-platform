# 023. Platform skeleton

A platform that starts the core and adds its own plugins around it.

- **Step:** 3. Platform base
- **Repo:** `netro-platform`
- **Needs:** [015 Safe updates](015-safe-updates.md)

## What it does

- `netrobot`, which holds the core, and `netroflow`, kept for our own runtime later, are git submodules in folders of the same name. Each is pinned to an exact version.
- The platform's server starts the core, and the plugin loader adds the platform's plugins.
- The platform's web app shows the core's screens plus its own.

## Done when

- [ ] One command starts the platform with the core inside it.
- [ ] The platform's plugin of a type that allows only one, such as safety, replaces the core's and keeps its data.
- [ ] A check fails if the core refers to the platform.
- [ ] Moving to a newer core version is one small pull request, and all tests run on it.

## To decide

- How the platform's plugins reuse the code of the ones they replace, since plugins never import each other.
- Which runtime the platform's orchestration builds on: LangGraph, Strands or NetroFlow.
