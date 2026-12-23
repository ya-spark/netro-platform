# 060. NetroFlow package and licence

People can add NetroFlow to `netrobot` ready to run, without its source.

- **Step:** Later
- **Repo:** `netroflow`, with a small part in `netrobot`
- **Needs:** [063 NetroFlow runtime](063-netroflow-runtime.md)

## What it does

- NetroFlow is built into one package, with no source code or source maps. It is published for anyone to download.
- It is added on the Plugins screen like any other plugin. `netrobot` never needs it, and stays fully open source.
- The package holds its own licence and the notices of the open source libraries inside it. Before it is added, the screen shows that NetroFlow is free but not open source, and links to the licence.
- NetroFlow asks for no internet access of its own. AI calls go through the models plugin, and its actions go through the open permission gate.

NetroFlow's own checks run the runtime test kit from `netrobot`, so both sides hold to the same interface.

## What a built package hides

It removes comments, private names and layout, but not the logic or any text. In a small test, a built file still showed its full AI instructions in plain words, and its steps could be followed. Compiling it further makes reading harder, but ties the package to exact Node.js versions and can still be undone.

So the licence protects NetroFlow, not the packaging. Anything that must stay secret has to run on a server, as part of the hosted platform.

## Done when

- [ ] Someone with no access to the private repo can add NetroFlow and run an agent on it.
- [ ] The package contains no source, source maps, keys or internal notes.
- [ ] A changed or damaged package is refused.

## To decide

- Whether to compile the package further. Recommended: no, because it adds faults for little protection.
- The licence, an End User License Agreement (EULA), which is [a draft](../legal/NETROFLOW-EULA-DRAFT.md) until a lawyer has checked it. Nothing is published before then.
