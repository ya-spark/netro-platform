# 071. Shared sign-in

Every Netro product signs people in with the same code, so that it grows for all of them at once.

- **Step:** 2. After the MVP
- **Repo:** `netro-platform`, used by `netrobot` and `netro-gateway`
- **Needs:** [008 Sign-in and setup](008-sign-in-and-setup.md)

## What it does

- The password check, the sessions and the sign-in forms of NetroBot moved to [`packages/auth`](../../packages/auth/README.md).
- NetroBot works as before, and passwords chosen before still work.
- The user is `netro`. The password is `netro`, or `NETRO_PASSWORD` on a server, until the owner changes it. Nobody has to, but a public address refuses the standard one.
- Netro Gateway, run on its own, now has a sign-in instead of a secret address.

## Not in it

- Several users. That is [025](025-users-and-workspaces.md), and it can now be built once for both.
- One sign-in for both products at the same time. Each keeps its own password.

## Done when

- [x] NetroBot and Netro Gateway have no copy of the code of their own, only a built package.
- [x] Signing in, choosing a password and resetting it work in both.
