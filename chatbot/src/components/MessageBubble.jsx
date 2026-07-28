import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

export default function MessageBubble({ role, content, sources }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`rounded-lg ${
          isUser
            ? "max-w-[75%] px-4 py-3 bg-amber text-bg"
            : "max-w-[85%] px-5 py-4 bg-panel text-gray-100 border border-white/10"
        }`}
      >
        {isUser ? (
          // User text is shown verbatim — it's their own input, not markdown.
          <p className="text-sm whitespace-pre-wrap">{content}</p>
        ) : (
          <div className="markdown-body text-sm">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSanitize]}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}

        {sources && sources.length > 0 && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <p className="text-xs text-gray-400 font-mono mb-1">Sources:</p>
            {sources.map((s, i) => (
              <p key={i} className="text-xs text-gray-500 font-mono truncate">
                {s.filename} · score {s.score}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
