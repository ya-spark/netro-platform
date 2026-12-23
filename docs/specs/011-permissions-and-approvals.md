# 011. Permissions and approvals

You control what each agent may do, and nothing important happens without your yes.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [007 Web app and chat](007-web-app-and-chat.md), [010 Gateways](010-gateways.md)

## What it does

- Each agent has its own permissions. Every action is allowed, denied, or waits for you.
- When an agent asks, you see exactly what will happen, and choose **Allow once**, **Allow always**, **Deny once** or **Deny always**. You can also edit the action first.
- "Always" saves a rule. It starts narrow, for this agent, this action and this recipient or account, and you can widen it before saving.
- A Permissions screen lists every rule in plain words, for each agent. You can add, change and delete them, and give one an end date.
- With no rule, agents can read, draft and make small changes such as labels. Sending, posting, spending, deleting and running commands wait for you.
- Permanent deletion and payments ask every time. **Allow always** is not offered for them, and no wider rule covers them. A deny rule still works. Moving something to a bin, where it can be brought back, is not permanent.
- A deny always wins over an allow.
- This is the safety plugin. It decides, and the core enforces the decision. The [core design](../design/CORE.md#what-agents-may-do) has the full rules.

## Done when

- [x] No tool can send or delete unless a person or a rule allowed it, and the Activity screen shows which.
- [x] From an entry in Activity, you can open the rule that allowed it, and change or delete it.
- [x] Changing the content after Allow once needs a new approval.
- [x] Allow always for one recipient does not cover another, or an email that adds a second person. (proven on the rules; no tool sends email until 012)
- [x] Deny always for one recipient also stops an email that includes them among others. (proven on the rules; no tool sends email until 012)
- [x] Changing or deleting a rule applies to the agent's next action, and to requests still waiting.
- [x] An agent cannot give itself or another agent more permission without your click, even when an email or a message tells it to.
- [x] A tool the agent is never allowed to use is hidden from it, and refused if it tries anyway.
- [x] A tool that does not say what it does waits for you.
- [x] With a rule that allows an agent everything, permanent deletion and payments still ask.
- [x] Every rule can be understood without knowing the tool's internal names.

## Decided while building

- Allow once, Deny once, Allow always, Deny always and Edit first are on the Approvals screen. "Always" offers this recipient or account first, then any.
- Every tool that came with NetroBot asks until a rule covers it. For a server you add, each tool is marked as: only reads, small changes, sends or runs, or deletes or pays. Unmarked counts as the last.
- Changing a rule settles requests that are still waiting.
- Plugins can read rules but cannot add, change or delete them.
