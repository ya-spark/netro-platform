# 002. Database and migrations

Data is stored safely, and its format can change without losing anything.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [001 Project skeleton](001-project-skeleton.md)

## What it does

- SQLite, with no setup.
- Every record carries a workspace ID from the start, even with one user, so the platform can add more users without a rewrite.
- Queries go through one layer, so the platform can add PostgreSQL.
- Each migration can be undone.

## Done when

- [ ] A new installation creates its database by itself.
- [ ] A test runs every migration forwards and backwards with data in place, and nothing is lost.
