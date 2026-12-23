# 008. Sign-in and setup

Only the owner gets in, and reaches a working assistant quickly.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [004 AI model](004-ai-model.md), [007 Web app and chat](007-web-app-and-chat.md), [058 Replace and recover](058-replace-and-recover.md)

## What it does

- One owner account. Its default password must be changed at first sign-in.
- Setup is for anyone, not only people who work with computers. It explains what an AI key is, links to the page where each provider gives one, and checks that it works.
- Setup requires only a new password, and an AI key or a local model.
- If you forget your password, run `netrobot reset-password` on the computer that runs NetroBot. You set a new one, all other sessions are signed out, and nothing is lost. It cannot be done from the web app or another device.
- Setup shows a recovery code once, for the recovery page.
- Chat is the first screen once setup is done.

## Done when

- [x] Nothing else works until the default password is changed.
- [x] Repeated wrong passwords are slowed down.
- [x] A new owner gets a first reply after completing only the two required steps.
- [x] After a password reset, every chat, memory and connected account still works, and the Activity screen shows the reset.

## Decided while building

- Built and merged ([netrobot PR 9](https://github.com/ya-spark/netrobot/pull/9)).
- The first password is `netrobot`. Sign-in lasts 30 days.
- Sign-in is the `local-accounts` plugin. The core keeps the sessions.
- The command is `npm start -- reset-password` until [014](014-easy-install.md) installs a `netrobot` command.
- Suggested local models: `qwen3.5:4b` (8 GB of memory), or `qwen3.5:9b` (16 GB). Not yet tried here.
- A password can be changed only at first sign-in or with the reset command.
- Still to do: check real provider keys, and reset with memory and connected accounts once they exist.
