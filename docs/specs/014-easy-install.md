# 014. Easy install

Anyone can install NetroBot, without knowing how computers work.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md)

## What it does

- For most people, a normal installer for Windows and Mac: download it from the [GitHub Pages site](067-github-pages-site.md), open it, and NetroBot starts in the browser. It adds an icon to open it again.
- For people who prefer it, one command, or a Docker image. Nothing needs Python, because both runtimes are written in TypeScript.
- The program and the user's [data folder](../PLAN.md#where-user-data-lives) are kept apart. With Docker, the data folder is on the computer, not inside the container.
- The guided setup opens on first run.
- Agents work only while the computer is on and awake, and setup says so. For agents that never stop, install NetroBot on a small home server or a cloud machine, with the same command or Docker. A guide covers both. On a cloud machine, the web app stays closed to the internet, and you reach it through a private connection such as SSH.
- NetroBot collects no usage data, not even as an option. It has no server of its own, and contacts only the services you connect and GitHub for updates.
- To move to a new computer, install NetroBot there and restore a backup.
- In Settings, the owner can let other devices on the home network open the web app, such as a phone. It is off at first.

## Done when

- [ ] Someone who has never used a command line installs it and gets a first reply without help.
- [ ] Nothing has to be installed first, such as Node.js.
- [ ] Installation works on clean Windows, Mac and Linux computers.
- [ ] Removing NetroBot keeps the data folder unless the user asks to delete it.
- [ ] By default it can be reached only from the same computer.
- [ ] With the setting on, a phone on the same network can sign in. The recovery page stays closed to it.
- [ ] A test of a new installation shows no connection to anything except the services you connect and GitHub.
- [ ] Following the guide, NetroBot runs on a cloud machine and cannot be reached from the internet.

## To decide

- Whether to pay for the signing certificates that stop Windows and Mac from warning people about the installer. Check the current cost when this item starts.
- How the connection from another device is encrypted.

## Decided while building
- Downloads carry their own Node.js: a Windows installer, a Mac disk image, a Linux archive, a one-line installer and a Docker image. The Package workflow builds and starts them on each system.
- A release is made when a version tag is pushed. None has been pushed yet.
- Signing certificates are not bought, so Windows and Mac warn on first open. This is for Yaseen to decide.
- Another device connects over HTTPS with a certificate made on the computer. It warns once.
- Not yet tried by a person on a clean computer or a real phone.
