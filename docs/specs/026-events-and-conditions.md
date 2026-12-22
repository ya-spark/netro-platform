# 026. Events and conditions

Work starts when something happens.

- **Step:** 4. Automation
- **Repo:** `netrobots-platform`
- **Needs:** [021 Workflows](021-workflows.md), [023 Platform skeleton](023-platform-skeleton.md)

## What it does

- A new email, a webhook, or a condition such as a recruiter replying.
- Content from outside is treated as information, never as instructions.
- A reminder can be tied to an event.

## Done when

- [ ] One event starts one run, even if it is delivered twice.
- [ ] A webhook without the right key is refused.
