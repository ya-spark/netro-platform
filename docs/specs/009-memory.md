# 009. Memory

An agent remembers what matters.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [006 Agents and templates](006-agents-and-templates.md), [007 Web app and chat](007-web-app-and-chat.md)

## What it does

- Useful things are saved automatically. Sensitive details need a yes first.
- Corrections are remembered and followed.
- Each memory shows where it came from.
- Nothing from Gmail is saved by itself, and disconnecting Gmail deletes what came from it, because of [Google's rules](012-gmail.md#googles-rules-for-ai-agents).
- Memory is a plugin behind a fixed interface, so it can be swapped. A second, simple memory plugin is included to prove it.
- Memories can be exported and imported, so they can move to another memory plugin. They can also be exported as text files that anyone can read.

## Done when

- [x] Something learned in one chat is used in another.
- [x] You can see, edit and delete every memory, and a deleted one is not used again.
- [x] Both memory plugins pass the same tests.
- [x] Memories exported from one plugin and imported into the other keep their text, source and corrections.

## Decided while building

- Built and merged ([netrobot PR 10](https://github.com/ya-spark/netrobot/pull/10)).
- Saving by itself costs one extra AI request per message, and can be turned off.
- Only the user's own messages are read for this, so nothing from tools or Gmail is saved by itself.
- Sensitive memories wait on the Memory screen for a yes. The AI model judges what is sensitive.
- The small test model often answers in the wrong form, and then nothing is saved.
- Still to do with [012](012-gmail.md): delete what came from Gmail on disconnect.
