# 010. Gateways

Agents reach tools and accounts through gateways you control.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [003 Secrets and activity log](003-secrets-and-activity-log.md), [006 Agents and templates](006-agents-and-templates.md)

## What it does

- A gateway is an MCP server with several tools behind it. You can have any number, for any purpose.
- It holds the sign-ins for its tools, and shows their activity.
- You choose which agents can reach each gateway. What each agent may do there is set by the rules in [011](011-permissions-and-approvals.md).

## Done when

- [ ] Any standard MCP server can be added.
- [ ] An agent cannot use a gateway it is not linked to.
- [ ] A tool the agent is never allowed to use is hidden from it, and refused if it tries anyway.
