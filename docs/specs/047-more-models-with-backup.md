# 047. More models with backup

Agents can use any provider, and keep working when one fails.

- **Step:** 7. Doing more
- **Repo:** `netrobots-platform`
- **Needs:** [004 AI model](004-ai-model.md), [034 Usage and spending limits](034-usage-and-spending-limits.md)

## What it does

- More model providers can be added as plugins.
- Each agent can have its own model and a backup.

## Done when

- [ ] When the first model fails, the backup finishes the job, and the user can see that it did.
- [ ] The backup respects the same spending limit.
