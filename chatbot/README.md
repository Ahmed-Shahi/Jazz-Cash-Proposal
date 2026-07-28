# RAG Chatbot — frontend

Standalone React + Vite app for the RAG chatbot (document upload → question answering
over the uploaded documents). Kept in its own folder so it stays separate from the
JazzCash proposal site — it has its own `package.json` and its own dev server, and
does **not** share dependencies or styles with the app at the repo root.

> Styling is the chatbot's own dark theme and does not match the JazzCash design system
> yet — that alignment is still to be done.

## Run it

Needs its own install, from inside this folder:

```bash
cd chatbot
npm install
npm run dev
```

Runs at `http://localhost:5173`.

## Backend

This is frontend only. It expects the FastAPI backend on `http://localhost:8000`
(set in `src/components/ChatWindow.jsx` and `src/components/UploadBox.jsx`).
Without it running, uploads and chat will fail.

Endpoints it calls:

| Endpoint | Purpose |
|---|---|
| `POST /upload` | Send a PDF/DOCX/TXT to be chunked, embedded and indexed |
| `POST /chat` | Ask a question; replies stream back as newline-delimited JSON |

`/chat` streams, so the response is read incrementally rather than with
`response.json()`. Each line is one event:

```
{"type":"sources","sources":[...]}   once, before generation starts
{"type":"delta","text":"..."}        repeatedly, as tokens arrive
{"type":"done"}                      once, at the end
```

## Files

| Path | What it does |
|---|---|
| `src/components/ChatWindow.jsx` | Chat UI; reads the streaming response and appends tokens |
| `src/components/MessageBubble.jsx` | Renders each message; assistant replies render as markdown |
| `src/components/UploadBox.jsx` | Document upload |
| `src/index.css` | Tailwind entry + markdown styles for the assistant bubble |

Assistant replies are rendered with `react-markdown` (+ `remark-gfm`, `rehype-sanitize`)
so bold, lists, headings and tables display as formatted elements instead of raw
markdown characters.
