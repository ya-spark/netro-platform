# 055. Plugin loader

The core starts, connects and stops every plugin.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [056 Plugin interfaces](056-plugin-interfaces.md)

## What it does

- Reads a plugin's manifest and checks it before running any of its code.
- Starts plugins in the order they need each other.
- Runs the plugins that come with NetroBots in the main process, and each added plugin in its own. Tool plugins are MCP servers, which always run separately.
- Gives a plugin the active plugin of another type when it asks, if its permissions allow it.
- Puts a time limit on every call, restarts a crashed plugin, and turns off one that keeps failing.
- Follows the [core design](../design/CORE.md).

## Done when

- [ ] The same plugin passes its test kit in the main process and in its own.
- [ ] No plugin that comes with NetroBots uses anything an added plugin could not.
- [ ] A plugin that crashes, hangs or fails to start does not stop NetroBots or any other plugin.
- [ ] Two plugins that each need the other to start first are refused with a clear message.
