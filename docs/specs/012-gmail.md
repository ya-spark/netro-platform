# 012. Gmail

An agent sorts your inbox and drafts replies.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [010 Gateways](010-gateways.md), [011 Permissions and approvals](011-permissions-and-approvals.md)

## What it does

- Read, search, label and draft without asking. Send and delete need approval, unless a rule allows it.
- Emails can hide instructions, so a restricted reader with no tools reads them first. It is a step inside the agent's own job, not an agent you see, and passes on only what the email says.

## Done when

- [ ] "Sort my inbox and draft replies" works from start to finish on a test account.
- [ ] A test email with hidden instructions triggers no action.
- [ ] Disconnecting removes the stored sign-in.

## To decide

- How each person gets Google's permission for their own installation. Google limits apps that read email, so check its current rules first.
