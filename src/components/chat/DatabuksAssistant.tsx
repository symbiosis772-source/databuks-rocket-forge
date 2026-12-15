"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bot,
  X,
  Plus,
  Send,
  Mic,
  MicOff,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { useChat } from "@/context/ChatContext";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  linkLabel?: string;
  linkHref?: string;
  showLeadForm?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

interface BrowserSpeechRecognitionEvent {
  results?: ArrayLike<ArrayLike<{ transcript?: string }>>;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

const SUGGESTED_CHIPS = [
  "What services does Databuks offer?",
  "Explain AEO (Answer Engine Optimization)",
  "Show client case studies",
  "Book a consultation",
];

const WELCOME_MSG: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Welcome to Databuks Assistant. Ask me about our 7 technical practices (including AEO, Data Analytics & RAG AI), published case studies, upcoming AI products, pricing approach, or request a consultation.",
};

function createSession(initialTitle = "New Conversation"): ChatSession {
  return {
    id: `chat_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: initialTitle,
    updatedAt: new Date().toISOString(),
    messages: [WELCOME_MSG],
  };
}

export const DatabuksAssistant: React.FC = () => {
  const { isOpen, openChat, closeChat, pendingPrompt, clearPendingPrompt } = useChat();
  const [sessions, setSessions] = useState<ChatSession[]>(() => [createSession()]);
  const [activeId, setActiveId] = useState<string>("");
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [listening, setListening] = useState(false);

  // Lead capture widget state inside assistant
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadRequirement, setLeadRequirement] = useState("");
  const [leadStatus, setLeadStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [leadFeedback, setLeadFeedback] = useState("");

  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("databuks_assistant_sessions_v1");
      if (saved) {
        const parsed = JSON.parse(saved) as ChatSession[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setActiveId(parsed[0].id);
          return;
        }
      }
    } catch {}
    const fresh = createSession();
    setSessions([fresh]);
    setActiveId(fresh.id);
  }, []);

  useEffect(() => {
    if (!activeId && sessions.length > 0) {
      setActiveId(sessions[0].id);
    }
  }, [activeId, sessions]);

  useEffect(() => {
    try {
      localStorage.setItem("databuks_assistant_sessions_v1", JSON.stringify(sessions.slice(0, 6)));
    } catch {}
  }, [sessions]);

  const activeSession = sessions.find((s) => s.id === activeId) || sessions[0];

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSession?.messages?.length, isTyping, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || !activeSession) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const updatedHistory = [...activeSession.messages, userMsg];
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              title: s.messages.length <= 1 ? trimmed.slice(0, 34) : s.title,
              updatedAt: new Date().toISOString(),
              messages: updatedHistory,
            }
          : s
      )
    );
    setInput("");

    // Check explicit lead capture intent
    const lower = trimmed.toLowerCase();
    if (
      lower.includes("book a consultation") ||
      lower.includes("book call") ||
      lower.includes("get a quote") ||
      lower.includes("talk to sales") ||
      lower.includes("leave my contact")
    ) {
      setIsTyping(true);
      setTimeout(() => {
        const replyMsg: ChatMessage = {
          id: `a_${Date.now()}`,
          role: "assistant",
          content:
            "I can pass your project details directly to the DataBuks engineering team. Share your name, email, and requirement below (or call +91 87886 06608).",
          showLeadForm: true,
        };
        setSessions((prev) =>
          prev.map((s) =>
            s.id === activeSession.id
              ? { ...s, messages: [...updatedHistory, replyMsg] }
              : s
          )
        );
        setIsTyping(false);
      }, 350);
      return;
    }

    setIsTyping(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          messages: updatedHistory
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const showsInterest =
        /start a project|hire|consult|estimate|proposal|interested/i.test(trimmed);

      const botMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: "assistant",
        content:
          data.reply ||
          "I don't have that information, please contact our team at contact@databuks.org.",
        linkLabel: data.linkLabel,
        linkHref: data.linkHref,
        showLeadForm: showsInterest,
      };
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? { ...s, messages: [...updatedHistory, botMsg] }
            : s
        )
      );
    } catch {
      const errMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: "assistant",
        content:
          "Unable to reach the assistant server right now. Please contact our team at contact@databuks.org or +91 87886 06608.",
        linkLabel: "Go to Contact Page",
        linkHref: "/contact",
      };
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? { ...s, messages: [...updatedHistory, errMsg] }
            : s
        )
      );
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const q = pendingPrompt;
      clearPendingPrompt();
      void sendMessage(q);
    }
  }, [isOpen, pendingPrompt]);

  const handleNewChat = () => {
    const fresh = createSession();
    setSessions((prev) => [fresh, ...prev.slice(0, 5)]);
    setActiveId(fresh.id);
    setLeadStatus("idle");
  };

  const handleVoiceToggle = () => {
    if (typeof window === "undefined") return;
    const SpeechRec =
      (
        window as unknown as {
          SpeechRecognition?: new () => BrowserSpeechRecognition;
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        }
      ).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => BrowserSpeechRecognition })
        .webkitSpeechRecognition;

    if (!SpeechRec) return;

    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (event: BrowserSpeechRecognitionEvent) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setListening(false);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          email: leadEmail,
          requirement: leadRequirement,
          source: "databuks-assistant",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setLeadStatus("done");
      setLeadFeedback(data.message);
      setLeadName("");
      setLeadEmail("");
      setLeadRequirement("");
    } catch (err) {
      setLeadStatus("error");
      setLeadFeedback(err instanceof Error ? err.message : "Submission failed.");
    }
  };

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean(
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition
    );

  return (
    <>
      {/* Floating Bottom-Right Launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => openChat()}
          aria-label="Open Databuks Assistant"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0A1F44] hover:bg-[#122B5B] text-white border border-[#007CC3]/60 shadow-enterprise transition-transform hover:-translate-y-0.5 focus-ring"
        >
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" aria-hidden="true" />
          <Bot className="w-5 h-5 text-[#38BDF8]" />
          <span className="text-sm font-semibold hidden sm:inline">Databuks Assistant</span>
        </button>
      )}

      {/* Enterprise Assistant Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Databuks Assistant"
          className="fixed inset-y-0 right-0 z-50 w-full max-w-[760px] bg-white dark:bg-[#071226] border-l border-[#E2E8F0] dark:border-[#1E3A6D] shadow-2xl flex flex-col sm:flex-row text-[#0A1F44] dark:text-[#F4F6FA]"
        >
          {/* Left Sidebar: New Chat & Recent History */}
          <aside className="hidden sm:flex w-56 shrink-0 flex-col bg-[#F4F6FA] dark:bg-[#0A1F44] border-r border-[#E2E8F0] dark:border-[#1E3A6D] p-3.5 space-y-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8] flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5" /> Assistant
              </span>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0A1F44] dark:bg-[#007CC3] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Chat</span>
            </button>

            <div className="flex-1 overflow-y-auto space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] px-1">
                Recent Chats
              </p>
              {sessions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center gap-2 transition-colors ${
                    s.id === activeSession?.id
                      ? "bg-white dark:bg-[#122B5B] font-semibold text-[#007CC3] dark:text-[#38BDF8] shadow-sm"
                      : "text-[#475569] dark:text-slate-300 hover:bg-white/60 dark:hover:bg-[#122B5B]/60"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{s.title}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => sendMessage("Book a consultation")}
              className="w-full px-3 py-2 rounded-lg border border-[#C84B18]/40 bg-[#FFF3EE] dark:bg-[#C84B18]/15 text-[#C84B18] dark:text-orange-300 text-xs font-bold hover:bg-[#C84B18] hover:text-white transition-colors"
            >
              Capture Project Lead
            </button>
          </aside>

          {/* Main Conversation Panel */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Bar */}
            <div className="h-16 px-4 sm:px-5 border-b border-[#E2E8F0] dark:border-[#1E3A6D] flex items-center justify-between bg-[#0A1F44] text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#007CC3] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="text-sm font-bold leading-tight">Databuks Assistant</h2>
                  <p className="text-[11px] text-slate-300">
                    Retrieval-grounded company & services guide
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleNewChat}
                  className="sm:hidden p-2 rounded-md hover:bg-white/10"
                  aria-label="New chat"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  aria-label="Close Databuks Assistant"
                  className="p-2 rounded-md hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="px-4 py-2 bg-[#F4F6FA] dark:bg-[#0A1F44]/70 border-b border-[#E2E8F0] dark:border-[#1E3A6D] text-[11px] text-[#475569] dark:text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#007CC3] shrink-0" />
              <span>
                Answers only DataBuks questions using our verified knowledge base. Please do not share sensitive passwords.
              </span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {activeSession?.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed space-y-2.5 ${
                      msg.role === "user"
                        ? "bg-[#0A1F44] text-white dark:bg-[#007CC3]"
                        : "bg-[#F4F6FA] dark:bg-[#0E1D3B] text-[#0A1F44] dark:text-[#F4F6FA] border border-[#E2E8F0] dark:border-[#1E3A6D]"
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.content}</p>
                    {msg.linkHref && msg.linkLabel && (
                      <Link
                        href={msg.linkHref}
                        onClick={closeChat}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007CC3] dark:text-[#38BDF8] hover:underline"
                      >
                        <span>{msg.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    {/* Inline Lead Capture Card */}
                    {msg.showLeadForm && (
                      <div className="mt-2 pt-3 border-t border-[#E2E8F0] dark:border-[#1E3A6D]">
                        {leadStatus === "done" ? (
                          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>{leadFeedback}</span>
                          </div>
                        ) : (
                          <form onSubmit={handleLeadSubmit} className="space-y-2.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#007CC3] dark:text-[#38BDF8]">
                              Share Project Enquiry
                            </p>
                            <input
                              type="text"
                              required
                              placeholder="Your Name"
                              value={leadName}
                              onChange={(e) => setLeadName(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs rounded-md bg-white dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D]"
                            />
                            <input
                              type="email"
                              required
                              placeholder="Work Email"
                              value={leadEmail}
                              onChange={(e) => setLeadEmail(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs rounded-md bg-white dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D]"
                            />
                            <textarea
                              required
                              rows={2}
                              placeholder="Briefly describe your requirement..."
                              value={leadRequirement}
                              onChange={(e) => setLeadRequirement(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs rounded-md bg-white dark:bg-[#071226] border border-[#CBD5E1] dark:border-[#1E3A6D]"
                            />
                            {leadStatus === "error" && (
                              <p className="text-[11px] text-rose-500">{leadFeedback}</p>
                            )}
                            <button
                              type="submit"
                              disabled={leadStatus === "submitting"}
                              className="btn-warm py-1.5 px-3.5 text-xs w-full justify-center"
                            >
                              {leadStatus === "submitting" ? "Sending..." : "Submit to Team"}
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] w-20">
                  <span className="w-2 h-2 rounded-full bg-[#007CC3] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#007CC3] animate-bounce [animation-delay:0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-[#007CC3] animate-bounce [animation-delay:0.3s]" />
                </div>
              )}
              <div ref={scrollEndRef} />
            </div>

            {/* Suggested Chips */}
            <div className="px-4 py-2.5 border-t border-[#E2E8F0] dark:border-[#1E3A6D] flex flex-wrap gap-1.5 bg-white dark:bg-[#071226]">
              {SUGGESTED_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => void sendMessage(chip)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] hover:border-[#007CC3] hover:text-[#007CC3] dark:hover:text-[#38BDF8] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="p-3 sm:p-4 border-t border-[#E2E8F0] dark:border-[#1E3A6D] flex items-center gap-2 bg-white dark:bg-[#071226]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, AEO, case studies, or quote..."
                aria-label="Ask Databuks Assistant"
                className="flex-1 px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F6FA] dark:bg-[#0E1D3B] border border-[#E2E8F0] dark:border-[#1E3A6D] focus:outline-none focus:border-[#007CC3]"
              />
              {speechSupported && (
                <button
                  type="button"
                  onClick={handleVoiceToggle}
                  aria-label={listening ? "Listening..." : "Voice input"}
                  className={`p-2.5 rounded-lg border transition-colors ${
                    listening
                      ? "bg-[#C84B18] text-white border-[#C84B18]"
                      : "bg-[#F4F6FA] dark:bg-[#0E1D3B] border-[#E2E8F0] dark:border-[#1E3A6D] text-[#475569] dark:text-slate-300"
                  }`}
                >
                  {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              )}
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="p-2.5 rounded-lg bg-[#007CC3] hover:bg-[#0069A6] text-white disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
