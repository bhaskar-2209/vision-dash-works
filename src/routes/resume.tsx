import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, X, Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import tipsData from "@/data/mock/resumeTips.json";

export const Route = createFileRoute("/resume")({
  head: () => ({ meta: [{ title: "Resume Builder · Kryx AI" }] }),
  component: ResumePage,
});

type Section = "personal" | "education" | "projects" | "skills" | "achievements";

type ResumeData = {
  fullName: string; email: string; phone: string; summary: string;
  college: string; branch: string; year: string; cgpa: string;
  projects: string; skills: string; achievements: string;
};

const initial: ResumeData = {
  fullName: "Arjun Ramesh", email: "arjun.r@iitr.ac.in", phone: "+91 98765 43210",
  summary: "CSE senior at IIT Roorkee. Full-stack engineer with 3 shipped side projects and 2 hackathon wins.",
  college: "IIT Roorkee", branch: "Computer Science", year: "2026", cgpa: "8.7",
  projects: "Real-time chat platform — React + WebSockets, 1.2k concurrent users.",
  skills: "TypeScript, React, Node.js, PostgreSQL, Python, AWS",
  achievements: "Winner · Smart India Hackathon 2024\n2nd place · Flipkart GRiD 6.0",
};

function ResumePage() {
  const [tab, setTab] = useState<Section>("personal");
  const [data, setData] = useState<ResumeData>(initial);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [tipsOpen, setTipsOpen] = useState(true);

  const set = <K extends keyof ResumeData>(k: K, v: ResumeData[K]) => setData((d) => ({ ...d, [k]: v }));

  const tabs: { id: Section; label: string }[] = [
    { id: "personal", label: "Personal" }, { id: "education", label: "Education" },
    { id: "projects", label: "Projects" }, { id: "skills", label: "Skills" },
    { id: "achievements", label: "Achievements" },
  ];

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1500px] mx-auto pt-16 md:pt-8">
      <header className="mb-6">
        <h1 className="font-display text-4xl">Resume Builder</h1>
        <p className="text-muted-foreground text-sm mt-1">STAR-method guided sections with a live preview.</p>
      </header>

      <div className="grid lg:grid-cols-[1fr_1.1fr_260px] gap-6">
        {/* Form */}
        <div className="rounded-2xl border border-border bg-elev-1/60 p-5">
          <div className="flex flex-wrap gap-1 mb-4 border-b border-border pb-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition ${tab === t.id ? "kryx-gradient text-white" : "text-muted-foreground hover:text-foreground"}`}
              >{t.label}</button>
            ))}
          </div>

          {tab === "personal" && (
            <div className="space-y-3">
              <Input label="Full name" value={data.fullName} onChange={(v) => set("fullName", v)} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Email" value={data.email} onChange={(v) => set("email", v)} />
                <Input label="Phone" value={data.phone} onChange={(v) => set("phone", v)} />
              </div>
              <TextArea label="Summary (2 lines max)" value={data.summary} onChange={(v) => set("summary", v)} />
            </div>
          )}
          {tab === "education" && (
            <div className="space-y-3">
              <Input label="College" value={data.college} onChange={(v) => set("college", v)} />
              <div className="grid grid-cols-3 gap-3">
                <Input label="Branch" value={data.branch} onChange={(v) => set("branch", v)} />
                <Input label="Grad year" value={data.year} onChange={(v) => set("year", v)} />
                <Input label="CGPA" value={data.cgpa} onChange={(v) => set("cgpa", v)} />
              </div>
            </div>
          )}
          {tab === "projects" && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs text-muted-foreground">One project per line</label>
                <button
                  onClick={() => setSuggestOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs kryx-gradient text-white px-3 py-1.5 rounded-lg shadow"
                ><Sparkles className="h-3.5 w-3.5" /> Improve with Kryx</button>
              </div>
              <TextArea rows={8} value={data.projects} onChange={(v) => set("projects", v)} />
            </div>
          )}
          {tab === "skills" && <TextArea label="Comma-separated skills" rows={5} value={data.skills} onChange={(v) => set("skills", v)} />}
          {tab === "achievements" && <TextArea label="One per line" rows={6} value={data.achievements} onChange={(v) => set("achievements", v)} />}
        </div>

        {/* Preview */}
        <div className="rounded-2xl border border-border bg-white text-neutral-900 p-6 md:p-8 shadow-2xl min-h-[600px]">
          <h2 className="text-2xl font-bold">{data.fullName || "Your Name"}</h2>
          <p className="text-xs text-neutral-500 mt-0.5">{data.email} · {data.phone}</p>
          <p className="text-sm mt-2">{data.summary}</p>

          <Section2 title="Education" />
          <p className="text-sm"><b>{data.college}</b> — {data.branch}, {data.year}. CGPA {data.cgpa}.</p>

          <Section2 title="Projects" />
          <ul className="text-sm list-disc pl-5 space-y-1">
            {data.projects.split("\n").filter(Boolean).map((p, i) => <li key={i}>{p}</li>)}
          </ul>

          <Section2 title="Skills" />
          <p className="text-sm">{data.skills}</p>

          <Section2 title="Achievements" />
          <ul className="text-sm list-disc pl-5 space-y-1">
            {data.achievements.split("\n").filter(Boolean).map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        </div>

        {/* Tips */}
        <aside className="rounded-2xl border border-border bg-elev-1/60 p-5 h-fit">
          <button onClick={() => setTipsOpen((o) => !o)} className="flex items-center justify-between w-full">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4 text-primary" /> Resume tips
            </span>
            {tipsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {tipsOpen && (
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              {tipsData.tips.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-primary shrink-0">›</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      {/* Suggest modal */}
      {suggestOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setSuggestOpen(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-border bg-elev-1 p-6 animate-fade-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-2xl inline-flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> Kryx suggestions
              </h3>
              <button onClick={() => setSuggestOpen(false)} className="p-1.5 rounded hover:bg-accent"><X className="h-4 w-4" /></button>
            </div>
            <p className="text-xs text-muted-foreground mb-4">STAR-method rewrites for your projects. Tap to insert.</p>
            <div className="space-y-3">
              {tipsData.aiSuggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { set("projects", `${data.projects}\n${s.replace(/\*\*/g, "")}`); setSuggestOpen(false); }}
                  className="text-left w-full rounded-xl border border-border bg-elev-2 hover:border-primary/50 hover:bg-primary/5 transition p-3 text-sm"
                  dangerouslySetInnerHTML={{ __html: s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>") }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange }: { label?: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      {label && <div className="text-xs text-muted-foreground mb-1">{label}</div>}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-elev-2 border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary/60"
      />
    </label>
  );
}
function TextArea({ label, value, onChange, rows = 3 }: { label?: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <label className="block">
      {label && <div className="text-xs text-muted-foreground mb-1">{label}</div>}
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-elev-2 border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary/60 resize-none"
      />
    </label>
  );
}
function Section2({ title }: { title: string }) {
  return <h3 className="mt-5 mb-1.5 text-xs uppercase tracking-widest font-semibold text-neutral-500 border-b border-neutral-200 pb-1">{title}</h3>;
}
