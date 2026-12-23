# 005. Agent runtime, on LangGraph

Agents can hold a conversation, use tools and finish a job.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [004 AI model](004-ai-model.md)

## What it does

This is the first runtime plugin, and the default. It is built on the TypeScript version of [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview), which is open source. [Strands](062-strands-runtime.md) is the second. Every runtime does the same things:

- One main conversation per agent, plus separate chats.
- Each chat handles one message at a time, so an agent's actions in it cannot collide. A message sent while it is working waits its turn, unless you use it to redirect the job. Different chats can run at the same time.
- For each message, it gathers the agent's instructions, memories, skills and allowed tools, asks the AI model, runs the tools it asks for, and repeats until the job is done.
- Replies stream live.
- A running job can be redirected, paused or stopped. It also stops to ask after a set number of steps.
- An agent that is unsure asks instead of guessing.
- Up to three jobs run at once, across all agents. You can change the number in Settings. Others wait in line and show that they are waiting, and your own chats go before scheduled work. A job waiting for your approval does not use a place.
- **In a chat, a failure shows an error straight away**, such as when the AI provider or the internet is down. It says what went wrong in plain words, keeps what was already done, and offers **Try again**. [Scheduled work](013-schedules.md) retries by itself.
- An action that may already have happened, such as an email that was being sent when the connection dropped, is never repeated by itself. The agent says it is not sure and asks you.
- Long chats are summarised, and old chats can be searched.

**What stays outside the framework**, so that nothing gets around your control and runtimes can be swapped:

- Tools are only the ones the gateway gives. The framework's own tools, such as its shell and web tools, are never switched on.
- AI models are reached through our models plugins, so the framework never holds a key.
- Memory comes from the memory plugin, and the framework's own memory is off.
- Chats are kept by the core. The runtime keeps only the state of unfinished jobs, in the core's storage.
- The framework sends no usage data or traces anywhere. LangGraph's tracing service, LangSmith, stays off.

The [core design](../design/CORE.md#runtimes) has the rules every runtime follows.

## To prove first

LangGraph has only been checked from its docs, so before the rest is built, a small test with a made-up AI model must show that:

- It asks for three tools at once, waits for approval, is closed, and carries on in a new process with nothing repeated. Strands has already passed this test.
- Its saved state can go in the core's storage. Its own database add-on needs a part built for each kind of computer, so it is not used.
- Each tool call can be a step of its own. LangGraph runs a paused step again from its start, so nothing with an effect may come before the approval.
- It works with our own AI model interface, with live replies and stop.

If one of these cannot be done, ask Yaseen before changing the default.

## Done when

- [ ] A conversation continues after a restart.
- [ ] With the AI provider cut off, a chat shows a clear error, and Try again works once it is back.
- [ ] A connection lost while sending never causes a second send.
- [ ] With five jobs started at once, three run and two wait, and all five finish.
- [ ] A job waiting for approval survives a restart, and carries on days later without repeating anything it had already done.
- [ ] With three tools asked for at once, one allowed and two waiting, each runs exactly once.
- [ ] Two messages sent quickly to one chat, from the web and from code acting as a channel, are answered one after the other, in order.
- [ ] Stop ends a job before its next action.
- [ ] A paused job carries on from where it was.
- [ ] No tool, web address or AI model can be reached except through the core.
- [ ] AI requests and chats never contain a planted key.
- [ ] A job that runs too long pauses and asks.

## Not in this item

[Workflows](021-workflows.md) are steps that the user sets in advance. A runtime runs agents, which decide their own steps.
