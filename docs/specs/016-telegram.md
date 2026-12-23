# 016. Telegram

Users can talk to their agents in Telegram.

- **Step:** 2. Everyday extras
- **Repo:** undecided, `netrobot` or `netrobots-platform`
- **Needs:** [007 Web app and chat](007-web-app-and-chat.md), [011 Permissions and approvals](011-permissions-and-approvals.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- Messages, files, and buttons to allow or deny once. Rules are saved only in the web app.
- Built on one channel interface, which Slack and Discord use later.
- Each chat goes to one agent at a time, and can be switched to another.
- New senders are blocked until approved.

## Done when

- [ ] A chat started on the web continues in Telegram.
- [ ] An approval given in Telegram counts only from an approved sender.
- [ ] A message from an unknown sender never reaches an agent.
