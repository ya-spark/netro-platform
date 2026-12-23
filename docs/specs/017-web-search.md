# 017. Web search

Agents can find current information.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [010 Gateways](010-gateways.md), [011 Permissions and approvals](011-permissions-and-approvals.md)

## What it does

- Search and page reading are tools behind a gateway.
- You can give an agent a link, such as a job ad, and it opens and reads that page.
- Answers link to their sources.
- Web pages are treated as information, never as instructions.
- Page reading cannot reach your own computer or home network.

## Done when

- [ ] A research answer lists the pages it used.
- [ ] An agent answers a question about a page from a link you paste.
- [ ] A test page with hidden instructions triggers no action.
- [ ] A request for an address on your own network is refused.

## To decide

- Which search provider comes first.
