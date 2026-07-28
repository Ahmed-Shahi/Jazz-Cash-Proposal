import { useState } from "react";
import UploadBox from "./components/UploadBox";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [sessionId] = useState(() => crypto.randomUUID());
  const [docs, setDocs] = useState([]);

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header className="border-b border-white/10 px-6 py-4">
        <h1 className="text-amber font-display text-xl font-bold">RAG Chatbot</h1>
        <p className="text-gray-500 text-xs font-mono">FastAPI · Pinecone · Gemini</p>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto flex flex-col p-6 gap-4">
        <UploadBox onUploaded={(doc) => setDocs((prev) => [...prev, doc])} />

        {docs.length > 0 && (
          <p className="text-xs text-gray-500 font-mono">
            Indexed: {docs.map((d) => d.filename).join(", ")}
          </p>
        )}

        <div className="flex-1 bg-panel/50 border border-white/10 rounded-lg overflow-hidden" style={{ minHeight: "60vh" }}>
          <ChatWindow sessionId={sessionId} />
        </div>
      </main>
    </div>
  );
}
