# Vision

Netro is a platform where people and AI agents work side by side to get real work done.

## Who it is for

- **Anyone** who wants an assistant for email, social media, job search and resumes. They do not need to be a developer or good with computers.
- **Developers** who want an assistant that works in their own code.
- **A small business or team** that wants agents for roles such as marketing, sales and development, working alongside its people.
- **Builders** who want to share tools, skills and agents with others.

Which of these comes first is [still open](#still-open).

## What it is made of

- **Netro Assistant** is the agent everyone starts with. It chats with you as soon as you open Netro. We set it up and look after it.
- **Netro Agents** are the ones you create or customise yourself. They run on the same runtime as the Assistant.
- **Netro Gateway** connects agents to services such as Gmail, over MCP. It grows out of today's Gateways page into a part of its own, which the Assistant, your agents and Netro Code all use.
- **Netro Code** is a coding assistant, used on its own or inside VS Code. It shares the runtime, the AI models and Netro Gateway.
- **Netro runtime** is the part underneath that runs agents. It holds the jobs, permissions, memory, costs and AI models that the Assistant, your agents and Netro Code all share, so each is built once and works the same everywhere. You never see it as a product of its own.

The runtime works with an agent framework that you choose. LangGraph comes first, and we do not write a basic one of our own. **Netroflow**, our own framework, is a later option that nothing depends on. Where the product shows it before then, it is marked "under development".

## How it feels to use

You open Netro and chat with Netro Assistant. You ask for help with your email, and it sets up an agent for it, passes on the work and brings back the result. You can watch each step, or talk to any agent yourself. Drafted replies wait for your yes before they are sent. The [draft experience](EXPERIENCE.md) walks through it.

As you trust it with more, you add agents to a project and give them a goal. They split up the work, hand tasks to each other, and ask a person when something is sensitive or unclear.

For code, you open a folder or repo in Netro Code. It becomes a project with its own rules and memory. Netro Code searches the codebase, uses the terminal, and shows each change for you to review before it goes into git or a pull request. You choose how freely it works: only plan, ask at each step, or run on its own within safety limits.

## What we hold to

- **People decide.** Only a person can approve sending, posting, spending or deleting, one action at a time or with a rule they set. Agents are always labelled as AI.
- **Nothing is hidden.** Anyone can see what their agents are doing, what they did and why.
- **Your data is yours.** It can run on your own computer, and each workspace is closed to every other.
- **Your choice of AI.** It works with any provider, or with a model on your own computer. The agent framework is your choice too.
- **Easy to extend.** Plugins can be replaced, and the community can add to them.

## Where it is going

| Priority | Repo | What it is |
| --- | --- | --- |
| 1 | `netrobot` | Netro Assistant and Netro Agents, open source, for one person on their own computer. It starts with email. |
| 2 | `netro-code` | Netro Code. The command line tool comes first. The VS Code extension and a Code section in the app are built on it. |
| Before 2 | `netro-runtime` | The shared runtime. It is inside `netrobot` today, and moves to its own repo before Netro Code is built. Its [plan](https://github.com/ya-spark/netro-runtime/blob/main/docs/PLAN.md) says what moves and when. |
| Alongside 1 and 2 | `netro-gateway` | Netro Gateway, which grows with what the other two need. |
| 4 | `netroflow` | Netroflow, the optional framework. |
| Not set | `netro-platform` | Adds more users, automation, more channels, teams and projects, then hosting for many people and a marketplace for agents. |

## Still open

- Which group of people to aim at first.
- Which parts are open source and which are paid.
- Where `netro-platform` comes in the priorities.

The [plan](PLAN.md) has the details, and the [queue](../QUEUE.md) has the work. Both were written before Netro Code, Netro Gateway and the runtime had their own repos, and still call the product NetroBot. Where they differ from this page, this page is right.
