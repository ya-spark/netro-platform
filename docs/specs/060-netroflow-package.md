# 060. NetroFlow package and licence

`netrobot` installs NetroFlow ready to run, without its source.

- **Step:** 1. MVP
- **Repo:** `netroflow`, with a small part in `netrobot`
- **Needs:** [005 NetroFlow, the agent runtime](005-agent-runtime.md)

## What it does

- NetroFlow is built into one package, with no source code or source maps. It is published for anyone to download.
- `netrobot` installs an exact version of it during setup, and checks that the download is the right one.
- The package holds its own licence and the notices of the open source libraries inside it. Setup shows that NetroFlow is free but not open source, and links to the licence.
- The `netrobot` README says the same: NetroBots is MIT, the runtime it installs is free but closed, and agents cannot run without one. A [basic open runtime](061-basic-open-runtime.md) may come later.
- NetroFlow asks for no internet access of its own. AI calls go through the models plugin, and its actions go through the open permission gate.

**Working without the source**

- The test kit in `netrobot` has a small example runtime, under MIT. It gives fixed replies, so tests need no AI and no NetroFlow. It is for tests, not for real use.
- Checks on every pull request use the example runtime. A second set runs with the published NetroFlow package.
- Contributors get the NetroFlow package on install, like any user, so they can run the whole app. They cannot change NetroFlow, and report its faults as issues.
- NetroFlow's own checks run the test kit from `netrobot`, so both sides hold to the same interface.

## What a built package hides

It removes comments, private names and layout, but not the logic or any text. In a small test, a built file still showed its full AI instructions in plain words, and its steps could be followed. Compiling it further makes reading harder, but ties the package to exact Node.js versions and can still be undone.

So the licence protects NetroFlow, not the packaging. Anything that must stay secret has to run on a server, as part of the hosted platform.

## Done when

- [ ] A clean install of `netrobot` runs an agent with NetroFlow, and no access to the private repo.
- [ ] The package contains no source, source maps, keys or internal notes.
- [ ] All `netrobot` pull request checks pass for someone outside the project.
- [ ] A changed or damaged package is refused.
- [ ] If NetroFlow cannot be downloaded, setup says so clearly and can be tried again.
- [ ] Another runtime, written only from the open interface, can replace NetroFlow.

## To decide

- Whether to compile the package further. Recommended: no, because it adds faults for little protection.
- The licence, an End User License Agreement (EULA), which is [a draft](../legal/NETROFLOW-EULA-DRAFT.md) until a lawyer has checked it. Nothing is published before then.
