# 061. Basic open runtime

`netrobot` can run agents without NetroFlow.

- **Step:** Later, if people ask for it
- **Repo:** `netrobot`
- **Needs:** [056 Plugin interfaces](056-plugin-interfaces.md), [060 NetroFlow package and licence](060-netroflow-package.md)

## What it does

- A simple runtime under MIT, grown from the example runtime in the test kit.
- It covers what the runtime interface requires, and leaves out optional features.
- NetroFlow stays the one installed by default. The owner can switch on the Plugins screen.
- It is written from the open interface alone. No NetroFlow code or design is used.

## Done when

- [ ] A clean copy of `netrobot` with no NetroFlow can chat, use a tool and ask for approval.
- [ ] It passes the runtime test kit.
- [ ] Chats survive switching between it and NetroFlow, in both directions.
