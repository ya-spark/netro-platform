# 015. Safe updates

Updating never loses data.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [002 Database and migrations](002-database-and-migrations.md), [014 Easy install](014-easy-install.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- Stable and beta channels.
- Nothing updates without your consent.
- It checks GitHub for new versions, and sends nothing about you or your use. You can turn the check off.
- A backup of the whole [data folder](../PLAN.md#where-user-data-lives), apart from older backups and logs, is made before every update. One click goes back.
- You can also schedule backups, or make one at any time. Scheduled backups are off until you turn them on. You choose how often, where they are saved, and how many to keep. Setup mentions this, and says that without a backup, a broken computer means lost data.
- Data is converted automatically, and converted back on rollback.

## Done when

- [ ] A test updates a filled installation, rolls it back, and finds everything still there.
- [ ] A scheduled backup runs on time and can be restored on another computer. A failed one tells you.
- [ ] A new installation makes no scheduled backups.
- [ ] An update that would break an installed plugin gives a warning first.
- [ ] An update that fails halfway returns to the old version by itself.

## To decide

- What happens to chats and memories created after an update when you go back.

## Decided while building
- Going back converts the data to what the older version understands, so chats and memories made after an update are kept.
- Backups leave out the main key, so saved passwords and keys are typed again after restoring on another computer.
- Only copies installed from a download update themselves. Others are told a new version is out.
- No release exists yet, so updates are tested with stand-ins.
