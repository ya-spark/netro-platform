# 010. Gateways

Agents reach tools and accounts through gateways you control.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [003 Secrets and activity log](003-secrets-and-activity-log.md), [006 Agents and templates](006-agents-and-templates.md)

## What it does

- A gateway is an MCP server with several tools behind it. You can have any number, for any purpose.
- It holds the sign-ins, permissions and log for its tools.
- An agent can be limited further, such as reading but not sending.

## Done when

- [ ] Any standard MCP server can be added.
- [ ] A tool the agent is not allowed to use is refused by the gateway, not only hidden.
