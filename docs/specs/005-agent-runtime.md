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

The [core design](../design/CORE.md#agent-frameworks) has the rules every runtime follows.

## Proved before building

A throwaway test of LangGraph 1.8.2 with a made-up AI model passed on 23 December 2026. Each step ran in a new process on Node.js 24:

- It asked for three tools at once. One ran, two waited for approval, and the program closed. After a restart, the allowed ones ran once and the denied one did not run.
- Two approvals answered at different times worked, with a restart between them.
- The program was killed just after an action happened, before LangGraph knew. When it carried on, the action was not repeated, because the call id was already recorded.
- Its state was saved in SQLite by about 40 lines of our own, with none of its database add-on and no part built for each kind of computer.
- Live replies worked, and stop ended the job within a tenth of a second.

What it means for the build:

- Each tool call is a step of its own.
- The core keeps the list of waiting approvals. After one of two is answered, LangGraph still listed both.
- After a crash, a job is started again without new input, and the call ids keep it safe.

## Done when

- [x] A conversation continues after a restart.
- [ ] With the AI provider cut off, a chat shows a clear error, and Try again works once it is back.
- [ ] A connection lost while sending never causes a second send.
- [x] With five jobs started at once, three run and two wait, and all five finish.
- [x] A job waiting for approval survives a restart, and carries on days later without repeating anything it had already done.
- [x] With three tools asked for at once, one allowed and two waiting, each runs exactly once.
- [x] Two messages sent quickly to one chat, from the web and from code acting as a channel, are answered one after the other, in order.
- [x] Stop ends a job before its next action.
- [x] A paused job carries on from where it was.
- [ ] No tool, web address or AI model can be reached except through the core.
- [ ] AI requests and chats never contain a planted key.
- [x] A job that runs too long pauses and asks.

## Decided while building

- Built and merged ([netrobot PR 4](https://github.com/ya-spark/netrobot/pull/4)). The unticked lines need the chat screen, real gateways and the safety plugin, so they are checked as those are built.
- The core has a job service that hands messages to the runtime, passes on approval answers, carries jobs on after a restart, and holds them for "Pause everything".
- "Too long" means 25 steps by default. The job says so in the chat and waits to be told to carry on.
- "Try again" starts the failed job again from where it got to, so nothing that was done is repeated.
- New messages are refused while everything is paused.

## Not in this item

[Workflows](021-workflows.md) are steps that the user sets in advance. A runtime runs agents, which decide their own steps.
