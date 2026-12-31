# Netro platform

Netro is a platform where people and AI agents work side by side. This repo, `netro-platform`, is private. It holds the planning for every Netro repo, and later the platform itself.

| Repo | What it is |
| --- | --- |
| [`netrobot`](https://github.com/ya-spark/netrobot) | Netro Assistant and Netro Agents |
| [`netro-code`](https://github.com/ya-spark/netro-code) | Netro Code, the coding assistant |
| [`netro-runtime`](https://github.com/ya-spark/netro-runtime) | The runtime, the part that runs agents, shared by the products above. `netrobot` uses built copies of its packages |
| [`netro-gateway`](https://github.com/ya-spark/netro-gateway) | Netro Gateway, which connects agents to services over MCP |
| [`netroflow`](https://github.com/ya-spark/netroflow) | Netroflow, an optional agent framework for later |
| [`netro-platform`](https://github.com/ya-spark/netro-platform) | This repo |

The other repos are git submodules, each in a folder of its own name. To get them as well, clone with `--recurse-submodules`.

- [Vision](docs/VISION.md): what Netro is, its parts and who it is for
- [Experience](docs/EXPERIENCE.md): what using the MVP should be like
- [Plan](docs/PLAN.md): the decisions made, the build order and the folder structure
- [Core design](docs/design/CORE.md): the fixed core and the interfaces every plugin builds on
- [Netroflow EULA](docs/legal/NETROFLOW-EULA-DRAFT.md): a draft for later, for a lawyer to check
- [Sign-in](packages/auth/README.md): the code that signs people in, shared by NetroBot and Netro Gateway
- [Queue](QUEUE.md): the work, in order, with a spec for each item

Copyright (c) 2026 Yaseen M. All rights reserved.
