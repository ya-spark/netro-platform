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
- [ ] A wrong key or an unreachable model gives a clear message.
