# 005. Agent runtime

An agent can hold a conversation, use tools and finish a job.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [004 AI model](004-ai-model.md)

## What it does

- One main conversation per agent, plus separate chats.
- Each chat handles one message at a time, so an agent's actions in it cannot collide. A message sent while it is working waits its turn, unless you use it to redirect the job. Different chats can run at the same time.
- Replies stream live.
- A running job can be redirected, paused or stopped.
- An agent that is unsure asks instead of guessing.
- Long chats are summarised, and old chats can be searched.

## Done when

- [ ] Two messages sent quickly to one chat, from the web and from code acting as a channel, are answered one after the other, in order.
- [ ] A conversation continues after a restart.
- [ ] Stop ends a job before its next action.
- [ ] A paused job carries on from where it was.
- [ ] AI requests and chats never contain a planted key.
- [ ] A job that runs too long pauses and asks.

## Not in this item

[Workflows](021-workflows.md) are steps that the user sets in advance. The runtime runs agents, which decide their own steps.

## To decide

- Which runtime comes with the MVP. [NetroFlow](../PLAN.md#8-agent-runtime-and-sessions) is proprietary, so either `netrobot` gets its own basic open source runtime, which is recommended, or it includes NetroFlow as a closed component. This must be settled before the item starts.
