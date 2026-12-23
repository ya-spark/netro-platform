# 062. Strands runtime

Agents can run on Strands instead of LangGraph.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [005 Agent runtime, on LangGraph](005-agent-runtime.md), [011 Permissions and approvals](011-permissions-and-approvals.md), [058 Replace and recover](058-replace-and-recover.md)

## What it does

- A second runtime plugin, built on the TypeScript version of [Strands Agents](https://strandsagents.com), which is open source.
- It does everything listed in [005](005-agent-runtime.md), under the same rules.
- You choose the runtime on the Plugins screen, and all agents use it. Choosing one for each agent may come later.

## Done when

- [ ] It passes the same runtime test kit as LangGraph, and every check in 005.
- [ ] Chats carry on after switching from LangGraph to Strands and back.
- [ ] Before a switch, jobs still waiting are listed, and you choose to finish or cancel them.
- [ ] An interrupted tool call that is started again does not act twice.

## Decided while building
- Queue, waiting, pausing, context and safe reading moved into `@netrobot/plugin-sdk/agent`, shared by both runtimes. Each framework only asks the model and runs tools.
- Strands keeps its work in memory, so the job's state is saved by the plugin: the model's answer is stored before its tools run, so a restart repeats the same call ids and nothing acts twice.
- The Plugins screen gained "Use X instead" for any installed plugin of a type that has one. Unfinished jobs are listed first.
- Not checked with a real AI model.
