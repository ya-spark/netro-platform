# 015. Safe updates

Updating never loses data.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [002 Database and migrations](002-database-and-migrations.md), [014 One-line install](014-one-line-install.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- Stable and beta channels.
- Nothing updates without your consent.
- It checks GitHub for new versions, and sends nothing about you or your use. You can turn the check off.
- A backup of the whole [data folder](../PLAN.md#where-user-data-lives), apart from older backups and logs, is made before every update. One click goes back.
- Data is converted automatically, and converted back on rollback.

## Done when

- [ ] A test updates a filled installation, rolls it back, and finds everything still there.
- [ ] An update that would break an installed plugin gives a warning first.
- [ ] An update that fails halfway returns to the old version by itself.

## To decide

- What happens to chats and memories created after an update when you go back.
