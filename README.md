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

## Deploy

NetroBot and Netro Gateway run on a VPS with Docker. Run the **deploy** workflow (Actions, then **Run workflow**), or `scripts/deploy.sh <ssh-alias> [netrobot|gateway|browser|printer]` from Linux or WSL. Data stays in `/home/track/pro/netro/data` on the VPS; each deploy first copies it to `backups/` there and keeps the newest five copies of each app. Copy them off the VPS too: they hold the keys. A third container has a browser, which runs the JavaScript of websites for custom tools such as `read_website`. It opens only public addresses and has no data. A fourth one makes the PDFs and pictures of artefacts; only NetroBot reaches it, and it reaches nothing. The proxy that makes the two public is set up in `cloud-deploy`.

The first time, sign in to both as `netro` with the password `netro`, and choose your own. Do that right after the first deploy, because until then anyone who finds the public address of NetroBot can do it instead.

- NetroBot: its public address, or http://localhost:6030 through the tunnel.
- Gateway: http://localhost:8751, only through the tunnel.

The tunnel is `ssh -L 6030:127.0.0.1:6030 -L 8751:127.0.0.1:8751 <ssh-alias>`.

- [Vision](docs/VISION.md): what Netro is, its parts and who it is for
- [Experience](docs/EXPERIENCE.md): what using the MVP should be like
- [Plan](docs/PLAN.md): the decisions made, the build order and the folder structure
- [Core design](docs/design/CORE.md): the fixed core and the interfaces every plugin builds on
- [Netroflow EULA](docs/legal/NETROFLOW-EULA-DRAFT.md): a draft for later, for a lawyer to check
- [Sign-in](packages/auth/README.md): the code that signs people in, shared by NetroBot and Netro Gateway
- [Queue](QUEUE.md): the work, in order, with a spec for each item

Copyright (c) 2026 Yaseen M. All rights reserved.
