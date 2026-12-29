# NetroBot platform

A platform where people and AI agents work side by side. It is private and proprietary, and builds on the open source MVP in `netrobot`.

NetroFlow is a proprietary runtime planned for later. It has its own private repo, `netroflow`.

`netrobot/` is a git submodule. `netroflow/` joins it as soon as that repo has a first commit. To get everything, clone with `--recurse-submodules`.

All planning for the three repos lives here:

- [Vision](docs/VISION.md): what Netro is, its parts and who it is for
- [Experience](docs/EXPERIENCE.md): what using the MVP should be like
- [Plan](docs/PLAN.md): the decisions made, the build order and the folder structure
- [Core design](docs/design/CORE.md): the fixed core and the interfaces every plugin builds on
- [NetroFlow EULA](docs/legal/NETROFLOW-EULA-DRAFT.md): a draft for later, for a lawyer to check
- [Queue](QUEUE.md): the work for all of them, in order, with a spec for each item
