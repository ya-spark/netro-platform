# 051. Plugin and agent packages

Tools, skills, templates and plugins can be shared safely.

- **Step:** 8. Community and hosting
- **Repo:** `netrobots-platform`
- **Needs:** [018 Skills](018-skills.md), [023 Platform skeleton](023-platform-skeleton.md)

## What it does

- A package states its author, what it can access and which NetroBots versions it works with.
- Every package is scanned before it is installed.
- Core plugins add channels, memory types, model providers and device control. Only the admin can install them.
- Users are warned before an update that would break a package.

## Done when

- [ ] A package never contains passwords, chats or private memories.
- [ ] A changed or damaged package is refused.
- [ ] A package cannot use anything it did not declare.

## To decide

- Whether core plugins also need a manual review.
