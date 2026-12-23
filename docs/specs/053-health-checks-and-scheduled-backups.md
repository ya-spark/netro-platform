# 053. Health checks and scheduled backups

Whoever hosts NetroBot knows it is running and can recover it.

- **Step:** 8. Community and hosting
- **Repo:** `netro-platform`
- **Needs:** [024 PostgreSQL](024-postgresql.md), [015 Safe updates](015-safe-updates.md)

## What it does

- A health page covers the server, database, channels and models.
- Backups cover every workspace, building on the scheduled backups in [015](015-safe-updates.md), and old ones are removed.
- The admin is told when something fails.

Backups can also be kept in cloud storage.

## Done when

- [ ] A backup restores to a clean computer.
- [ ] Backups are encrypted.
