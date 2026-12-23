# 051. Plugin and agent packages

Tools, skills, templates and plugins can be shared safely.

- **Step:** 8. Community and hosting
- **Repo:** `netrobots-platform`
- **Needs:** [018 Skills](018-skills.md), [023 Platform skeleton](023-platform-skeleton.md), [054 Modules screen](054-modules-screen.md)

## What it does

- Skills, templates and agents can be packaged like modules, and state the same details.
- Every package is scanned before it is installed.
- With several users, only the admin can add or delete core plugins: memory, AI providers, channels and device control.

Adding and deleting modules in the web app comes earlier, in 054.

## Done when

- [ ] A package never contains passwords, chats or private memories.
- [ ] A package that fails the scan is refused.
- [ ] A package cannot use anything it did not declare.

## To decide

- Whether core plugins also need a manual review.
