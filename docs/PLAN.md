# NetroBot plan

Last updated: 23 December 2026

NetroBot is a platform where people and AI agents work side by side. It starts as a personal assistant for everyday work such as email, social media, job search and resumes, and grows into mixed teams that complete projects together. People can run it on their own computer or host it for many users, and the community can extend it. The modular foundation comes first, then Gmail and other tools plug into it.

## How it fits together

```mermaid
flowchart TD
    channels["Channels: web chat, Telegram, Slack, Discord"] --> service
    apps["Other apps, each with its own access key"] --> service
    service["NetroBot service: checks the sender, picks the agent, runs the job locked to one workspace"] --> yours
    service --> group["Group workspace: its own agents, gateways, memory, keys and sandbox"]
    subgraph yours["Your workspace: its own keys and sandbox"]
        a1["Personal assistant"] --> g1["Gateway 1: any set of tools the user chooses"]
        a2["Developer agent"] --> g2["Gateway 2: another set of tools the user chooses"]
        a3["Marketing agent"] --> g2
        a3 --> mem["Memory: about you, per agent, per team, per project"]
    end
```

The lines show example links. Any agent can link to any gateway or memory in its own workspace.

| Word | Meaning |
| --- | --- |
| Workspace | The private space that holds everything a user or a group owns |
| Agent | One assistant with a role, such as marketing or developer |
| Team | Members with the same craft, such as developers, who share knowledge and best practices |
| Project | A piece of work with a goal, done by members brought in from different teams |
| Workflow | Steps the user sets in advance, which run the same way every time |
| Gateway | An MCP server with several tools behind it. A user can have any number, each for any purpose |
| Channel | A place you talk to NetroBot from, such as web chat or Slack |
| Plugin | A part of NetroBot that can be added, replaced or deleted, such as memory, a channel or a tool |
| Skill | Written instructions that teach an agent how to do a task |

A workspace holds many agents, workflows, gateways and memories. Each belongs to exactly one workspace. Inside it, agents link to gateways and memories many to many, and a workflow can use any agent or gateway.

NetroBot is written in TypeScript throughout, which can be revisited. It starts as one service. Plugins call each other through fixed interfaces, so any one can be replaced or split out later.

## Decisions by area

### 1. Accounts and workspaces

- Sign-in uses local accounts by default. An admin can enable Firebase, with its project details, for social logins.
- NetroBot starts with a default admin and a default password, which must be changed at first sign-in. The admin creates users and groups.
- Every user gets a workspace, and so does every group. A user can create more, for example one for each client, and nothing is shared between them. It holds agents, teams, projects, workflows, gateways, memory, chats, connected accounts, keys, files, automations and spending.
- The database is SQLite by default, which needs no setup, with PostgreSQL as the option, as in OpenClaw. A NetroBot installation hosted for many people uses PostgreSQL. Every record carries its workspace ID, and PostgreSQL itself refuses to return another workspace’s records.
- Each workspace has its own encryption key and its own sandbox.

**Install and updates**

- NetroBot itself is free, and people pay the AI provider they choose. The MVP shows what each agent costs, with a cap for the month.
- It collects no usage data, not even as an option.
- Agents work while the computer is on. A home server or a cloud machine keeps them going all the time.
- NetroBot is for any user, not only developers. It installs with a normal installer, one command or a Docker image, and a guided setup opens the first time it runs.
- There are two update channels, stable and beta. NetroBot says when an update is ready, and nothing updates without the admin’s consent.
- Scheduled backups are the user's choice, and off at first.
- It makes a backup before every update, and one click goes back to the previous version. When a new version stores data differently, the update converts the existing data automatically and keeps it intact. Going back undoes the conversion. Every plugin and agent package states which NetroBot versions it works with, and NetroBot warns the admin before an update that would break one.

### 2. Agents, teams and projects

- There is one common agent type. A template presets its instructions, tools, memory and model, and all of it can be changed later.
- An agent is private to its owner by default. The owner can share it with a person or a group, either to use or to edit.
- Sharing an agent does not share the owner’s personal connections unless the owner allows it.
- Teams and projects form a matrix. A team groups members by craft, such as developers or solution architects, and spreads what each one learns to the others. A project brings members from different teams together to complete a piece of work. Agents are added to a project directly, and can work on it continuously.
- The user chooses how the agents in a project work together: a lead agent, a mesh where agents talk directly, or a fixed flow.
- Each agent keeps its own limits inside a project. A project has a daily spending limit, loop detection and a stop button.
- Agent, team and project templates can be published. They never include passwords, memory or chats.

**Tasks and hand-offs**

- Every agent has its own task list. New work goes on the list first, and the agent takes one task at a time.
- Agents can give tasks to other agents in the same project, but not across the whole workspace. Each hand-off records who gave it, who took it and why, with a short note on what is done and what is left.
- A project’s task board shows its tasks from every member’s list together.

**Handover notes**

- When a person or an agent leaves a project, NetroBot drafts a handover note. It covers finished work, open tasks, key decisions, useful artifacts and anything still waiting on someone.
- A person who is leaving can edit their note first. The note stays in the project, and whoever takes over starts from it.

**Goals**

- A user can give a project a goal instead of a list of tasks. The agents break it into tasks, show the user the list before they start, and share the tasks out.
- Serious decisions along the way go to a person for approval.

**Forking**

- An agent can be forked, which copies its setup and what it has learned about its job. The two copies then develop separately.
- A fork does not copy anyone’s private memories.

**Artifacts**

- An artifact, such as a document or a file, lives in its project and is labelled with the member and team that made it.
- Anything made outside a project goes in a general folder in the workspace.

**People as members**

- A member of a team or project can be an agent or a person, with the same task list and card. The design allows for this from the start, and people join in a later step.

**Human partners**

- Every AI agent in a project has a human partner, ideally with the same craft, such as a human developer for a developer agent. A user working alone is the partner for all their agents.
- An agent asks its partner for help when a task is complex, sensitive or important, or when it is unsure. The partner can approve it, guide the agent, or take the task over. If the partner does not reply, the agent sets the task aside, carries on with the next one and sends a reminder. After a time the user sets, it asks the project owner. It never goes ahead without an answer.
- Agents are always labelled as AI. Only a person can approve sending, posting, spending or deleting, one action at a time or with a rule they set. Permanent deletion and payments ask every time, whatever the rules say.

**Agent health**

- Each agent’s card shows a health score, based on tasks finished, corrections, errors and spending. Opening it shows the reasons behind the score.
- Asking for help does not lower the score, so agents are not pushed to guess.

**Main assistant**

- One assistant, called Netro, chats with the user and can run NetroBot: it manages agents, plugins, schedules and permissions, and passes simple tasks to the right agent. The user can still talk to any agent directly, and do everything on the screens.
- Adding plugins, giving more access, deleting and changing settings always need a click by the user. No rule or chat message can replace it.
- It is separate from the two agents below, which work only inside projects.

**Orchestrator and supervisor**

- These are two separate agents. The orchestrator plans the work and hands it out, when the project uses a lead agent.
- The supervisor watches every agent’s health, spending and loops, including the orchestrator’s. It does not hand out or do project work.
- When an agent’s health drops, the supervisor warns that agent’s human partner. It pauses an agent only if the agent is stuck in a loop or over its spending limit.

### 3. Tools, gateways and community

- There is one common gateway type, with no built-in purpose. The user decides what each one is for. Optional templates attach a starting set of tools, which can be changed later. A gateway holds the sign-ins for the tools behind it, so two gateways can use the same tool with different accounts. An account is connected once and used by any agent linked to that gateway.
- Each agent has its own permissions, such as reading email but not sending it.
- Other AI apps can use a gateway with an access key.
- The community can share plugins, skills and templates. A GitHub Pages site lists them, with no other website and no server, and a user adds them to their own NetroBot from a file or a link. Agents made only of text come in the MVP, starting with Study tracker. Packages with code come in step 8. Tools are MCP servers in any language.
- A tool plugin is an MCP server. Every other type of plugin uses one of NetroBot’s own fixed interfaces, including device control later.
- Every part of NetroBot is a plugin that is added, replaced and deleted in the web app: accounts, agents, runtime, AI providers, memory, gateways and tools, channels, automation and safety. Only a small core is fixed: it loads plugins, connects them, stores their data, checks permissions, keeps the activity log and shows the web app. The [core design](design/CORE.md) has the details, and [packages/contracts](https://github.com/ya-spark/netrobot/tree/main/packages/contracts/src) has the interfaces.
- If NetroBot cannot run without a plugin, its replacement must be added and working before the old one can be deleted. Replacing accounts or safety shows a stronger warning. If a replacement fails to start, NetroBot goes back to the one before.
- Every plugin shows its author and what it can access before it is installed. From step 8, every shared item is scanned as well.
- NetroBot can write new skills from what it learns, and shows each one before using it.

### 4. Memory

- Memory has four layers: about you, per agent, per team for best practices, and per project for facts about that work. Only general lessons move from a project to a team, not the project’s own details. Memory is a plugin that can be swapped, and memories can be exported and imported to move with it.
- What an agent learns about a person stays private to that person unless they share it. A group chat uses only shared memory.
- NetroBot saves useful things automatically, and asks first for sensitive details such as health or money.
- When someone corrects an agent, it remembers the correction and follows it next time. Each memory records where it came from. People can see, edit and delete anything saved.

### 5. Models

- Each agent can use any provider, including models on the user’s own computer, with a backup if one fails.
- The workspace admin adds the AI key, and everyone in that workspace uses it. The admin can set a spending limit.
- The agent’s admin picks its model and a limit within the workspace total. A second key can be assigned to one agent for separate billing.

### 6. API

- The web app and channels use one API with live, streaming replies.
- Other apps can connect to chosen agents. Each has its own access key, which can be cancelled at any time.

### 7. Web app

- The MVP's left pane has chat with Netro and each agent at the top, then approvals, activity, schedules, memory and skills, then permissions, plugins and settings. **Pause everything** is always visible. The [draft experience](EXPERIENCE.md#finding-your-way-around) shows it.
- The platform adds screens for teams and projects, workflows, and the community.
- On a phone the left pane folds into a menu. The platform adds a workspace switcher to it. Chat opens on Netro, the main assistant. The pane shows each agent with its avatar, and teams on the platform. The user taps one to talk, and whoever is speaking lights up. Chat is the first screen once setup is done. If something the assistant needs to work is missing, the first screen shows that setup instead. Only two things are required: a new admin password, and an AI key or a local model. The main assistant is created automatically, and everything else can be set up later. Live activity shows what every agent and workflow is doing now. Opening an agent shows its current task, each step, the tools it calls and a short reason for each. Passwords and other people’s private memories stay hidden. It works in a phone’s browser from the start.

### 8. Agent runtime and sessions

- The runtime is a plugin built on an agent framework. The MVP has two, LangGraph as the default and Strands, and the user picks one for all agents. Both are open source and need no Python. A runtime is separate from workflows.
- Whatever the runtime, tools, permissions, memory, AI models, chats and the activity log stay with NetroBot.
- NetroFlow, NetroBot’s own runtime, is kept for later. It will be proprietary and free to use, but nobody may sell or change it. Its source goes in the private `netroflow` repo, which is empty for now. None of it goes into `netrobot`, which never needs it.
- Each chat handles one message at a time, so an agent's actions in it cannot collide. Up to three jobs run at once, which the user can change.
- When the AI provider or the internet fails, a chat shows an error straight away. A scheduled job tries again a few times, then tells the user.
- Chats and activity stay until the user deletes them, or turns on clearing of old ones.
- Each agent has one main conversation that continues across channels, plus separate chats when wanted. Memory is shared between them.
- An agent can use helper agents for big jobs. Helpers get only the tools and memory that agent already has.
- Each job has a spending limit, and pauses to ask before going over it. A running job can be redirected or stopped. When an agent is unsure, it says so and asks instead of guessing.

### 9. Channels

- Web chat is part of the web app, and every other channel is a plugin. The MVP has web chat and Telegram. Slack, Discord, WhatsApp and Signal come later, as plugins.
- Each chat goes to one agent at a time, and can be switched to another.
- New senders are blocked until approved.

### 10. Automation and workflows

- Work can start from a time, an event such as a new email, or a condition such as a recruiter replying.
- A workflow is separate from an agent. The user sets its steps in advance and it runs the same way every time, while an agent decides its steps as it goes. A workflow can include an agent as a step or use none, and an agent can start a workflow. Schedules and events can start either one.
- NetroBot can read, sort, label and draft on its own. Sending, posting, deleting and spending wait for approval, unless a rule allows it.
- Incoming email is read by a restricted agent with almost no tools, because emails can hide instructions meant to trick an AI.
- Every automation keeps a history. An agent can also send a regular briefing on what needs attention.

### 11. Execution and safety

- On a user’s own computer, NetroBot can use real files, commands and the browser. It asks before running a command that is not already allowed.
- When an agent asks, the user can choose Allow once, Allow always, Deny once or Deny always. The "always" choices are saved as rules on a Permissions screen, where the user can add, change and delete them. Permanent deletion and payments ask every time, with no "always". A deny wins over an allow. Only a person can allow more, but Netro can take a permission away.
- When hosted, each workspace’s commands and browser run in its own sandbox.
- Passwords and keys are encrypted and never shown to the AI. Every action is logged, and a user can replay what an agent did and why. Simulation mode tests an agent or workflow without touching real email or data.
- Phone and desktop control will be a plugin, built later. The core only needs a place for device plugins.

## Build order

The work is split between three repos. `netrobot` is the MVP for one person on their own computer. `netroflow` is private, and kept for a runtime of our own later. `netro-platform` is private, includes the other Netro repos as git submodules, and adds everything for several people. Until step 8, the platform is only for people running it themselves, because the protection between users is not finished before then.

| Step | Repo | What is built | What users can do at the end |
| --- | --- | --- | --- |
| 1. MVP | netrobot | Sign-in and setup, web chat, starter and community agents, Claude, OpenAI, Gemini and Ollama models, AI costs with a monthly cap, two runtimes (LangGraph and Strands), memory, main assistant, gateways, permissions and approvals, Gmail, web search, opening a web page from a link, reading PDFs and images, skills, Telegram, schedules, the core and plugin interfaces, plugins screen, easy install, safe updates with backup and rollback, scheduled backups, GitHub Pages site | Ask one assistant to get their inbox sorted and replies drafted |
| 2. After the MVP | netrobot | Task lists, live activity, workflows, files and commands, browser control, new-email triggers, webhooks and conditions, Slack, Discord | Do more with their own assistant, and reach it from more places |
| 3. Platform base | netro-platform | The platform around the MVP, PostgreSQL, users and workspaces | Share one installation, each with their own walls |
| 4. Automation | netro-platform | Automation history, briefings | See what ran while they were away |
| 5. Access for other apps | netro-platform | Access for other apps | Connect their own apps to chosen agents |
| 6. Teams and projects | netro-platform | Teams, projects, goals, orchestrator, supervisor, health scores, human partners, hand-offs, handover notes, forking, artifacts, helper agents, task board, usage tracking, spending limits | Run marketing, sales and developer agents together |
| 7. Doing more | netro-platform | Sandboxes, replay, simulation mode, more models with backup | Use it for coding, research and job applications |
| 8. Community and hosting | netro-platform | Packages with plugins, agent marketplace, other people joining teams and projects, groups and sharing, Firebase, health checks, backups of every workspace, cloud backup storage | Host it for many people and share plugins |

### Later, in `netrobot`

Added as plugins or updates after the MVP. Those without an item number in the [queue](../QUEUE.md) have no spec yet.

- WhatsApp, Slack, Discord and Signal
- Voice notes and talk mode
- Browser and computer control, and file and command running
- Triggers from new email or webhooks, workflows and a task board
- Deep research, meeting notes, and image and video creation
- Skill suggestions learned from chats, and importing from Claude or OpenClaw

### Platform, paid

- Agent teams and coordination boards
- Shared dashboards, shared chat links and many users
- Isolated sandboxes and cloud backup storage

### Dropped unless users ask

- Mac, phone and watch apps
- The smaller channels: Matrix, Zalo, Nostr, LINE, Tlon, IRC, Synology Chat, Feishu and iMessage
- Fast mode, a "dreaming" memory diary, approvals by emoji and public chat links

The [queue](../QUEUE.md) splits these steps into items, each with its own spec.

## Tech stack

TypeScript throughout, on Node.js. Tool plugins are MCP servers, so they can be in any language.

| Part | Technology | Status |
|---|---|---|
| Server | Fastify 5 | In the skeleton |
| Web app | React 19, Vite 8 | In the skeleton |
| Tests and checks | Vitest, ESLint, Prettier, GitHub Actions | In the skeleton |
| Database | SQLite, or PostgreSQL when hosted for many users | Decided |
| Tools | MCP | Decided |
| Install | One command or Docker, plus an installer for Windows and Mac | Decided. The installer is recommended |
| Node.js version | 24 or newer | In the skeleton |
| SQLite access | Node's built-in SQLite, with Kysely for queries | Tested and in use |
| Agent runtime | LangGraph 1.x as the default, and Strands Agents 1.x | Decided |
| AI providers | Vercel AI SDK, inside our models plugins. Both runtimes use it through them, so a provider is added once and keys stay out of the runtime | Recommended |
| Gmail | Google's Gmail MCP server, with each person's own Google key | Decided |
| Website | GitHub Pages | Decided |
| Tool connections | The official MCP TypeScript library, v2 | Recommended |
| Checking data | Zod | Recommended |
| Live replies | Server-sent events | Recommended |
| Styling | Tailwind CSS | Recommended |
| Telegram | grammY | Recommended |
| Schedules | Croner | Recommended |
| Browser tests | Playwright | Recommended |
| Social sign-in | Firebase, optional, platform only | Decided |
| Sandboxes | Platform only, to be chosen in [043](specs/043-sandboxes.md) | Open |

Each recommendation is confirmed when its item is built. Every library must have a licence that allows use in every repo, such as MIT or Apache 2.0.

## Folder structure

**`netrobot`**, public

```
netrobot/
├── README.md
├── LICENSE              # proprietary
├── SECURITY.md          # how to report a problem, with CONTRIBUTING.md beside it
├── apps/
│   ├── server/          # API in src/api, one file for each area; live replies, startup
│   ├── web/             # screens, with images and icons in public/
│   └── cli/             # install, update, backup, rollback
├── packages/
│   ├── contracts/       # shared types and plugin interfaces
│   ├── core/            # loader, permissions, storage, events
│   ├── database/        # SQLite, migrations
│   ├── plugin-sdk/      # what plugin authors build on
│   └── ui/              # shared screen components
├── plugins/             # one folder for each type, then one for each plugin
│   ├── accounts/local/          # one local user, sign-in
│   ├── agents/default/          # agents from templates
│   ├── runtime/langgraph/       # default, runs agents
│   ├── runtime/strands/
│   ├── models/                  # Claude, OpenAI, Gemini, Ollama, one folder each
│   ├── memory/default/
│   ├── memory/simple/           # second memory plugin
│   ├── gateways/default/        # MCP connections
│   ├── tools/gmail/             # connects to Google's Gmail MCP server
│   ├── tools/web-search/
│   ├── tools/manage/            # lets the main assistant manage NetroBot
│   ├── channels/telegram/
│   ├── automation/schedules/
│   └── safety/default/          # permission rules, approvals
├── templates/           # starter agents
├── community/agents/    # agents shared by the community
├── site/                # GitHub Pages site
├── skills/              # starter skills
├── docs/                # user guides only
├── tests/               # tests of the whole app
├── scripts/             # start script
└── eslint/              # keeps plugins separate from each other
```

**`netroflow`**, private

```
netroflow/
├── README.md
├── LICENSE              # proprietary
├── src/                 # the runtime, built later
└── tests/               # its own, plus the test kit from netrobot
```

**`netro-platform`**, private

```
netro-platform/
├── README.md
├── QUEUE.md             # one queue for all repos
├── netrobot/            # git submodule: the MVP and the core
├── netro-runtime/       # git submodule: the part that runs agents
├── netro-code/          # git submodule: the coding assistant
├── netro-gateway/       # git submodule: connects agents to services
├── netroflow/           # git submodule: our own runtime, later
├── apps/
│   ├── server/          # starts the core plus the plugins below
│   ├── web/             # core screens plus teams, projects, admin
│   └── marketplace/     # agent marketplace screens
├── packages/
│   ├── contracts/       # platform-only interfaces
│   ├── database/        # PostgreSQL, platform migrations
│   └── sandbox/         # isolation between workspaces
├── plugins/             # same scheme, proprietary
│   ├── accounts/tenancy/        # users, groups, workspaces, social sign-in
│   ├── agents/teams/            # agents, teams, projects, goals, hand-offs
│   ├── runtime/orchestration/   # jobs, orchestrator, supervisor, health scores
│   ├── automation/triggers/     # events, conditions, briefings
│   ├── channels/slack/
│   ├── channels/discord/
│   └── safety/limits/           # permission rules, usage, spending limits
├── deploy/              # hosting, health checks, backups
├── docs/
│   ├── VISION.md
│   ├── PLAN.md
│   ├── design/          # the core and the plugin interfaces
│   └── specs/           # one file per queue item, for all repos
└── tests/
```

- User data is never in the repo. It is in a [data folder](#where-user-data-lives) of its own.
- Guides for users are in `docs/` in `netrobot`. The queue, plan and specs are only in `netro-platform`.
- Every plugin lives in `plugins/<type>/<name>/`, in both repos. The ones that come with NetroBot can be replaced like any other.
- The platform uses the core, and the core never mentions the platform.
- Accounts, agents, runtime, memory, gateways and safety each have one active plugin. The platform's plugin of such a type therefore replaces the one from `netrobot` and does its job as well.
- Changes to the core go into `netrobot` first, and changes to the runtime into `netroflow`. The platform is pinned to an exact version of each.
- Every repo is proprietary, with the same notice and copyright held by Yaseen M. Until 30 December 2026, `netrobot`, `netro-gateway` and `netro-runtime` used the MIT licence, and copies from before then stay under it.
- Anything in `netrobot` is public for good, so a feature that may be sold starts in the platform.

### Where user data lives

In the MVP, everything belonging to the user is in one folder, `.netrobot` in their home folder. They can choose another place. An update never overwrites it, and removing NetroBot leaves it in place unless they ask to delete it.

```
~/.netrobot/
├── key                  # opens the encrypted keys, never put in a backup
├── netrobot.db          # chats, memories, agents, rules, schedules, activity history, encrypted keys
├── files/               # documents people upload or agents create
├── plugins/             # plugins the user added, as <type>/<name>/
├── plugin-data/         # a private folder for each plugin
├── skills/              # skills the user added or accepted
├── backups/
└── logs/                # technical logs for finding faults, not the activity history
```

- Only the user's own account on the computer can open the folder.
- The main encryption key is never saved in a backup beside the data it unlocks. Where it is kept, and how a backup is opened on a new computer, is in [003](specs/003-secrets-and-activity-log.md).
- The platform keeps the same kinds of data for each workspace, in PostgreSQL and file storage on its server.

## To confirm

- [ ] Before launch, check the names NetroBot, Netro and NetroFlow for trademarks. Netro has not been checked at all yet. NetroFlow can wait until it is built. It is one letter from NetFlow, a well-known name for network traffic software, so check it with care.
- [ ] Anyone can publish tools, skills and templates that pass the scan. Every other type of plugin also needs a manual review, and only the admin can install it on a hosted NetroBot installation.
- [ ] Before NetroFlow is published, which is not part of the MVP, a lawyer checks the [draft NetroFlow EULA](legal/NETROFLOW-EULA-DRAFT.md), and Yaseen answers the questions at its end.
- [ ] Before launch, ask Google or a lawyer how long chats that quote an email may be kept, under [Google's rules for AI tools](specs/012-gmail.md#googles-rules-for-ai-agents).
- [ ] Before a wide launch, someone outside the project [checks the security](specs/066-security-and-community-files.md).
- [ ] The platform's public name. Suggested: Netro Platform. Yaseen will plan this later.

## OpenClaw checklist

Each OpenClaw area reviewed, and where it goes. “First” means steps 1 to 8 of the build order. Some are [dropped unless users ask](#dropped-unless-users-ask).

| OpenClaw capability | Plan area | Timing |
| --- | --- | --- |
| [Several agents, each with its own setup](https://github.com/openclaw/openclaw/blob/main/docs/concepts/multi-agent.md) | 2 | First |
| [Agent templates](https://github.com/openclaw/openclaw/blob/main/docs/concepts/agents-and-templates.md) | 2 | First |
| [Shared use by several people](https://github.com/openclaw/openclaw/blob/main/docs/concepts/multi-user.md) | 1, 2 | First |
| [MCP tools](https://github.com/openclaw/openclaw/blob/main/docs/tools/mcp.md) and [acting as an MCP server](https://github.com/openclaw/openclaw/blob/main/docs/cli/mcp/serve.md) | 3 | First |
| [Skills](https://github.com/openclaw/openclaw/blob/main/docs/tools/skills.md) | 3 | First |
| [Skills it learns itself](https://github.com/openclaw/openclaw/blob/main/docs/tools/self-learning.md) | 3 | First |
| [Community plugins](https://github.com/openclaw/openclaw/blob/main/docs/plugins/community.md) | 3 | First |
| [Web search and page reading](https://github.com/openclaw/openclaw/blob/main/docs/tools/web.md) | 3 | First |
| [Memory, user profile and daily notes](https://github.com/openclaw/openclaw/blob/main/docs/concepts/memory.md) | 4 | First |
| [Reminders tied to an event](https://github.com/openclaw/openclaw/blob/main/docs/concepts/standing-intents.md) | 4, 10 | First |
| [Knowledge wiki](https://github.com/openclaw/openclaw/blob/main/docs/plugins/memory-wiki.md) | 4 | Later |
| [Many model providers](https://github.com/openclaw/openclaw/blob/main/docs/concepts/model-providers.md) with [fallback](https://github.com/openclaw/openclaw/blob/main/docs/concepts/model-failover.md) | 5 | First |
| [Local models](https://github.com/openclaw/openclaw/blob/main/docs/gateway/local-models.md) | 5 | First |
| [Usage tracking](https://github.com/openclaw/openclaw/blob/main/docs/concepts/usage-tracking.md) | 5 | First |
| [Subscription sign-in for models](https://github.com/openclaw/openclaw/blob/main/docs/concepts/oauth.md) | 5 | Later |
| [Image, video, music and speech](https://github.com/openclaw/openclaw/blob/main/docs/tools/media-overview.md) | 5 | Later |
| [Access for external apps](https://github.com/openclaw/openclaw/blob/main/docs/gateway/external-apps.md) | 6 | First |
| [OpenAI-compatible API](https://github.com/openclaw/openclaw/blob/main/docs/gateway/openai-http-api.md) | 6 | Later |
| [Health checks](https://github.com/openclaw/openclaw/blob/main/docs/gateway/health.md) and [backups](https://github.com/openclaw/openclaw/blob/main/docs/cli/backup.md) | 6 | First |
| [Web interface](https://github.com/openclaw/openclaw/blob/main/docs/web/control-ui.md) | 7 | First |
| [Dashboards](https://github.com/openclaw/openclaw/blob/main/docs/web/dashboards.md), [voice](https://github.com/openclaw/openclaw/blob/main/docs/nodes/talk.md) and [terminal interface](https://github.com/openclaw/openclaw/blob/main/docs/web/tui.md) | 7 | Later |
| [Phone and desktop apps](https://github.com/openclaw/openclaw/blob/main/docs/platforms/index.md) | 7 | Mac and phone apps dropped unless users ask |
| [Sessions that follow you](https://github.com/openclaw/openclaw/blob/main/docs/concepts/main-session.md) and [chat search](https://github.com/openclaw/openclaw/blob/main/docs/concepts/session-search.md) | 8 | First |
| [Summarising long chats](https://github.com/openclaw/openclaw/blob/main/docs/concepts/compaction.md) | 8 | First |
| [Helper agents](https://github.com/openclaw/openclaw/blob/main/docs/tools/subagents.md), [goals](https://github.com/openclaw/openclaw/blob/main/docs/tools/goal.md) and [steering](https://github.com/openclaw/openclaw/blob/main/docs/tools/steer.md) | 8 | First |
| [33 channels](https://github.com/openclaw/openclaw/blob/main/docs/channels/index.md) | 9 | Web chat and Telegram first, Slack, Discord, WhatsApp and Signal later, smaller ones dropped unless users ask |
| [Approving new senders](https://github.com/openclaw/openclaw/blob/main/docs/channels/pairing.md) and [group chats](https://github.com/openclaw/openclaw/blob/main/docs/channels/groups.md) | 9 | First |
| [Schedules, webhooks and hooks](https://github.com/openclaw/openclaw/blob/main/docs/automation/index.md) | 10 | First |
| [New-email triggers](https://github.com/openclaw/openclaw/blob/main/docs/automation/cron-jobs/gmail.md) | 10 | First, with Gmail |
| [Fixed workflows](https://github.com/openclaw/openclaw/blob/main/docs/tools/lobster.md) | 10 | First |
| [Commands](https://github.com/openclaw/openclaw/blob/main/docs/tools/exec.md) and [browser control](https://github.com/openclaw/openclaw/blob/main/docs/tools/browser.md) | 11 | First |
| [Sandboxes](https://github.com/openclaw/openclaw/blob/main/docs/gateway/sandboxing.md) and [approvals](https://github.com/openclaw/openclaw/blob/main/docs/tools/exec-approvals.md) | 11 | First |
| [Secrets](https://github.com/openclaw/openclaw/blob/main/docs/gateway/secrets.md) and [audit history](https://github.com/openclaw/openclaw/blob/main/docs/gateway/audit.md) | 11 | First |
| [Control of paired phones and computers](https://github.com/openclaw/openclaw/blob/main/docs/nodes/index.md) | 11 | Later, as a plugin |

NetroBot adds separate workspaces for people who don’t trust each other, which OpenClaw’s docs say [one shared gateway does not support](https://github.com/openclaw/openclaw/blob/main/docs/gateway/security/trust-model.md). No built-in job search or resume feature was found in those docs either.

This compares areas, not every one of the [2,072 capabilities](https://github.com/openclaw/openclaw/blob/main/docs/maturity/taxonomy.md) OpenClaw counts. It draws on the docs for version 2026.12.17: the main overview pages were read, most other pages only by their one-line summary, and OpenClaw was not run. Details should be checked again as each area is designed.
