# 014. One-line install

Anyone can install NetroBots.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md)

## What it does

- One command, or a Docker image. Nothing needs Python, because both runtimes are written in TypeScript.
- The program and the user's [data folder](../PLAN.md#where-user-data-lives) are kept apart. With Docker, the data folder is on the computer, not inside the container.
- The guided setup opens on first run.
- To move to a new computer, install NetroBots there and restore a backup.
- In Settings, the owner can let other devices on the home network open the web app, such as a phone. It is off at first.

## Done when

- [ ] Installation works on clean Windows, Mac and Linux computers.
- [ ] Removing NetroBots keeps the data folder unless the user asks to delete it.
- [ ] By default it can be reached only from the same computer.
- [ ] With the setting on, a phone on the same network can sign in. The recovery page stays closed to it.

## To decide

- How the connection from another device is encrypted.
