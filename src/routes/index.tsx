import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MessageSquare, Building2, FileText, TrendingUp, ArrowRight,
  Sparkles, Briefcase, IndianRupee, Target, Clock, Flame,
} from "lucide-react";
import stats from "@/data/mock/stats.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Home · Kryx AI" }] }),
  component: HomePage,
});

const quickStart = [
  { to: "/chat", label: "Ask Kryx AI", desc: "Chat with the placement intelligence engine", icon: MessageSquare, tint: "from-primary/25 to-primary/5" },
  { to: "/companies", label: "Company Prep", desc: "Interview patterns from 200+ colleges", icon: Building2, tint: "from-amber-500/25 to-transparent" },
  { to: "/resume", label: "Resume Builder", desc: "STAR-method guided sections", icon: FileText, tint: "from-emerald-500/20 to-transparent" },
  { to: "/trends", label: "Package Trends", desc: "6-year CTC & sector analytics", icon: TrendingUp, tint: "from-sky-500/20 to-transparent" },
] as const;

function StatCard({ icon: Icon, label, value, sub, accent }: { icon: typeof Briefcase; label: string; value: string; sub: string; accent?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-elev-1/60 p-5 hover:bg-elev-2/60 transition group">
      <div className="flex items-start justify-between">
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${accent ?? "bg-primary/15 text-primary"}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Live</span>
      </div>
      <div className="mt-4 text-3xl font-bold tracking-tight">{value}</div>
      <div className="mt-1 text-sm font-medium">{label}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
    </div>
  );
}

function HomePage() {
  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1400px] mx-auto space-y-8 pt-16 md:pt-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-elev-1/50 p-6 md:p-10">
        <div className="absolute inset-0 kryx-gradient opacity-[0.08] pointer-events-none" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-black/30 px-3 py-1 text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-online" />
              Kryx AI is online · trained on 200+ colleges
            </div>
            <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
              Hey <span className="italic">Skill Seekers</span>, let's get you <span className="kryx-text-gradient italic">placed.</span>
            </h1>
            <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-xl">
              Placement season is heating up. You've got <b className="text-foreground">3 target companies</b> hiring this month and a <b className="text-foreground">78/100</b> prep score.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/chat" className="inline-flex items-center gap-2 kryx-gradient text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg shadow-primary/25 hover:brightness-110 transition">
                <Sparkles className="h-4 w-4" /> Ask Kryx anything
              </Link>
              <Link to="/mock-interview" className="inline-flex items-center gap-2 border border-border bg-elev-1 px-4 py-2.5 rounded-lg text-sm hover:bg-elev-2 transition">
                <Flame className="h-4 w-4 text-primary" /> Start mock interview
              </Link>
            </div>
          </div>
          <div className="relative shrink-0 hidden md:block">
            <div className="rounded-2xl border border-border bg-black/40 p-4 backdrop-blur">
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Next target</div>
              <div className="mt-1 font-display text-2xl">Amazon SDE-1</div>
              <div className="mt-3 flex items-center gap-4 text-sm">
                <div><div className="text-muted-foreground text-xs">Package</div><div className="font-semibold">₹44.5 LPA</div></div>
                <div><div className="text-muted-foreground text-xs">Difficulty</div><div className="font-semibold text-primary">Hard</div></div>
                <div><div className="text-muted-foreground text-xs">Deadline</div><div className="font-semibold">21 days</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Briefcase} label="Companies Hiring" value={stats.companiesHiring.toString()} sub="Active this month" />
        <StatCard icon={IndianRupee} label="Average Package" value={`₹${stats.avgPackageLPA} LPA`} sub="Across 200+ colleges" accent="bg-amber-500/15 text-amber-400" />
        <StatCard icon={Target} label="Your Prep Score" value={`${stats.prepScore}/100`} sub="+8 this week" accent="bg-emerald-500/15 text-emerald-400" />
        <StatCard icon={TrendingUp} label="Colleges Tracked" value={stats.collegesTracked.toString()} sub="Realtime data" accent="bg-sky-500/15 text-sky-400" />
      </section>

      {/* Quick start */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-2xl">Jump back in</h2>
          <Link to="/chat" className="text-xs text-muted-foreground hover:text-foreground">All tools →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStart.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${q.tint} p-5 hover:border-primary/40 transition`}
            >
              <q.icon className="h-6 w-6 text-primary" />
              <div className="mt-6 font-semibold">{q.label}</div>
              <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{q.desc}</div>
              <ArrowRight className="absolute bottom-4 right-4 h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition" />
            </Link>
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-2xl">Recent conversations</h2>
          <Link to="/history" className="text-xs text-muted-foreground hover:text-foreground">See all →</Link>
        </div>
        <div className="rounded-2xl border border-border bg-elev-1/50 divide-y divide-border">
          {stats.recentActivity.map((r) => (
            <Link
              key={r.id}
              to="/chat/$id"
              params={{ id: r.id }}
              className="flex items-center gap-4 px-5 py-4 hover:bg-elev-2/60 transition first:rounded-t-2xl last:rounded-b-2xl"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary shrink-0">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{r.title}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                  <span className="rounded-full bg-elev-2 px-2 py-0.5 border border-border">{r.topic}</span>
                  <Clock className="h-3 w-3" />
                  {r.when}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
