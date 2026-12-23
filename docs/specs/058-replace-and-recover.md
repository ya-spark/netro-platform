# 058. Replace and recover

Any plugin can be replaced safely, and NetroBots can always be brought back.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [057 Core services](057-core-services.md)

## What it does

- Replaces a plugin by starting the new one beside the old, moving the data, then switching.
- Lets running work finish first, and pauses what takes too long.
- Keeps the old plugin and its data until the owner deletes them.
- Goes back to the last plugin that worked when a required one fails.
- A recovery page, with its own recovery code, runs only the plugins that came with NetroBots.

## Done when

- [ ] For every type that holds data, a test replaces the plugin and goes back, and nothing is lost.
- [ ] A failure at each step before the switch leaves the old plugin working.
- [ ] Data that cannot move is listed before the owner agrees.
- [ ] With every added plugin broken, including accounts, the owner can reach the recovery page and restore the originals.
- [ ] The recovery page can be opened only from the same computer.

## To decide

- How "only from the same computer" is checked when NetroBots runs in Docker.
- What happens to data saved by the new plugin when the owner goes back to the old one.
