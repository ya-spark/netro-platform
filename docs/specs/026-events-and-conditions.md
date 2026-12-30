# 026. Events and conditions

Work starts when something happens.

- **Step:** 2. After the MVP, in netrobot
- **Repo:** `netrobot`
- **Needs:** [021 Workflows](021-workflows.md), [013 Schedules](013-schedules.md)

## What it does

- A new email, a webhook, or a condition such as a recruiter replying.
- Content from outside is treated as information, never as instructions.
- A reminder can be tied to an event.

## Done when

- [x] One event starts one run, even if it is delivered twice.
- [x] A webhook without the right key is refused.
