# 062. LangGraph runtime

Agents can run on LangGraph instead of Strands.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [005 Agent runtime, on Strands](005-agent-runtime.md), [011 Permissions and approvals](011-permissions-and-approvals.md), [058 Replace and recover](058-replace-and-recover.md)

## What it does

- A second runtime plugin, built on the TypeScript version of [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview), which is open source.
- It does everything listed in [005](005-agent-runtime.md), under the same rules.
- You choose the runtime on the Plugins screen, and all agents use it. Choosing one for each agent may come later.
- Its saved state goes in the core's storage, so LangGraph's own database add-on, which needs a part built for each kind of computer, is not used.
- Its tracing service, LangSmith, stays off.

LangGraph runs a paused step again from its start, so each tool call is a step of its own and nothing with an effect comes before the approval.

## Done when

- [ ] It passes the same runtime test kit as Strands, and every check in 005.
- [ ] Chats carry on after switching from Strands to LangGraph and back.
- [ ] Before a switch, jobs still waiting are listed, and you choose to finish or cancel them.
- [ ] An interrupted tool call that is started again does not act twice.
