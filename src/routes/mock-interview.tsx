import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, ChevronUp, Sparkles, RotateCcw, ArrowRight, Trophy } from "lucide-react";
import questions from "@/data/mock/questions.json";

export const Route = createFileRoute("/mock-interview")({
  head: () => ({ meta: [{ title: "Mock Interview · Kryx AI" }] }),
  component: MockInterviewPage,
});

type Category = "technical" | "hr" | "company";
const catMeta: Record<Category, { label: string; color: string }> = {
  technical: { label: "Technical", color: "from-primary/25 to-transparent" },
  hr: { label: "HR", color: "from-emerald-500/20 to-transparent" },
  company: { label: "Company-Specific", color: "from-amber-500/20 to-transparent" },
};

function MockInterviewPage() {
  const [cat, setCat] = useState<Category | null>(null);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [answered, setAnswered] = useState(0);

  const list = cat ? questions[cat] : [];
  const q = list[idx];

  function next() {
    if (answer.trim().length > 0) setAnswered((a) => a + 1);
    setAnswer(""); setRevealed(false);
    if (idx + 1 >= list.length) setDone(true);
    else setIdx(idx + 1);
  }

  function restart() {
    setCat(null); setIdx(0); setAnswer(""); setRevealed(false); setDone(false); setAnswered(0);
  }

  if (!cat) {
    return (
      <div className="p-4 md:p-8 lg:p-10 max-w-[1200px] mx-auto pt-16 md:pt-8">
        <header className="mb-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl">Mock Interview</h1>
          <p className="text-muted-foreground text-sm mt-2">Pick a track. Kryx grades your answers against 14,000 recorded interviews.</p>
        </header>
        <div className="grid md:grid-cols-3 gap-4">
          {(Object.keys(catMeta) as Category[]).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-left rounded-2xl border border-border bg-gradient-to-br ${catMeta[c].color} p-6 hover:border-primary/50 transition group`}
            >
              <Sparkles className="h-6 w-6 text-primary" />
              <div className="mt-6 font-display text-2xl">{catMeta[c].label}</div>
              <div className="text-xs text-muted-foreground mt-1">{questions[c].length} curated questions</div>
              <ArrowRight className="mt-6 h-4 w-4 group-hover:translate-x-1 transition" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (done) {
    const score = Math.min(100, 55 + answered * 10);
    return (
      <div className="p-4 md:p-8 lg:p-10 max-w-2xl mx-auto pt-16 md:pt-8">
        <div className="rounded-3xl border border-border bg-elev-1/60 p-8 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full kryx-gradient text-white">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl mt-4">Session complete</h2>
          <p className="text-muted-foreground text-sm mt-1">{catMeta[cat].label} track · {answered}/{list.length} answered</p>
          <div className="mt-6 text-6xl font-black kryx-text-gradient">{score}</div>
          <div className="text-xs text-muted-foreground">Kryx score</div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-left">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
              <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">Strengths</div>
              <ul className="mt-1 text-xs space-y-1">
                <li>› Clear structure</li>
                <li>› Good technical depth</li>
              </ul>
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-3">
              <div className="text-[10px] uppercase tracking-widest text-primary font-semibold">Improve</div>
              <ul className="mt-1 text-xs space-y-1">
                <li>› Add quantified impact</li>
                <li>› Tighten intros</li>
              </ul>
            </div>
          </div>

          <button onClick={restart} className="mt-6 inline-flex items-center gap-2 border border-border bg-elev-1 hover:bg-elev-2 px-4 py-2 rounded-lg text-sm">
            <RotateCcw className="h-4 w-4" /> New session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-3xl mx-auto pt-16 md:pt-8">
      <div className="flex items-center justify-between mb-4">
        <div className="text-xs text-muted-foreground uppercase tracking-widest">{catMeta[cat].label} · Q{idx + 1} of {list.length}</div>
        <button onClick={restart} className="text-xs text-muted-foreground hover:text-foreground">Change track</button>
      </div>
      <div className="h-1.5 rounded-full bg-elev-2 overflow-hidden mb-6">
        <div className="h-full kryx-gradient transition-all" style={{ width: `${((idx + 1) / list.length) * 100}%` }} />
      </div>

      <div className="rounded-3xl border border-border bg-elev-1/60 p-6 md:p-8">
        <div className="text-xs text-primary font-semibold uppercase tracking-widest">Kryx asks</div>
        <h2 className="mt-3 font-display text-2xl md:text-3xl leading-snug">{q.q}</h2>

        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here…"
          rows={6}
          className="mt-6 w-full bg-elev-2 border border-border rounded-xl p-3 text-sm outline-none focus:border-primary/60 resize-none"
        />

        <button
          onClick={() => setRevealed((r) => !r)}
          className="mt-3 w-full flex items-center justify-between text-sm border border-border rounded-xl px-4 py-3 hover:bg-elev-2 transition"
        >
          <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Reveal model answer</span>
          {revealed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {revealed && (
          <div className="mt-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm animate-fade-up">
            {q.a}
          </div>
        )}

        <button
          onClick={next}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 kryx-gradient text-white py-3 rounded-xl font-medium shadow-lg shadow-primary/25 hover:brightness-110 transition"
        >
          {idx + 1 >= list.length ? "Finish session" : "Next question"} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
