# 016. Telegram

You can chat with Netro and your other agents from your phone.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [007 Web app and chat](007-web-app-and-chat.md), [011 Permissions and approvals](011-permissions-and-approvals.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- Messages, files, and buttons to allow or deny once. Rules are saved only in the web app.
- It comes with NetroBot, and is off until you add it.
- Built on one channel interface, which Slack and Discord use later.
- A chat starts with Netro once it is built. Each chat goes to one agent at a time, and can be switched to another.
- New senders are blocked until approved. Only your own Telegram account, linked in the web app, can answer approvals.
- Changes that need a click in the web app cannot be confirmed here. Telegram says so, and they wait.

## Done when

- [ ] A chat started on the web continues in Telegram.
- [x] An approval given in Telegram counts only from the owner's linked account, not from any other approved sender.
- [x] An email draft can be read in full before allowing it to be sent.
- [x] A message from an unknown sender never reaches an agent.

## Decided while building
- It is off until a bot token is entered on its card under Plugins.
- Senders wait under Plugins. The owner marks their own account with "This is me".
- A chat from the web is carried on with /chats and /open, which only the owner can use. Not yet tried with a real bot.

