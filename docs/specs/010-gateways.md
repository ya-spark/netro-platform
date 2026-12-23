# 010. Gateways

Agents reach tools and accounts through gateways you control.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [003 Secrets and activity log](003-secrets-and-activity-log.md), [006 Agents and templates](006-agents-and-templates.md), [007 Web app and chat](007-web-app-and-chat.md)

## What it does

- A gateway is an MCP server with several tools behind it. You can have any number, for any purpose.
- It holds the sign-ins for its tools, and shows their activity. Two gateways can use the same tool with different accounts.
- Gateways are managed under Plugins.
- For an MCP server that has no NetroBot package, you say which of its tools can delete for good or pay. Until you do, they are treated as if they can.
- A new tool is off for every agent until you choose who gets it.
- On an agent's page, you choose which gateways it can reach. What each agent may do there is set by the rules in [011](011-permissions-and-approvals.md).

## Found while testing

Give tools short names, with no long ids in them. A small local model (qwen2.5 1.5B) failed six times out of six when a tool's name held a long id, and worked first time with a short one.

## Done when

- [ ] Any standard MCP server can be added.
- [ ] An agent cannot use a gateway it is not linked to.
- [ ] With one tool signed in to two accounts, each gateway reaches only its own.
