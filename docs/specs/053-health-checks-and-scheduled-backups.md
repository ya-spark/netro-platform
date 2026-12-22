# 053. Health checks and scheduled backups

Whoever hosts NetroBots knows it is running and can recover it.

- **Step:** 8. Community and hosting
- **Repo:** `netrobots-platform`
- **Needs:** [024 PostgreSQL](024-postgresql.md), [015 Safe updates](015-safe-updates.md)

## What it does

- A health page covers the server, database, channels and models.
- Backups run on a schedule, and old ones are removed.
- The admin is told when something fails.

## Done when

- [ ] A backup restores to a clean computer.
- [ ] Backups are encrypted.
