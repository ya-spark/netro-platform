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
- Entries cannot be edited or deleted by plugins or agents.
- Entries stay until you delete them. A setting can clear those older than an age you choose. It is off at first, and each clearing leaves an entry of its own.
- The encryption key does not depend on the password, so a forgotten password never costs data.

## Done when

- [ ] A test searches logs for a planted key, and finds nothing. AI requests and chats join the test in 005.
- [ ] A failed action and a refused action each leave an entry.
- [ ] With clearing turned on, only entries older than the chosen age are removed.
- [ ] A plugin that tries to change or remove an entry is refused.

## To decide

- Where the main encryption key is kept, and how a backup is opened on a new computer without it.
