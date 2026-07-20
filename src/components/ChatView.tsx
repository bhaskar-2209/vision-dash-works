import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Bot } from "lucide-react";
import initialMessages from "@/data/mock/messages.json";
import stats from "@/data/mock/stats.json";
import { Markdown } from "./Markdown";
import { KryxLogo } from "./KryxLogo";
import { useProfile } from "@/lib/profile";

type Msg = { id: string; role: "user" | "assistant"; content: string; streaming?: boolean };

const cannedReply = (q: string) => {
  const lower = q.toLowerCase();
  if (lower.includes("amazon")) {
    return `## Amazon SDE-1 · Interview Playbook\n\nBased on **1,240 recorded interviews** across 47 colleges:\n\n### Round structure\n1. **Online Assessment** — 2 DSA, 60 min\n2. **2× Technical** — 1 DSA + 1 LP behavioural\n3. **Bar Raiser** — hardest round; heavy on Leadership Principles\n4. **HR** — mostly formal\n\n### Focus topics\n| Topic | Weight | Recent trend |\n|---|---|---|\n| Arrays / Strings | 32% | ↑ |\n| Trees / Graphs | 28% | → |\n| Dynamic Programming | 18% | ↑ |\n| System Design Lite | 12% | ↑↑ |\n\n**Tip:** Bar Raiser rejects ~40% of otherwise-passing candidates. Prepare **6 STAR stories** mapped to LPs like *Customer Obsession* and *Ownership*.`;
  }
  if (lower.includes("compare") || lower.includes("google") || lower.includes("microsoft")) {
    return `## Google vs Microsoft · Package Comparison 2025\n\n| Metric | Google | Microsoft |\n|---|---|---|\n| Base | ₹28 LPA | ₹24 LPA |\n| Stock (4y) | ₹18 LPA | ₹12 LPA |\n| Joining bonus | ₹5 LPA | ₹4 LPA |\n| **Total (Y1)** | **₹51.2 LPA** | **₹42.0 LPA** |\n\n- **Google** pays more but selection ratio is **1.8%**\n- **Microsoft** offers wider intake (**~4.5%**) and stronger CS-fundamentals bar\n\nWant me to build a 12-week prep plan for either?`;
  }
  if (lower.includes("roadmap") || lower.includes("plan")) {
    return `## 8-Week Placement Roadmap\n\n**Weeks 1–2 · Foundations**\n- Arrays, Strings, Hashing — 60 problems\n- Time & space complexity drills\n\n**Weeks 3–4 · Core DSA**\n- Trees, Graphs, Recursion — 80 problems\n- 2 mock interviews / week\n\n**Weeks 5–6 · Advanced + Projects**\n- DP, Greedy, Sliding Window\n- Ship 1 portfolio-grade project\n\n**Weeks 7–8 · Company-specific**\n- Target 3 companies, drill their patterns\n- Daily behavioural prep with STAR\n\nI can turn this into calendar reminders — want me to?`;
  }
  return `Got it — I'll break that down.\n\nHere's a quick take:\n- Based on placement data from **200+ colleges**, this question comes up in ~**14%** of shortlists.\n- The strongest answers use the **STAR method** and reference **quantified impact**.\n- If you want a company-specific angle, tell me which company and role.\n\nAsk a follow-up like *"give me a mock question on this"* and I'll drill deeper.`;
};

export function ChatView({ restoredTitle }: { restoredTitle?: string }) {
  const [messages, setMessages] = useState<Msg[]>(initialMessages as Msg[]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (restoredTitle) {
      setMessages([
        initialMessages[0] as Msg,
        { id: "u-restore", role: "user", content: restoredTitle },
        { id: "a-restore", role: "assistant", content: cannedReply(restoredTitle) },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restoredTitle]);

  function send(text?: string) {
    const q = (text ?? input).trim();
    if (!q) return;
    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", content: q };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    // Streaming simulation
    const full = cannedReply(q);
    const words = full.split(" ");
    let i = 0;
    const aid = `a-${Date.now()}`;
    setMessages((m) => [...m, { id: aid, role: "assistant", content: "", streaming: true }]);
    const tick = () => {
      i += Math.max(1, Math.round(words.length / 40));
      const partial = words.slice(0, i).join(" ");
      setMessages((m) => m.map((mm) => (mm.id === aid ? { ...mm, content: partial } : mm)));
      if (i < words.length) {
        setTimeout(tick, 45);
      } else {
        setMessages((m) => m.map((mm) => (mm.id === aid ? { ...mm, streaming: false } : mm)));
        setTyping(false);
      }
    };
    setTimeout(tick, 400);
  }

  function onKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="flex items-center gap-3 border-b border-border bg-elev-1/50 backdrop-blur px-4 md:px-6 py-3 pl-14 md:pl-6">
        <img
         src="/logo.png"
          alt="Kryx AI"
          className="h-16 w-16 object-contain"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-black italic tracking-tight">Kryx</span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-online" />
              Online
            </span>
          </div>
          <div className="text-[11px] text-muted-foreground truncate">
            {restoredTitle ?? "Placement Intelligence AI · trained on 200+ colleges"}
          </div>
        </div>
      </header>

      {/* Messages */}
      <div ref={scrollerRef} className="flex-1 overflow-y-auto scrollbar-thin">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 space-y-6">
          {messages.map((m) => <Bubble key={m.id} msg={m} />)}
          {typing && (
            <div className="flex gap-3 items-start animate-fade-up">
              <AssistantAvatar />
              <div className="rounded-2xl rounded-tl-sm bg-elev-1 border border-border px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "120ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "240ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick prompts + Input */}
      <div className="border-t border-border bg-elev-1/50 backdrop-blur">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-3">
          {messages.length <= 1 && (
            <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-thin pb-1">
              {stats.quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="shrink-0 text-xs border border-border bg-elev-1 hover:border-primary/50 hover:bg-primary/5 transition px-3 py-1.5 rounded-full"
                >
                  <Sparkles className="inline h-3 w-3 mr-1 text-primary" /> {p}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-end gap-2 rounded-2xl border border-border bg-elev-1 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 p-2 transition">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder="Ask Kryx about placements..."
              rows={1}
              className="flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none max-h-40 min-h-[40px]"
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || typing}
              className="kryx-gradient text-white rounded-xl px-3.5 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 transition"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2 text-[10px] text-muted-foreground text-center">
            Kryx can make mistakes. Verify placement stats with your college TPO.
          </div>
        </div>
      </div>
    </div>
  );
}

function AssistantAvatar() {
  return (
    <div className="shrink-0 grid h-8 w-8 place-items-center rounded-lg bg-black text-primary font-black italic ring-1 ring-primary/40">
      X
    </div>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const { initials } = useProfile();
  if (msg.role === "user") {
    return (
      <div className="flex gap-3 items-start justify-end animate-fade-up">
        <div className="rounded-2xl rounded-tr-sm bg-primary/15 border border-primary/30 px-4 py-2.5 max-w-[85%]">
          <p className="text-sm">{msg.content}</p>
        </div>
        <div className="shrink-0 grid h-8 w-8 place-items-center rounded-full kryx-gradient text-white text-xs font-semibold">{initials}</div>
      </div>
    );
  }
  return (
    <div className="flex gap-3 items-start animate-fade-up">
      <AssistantAvatar />
      <div className="rounded-2xl rounded-tl-sm bg-elev-1 border border-border px-4 py-3 max-w-[85%] min-w-0">
        <Markdown>{msg.content || " "}</Markdown>
        {msg.streaming && <span className="inline-block ml-0.5 w-1.5 h-4 bg-primary align-middle animate-pulse" />}
      </div>
    </div>
  );
}

// Prevent tree-shake removal warning for Bot icon in case anyone re-adds later
void Bot;
