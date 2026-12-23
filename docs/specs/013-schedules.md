# 013. Schedules

Work starts at the right time.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [011 Permissions and approvals](011-permissions-and-approvals.md)

## What it does

- A schedule starts an agent, once or repeatedly. [Workflows](021-workflows.md) can be started the same way once they exist.
- If the AI provider or the internet is down, a scheduled job waits and tries again, up to four times: after 1, 5, 15 and 60 minutes. The times can be tuned later. If it still fails, NetroBot tells you in chat, and in Telegram if you use it, with a **Run now** button. No job is skipped silently.
- Trying again picks up where the job stopped, and never repeats an action already done. A wrong key or a reached [monthly cap](064-ai-costs-and-monthly-cap.md) is not retried, because it needs you.
- A history shows each run and its result.

## Done when

- [x] Times follow your time zone, including daylight saving.
- [x] Pause everything also holds back schedules.
- [x] With the AI provider cut off and back within the hour, the job finishes by itself. If it stays off, you are told once.
- [x] A run missed while the computer was off, or while everything was paused, is reported, not silently skipped.

## Decided while building

- A run that starts more than three minutes late counts as missed. It is reported in the schedule's chat, not started.
- Each schedule writes to its own chat.
- Retries were tested with a stand-in failure, not by cutting off a real provider. Telling you in Telegram comes with 016.

