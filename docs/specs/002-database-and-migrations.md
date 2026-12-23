# 002. Database and migrations

Data is stored safely, and its format can change without losing anything.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [001 Project skeleton](001-project-skeleton.md)

## What it does

- SQLite, with no setup, in the user's [data folder](../PLAN.md#where-user-data-lives). The place can be changed.
- Every record carries a workspace ID from the start, even with one user, so the platform can add more users without a rewrite.
- Queries go through one layer, so the platform can add PostgreSQL.
- Each migration can be undone.

## Done when

- [ ] A new installation creates its data folder and database by itself.
- [ ] Nothing the user makes or adds is saved inside the program's own folder.
- [ ] A test runs every migration forwards and backwards with data in place, and nothing is lost.

## Decided while building

- Node's built-in SQLite passed the tests, with Kysely for queries. better-sqlite3 is not needed.
- A step back never deletes a table or a column that holds data. The older version ignores it, and going forward again finds it.
- Data that a newer NetroBot has used is refused by an older one with a clear message, and is not touched.
