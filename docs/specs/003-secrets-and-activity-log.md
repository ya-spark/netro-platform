# 003. Secrets and activity log

Passwords and keys stay hidden, and every action leaves a record.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [002 Database and migrations](002-database-and-migrations.md), [055 Plugin loader](055-plugin-loader.md)

## What it does

- Passwords and keys are encrypted.
- The AI never receives them. Tools use them on its behalf.
- Everything Netro, each agent and each plugin does through NetroBot is logged, and so are changes you make yourself. That includes actions that failed or were refused.
- Each entry says who did it, what, when, the result, and the rule or person that allowed or refused it. It keeps the rule's wording, so it still makes sense after the rule is changed or deleted.
- Entries cannot be edited, by plugins or by agents.
- The encryption key does not depend on the password, so a forgotten password never costs data.

## Done when

- [ ] A test searches logs for a planted key, and finds nothing. AI requests and chats join the test in 005.
- [ ] A failed action and a refused action each leave an entry.
- [ ] A plugin that tries to change or remove an entry is refused.

## To decide

- Where the main encryption key is kept, and how a backup is opened on a new computer without it.
- How long entries are kept, and how the owner clears old ones.
