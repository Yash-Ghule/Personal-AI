# Personal AI

A chat app with a built-in to-do list. Conversations and tasks are saved in your browser, and replies come from an open model running on Groq.

**[Try it live](https://v0-minimalist-chatbot-ui.vercel.app/)**

![Personal AI with the to-do chat open](docs/screenshot.png)

## What it does

- Keeps several conversations at once. You can create, rename and delete them.
- Saves chats and tasks in the browser, so they are still there after a refresh.
- Renders Markdown replies with syntax-highlighted code.
- Has a To-Do chat: anything you type there becomes a task in the side panel.
- Works on phones, where the side panels close to make room for the chat.

## How it works

```mermaid
flowchart LR
    UI["React UI"] <--> Store["Zustand store<br/>saved in localStorage"]
    UI -->|"POST /api/chat"| API["Next.js API route"]
    API -->|"adds the API key"| Groq["Groq API"]
```

- The browser never sees the API key. The API route checks the messages, adds the key and calls Groq.
- The whole conversation goes with each request, so the model can answer follow-up questions.
- The model is a setting (`GROQ_MODEL`), because Groq retires models regularly. The default is `openai/gpt-oss-120b`.

## Tech stack

Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui, Zustand, Groq API, Vercel. The first version of the UI was generated with [v0](https://v0.dev).

## Run it locally

You need Node.js 20 or later, pnpm, and a [Groq API key](https://console.groq.com/keys).

```bash
git clone https://github.com/Yash-Ghule/Personal-AI.git
cd Personal-AI
pnpm install
cp .env.example .env.local   # then add your GROQ_API_KEY
pnpm dev
```

Open http://localhost:3000.

## Known limits

- Replies arrive all at once; they are not streamed.
- Chats live in one browser and do not sync between devices.
- Long conversations are not trimmed, so a very long chat can exceed the model's limit.
