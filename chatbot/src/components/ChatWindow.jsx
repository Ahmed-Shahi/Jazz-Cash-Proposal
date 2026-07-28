import { useState, useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";

const API_URL = "http://localhost:8000";

export default function ChatWindow({ sessionId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Rewrites the trailing assistant bubble — that's the one being streamed into.
  function updateLastMessage(fn) {
    setMessages((prev) => {
      const next = [...prev];
      next[next.length - 1] = fn(next[next.length - 1]);
      return next;
    });
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input };
    setInput("");
    setLoading(true);
    // Append the user message plus an empty assistant bubble to stream into.
    setMessages((prev) => [...prev, userMsg, { role: "assistant", content: "" }]);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMsg.content, session_id: sessionId }),
      });
      if (!res.ok || !res.body) throw new Error("Chat request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        // NDJSON: handle every complete line, keep any trailing partial one in
        // the buffer until the rest of it arrives.
        const lines = buffer.split("\n");
        buffer = lines.pop();

        for (const line of lines) {
          if (!line.trim()) continue;
          const evt = JSON.parse(line);
          if (evt.type === "sources") {
            updateLastMessage((m) => ({ ...m, sources: evt.sources }));
          } else if (evt.type === "delta") {
            updateLastMessage((m) => ({ ...m, content: m.content + evt.text }));
          }
        }
      }
    } catch (err) {
      updateLastMessage((m) => ({
        ...m,
        content: m.content || "Something went wrong. Is the backend running?",
      }));
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <p className="text-gray-500 text-sm font-mono text-center mt-10">
            Upload a document, then ask a question about it.
          </p>
        )}
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} sources={m.sources} />
        ))}
        {/* Only until the first token lands — after that the text itself is the feedback. */}
        {loading && messages[messages.length - 1]?.content === "" && (
          <p className="text-gray-500 text-sm font-mono">Thinking...</p>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-white/10 p-4 flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask something about your document..."
          rows={1}
          className="flex-1 bg-panel border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-100 resize-none focus:outline-none focus:border-amber"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-amber text-bg font-mono text-sm px-4 py-2 rounded-lg disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}
