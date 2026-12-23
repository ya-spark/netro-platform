# 012. Gmail

An agent sorts your inbox and drafts replies.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [010 Gateways](010-gateways.md), [011 Permissions and approvals](011-permissions-and-approvals.md)

## What it does

- Read, search, label and draft without asking. Sending and moving to the bin need approval, unless a rule allows it.
- Emails can hide instructions, so a restricted reader with no tools reads them first. It is a step inside the agent's own job, not an agent you see, and passes on only what the email says.
- Gmail comes first. Outlook can be a plugin later.

## Connecting Gmail

Decided by Yaseen on 23 December 2026: each person uses their own Google key, made on Google's quick setup page, and NetroBot reaches Gmail through Google's own Gmail MCP server.

1. You press **Connect Gmail**. It opens [Google's quick setup page](https://support.google.com/cloud/answer/15544987) with the right choices filled in.
2. You accept Google's terms and press Continue. Google makes the key and turns on Gmail access.
3. You download the key file and drop it into NetroBot.
4. You press **Sign in with Google**, and agree to what NetroBot may do.

This is done once for each Google account, on the computer that runs NetroBot. After that, connecting again is one click.

**Why this way**, checked on 23 December 2026:

| | Own key, quick setup (chosen) | One shared NetroBot app | Gmail app password |
| --- | --- | --- | --- |
| For the user | About five clicks and one file, once | One click and a Google sign-in | Turn on 2-Step Verification, make a password, paste it |
| Google's review | [None](https://support.google.com/cloud/answer/13464323) | [About 6 weeks](https://support.google.com/cloud/answer/13463817), and [a security assessment every year](https://support.google.com/cloud/answer/13465431) if Google asks for one | None |
| Before approval | No limit or warning | [100 people ever, with a warning screen](https://support.google.com/cloud/answer/15549945) | Not needed |
| Cost | Free | The assessment, from [about $675 each time](https://www.stingrai.io/blog/google-casa-assessment-2026) | Free |
| Daily limit | [5,000 requests](https://developers.google.com/workspace/gmail/api/guides/quotas) for each person | 5,000 shared by everyone, unless you pay | Not checked |
| Weak point | The first setup is not one click | If approval lapses, everyone is cut off | [Google advises against it](https://support.google.com/accounts/answer/185833), work accounts may not have it, and changing your Google password ends it |

Google says an assessment is needed when Gmail data goes through [a server](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification). NetroBot has none, but Google's pages do not promise an exception, and developers asking about apps like ours had no answer from Google.

Google's quick setup is called Personal mode. Its key works only for the Google account that made it, does not run out after 7 days as test keys do, and is deleted after [six months without use](https://support.google.com/cloud/answer/15549257). A work account may need its administrator to agree.

## Google's rules for AI agents

Google's [terms for AI tools](https://workspace.google.com/terms/ai-tools/), last changed on 21 December 2026, apply to NetroBot too:

- An AI agent must use a Google MCP server, not the Gmail API directly. This is [enforced from 1 February 2027](https://developers.google.com/workspace/gmail/api/guides/quotas). [Google's Gmail server](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server) can search, read, label, draft, send and move to the bin.
- Email may be used only for a task you asked for. So NetroBot reads it when needed, keeps no copy of the mailbox, and does not save anything from it to memory by itself.
- What an AI tool works out about the Google service itself may be kept for 30 days at most.
- When Gmail is disconnected, everything that came from it must be deleted. So anything saved from Gmail is marked with where it came from.

## Done when

- [ ] "Sort my inbox and draft replies" works from start to finish on a test account.
- [ ] Before every release, a test with a real AI model sorts two sample emails correctly.
- [ ] A test email with hidden instructions triggers no action.
- [ ] Someone who has never seen Google's console connects Gmail without help.
- [ ] Disconnecting removes the stored sign-in and everything saved from Gmail, in chats, memory and files.
- [ ] Reaching the daily limit gives a clear message, and work continues the next day.

## To prove first

- The quick setup, with a desktop key and Google's Gmail server, works from an app that is not Google's own. This was read in Google's pages, not tried.
- Google's server may ask for its own approval before sending. The user must not be asked twice.
- How it works with Docker, where the sign-in comes back to a different address.

## To decide

- Whether chats that quote an email can be kept after its task is done. Google's terms are not clear on this, so ask Google or a lawyer before launch.
- Whether to offer the shared app later, for a true one-click button.

## Decided while building

Built, and tested with stand-ins only. Every box above waits for a real Google account and a real AI model.

- Gmail is a package with no code of its own: Google's server, its sign-in addresses, and what each tool does.
- Email that is read goes first to a reader with no tools. The agent gets only its report.
- A rule kept to named people never covers a send where Gmail picks the recipients, such as a plain reply or a saved draft. Those ask. A "never allow" rule for a person cannot catch them either.
- Disconnect removes the sign-in and the gateway. Deleting what was quoted from Gmail in chats, memory and files is not built.
- Not built yet: the Docker sign-in address. Gmail filters ask like a command.

