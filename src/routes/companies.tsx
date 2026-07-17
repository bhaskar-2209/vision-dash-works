import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, TrendingUp, Users, Clock, Target, Zap } from "lucide-react";
import companies from "@/data/mock/companies.json";

export const Route = createFileRoute("/companies")({
  head: () => ({ meta: [{ title: "Company Prep · Kryx AI" }] }),
  component: CompaniesPage,
});

type Company = typeof companies[number];

function CompaniesPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "hiring" | "hard">("all");
  const [selected, setSelected] = useState<Company>(companies[0]);

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      const matchQ = c.name.toLowerCase().includes(q.toLowerCase());
      const matchF = filter === "all" || (filter === "hiring" && c.hiring) || (filter === "hard" && c.difficulty === "Hard");
      return matchQ && matchF;
    });
  }, [q, filter]);

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1400px] mx-auto pt-16 md:pt-8">
      <header className="mb-6">
        <h1 className="font-display text-4xl">Company Prep Hub</h1>
        <p className="text-muted-foreground text-sm mt-1">Interview patterns from <b className="text-foreground">200+ colleges</b>, drilled down by company.</p>
      </header>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <label className="flex items-center gap-2 flex-1 border border-border bg-elev-1 rounded-xl px-3 py-2.5 focus-within:border-primary/50">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search companies…"
            className="w-full bg-transparent outline-none text-sm"
          />
        </label>
        <div className="inline-flex rounded-xl border border-border bg-elev-1 p-1 text-sm">
          {(["all", "hiring", "hard"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg capitalize transition ${filter === f ? "kryx-gradient text-white" : "text-muted-foreground hover:text-foreground"}`}
            >{f === "all" ? "All" : f === "hiring" ? "Hiring now" : "Hard tier"}</button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className={`text-left rounded-2xl border p-4 transition ${
                selected.id === c.id ? "border-primary/60 bg-primary/5" : "border-border bg-elev-1/60 hover:bg-elev-2/60"
              }`}
            >
              <div className="flex items-start justify-between">
                <div
                  className="grid h-11 w-11 place-items-center rounded-xl font-black text-white shadow-lg"
                  style={{ background: c.color }}
                >{c.logo}</div>
                <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                  c.hiring ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10" : "border-border text-muted-foreground"
                }`}>{c.hiring ? "Hiring" : "Closed"}</span>
              </div>
              <div className="mt-3 font-semibold">{c.name}</div>
              <div className="text-xs text-muted-foreground">{c.role} · <span className={
                c.difficulty === "Hard" ? "text-primary" : c.difficulty === "Medium" ? "text-amber-400" : "text-emerald-400"
              }>{c.difficulty}</span></div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Avg pkg</span>
                <span className="font-semibold">₹{c.packageLPA} LPA</span>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-sm text-muted-foreground">No companies match your filter.</div>
          )}
        </div>

        {/* Detail */}
        <aside className="rounded-2xl border border-border bg-elev-1/60 p-5 lg:sticky lg:top-6 h-fit">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl font-black text-white shadow" style={{ background: selected.color }}>
              {selected.logo}
            </div>
            <div>
              <div className="font-display text-2xl leading-none">{selected.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{selected.role}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5 text-center">
            <Stat icon={TrendingUp} label="Package" value={`₹${selected.packageLPA}L`} />
            <Stat icon={Users} label="Selection" value={selected.selectionRatio} />
            <Stat icon={Clock} label="Duration" value={selected.duration} />
          </div>

          <div className="mt-5">
            <SectionTitle icon={Target} title="Interview rounds" />
            <ol className="mt-2 space-y-2">
              {selected.rounds.map((r, i) => (
                <li key={r} className="flex items-center gap-3 text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/15 text-primary text-xs font-semibold">{i + 1}</span>
                  {r}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-5">
            <SectionTitle icon={Zap} title="Focus topics" />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selected.focus.map((f) => (
                <span key={f} className="text-xs px-2.5 py-1 rounded-full bg-elev-2 border border-border">{f}</span>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-primary/30 bg-primary/5 p-3">
            <div className="text-[10px] uppercase tracking-widest text-primary font-semibold mb-1">Kryx tip</div>
            <p className="text-sm">{selected.tips}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Target; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-elev-2 border border-border p-2.5">
      <Icon className="h-3.5 w-3.5 mx-auto text-muted-foreground" />
      <div className="mt-1 font-semibold text-sm">{value}</div>
      <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{label}</div>
    </div>
  );
}
function SectionTitle({ icon: Icon, title }: { icon: typeof Target; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
      <Icon className="h-3.5 w-3.5" /> {title}
    </div>
  );
}
