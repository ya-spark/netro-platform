# 005. Agent runtime

An agent can hold a conversation, use tools and finish a job.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [004 AI model](004-ai-model.md)

## What it does

- One main conversation per agent, plus separate chats.
- Replies stream live.
- A running job can be redirected or stopped.
- An agent that is unsure asks instead of guessing.
- Long chats are summarised, and old chats can be searched.

## Done when

- [ ] A conversation continues after a restart.
- [ ] Stop ends a job before its next action.
- [ ] A job that runs too long pauses and asks.
