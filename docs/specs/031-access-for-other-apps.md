# 031. Access for other apps

Other apps can talk to chosen agents and use chosen gateways.

- **Step:** 5. Access for other apps
- **Repo:** `netro-platform`
- **Needs:** [025 Users and workspaces](025-users-and-workspaces.md)

## What it does

- Each app has its own access key, limited to what the user picks.
- A key can be cancelled at any time.
- What each app does is logged.

## Done when

- [ ] A cancelled key stops working at once.
- [ ] Approvals still apply to requests from other apps.
