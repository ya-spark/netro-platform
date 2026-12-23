# 004. AI model

Agents can use an AI model.

- **Step:** 1. MVP
- **Repo:** `netrobot`
- **Needs:** [057 Core services](057-core-services.md)

## What it does

- Add an AI key, or connect a model on your own computer.
- Four come first: Claude, OpenAI, Gemini, and local models through Ollama.
- Model providers sit behind one interface, so more can be added. They use the Vercel AI SDK, and every runtime reaches them through this interface.

## Done when

- [ ] An agent can answer using each of the four.
- [x] A wrong key or an unreachable model gives a clear message.

## Decided while building

- Built and merged ([netrobot PR 3](https://github.com/ya-spark/netrobot/pull/3)). Still to check: a real answer from each of the four, which needs real keys and a running Ollama.
- Listing models takes the workspace, because each workspace has its own key.
- The plugins do not retry by themselves. The error says if trying again may work.
- Claude answers are limited to 32,000 tokens unless the caller asks for another limit.
- OpenAI is asked to keep nothing on its side.
- Ollama gets room for 32,768 tokens by default, or the model's own limit if that is less. The user can change it.
- OpenAI's list does not say how much a model can read, so the plugin holds a small table.
- Prices are not filled in yet. They come with spending limits.
- Checked with a real local model on 23 December 2026 (qwen2.5 1.5B through Ollama): it chats, and it asks for a tool, waits for a yes and reports the result. Claude, OpenAI and Gemini still need real keys.
- Providers refuse some tool names, so the plugins change them on the way out and back on the way in.
