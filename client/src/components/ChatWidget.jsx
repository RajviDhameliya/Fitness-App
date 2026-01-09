import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAuth } from "../state/AuthContext.jsx";

const panelClasses =
  "fixed bottom-24 right-6 z-40 w-[320px] overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-2xl shadow-slate-900/30 backdrop-blur";

const buttonClasses =
  "fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-slate-900 px-5 py-4 text-sm font-semibold text-white shadow-2xl shadow-slate-900/30 transition hover:-translate-y-0.5 hover:bg-slate-800";

function ChatWidget() {
  const { api, setStatus } = useAuth();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const loadHistory = async () => {
      try {
        const res = await api.get("/api/gemini/history");
        if (res.data?.messages?.length) {
          setMessages(res.data.messages);
        }
      } catch (error) {
        setStatus("Could not load chat history.");
      }
    };
    loadHistory();
  }, [api, open]);

  useEffect(() => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollTop = scrollerRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const content = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content }]);
    setLoading(true);
    setStatus("");
    try {
      const res = await api.post("/api/gemini/chat", { message: content, mode: "chat" });
      setMessages((prev) => [...prev, { role: "assistant", content: res.data.reply }]);
    } catch (error) {
      const message =
        error?.response?.data?.message || "Gemini request failed. Try again.";
      setStatus(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {open ? (
        <div className={panelClasses}>
          <div className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-xs">
                AI
              </span>
              Trainer
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold"
            >
              Close
            </button>
          </div>
          <div ref={scrollerRef} className="max-h-80 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-3 text-slate-500">
                Ask anything about workouts, nutrition, or recovery.
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`rounded-2xl px-3 py-2 ${
                    message.role === "user"
                      ? "ml-auto bg-slate-900 text-white"
                      : "bg-white text-slate-700"
                  }`}
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: (props) => <h1 className="text-base font-semibold" {...props} />,
                      h2: (props) => <h2 className="text-sm font-semibold" {...props} />,
                      h3: (props) => <h3 className="text-sm font-semibold" {...props} />,
                      ul: (props) => <ul className="list-disc space-y-1 pl-5" {...props} />,
                      ol: (props) => <ol className="list-decimal space-y-1 pl-5" {...props} />,
                      p: (props) => <p className="mb-2 last:mb-0" {...props} />,
                      strong: (props) => <strong className="font-semibold" {...props} />,
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              ))
            )}
            {loading ? (
              <div className="rounded-2xl bg-white px-3 py-2 text-slate-500">
                Coach is thinking...
              </div>
            ) : null}
          </div>
          <div className="flex items-center gap-2 border-t border-slate-200 bg-white/80 px-3 py-3">
            <input
              className="flex-1 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your message..."
            />
            <button
              className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white"
              type="button"
              onClick={handleSend}
              disabled={loading}
            >
              Send
            </button>
          </div>
        </div>
      ) : null}

      <button type="button" className={buttonClasses} onClick={() => setOpen((v) => !v)}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-semibold">
          AI
        </span>
        <span>Trainer</span>
      </button>
    </>
  );
}

export default ChatWidget;
