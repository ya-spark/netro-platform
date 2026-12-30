# 021. Workflows

Users can set steps that run the same way every time.

- **Step:** 2. After the MVP, in netrobot
- **Repo:** `netrobot`
- **Needs:** [011 Permissions and approvals](011-permissions-and-approvals.md), [013 Schedules](013-schedules.md), [020 Live activity](020-live-activity.md)

## What it does

- A workflow is separate from an agent, and from the [agent runtime](005-agent-runtime.md). A step that uses an agent runs through that runtime.
- A step can use a tool, an agent or an approval.
- An agent can start a workflow.
- Schedules can start a workflow, and live activity shows running ones.

## Done when

- [x] The same input follows the same steps on every run.
- [x] A failed step stops the workflow and says why.

## Decided

- Users build workflows as a list of steps. It works on a phone and with a keyboard. A canvas can come later.
