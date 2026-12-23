# 058. Replace and recover

Any plugin can be replaced safely, and NetroBot can always be brought back.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [057 Core services](057-core-services.md)

## What it does

- Replaces a plugin by starting the new one beside the old, moving the data, then switching.
- Lets running work finish first, and pauses what takes too long.
- Keeps the old plugin and its data until the owner deletes them.
- Goes back to the last plugin that worked when a required one fails.
- A recovery page, with its own recovery code, runs only the plugins that came with NetroBot.

## Done when

- [ ] For every type that holds data, a test replaces the plugin and goes back, and nothing is lost.
- [ ] A failure at each step before the switch leaves the old plugin working.
- [ ] Data that cannot move is listed before the owner agrees.
- [ ] With every added plugin broken, including accounts, the owner can reach the recovery page and restore the originals.
- [ ] The recovery page can be opened only from the same computer.

## Decided while building

- **Only from the same computer:** the request must come from the computer itself, under its own address. In Docker it does not, so there the owner uses the command `restore-originals` inside the container.
- **Going back:** the earlier plugin gets its data as it was. What was saved since stays with the newer one, and going forward again finds it. Both are kept until deleted.
- **What never goes back by itself:** the safety and accounts plugins, because older rules or passwords may be weaker. The owner can still go back with one click or the recovery page.
- **The recovery code** is made with the command `recovery-code`. Setup will show one once, when it is built in [008](008-sign-in-and-setup.md).
- **What is left:** the screens for replacing plugins are part of [054](054-plugins-screen.md).
