# Core and plugin interfaces

NetroBot is a small fixed core, and everything else is a plugin. This page says what the core does, what a plugin must provide, and what happens when things change or go wrong. The interfaces themselves are in [packages/contracts](https://github.com/ya-spark/netrobot/tree/main/packages/contracts/src).

**Since December 2026** the core is split in two, and most of it is in [`netro-runtime`](https://github.com/ya-spark/netro-runtime/blob/main/docs/PLAN.md), so that Netro Code can use it too. "Runtime" now means all of that part, and LangGraph and Strands are "agent framework" plugins. The rules on this page stay the same.

## The core

The core does only what plugins cannot safely do for themselves.

| Part | What it does |
| --- | --- |
| Loader | Reads, starts, stops, replaces and restarts plugins |
| Registry | Knows which plugin is active for each type, and connects one plugin to another |
| Permission gate | Checks every call, and stops any action the safety plugin has not allowed |
| Storage | The database, chats, files, secrets, private folders and backups, kept apart for each plugin and workspace |
| Events | Tells plugins what has happened |
| Activity log | Records every action, including failed and refused ones. Only the core writes to it |
| Web app | The standard screens, the Plugins screen, settings forms and the recovery page |

The core has no AI, memory or email features of its own. It draws the Chat screen and keeps the chats, and the agent framework plugin runs the agents.

**Safety is a plugin, but the gate is not.** The safety plugin decides what is allowed and what needs a person. The core enforces the answer. If there is no safety plugin, or it does not answer, the action is refused.

**Standard screens belong to a type, not to one plugin.** The Memory screen works with any memory plugin, so replacing one does not remove its screen.

## Plugin types

| Type | Active at once | Must provide | Data moves when replaced |
| --- | --- | --- | --- |
| Accounts | One | Sign-in, users, workspaces, who may do what | Yes |
| Agents | One | Create, change and delete agents, and templates | Yes |
| Agent framework | One | Start, watch, redirect, pause, continue and stop jobs | No data. The core keeps the chats, and unfinished jobs are finished or cancelled first |
| Memory | One | Save, recall, list, change and delete | Yes |
| Gateways | One | Group tools, link them to agents, pass on calls | Yes |
| Safety | One | Decide on each action, keep the permission rules, and handle approvals | Yes |
| Models | Many | List models, and run one with live output | No data |
| Tools | Many | Any MCP server | Sign-ins belong to a gateway, and a different tool needs a new sign-in |
| Channels | Many | Receive and send messages | Its sign-ins stay with it |
| Automation | Many | Rules that start work, and their history | Yes |

At least one working plugin is required for every type except tools, channels and automation. The web app always offers chat, so NetroBot can be used with no channel installed.

Every plugin also reports its health and which optional features it has.

## A plugin package

A package holds a manifest, `netro.plugin.json`, and the code. The manifest gives the plugin's id, type, author, version, the runtime and interface versions it works with, its permissions and its settings.

The core reads the manifest without running the plugin. That lets the Plugins screen show everything before the owner agrees to install it.

## How plugins talk to each other

- **Plugins never import each other.** A plugin asks the core for the active plugin of a type, and gets its interface.
- **Calls ask, events tell.** A call expects an answer. An event only says that something has happened, and no plugin may depend on another one reacting.
- **Every call carries a scope**, which says which workspace, user, agent and job it is for. Only the core can make one, so a plugin cannot reach another workspace by changing it.
- **Calls pass plain data only.** The same plugin can then run inside the main process or in its own, with no change to its code.
- **Every call has a time limit**, and errors have one shape with a message that is safe to show.

## Where plugins run

- **Plugins that come with NetroBot** run inside the main process, because they are tested with it.
- **Added plugins** each run in their own process. A crash or a hang then stops only that plugin.
- **Tool plugins** are MCP servers, which already run separately. The core starts one copy for each sign-in, and gives it only that one, so two accounts never mix.

A separate process protects against mistakes, not against a harmful plugin. On a user's own computer, a harmful plugin could still read files or use the network without asking. Node.js says the same of [its own permission feature](https://nodejs.org/api/permissions.html). Full protection needs the sandboxes in [043](../specs/043-sandboxes.md). Until then, the Plugins screen must say that adding a plugin is like installing any program.

## What plugins may do

- A plugin lists what it needs: other plugin types, events, internet hosts, folders and programs. Anything else is refused by the core.
- The owner sees the list in plain words before installing. If an update asks for more, it waits until the owner agrees.
- Actions with an effect outside NetroBot, such as sending or deleting, go through the gate. The core adds it wherever a plugin uses a tool or sends a channel message, so a plugin cannot forget it.

## What agents may do

A person controls what each agent may do. Every action by an agent gets one of three answers: **allow**, **ask** or **deny**.

**When an agent asks**, the person sees exactly what will happen, and chooses:

| Choice | What it does |
| --- | --- |
| Allow once | This exact action goes ahead. If its content changes, the agent must ask again |
| Allow always | It goes ahead, and a rule is saved. Not offered for permanent deletion or payments |
| Deny once | It does not go ahead |
| Deny always | It does not go ahead, and a rule is saved |

**A rule says who, what and where.** For example: "Assistant may send email from the work account to sam@example.com". "Always" starts with the narrowest rule, for this agent, this action and this target. The person can widen it before saving.

**How rules combine:**

1. If any matching rule says deny, the answer is deny.
2. Otherwise, permanent deletion and payments always ask. No rule can allow them in advance, and the core checks this itself, so a safety plugin cannot skip it.
3. Otherwise, if any says ask, the agent asks.
4. Otherwise, if any says allow, it goes ahead.
5. With no matching rule, reading and drafting are allowed, small changes such as labels are allowed, and sending, posting, spending, deleting and running commands ask.

When an action has several targets, the strict side wins. An email to two people is allowed only if the rule covers both, and is denied if a deny rule covers either one.

**Rules stay under the person's control:**

- The Permissions screen lists every rule. Each can be changed or deleted, and new ones can be added before an agent ever asks.
- Changes apply to the next action. Requests still waiting are checked again, but an action that has already happened cannot be undone.
- Only a signed-in person can allow more. An agent can suggest a rule, but the person must confirm it with a click. An agent that manages NetroBot can take a permission away by itself. Deleting a rule that says ask or deny would allow more, so it needs a click.
- The activity log shows which rule or which person allowed or refused each action, and keeps the wording of the rule at that time.
- A tool that does not say what it does, or that is not trusted, always asks until a rule covers it.

## Changes to NetroBot itself

The [main assistant](../specs/059-main-assistant.md) can manage agents, plugins, schedules and permissions. It is an ordinary agent, linked to a gateway whose tools ask the core for a change. Only a plugin that the owner has allowed to manage NetroBot can ask.

The core puts each change in one of three groups:

- **Goes ahead:** looking things up, passing on a task, pausing work, and taking a permission away by adding a deny rule or deleting an allow rule.
- **Follows the rules:** creating or changing agents and schedules, as long as no agent gets more access. The person is asked, and can choose Allow always.
- **Needs a click:** adding, replacing or deleting plugins, giving more access or permission, adding or changing skills, resuming after a pause, any other deletion, and changing sign-ins, keys or settings.

A change that needs a click waits in the core, not in the safety plugin. The core shows the exact change in the web app, and accepts an answer only from the owner's signed-in session. The answer works once, for that change only, and runs out after a day. No rule, plugin or chat message can stand in for it. Replacing the accounts or safety plugin also asks for the password.

When it is not clear which group a change belongs to, it needs a click.

## Agent frameworks

An agent framework plugin joins an agent framework to NetroBot. The MVP has two, [LangGraph](../specs/005-agent-runtime.md) as the default and [Strands](../specs/062-strands-runtime.md), and [NetroFlow](../specs/063-netroflow-runtime.md) may come later. The interface has to suit all of them.

| Need | Strands (TypeScript) | LangGraph (TypeScript) | What our interface does |
| --- | --- | --- | --- |
| Tools through our gateway | Takes our own tools | Takes our own tools | The framework plugin gets tools only from the gateway |
| Our AI models | Takes a model class of our own | Takes a model class of our own | The framework plugin calls the models plugin |
| Wait hours for approval | [Interrupts](https://strandsagents.com/docs/user-guide/concepts/interrupts/) end the run, and a saved session continues it | [Interrupts](https://docs.langchain.com/oss/javascript/langgraph/interrupts) save the state, and wait as long as needed | The job ends as "waiting", and the core continues it with the answers |
| After a restart | Continues from the saved session. The waiting tool starts again | Continues from the [saved state](https://docs.langchain.com/oss/javascript/langgraph/checkpointers). The waiting step starts again from its beginning | Every tool call has a fixed id, so it never acts twice |
| Live replies | Yes | Yes | The same step types for both |
| Stop | At the next safe point. A tool already running may finish | Takes a stop signal | The core also refuses any further action |
| Python needed | No | No | None |

**Changes this makes to the interface**, made in [056](../specs/056-plugin-interfaces.md):

1. Every tool call carries a call id that stays the same when it is tried again. The core returns the saved result if that call has already been done.
2. The framework plugin gets a "continue" call that takes one or more answered approvals. It cannot rely on an event, because no plugin may depend on one.
3. Chats and messages move from the framework plugin to the core. The plugin is given the chat so far, and adds to it.
4. The state of an unfinished job is kept in the core's storage as a block that only its framework plugin understands. It never moves to another one.
5. A framework plugin lists its unfinished jobs, so they can be finished or cancelled before it is replaced or its framework is updated.
6. AI requests go through the core, which counts their cost and stops them at the [monthly cap](../specs/064-ai-costs-and-monthly-cap.md).
7. A tool says whether it can delete for good or pay.
8. The manifest file and its fields use the name NetroBot, singular. The draft still has the old name.

**What was checked:** the current docs of both, and one throwaway test of Strands 1.29 with a made-up AI model. It asked for three tools at once, waited for approval, was closed, and continued in a new process with nothing repeated. LangGraph 1.8.2 [passed the same test](../specs/005-agent-runtime.md#proved-before-building), and also a crash in the middle of an action.

## Pausing everything

**Pause everything** is held by the core, so it works even if a plugin does not listen. Running jobs stop before their next action and continue after a resume, and nothing new starts. Netro can still answer, but it cannot act or resume.

## Data and settings

- Each plugin has its own records, with search, and its own private folder. It cannot see another plugin's.
- The core stores the records, so plugins work the same on SQLite and PostgreSQL.
- When a plugin stores its data differently, its version number goes up by one, and it brings a step forward and a step back.
- Each type that holds data has a standard format for moving it, so a memory plugin can take over from any other.
- Files that people upload or agents create are kept by the core, and plugins pass them on by id.
- Skills are folders in the shared `skills/` folder, looked after by the agents plugin. A replacement finds them in the same place.
- A plugin describes its settings, and the core draws the form. Fields marked secret go to the encrypted store.

## Interface versions

- Each type's interface has its own version number.
- **Small changes only add.** New calls are optional features, so existing plugins keep working.
- **A breaking change gets a new major version.** The core supports the previous one as well, for at least one major release of NetroBot, and the Plugins screen warns which plugins need an update.
- Interfaces stay drafts while the MVP is built, and can change freely. They become version 1 at the first public release.
- Every type has a test kit. A plugin author runs it to prove that a plugin works, and NetroBot runs the same kit on its own plugins.

## Replacing a plugin

1. The core checks the package and makes a backup.
2. The new plugin starts beside the old one, and must report that it is healthy.
3. New work waits while running work finishes. Work that takes too long is paused, not lost.
4. The data is copied in the standard format. If anything cannot move, the owner sees what, and decides whether to go on.
5. The core switches to the new plugin.
6. The old plugin and its data stay until the owner deletes them. One click goes back.

If any step before the switch fails, the old plugin simply carries on.

## When a plugin fails

| What happens | What the core does |
| --- | --- |
| It does not start in 30 seconds | Turns it off. A required type goes back to the last plugin that worked |
| It crashes | Restarts it, up to 3 times in 10 minutes, then treats it as failed to start |
| A call takes too long | Ends the call with an error. The job can retry or ask the user |
| An event handler fails | Logs it. Other plugins are not affected |
| The safety plugin does not answer | Refuses the action |
| NetroBot itself does not start | Opens the recovery page, running only the plugins it came with |

These limits are starting points, and can be tuned once real plugins exist.

The recovery page has its own sign-in, because the accounts plugin may be the broken part. Setup shows a recovery code once, and a new one can be made with the command-line tool on the same computer. The same tool resets a forgotten password, without losing data. Deleting a plugin that came with NetroBot switches it off and hides it. A copy always stays, for recovery and so that it can be added again.

## What was tested

A small throwaway prototype tried the riskiest parts, using Node.js 22 and a cut-down version of these interfaces:

- A plugin that failed or hung at start was refused, and the old one carried on.
- 500 memories moved unchanged from one memory plugin to another that stores them differently.
- A crash, a hang and a changed scope each became a clean error, and the core kept running.
- With no safety plugin, the action was refused.
- A call to a separate process took about 0.05 milliseconds, which is too little to notice.

It did not test live output under load, large files, PostgreSQL, or Windows and Mac.

## Learned from OpenClaw

- **Kept:** a manifest that is read before any code runs, plugin types with a single active plugin, and letting running work finish before a plugin is replaced.
- **Changed:** its plugins run inside the main process, and its docs call all plugin interfaces experimental. Here, added plugins run separately, and interfaces get a version that is kept.
