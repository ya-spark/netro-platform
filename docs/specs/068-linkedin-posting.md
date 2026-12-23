# 068. LinkedIn posting

An agent can post to your own LinkedIn profile.

- **Step:** Later
- **Repo:** `netrobot`
- **Needs:** [010 Gateways](010-gateways.md), [011 Permissions and approvals](011-permissions-and-approvals.md), [054 Plugins screen](054-plugins-screen.md)

## What it does

- A tool plugin that is off until you turn it on under Plugins.
- Post text, photos, video and documents to your own profile. The [Job search agent](065-starter-and-community-agents.md) can use it.
- Every post waits for your approval, unless you chose **Allow always**.
- You connect by signing in on the platform's own page, with your own free developer app. A step-by-step guide helps you make one.
- It uses only the official API. It never controls a browser or copies pages, because that breaks the platform's rules and can get your account blocked.

Until this is built, agents write posts and captions, and you copy them across.

## Check first

The limits below come mostly from other companies' guides, so check the platform's own documents before building:

- It is not expected to read your feed or posts. Comments and company pages are said to need LinkedIn's approval as a registered business.
- What a person needs to make their own app, and whether an app in development can post for its owner without a review.

## Done when

- [ ] A post approved in NetroBot appears on a test account, exactly as it was shown.
- [ ] A post that fails partway is not posted twice.
- [ ] Someone who is not a developer connects their account from the guide alone.
- [ ] Disconnecting removes the stored sign-in.
