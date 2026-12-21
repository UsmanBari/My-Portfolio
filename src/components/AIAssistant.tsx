import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Sparkles, User, Bot, Loader2, ArrowUpRight } from "lucide-react";
import Magnetic from "./ui/Magnetic";
import { PROJECTS } from "../data";

// Pre-defined suggestions for quick questions
const SUGGESTIONS = [
  "What is ChronicCare AI?",
  "How does he test his AI?",
  "What does he do at Acme One?",
  "How can I contact him?"
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ProjectCardData {
  keywords: string[];
  title: string;
  desc: string;
  github?: string;
  live?: string;
}

const PROJECT_CARDS: ProjectCardData[] = PROJECTS.map((p) => ({
  keywords: [p.title.toLowerCase(), ...(p.id === "trials" ? ["trial eligibility"] : p.id === "rag" ? ["enterprise rag"] : [])],
  title: p.title, desc: p.description, github: p.github, live: p.live,
}));

function formatMessageContent(content: string) {
  const parts = content.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index} className="font-bold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className="bg-white/10 px-1.5 py-0.5 rounded font-mono text-[11px] text-zinc-200 border border-white/5">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I answer questions about Usman's work, from the facts on this site. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom whenever messages list updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: textToSend.trim().slice(0, 300) })
      });
      if (!response.ok) throw new Error("Assistant unavailable");
      const { answer: assistantReply } = await response.json();

      setMessages((prev) => [...prev, { role: "assistant", content: assistantReply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I can't answer right now. Please email usmanbari2005@gmail.com and Usman will reply." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Bubble Button */}
      <div className="fixed bottom-6 right-20 sm:bottom-8 sm:right-24 z-50">
        <Magnetic>
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={!isOpen ? {
              boxShadow: [
                "0 10px 30px rgba(0,0,0,0.8), 0 0 15px rgba(255,255,255,0.06)",
                "0 10px 30px rgba(0,0,0,0.8), 0 0 35px rgba(255,255,255,0.22)",
                "0 10px 30px rgba(0,0,0,0.8), 0 0 15px rgba(255,255,255,0.06)"
              ]
            } : {}}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className={`relative px-5 py-3.5 rounded-full border cursor-pointer backdrop-blur-md transition-colors duration-300 flex items-center gap-3 overflow-hidden ${
              isOpen 
                ? "bg-white border-white text-black shadow-[0_10px_30px_rgba(0,0,0,0.8)]" 
                : "bg-zinc-900 border-white/30 text-white hover:border-white/55"
            }`}
            title="Ask Usman's AI Assistant"
          >
            {/* Sliding premium shimmer reflection */}
            {!isOpen && (
              <motion.span
                animate={{ x: ["-150%", "150%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none"
              />
            )}

            {/* Pulsing ring echoes (Expanding ripples) */}
            {!isOpen && (
              <>
                <motion.span
                  animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-white/40 pointer-events-none"
                />
                <motion.span
                  animate={{ scale: [1, 1.7, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-white/20 pointer-events-none"
                />
              </>
            )}

            {isOpen ? (
              <>
                <X className="w-4 h-4 text-black" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-widest leading-none">
                  Close AI
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-widest leading-none">
                  Ask Usman AI
                </span>
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
                </span>
              </>
            )}
          </motion.button>
        </Magnetic>
      </div>

      {/* Floating Chat Window Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-4 sm:right-8 w-[calc(100vw-32px)] sm:w-[380px] h-[500px] bg-zinc-950/90 border border-white/10 rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.95)] z-50 flex flex-col justify-between overflow-hidden backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-white/5 rounded-xl border border-white/10 relative">
                  <Bot className="w-4 h-4 text-white" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-black animate-pulse" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1">
                    Usman's AI Agent
                    <Sparkles className="w-3 h-3 text-white/50 animate-pulse" />
                  </h4>
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
                    Answers can be wrong, so check with him
                  </span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Message History Area */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 text-xs select-text">
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                return (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* Icon */}
                    <div className={`p-1.5 rounded-lg border shrink-0 ${
                      isUser ? "bg-white/10 border-white/10 text-white" : "bg-white/5 border-white/5 text-zinc-400"
                    }`}>
                      {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    {/* Chat Bubble content */}
                    <div className="space-y-2 max-w-[80%]">
                      <div className={`p-3 rounded-2xl border text-left leading-relaxed whitespace-pre-line ${
                        isUser 
                          ? "bg-white text-black border-white/10 rounded-tr-none font-medium" 
                          : "bg-white/[0.02] text-zinc-300 border-white/5 rounded-tl-none font-light"
                      }`}>
                        {isUser ? msg.content : formatMessageContent(msg.content)}
                      </div>

                      {/* Attached project links if relevant */}
                      {!isUser && (() => {
                        const contentLower = msg.content.toLowerCase();
                        const matchingProjects = PROJECT_CARDS.filter(proj => 
                          proj.keywords.some(keyword => contentLower.includes(keyword))
                        );

                        if (matchingProjects.length === 0) return null;

                        return (
                          <div className="space-y-1.5 pt-1">
                            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block text-left">
                              Related project
                            </span>
                            {matchingProjects.map((proj, pIdx) => (
                              <div key={pIdx} className="bg-white/[0.01] border border-white/5 rounded-xl p-2.5 space-y-1.5 text-left relative overflow-hidden">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <h5 className="font-bold text-white text-[11px] truncate">{proj.title}</h5>
                                    <p className="text-xs text-zinc-400 font-light leading-normal mt-0.5">{proj.desc}</p>
                                  </div>
                                </div>
                                <div className="flex gap-2.5 pt-1 border-t border-white/[0.03] text-[11px] font-mono">
                                  {proj.github && (
                                    <a 
                                      href={proj.github} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      className="text-white hover:underline flex items-center gap-0.5"
                                    >
                                      GitHub <ArrowUpRight className="w-2.5 h-2.5" />
                                    </a>
                                  )}
                                  {proj.live && (
                                    <a 
                                      href={proj.live} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      className="text-[#89AACC] hover:underline flex items-center gap-0.5"
                                    >
                                      Live app <ArrowUpRight className="w-2.5 h-2.5" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                );
              })}

              {/* Loader/Typing indicator */}
              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-lg border shrink-0 bg-white/5 border-white/5 text-zinc-400 animate-pulse">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="p-3 bg-white/[0.02] text-zinc-400 border border-white/5 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Thinking...
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Footer Container containing suggestion chips and text input */}
            <div className="border-t border-white/5 bg-white/[0.01] pt-3 pb-3">
              {/* Suggested prompts horizontal list (always accessible when not loading) */}
              {!isLoading && (
                <div className="px-4 pb-2.5 select-none">
                  <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth py-0.5">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSendMessage(s)}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[11px] text-zinc-300 hover:text-white transition-all whitespace-nowrap cursor-pointer active:scale-95 hover:border-white/25 hover:shadow-[0_0_8px_rgba(255,255,255,0.05)] shrink-0"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Form Input Row */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(input);
                }}
                className="px-3 flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  aria-label="Your question"
                  maxLength={300}
                  className="flex-grow bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/20 transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  aria-label="Send"
                  disabled={!input.trim() || isLoading}
                  className="p-2.5 bg-white text-black disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black rounded-xl hover:bg-white/95 hover:text-black active:scale-95 transition-all cursor-pointer flex items-center justify-center shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
