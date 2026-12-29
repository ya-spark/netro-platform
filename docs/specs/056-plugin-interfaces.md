# 056. Plugin interfaces

Each type of plugin has one clear interface that anyone can build on.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [001 Project skeleton](001-project-skeleton.md)

## What it does

- The interfaces are in [packages/contracts](https://github.com/ya-spark/netrobot/tree/main/packages/contracts/src), and follow the [core design](../design/CORE.md).
- `packages/plugin-sdk` holds what a plugin author needs: the interfaces, helpers and a starter example.
- Each type has a test kit that any plugin of that type must pass. The kit's example runtime and example model give fixed replies, so all of `netrobot` can be tested without AI.
- The runtime test kit must pass on both [LangGraph](005-agent-runtime.md) and [Strands](062-strands-runtime.md) before the interface is fixed, so it suits more than one framework.
- They include the changes listed under [Agent frameworks](../design/CORE.md#agent-frameworks).
- A manifest format, with a check that explains what is wrong.

## Done when

- [ ] Every type has an interface, a test kit and a small example plugin that passes it.
- [ ] A test kit fails a plugin that skips a required call, or that passes data that cannot be sent between processes.
- [ ] A plugin can be written using only the SDK package.
- [ ] A check stops a change that would break an interface without a new major version. It starts at the first public release.
