import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, RotateCcw, Send, Plus, Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import { CHATBOT_KNOWLEDGE } from '../data/jazzcashData';
import { apiService } from '../services/api';

const newSessionId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `jazz-${Date.now()}`;

/**
 * Tailwind's reset strips list markers, bold and heading sizes, so each element the
 * assistant can emit is styled explicitly here. Tuned for the light bot bubble.
 */
const markdownComponents = {
  p: (props) => <p className="mb-2 last:mb-0 leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-bold text-gray-900" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  ul: (props) => (
    <ul className="list-disc pl-5 mb-2 last:mb-0 space-y-1 marker:text-[#D11919]" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal pl-5 mb-2 last:mb-0 space-y-1 marker:text-[#D11919]" {...props} />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  h1: (props) => <h1 className="text-base font-extrabold text-gray-900 mt-3 first:mt-0 mb-1.5" {...props} />,
  h2: (props) => <h2 className="text-sm font-extrabold text-gray-900 mt-3 first:mt-0 mb-1.5" {...props} />,
  h3: (props) => <h3 className="text-sm font-bold text-gray-900 mt-2.5 first:mt-0 mb-1" {...props} />,
  a: (props) => (
    <a
      className="text-[#D11919] font-semibold underline underline-offset-2"
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote className="border-l-[3px] border-[#D11919]/40 pl-3 text-gray-600 mb-2 last:mb-0" {...props} />
  ),
  code: (props) => (
    <code className="px-1 py-0.5 rounded bg-gray-100 text-[#D11919] font-mono text-[0.85em]" {...props} />
  ),
  pre: (props) => (
    <pre
      className="bg-gray-900 rounded-lg p-3 mb-2 last:mb-0 overflow-x-auto text-[11px] text-gray-100 [&>code]:bg-transparent [&>code]:text-inherit [&>code]:p-0"
      {...props}
    />
  ),
  table: (props) => (
    <div className="overflow-x-auto mb-2 last:mb-0">
      <table className="w-full border-collapse text-[11px]" {...props} />
    </div>
  ),
  th: (props) => <th className="border border-gray-300 bg-gray-100 px-2 py-1 text-left font-semibold" {...props} />,
  td: (props) => <td className="border border-gray-300 px-2 py-1" {...props} />,
  hr: (props) => <hr className="my-3 border-gray-200" {...props} />,
};

export default function JazzAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: CHATBOT_KNOWLEDGE.welcomeMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef(null);
  // Groups this conversation server-side so the backend can recall recent turns.
  const sessionIdRef = useRef(newSessionId());

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = async (textToSend) => {
    console.log(textToSend);
    
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Empty bot message to stream into. It stays hidden until the first chunk
    // lands, so the "typing" indicator covers the wait.
    const botMsgId = Date.now() + 1;
    const botMsg = {
      id: botMsgId,
      sender: 'bot',
      text: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    const appendToBotMsg = (chunk) =>
      setMessages(prev =>
        prev.map(m => (m.id === botMsgId ? { ...m, text: m.text + chunk } : m))
      );

    try {
      await apiService.sendChatMessage(text, {
        sessionId: sessionIdRef.current,
        onDelta: (chunk) => {
          setIsTyping(false);
          appendToBotMsg(chunk);
        }
      });
    } catch (err) {
      // Keep whatever streamed in before the failure; otherwise show the fallback.
      setMessages(prev =>
        prev.map(m =>
          m.id === botMsgId && !m.text
            ? { ...m, text: CHATBOT_KNOWLEDGE.answers.default }
            : m
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    // New session id too, so the backend doesn't carry the old turns into the
    // next conversation.
    sessionIdRef.current = newSessionId();
    setMessages([
      {
        id: 1,
        sender: 'bot',
        text: CHATBOT_KNOWLEDGE.welcomeMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Trigger Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#D11919] hover:bg-[#B51313] text-white flex items-center justify-center shadow-2xl shadow-[#D11919]/50 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none border-2 border-white/20"
        aria-label="Toggle Jazz Assistant"
      >
        {isOpen ? <X className="w-7 h-7" /> : <MessageSquare className="w-7 h-7" />}
      </button>

      {/* Chatbot Window Popup Card */}
      {isOpen && (
        <div className="fixed sm:absolute bottom-24 right-4 sm:right-0 w-[calc(100vw-32px)] sm:w-[380px] h-[520px] max-h-[calc(100vh-120px)] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
          
          {/* Header Bar */}
          <div className="bg-[#D11919] px-5 py-4 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-sm flex items-center justify-center shrink-0">
                <div className="w-full h-full bg-[#0B0C10] rounded-full flex items-center justify-center font-black text-xs">
                  <span className="text-[#FFCC00]">J</span>
                  <span className="text-[#E61C24]">C</span>
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-base leading-tight">Jazz Assistant</h3>
                <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-white/80">
              <button
                onClick={handleResetChat}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                title="Reset Conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                title="Close Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 bg-gray-50 overflow-y-auto custom-scrollbar flex flex-col gap-4">
            {messages.map((msg) => (
              // A bot message with no text yet is still streaming — the typing
              // indicator below stands in for it.
              msg.sender === 'bot' && !msg.text ? null : (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] ${
                  msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                }`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#D11919]/10 border border-[#D11919]/20 flex items-center justify-center text-[#D11919] shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#D11919] text-white rounded-tr-none font-medium'
                      : 'bg-white text-gray-800 border border-gray-200/80 rounded-tl-none font-medium'
                  }`}
                >
                  {msg.sender === 'user' ? (
                    msg.text
                  ) : (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[rehypeSanitize]}
                      components={markdownComponents}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  )}
                </div>
              </div>
              )
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium self-start bg-white p-3 rounded-2xl border border-gray-200 shadow-sm">
                <Bot className="w-4 h-4 text-[#D11919]" />
                <span>Jazz Assistant is typing...</span>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Predefined Quick Prompt Pills */}
          <div className="px-4 py-2 bg-gray-100/80 border-t border-gray-200 flex gap-2 overflow-x-auto custom-scrollbar">
            {CHATBOT_KNOWLEDGE.quickPrompts.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1.5 rounded-full bg-white hover:bg-[#D11919] text-gray-700 hover:text-white border border-gray-300 hover:border-[#D11919] text-xs font-semibold whitespace-nowrap shadow-xs transition-all shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
              <Plus className="w-5 h-5" />
            </button>

            <input
              type="text"
              placeholder="Ask anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 px-4 py-2.5 rounded-full bg-gray-100 text-gray-900 text-xs sm:text-sm placeholder-gray-400 focus:outline-none focus:bg-gray-50 border border-transparent focus:border-[#D11919]"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim()}
              className="w-9 h-9 rounded-full bg-[#D11919] disabled:bg-gray-300 text-white flex items-center justify-center shadow-sm hover:bg-[#B51313] transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
