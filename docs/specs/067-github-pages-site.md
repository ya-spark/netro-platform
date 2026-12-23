# 067. GitHub Pages site

People can see what NetroBot is, install it, and find community agents.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [014 Easy install](014-easy-install.md), [065 Starter and community agents](065-starter-and-community-agents.md), [066 Security and community files](066-security-and-community-files.md)

## What it does

- A small site on GitHub Pages, built from the `netrobot` repo. There is no other website and no server.
- It is written for any user, in plain words. It has a short introduction, the installer and the install command, the user guides, and a short demo video.
- It lists the community agents, and later skills and plugins. The list is made from the files in the repo.
- Each entry shows the author, what it does and what it asks for, with a link to paste into NetroBot.
- It has no tracking and no cookies.

## Done when

- [ ] Someone new can go from the site to a first reply without other help.
- [ ] An agent accepted by pull request appears on the list by itself.
- [ ] The site loads nothing from any other company.

## To decide

- Where to announce the launch.

## Decided while building
- The site is built from the repository by a script and published by GitHub Actions once Pages is turned on in the repository's settings (Settings, Pages, Source: GitHub Actions).
- Not done: the demo video, and listing skills and plugins (there are no community ones yet). Where to announce is still open.
