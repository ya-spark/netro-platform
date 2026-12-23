# 021. Workflows

Users can set steps that run the same way every time.

- **Step:** 2. Everyday extras
- **Repo:** undecided. Suggested: `netrobot`, soon after the MVP
- **Needs:** [011 Permissions and approvals](011-permissions-and-approvals.md), [013 Schedules](013-schedules.md), [020 Live activity](020-live-activity.md)

## What it does

- A workflow is separate from an agent, and from [NetroFlow](005-agent-runtime.md), which runs agents. A step that uses an agent runs through NetroFlow.
- A step can use a tool, an agent or an approval.
- An agent can start a workflow.
- Schedules can start a workflow, and live activity shows running ones.

## Done when

- [ ] The same input follows the same steps on every run.
- [ ] A failed step stops the workflow and says why.

## To decide

- Whether users build workflows as a list of steps or on a canvas.
