# 064. AI costs and monthly cap

You see what each agent costs, and never spend more than you meant to.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [005 Agent runtime, on LangGraph](005-agent-runtime.md), [007 Web app and chat](007-web-app-and-chat.md)

## What it does

- NetroBot is free. You pay the AI provider you choose, on your own key, and setup says so. Models on your own computer cost nothing.
- Settings shows this month's cost, in total and for each agent. An agent's page shows its own.
- You can set a cap for the month. Setup offers it, and you can skip it.
- NetroBot warns you at 80%. At the cap, agents stop before their next AI request and ask. You can raise the cap, or wait for the next month.
- The core counts and stops, so it works the same on every runtime.
- Costs are worked out from the provider's token counts and a price list that comes with NetroBot. They are shown as estimates, because the provider's bill is what counts. For a model with no known price, you can enter one. Until then, the screen says its cost is not counted.

## Done when

- [x] A test job stops at the cap, and carries on after the cap is raised.
- [x] Several agents working at once cannot pass the cap by more than the requests already running.
- [x] Each agent's costs add up to the total.
- [ ] Estimates are close to the provider's own figures on a test account.

## Not in this item

Limits for a job, an agent, a project or a workspace are in [034](034-usage-and-spending-limits.md).

## Decided while building

- Built and merged ([netrobot PR 8](https://github.com/ya-spark/netrobot/pull/8)).
- A job stopped by the cap says why. **Try again** carries it on once the cap is raised.
- Each models plugin brings its own price list, checked in December 2026. Unknown models get no guessed price.
- A request stopped part way is not counted, because the provider sends no token count for it.
- Setup will offer the cap when [008](008-sign-in-and-setup.md) is built.
- Still to do: compare estimates with a real provider bill, which needs an API key.
