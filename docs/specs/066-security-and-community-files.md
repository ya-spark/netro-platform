# 066. Security and community files

People can report problems safely, ask for help and contribute.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [001 Project skeleton](001-project-skeleton.md)

## What it does

**Security**

- `SECURITY.md` says which versions get fixes and how to report a problem in private, using GitHub's private vulnerability reporting.
- GitHub scans the code, looks for leaked passwords and keys, and suggests updates for libraries with known problems.
- Before a wide launch, someone outside the project checks the security. Sign-in, approvals, stored keys and added plugins come first.

**Community**

- `CONTRIBUTING.md` says how to set up, test and send a change, and that contributions are under the MIT licence.
- A code of conduct, and forms for reporting a bug or suggesting an idea.
- Questions go to GitHub Discussions.

## Done when

- [ ] A test report sent in private reaches Yaseen, and nobody else can see it.
- [ ] A pull request with a planted key or a library with a known problem is flagged.
- [ ] Someone new can set up the project and send a change from the guide alone.
- [ ] Before a wide launch, every serious finding from the outside check is fixed.

## To decide

- Who does the outside check, and what it may cost.

## Decided while building
- Added SECURITY.md, CONTRIBUTING.md, a code of conduct, issue forms, code scanning, an npm audit check and weekly update suggestions.
- Yaseen has to turn on, in the repository's settings: private vulnerability reporting, secret scanning with push protection, and Discussions. Claude cannot change settings.
- The outside security check is not done.
