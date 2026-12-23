# 057. Core services

Every plugin gets storage, settings, events and a permission check from the core.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [002 Database and migrations](002-database-and-migrations.md), [003 Secrets and activity log](003-secrets-and-activity-log.md), [055 Plugin loader](055-plugin-loader.md)

## What it does

- **Scope:** every call says which workspace, user, agent and job it is for, and only the core can make one.
- **Permission gate:** asks the safety plugin about each action, and enforces the answer. No answer means no. Until [011](011-permissions-and-approvals.md) is built, tests use a small safety plugin from the test kit.
- **Storage:** records with search, and a private folder, kept apart for each plugin and workspace.
- **Settings:** a form drawn from the plugin's own description, with secrets kept encrypted.
- **Files:** uploads and created documents, passed between plugins by id.
- **Pause:** one switch that holds back every job, kept by the core.
- **Chats:** chats and messages, so that every runtime sees the same ones.
- **Events:** tell plugins what has happened.

## Done when

- [ ] A plugin cannot read another plugin's or another workspace's data, even with a changed scope.
- [ ] A call, event or host that is not in a plugin's permissions is refused when it goes through the core.
- [ ] With the safety plugin missing, slow or broken, no action goes ahead.
- [ ] An approved action is refused if its content has changed.
- [ ] The same tool call made twice, such as after a restart, acts once and gives the same result.
- [ ] While paused, no action goes ahead, even from a plugin that ignores the pause.
- [ ] A plugin's data steps run forwards and backwards without losing anything.
