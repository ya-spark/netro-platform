# 024. PostgreSQL

One installation can safely serve many people.

- **Step:** 3. Platform base
- **Repo:** `netrobots-platform`
- **Needs:** [023 Platform skeleton](023-platform-skeleton.md)

## What it does

- PostgreSQL is required when hosted for many users.
- The database itself refuses to return another workspace's records.
- An existing SQLite installation can move across.

## Done when

- [ ] The same tests pass on both databases.
- [ ] A query with no workspace set returns nothing.
