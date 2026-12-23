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
- [x] A request for an address on your own network is refused.

## Decided while building

- Search uses Tavily with your own key (1,000 free searches a month, no card). It can be swapped later.
- Reading a page needs no key.
- What comes back from the web goes first to the reader with no tools.
- The other three boxes wait for a test with a real AI model and a real key.
