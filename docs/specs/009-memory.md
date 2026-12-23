# 009. Memory

An agent remembers what matters.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [006 Agents and templates](006-agents-and-templates.md)

## What it does

- Useful things are saved automatically. Sensitive details need a yes first.
- Corrections are remembered and followed.
- Each memory shows where it came from.
- Memory is a module behind a fixed interface, so it can be swapped. A second, simple memory module is included to prove it.
- Memories can be exported and imported, so they can move to another memory module.

## Done when

- [ ] Something learned in one chat is used in another.
- [ ] You can see, edit and delete every memory, and a deleted one is not used again.
- [ ] Both memory modules pass the same tests.
- [ ] Memories exported from one module and imported into the other keep their text, source and corrections.
