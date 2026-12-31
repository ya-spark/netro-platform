# Queue

**Building since 23 December 2026.** Code goes into the public `netrobot` repo as each item is finished.

The work for `netrobot`, `netroflow` and this repo, in order. [`netro-code`](https://github.com/ya-spark/netro-code/blob/main/QUEUE.md) and [`netro-runtime`](https://github.com/ya-spark/netro-runtime/blob/main/QUEUE.md) have queues of their own. Take the first queued item whose needs are done. Each item links to its spec, which holds the details.

- **Repo** says where the code goes: `netrobot` is the public MVP, `netroflow` is a private runtime for later, and `netro-platform` is this repo. `netro-runtime` is the shared runtime, which `netrobot` uses as packages.
- **Numbers** never change, so a new item gets the next free number. The order in the tables is the order of work.
- **Status** is one of: Queued, In progress, In review, Done.
- **Done** means built, tested and merged. On 29 December 2026 Yaseen decided that trying things with real accounts and keys holds nothing up. A spec can therefore be Done with checks that are not ticked, such as those that need a real account or a clean computer. The ones that wait for him are in section 3 of the [queue of netrobot](https://github.com/ya-spark/netrobot/blob/main/QUEUE.md).

## 1. MVP

One person chats with Netro, the main assistant, on their own computer, which gets their inbox sorted and replies drafted.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [001 Project skeleton](docs/specs/001-project-skeleton.md) | netrobot | None | Done |
| [056 Plugin interfaces](docs/specs/056-plugin-interfaces.md) | netrobot | 001 | Done |
| [055 Plugin loader](docs/specs/055-plugin-loader.md) | netrobot | 056 | Done |
| [002 Database and migrations](docs/specs/002-database-and-migrations.md) | netrobot | 001 | Done |
| [003 Secrets and activity log](docs/specs/003-secrets-and-activity-log.md) | netrobot | 002, 055 | Done |
| [057 Core services](docs/specs/057-core-services.md) | netrobot | 002, 003, 055 | Done |
| [058 Replace and recover](docs/specs/058-replace-and-recover.md) | netrobot | 057 | Done |
| [004 AI model](docs/specs/004-ai-model.md) | netrobot | 057 | Done |
| [005 Agent runtime, on LangGraph](docs/specs/005-agent-runtime.md) | netrobot | 004 | Done |
| [006 Agents and templates](docs/specs/006-agents-and-templates.md) | netrobot | 005 | Done |
| [007 Web app and chat](docs/specs/007-web-app-and-chat.md) | netrobot | 006 | Done |
| [064 AI costs and monthly cap](docs/specs/064-ai-costs-and-monthly-cap.md) | netrobot | 005, 007 | Done |
| [008 Sign-in and setup](docs/specs/008-sign-in-and-setup.md) | netrobot | 004, 007, 058 | Done |
| [009 Memory](docs/specs/009-memory.md) | netrobot | 006, 007 | Done |
| [010 Gateways](docs/specs/010-gateways.md) | netrobot | 003, 006, 007 | Done |
| [011 Permissions and approvals](docs/specs/011-permissions-and-approvals.md) | netrobot | 007, 010 | Done |
| [012 Gmail](docs/specs/012-gmail.md) | netrobot | 010, 011 | Done |
| [017 Web search](docs/specs/017-web-search.md) | netrobot | 010, 011 | Done |
| [018 Skills](docs/specs/018-skills.md) | netrobot | 006, 007 | Done |
| [013 Schedules](docs/specs/013-schedules.md) | netrobot | 011 | Done |
| [065 Starter and community agents](docs/specs/065-starter-and-community-agents.md) | netrobot | 011, 012, 013, 017, 018 | Done |
| [062 Strands runtime](docs/specs/062-strands-runtime.md) | netrobot | 005, 011, 058 | Done |
| [054 Plugins screen](docs/specs/054-plugins-screen.md) | netrobot | 008, 009, 013, 058 | Done |
| [016 Telegram](docs/specs/016-telegram.md) | netrobot | 007, 011, 054 | Done |
| [059 Netro, the main assistant](docs/specs/059-main-assistant.md) | netrobot | 008, 011, 013, 016, 054 | Done |
| [014 Easy install](docs/specs/014-easy-install.md) | netrobot | 008 | Done |
| [015 Safe updates](docs/specs/015-safe-updates.md) | netrobot | 002, 014, 054 | Done |
| [066 Security and community files](docs/specs/066-security-and-community-files.md) | netrobot | 001 | Done |
| [067 GitHub Pages site](docs/specs/067-github-pages-site.md) | netrobot | 014, 065, 066 | Done |

## 2. After the MVP, in netrobot

Plugins and updates to NetroBot, after the MVP.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [019 Agent task list](docs/specs/019-agent-task-list.md) | netrobot | 006 | Done |
| [020 Live activity](docs/specs/020-live-activity.md) | netrobot | 019, 007 | Done |
| [021 Workflows](docs/specs/021-workflows.md) | netrobot | 011, 013, 020 | Done |
| [022 Files and commands](docs/specs/022-files-and-commands.md) | netro-runtime | 011, R09 in `netro-runtime` | Done |
| [026 Events and conditions](docs/specs/026-events-and-conditions.md) | netrobot | 021, 013 | Done |
| [029 Slack](docs/specs/029-slack.md) | netrobot | 016 | Done |
| [030 Discord](docs/specs/030-discord.md) | netrobot | 016 | Done |
| [044 Browser control](docs/specs/044-browser-control.md) | netrobot | 022 | Done |
| [071 Shared sign-in](docs/specs/071-shared-sign-in.md) | netro-platform | 008 | Done |

## 3. Platform base

Several people can use one installation, each with their own walls.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [023 Platform skeleton](docs/specs/023-platform-skeleton.md) | netro-platform | 015 | Queued |
| [024 PostgreSQL](docs/specs/024-postgresql.md) | netro-platform | 023 | Queued |
| [025 Users and workspaces](docs/specs/025-users-and-workspaces.md) | netro-platform | 023, 024 | Queued |

## 4. Automation

Agents and workflows run while the user is away.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [027 Automation history](docs/specs/027-automation-history.md) | netro-platform | 013, 026 | Queued |
| [028 Briefings](docs/specs/028-briefings.md) | netro-platform | 013, 023 | Queued |

## 5. Access for other apps

Other apps can talk to chosen agents.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [031 Access for other apps](docs/specs/031-access-for-other-apps.md) | netro-platform | 025 | Queued |

## 6. Teams and projects

Marketing, sales and developer agents work together.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [032 Teams](docs/specs/032-teams.md) | netro-platform | 009, 025 | Queued |
| [033 Projects and task board](docs/specs/033-projects-and-task-board.md) | netro-platform | 019, 032 | Queued |
| [034 Usage and spending limits](docs/specs/034-usage-and-spending-limits.md) | netro-platform | 004, 033 | Queued |
| [035 Hand-offs and handover notes](docs/specs/035-hand-offs-and-handover-notes.md) | netro-platform | 033 | Queued |
| [036 Ways of working](docs/specs/036-ways-of-working.md) | netro-platform | 035 | Queued |
| [037 Goals](docs/specs/037-goals.md) | netro-platform | 036 | Queued |
| [038 Human partners](docs/specs/038-human-partners.md) | netro-platform | 011, 033 | Queued |
| [039 Supervisor and health scores](docs/specs/039-supervisor-and-health-scores.md) | netro-platform | 034, 036 | Queued |
| [040 Artifacts](docs/specs/040-artifacts.md) | netro-platform | 033 | Queued |
| [041 Forking agents](docs/specs/041-forking-agents.md) | netro-platform | 009, 023 | Queued |
| [042 Helper agents](docs/specs/042-helper-agents.md) | netro-platform | 034 | Queued |

## 7. Doing more

Users get help with coding, research and job applications.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [043 Sandboxes](docs/specs/043-sandboxes.md) | netro-platform | 022, 025 | Queued |
| [045 Replay](docs/specs/045-replay.md) | netro-platform | 020, 023 | Queued |
| [046 Simulation mode](docs/specs/046-simulation-mode.md) | netro-platform | 021, 045 | Queued |
| [047 More models with backup](docs/specs/047-more-models-with-backup.md) | netro-platform | 004, 034 | Queued |

## 8. Community and hosting

NetroBot can be hosted for many people, and plugins shared.

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [048 Groups and sharing](docs/specs/048-groups-and-sharing.md) | netro-platform | 025 | Queued |
| [049 People in teams and projects](docs/specs/049-people-in-teams-and-projects.md) | netro-platform | 035, 038, 048 | Queued |
| [050 Social sign-in](docs/specs/050-social-sign-in.md) | netro-platform | 025 | Queued |
| [051 Plugin and agent packages](docs/specs/051-plugin-and-agent-packages.md) | netro-platform | 018, 023, 043, 054 | Queued |
| [052 Agent marketplace](docs/specs/052-agent-marketplace.md) | netro-platform | 051, 067 | Queued |
| [053 Health checks and scheduled backups](docs/specs/053-health-checks-and-scheduled-backups.md) | netro-platform | 024, 015 | Queued |

## Later

| Item | Repo | Needs | Status |
| --- | --- | --- | --- |
| [068 LinkedIn posting](docs/specs/068-linkedin-posting.md) | netrobot | 010, 011, 054 | Queued |
| [069 Instagram posting](docs/specs/069-instagram-posting.md) | netrobot | 010, 011, 054, 068 | Queued |
| [070 Facebook Page posting](docs/specs/070-facebook-page-posting.md) | netrobot | 010, 011, 054, 069 | Queued |
| [063 NetroFlow runtime](docs/specs/063-netroflow-runtime.md) | netroflow | 005, 062 | Queued |
| [060 NetroFlow package and licence](docs/specs/060-netroflow-package.md) | netroflow | 063 | Queued |

061, a basic open runtime, was dropped because LangGraph and Strands are open source.

No specs yet, for `netrobot`: WhatsApp, Signal, voice notes and talk mode, computer control, deep research, meeting notes, image and video creation, skill suggestions learned from chats, importing from OpenClaw or Claude soon after launch, more runtimes, such as ones that use a ChatGPT or Claude subscription, Outlook, and phone and desktop control.

No specs yet, for `netro-platform`: meetings with several agents, shared dashboards and shared chat links.

[Dropped unless users ask](docs/PLAN.md#dropped-unless-users-ask).
