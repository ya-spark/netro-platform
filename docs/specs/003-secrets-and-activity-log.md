# 003. Secrets and activity log

Passwords and keys stay hidden, and every action leaves a record.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [002 Database and migrations](002-database-and-migrations.md), [055 Plugin loader](055-plugin-loader.md)

## What it does

- Passwords and keys are encrypted.
- The AI never receives them. Tools use them on its behalf.
- Every agent action is logged with what, when and the result.

## Done when

- [ ] A test searches AI requests, logs and chats for a planted key, and finds nothing.

## To decide

- Where the main encryption key is kept.
