import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MessageSquare, Building2, FileText, TrendingUp, ArrowRight, ArrowUpRight,
  Sparkles, Briefcase, IndianRupee, Target, Flame, Search, Bell, Calendar,
  Trophy, Bot, CheckCircle2, Circle, Plus, Zap, Rocket, Clock, Command,
} from "lucide-react";
import {
  Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
  LineChart, Line,
} from "recharts";
import stats from "@/data/mock/stats.json";
import trends from "@/data/mock/trends.json";
import { useProfile } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Home · Kryx AI" }] }),
  component: HomePage,
});

/* ---------- helpers ---------- */

function useCountUp(target: number, duration = 1200, decimals = 0) {
  const [v, setV] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Good Night";
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

/* ---------- top bar ---------- */

function TopBar() {
  return (
    <div className="sticky top-0 z-30 -mx-4 md:-mx-8 lg:-mx-10 px-4 md:px-8 lg:px-10 pt-3 pb-4">
      <div className="mx-auto flex items-center gap-3">
        <div className="relative flex-1 group">
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF3B30]/25 via-[#8B5CF6]/25 to-[#38BDF8]/25 opacity-0 group-focus-within:opacity-100 blur-md transition" />
          <div className="relative flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[rgba(18,25,40,0.75)] backdrop-blur-xl px-4 py-2.5">
            <Search className="h-4 w-4 text-white/50" />
            <input
              placeholder="Search companies, skills or ask Kryx…"
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-white/40"
            />
            <kbd className="hidden sm:inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-white/60">
              <Command className="h-3 w-3" /> K
            </kbd>
          </div>
        </div>
        {[
          { icon: Bell, dot: true },
          { icon: Calendar },
          { icon: Trophy },
        ].map((b, i) => (
          <button
            key={i}
            className="relative hidden sm:grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-[rgba(18,25,40,0.75)] backdrop-blur-xl text-white/70 hover:text-white hover:border-white/20 transition"
          >
            <b.icon className="h-4 w-4" />
            {b.dot && <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#FF3B30] shadow-[0_0_10px_#FF3B30]" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- hero orb ---------- */

function KryxOrb() {
  return (
    <div className="relative h-56 w-56 md:h-72 md:w-72 shrink-0">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FF3B30_0%,#8B5CF6_40%,transparent_70%)] blur-2xl opacity-70 float-slow" />
      <div className="absolute inset-6 rounded-full border border-white/10 orb-spin"
           style={{ background: "conic-gradient(from 0deg, rgba(255,59,48,.6), rgba(139,92,246,.5), rgba(56,189,248,.5), rgba(255,59,48,.6))" }} />
      <div className="absolute inset-10 rounded-full bg-[#0B1120] border border-white/10 grid place-items-center">
        <div className="text-center">
          <div className="font-heading text-5xl md:text-6xl font-bold bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent italic">X</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-white/50">Kryx Core</div>
        </div>
      </div>
      {/* orbit dots */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-white/70 shadow-[0_0_10px_rgba(255,255,255,.7)] float-slower"
          style={{
            transform: `rotate(${deg}deg) translate(110px) rotate(-${deg}deg)`,
            animationDelay: `${i * 0.6}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- stat card ---------- */

type StatProps = {
  icon: typeof Briefcase;
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  data: { v: number }[];
  color: string;
};
function StatCard({ icon: Icon, label, value, delta, positive = true, data, color }: StatProps) {
  const id = useMemo(() => `sp-${Math.random().toString(36).slice(2, 8)}`, []);
  return (
    <div className="group relative overflow-hidden rounded-[22px] glass-card glass-card-hover p-5 hover:-translate-y-0.5 hover:border-white/20">
      <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition group-hover:opacity-60" style={{ background: color }} />
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.03]">
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
        <div className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium ${positive ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300" : "border-red-400/25 bg-red-400/10 text-red-300"}`}>
          <ArrowUpRight className={`h-3 w-3 ${positive ? "" : "rotate-90"}`} /> {delta}
        </div>
      </div>
      <div className="mt-5 font-numeric text-4xl font-bold tracking-tight">{value}</div>
      <div className="mt-1 text-xs text-white/60">{label}</div>
      <div className="mt-3 h-10 -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.5} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#${id})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ---------- data-shaped extras ---------- */

const sparkA = [{ v: 3 }, { v: 5 }, { v: 4 }, { v: 7 }, { v: 6 }, { v: 9 }, { v: 12 }];
const sparkB = [{ v: 9 }, { v: 10 }, { v: 9 }, { v: 12 }, { v: 11 }, { v: 12 }, { v: 12.4 }];
const sparkC = [{ v: 55 }, { v: 58 }, { v: 62 }, { v: 66 }, { v: 70 }, { v: 74 }, { v: 78 }];
const sparkD = [{ v: 12 }, { v: 14 }, { v: 15 }, { v: 18 }, { v: 20 }, { v: 21 }, { v: 22 }];

const quickActions = [
  { to: "/chat", label: "Ask Kryx AI", desc: "Placement copilot", icon: MessageSquare, from: "#FF3B30", to2: "#8B5CF6" },
  { to: "/companies", label: "Company Prep", desc: "200+ patterns", icon: Building2, from: "#8B5CF6", to2: "#38BDF8" },
  { to: "/resume", label: "Resume Builder", desc: "STAR method", icon: FileText, from: "#22C55E", to2: "#38BDF8" },
  { to: "/trends", label: "Package Trends", desc: "6-yr CTC data", icon: TrendingUp, from: "#F59E0B", to2: "#FF3B30" },
  { to: "/mock-interview", label: "Mock Interview", desc: "Live simulator", icon: Flame, from: "#38BDF8", to2: "#8B5CF6" },
] as const;

const topCompanies = [
  { name: "Amazon", tag: "SDE · ₹44 LPA", color: "#FF9900" },
  { name: "Google", tag: "SWE · ₹52 LPA", color: "#4285F4" },
  { name: "Microsoft", tag: "SDE · ₹48 LPA", color: "#5EBA7D" },
  { name: "Adobe", tag: "MTS · ₹40 LPA", color: "#FA0F00" },
  { name: "Uber", tag: "SDE · ₹42 LPA", color: "#8B5CF6" },
  { name: "Infosys", tag: "SES · ₹9 LPA", color: "#38BDF8" },
];

const activity = [
  { t: "Interview Completed", d: "Amazon SDE-1 · scored 78/100", when: "2h ago", icon: Mic(),  color: "#22C55E" },
  { t: "Resume Improved", d: "Projects section rewritten in STAR", when: "6h ago", icon: FileIcon(),  color: "#38BDF8" },
  { t: "Coding Streak", d: "12 days · 96 problems solved", when: "Today", icon: FlameIcon(), color: "#F59E0B" },
  { t: "Application Submitted", d: "Google STEP · deadline in 4 days", when: "Yesterday", icon: RocketIcon(), color: "#8B5CF6" },
];
function Mic()      { return <MessageSquare className="h-4 w-4" />; }
function FileIcon() { return <FileText className="h-4 w-4" />; }
function FlameIcon(){ return <Flame className="h-4 w-4" />; }
function RocketIcon(){ return <Rocket className="h-4 w-4" />; }

/* ---------- daily goal ring ---------- */

function GoalRing({ pct }: { pct: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
      <defs>
        <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF3B30" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <circle cx="70" cy="70" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="10" fill="none" />
      <circle
        cx="70" cy="70" r={r}
        stroke="url(#ring)" strokeWidth="10" strokeLinecap="round" fill="none"
        strokeDasharray={c} strokeDashoffset={off}
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
    </svg>
  );
}

/* ---------- page ---------- */

function HomePage() {
  const { profile, isGuest } = useProfile();
  const firstName = isGuest ? "there" : (profile.fullName.split(/\s+/)[0] || "there");

  const companies = useCountUp(stats.companiesHiring);
  const avg       = useCountUp(stats.avgPackageLPA, 1400, 1);
  const prep      = useCountUp(stats.prepScore);
  const colleges  = useCountUp(stats.collegesTracked);

  const [goals, setGoals] = useState([
    { id: 1, label: "Solve 5 DSA problems", done: true },
    { id: 2, label: "Revise System Design notes", done: true },
    { id: 3, label: "Apply to 2 companies", done: false },
    { id: 4, label: "Mock interview: Amazon", done: false },
  ]);
  const donePct = Math.round((goals.filter(g => g.done).length / goals.length) * 100);

  const chips = stats.quickPrompts.slice(0, 5);

  return (
    <div className="relative min-h-screen text-white/90 [background:radial-gradient(1200px_600px_at_10%_-10%,rgba(139,92,246,0.18),transparent_60%),radial-gradient(900px_500px_at_100%_0%,rgba(255,59,48,0.16),transparent_55%),linear-gradient(180deg,#070B14_0%,#0A1020_100%)]">
      {/* bg layers */}
      <div className="pointer-events-none absolute inset-0 grid-mesh opacity-60" />
      <div className="pointer-events-none absolute inset-0 noise opacity-[0.35] mix-blend-overlay" />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#8B5CF6]/25 blur-[120px] float-slow" />
      <div className="pointer-events-none absolute top-40 right-10 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-[120px] float-slower" />

      <div className="relative px-4 md:px-8 lg:px-10 pb-12 max-w-[1400px] mx-auto pt-12 md:pt-0">
        <TopBar />

        {/* HERO */}
        <section className="relative overflow-hidden rounded-[26px] glass-card ring-glow p-6 md:p-10 mt-2">
          <div className="pointer-events-none absolute inset-x-0 -top-1 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <div className="flex flex-col-reverse md:flex-row md:items-center gap-8">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-online" />
                Kryx AI online · {greeting()}, <span className="text-white">{firstName}</span> 👋
              </div>
              <h1 className="mt-4 font-heading text-4xl md:text-6xl font-bold leading-[1.03] tracking-tight">
                Let's crack your <br className="hidden md:block" />
                <span className="bg-gradient-to-r from-[#FF3B30] via-[#F472B6] to-[#8B5CF6] bg-clip-text text-transparent">dream placement</span>.
              </h1>
              <p className="mt-4 max-w-xl text-sm md:text-base text-white/60">
                Kryx AI guides you with placement intelligence from <b className="text-white">200+ colleges</b> — company patterns, package trends, resume audits and live mock interviews.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { icon: Zap, label: "AI Powered" },
                  { icon: Building2, label: "200+ Colleges" },
                  { icon: TrendingUp, label: "Real-time Insights" },
                ].map((p) => (
                  <span key={p.label} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/80 hover:border-white/25 hover:bg-white/[0.06] transition">
                    <p.icon className="h-3.5 w-3.5 text-[#38BDF8]" /> {p.label}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/chat" className="group relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-[#FF3B30] to-[#8B5CF6]" />
                  <span className="absolute inset-0 bg-gradient-to-r from-[#FF3B30] to-[#8B5CF6] blur-md opacity-70 group-hover:opacity-100 transition" />
                  <Sparkles className="relative h-4 w-4" />
                  <span className="relative">Ask Kryx anything</span>
                </Link>
                <Link to="/mock-interview" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm hover:border-white/25 hover:bg-white/[0.06] transition">
                  <Flame className="h-4 w-4 text-[#FF3B30]" /> Start mock interview
                </Link>
              </div>
            </div>

            <div className="mx-auto md:mx-0">
              <KryxOrb />
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard icon={Briefcase} label="Companies Hiring" value={companies} delta="+14%" data={sparkA} color="#FF3B30" />
          <StatCard icon={IndianRupee} label="Average Package" value={`₹${avg} LPA`} delta="+7.2%" data={sparkB} color="#F59E0B" />
          <StatCard icon={Target} label="Prep Score" value={`${prep}/100`} delta="+8" data={sparkC} color="#22C55E" />
          <StatCard icon={TrendingUp} label="Students Active" value={colleges} delta="+22%" data={sparkD} color="#38BDF8" />
        </section>

        {/* MAIN GRID */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Trend chart */}
          <div className="lg:col-span-7 rounded-[22px] glass-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">Placement intelligence</div>
                <div className="font-heading text-xl mt-0.5">Package trend · last 6 years</div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs text-white/60">
                <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#FF3B30]" /> Avg</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#38BDF8]" /> Top</span>
              </div>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trends.packageTrend} margin={{ top: 10, right: 8, bottom: 0, left: -18 }}>
                  <defs>
                    <linearGradient id="gAvg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF3B30" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#FF3B30" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gTop" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" stroke="rgba(255,255,255,0.35)" tickLine={false} axisLine={false} fontSize={11} />
                  <YAxis stroke="rgba(255,255,255,0.35)" tickLine={false} axisLine={false} fontSize={11} />
                  <Tooltip
                    contentStyle={{ background: "rgba(10,16,32,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, backdropFilter: "blur(10px)" }}
                    labelStyle={{ color: "rgba(255,255,255,0.7)" }}
                  />
                  <Area type="monotone" dataKey="top" stroke="#38BDF8" strokeWidth={2} fill="url(#gTop)" />
                  <Area type="monotone" dataKey="avg" stroke="#FF3B30" strokeWidth={2.5} fill="url(#gAvg)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Next target */}
          <div className="lg:col-span-3 rounded-[22px] glass-card p-5 flex flex-col">
            <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">Next target</div>
            <div className="mt-3 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.04] border border-white/10 font-heading text-lg text-[#FF9900]">A</div>
              <div>
                <div className="font-heading text-lg">Amazon</div>
                <div className="text-xs text-white/60">SDE-1 · Bengaluru</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] py-2">
                <div className="text-[10px] uppercase text-white/50">Pkg</div>
                <div className="font-numeric font-semibold text-sm">₹44.5</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] py-2">
                <div className="text-[10px] uppercase text-white/50">Level</div>
                <div className="font-semibold text-sm text-[#FF3B30]">Hard</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] py-2">
                <div className="text-[10px] uppercase text-white/50">Days</div>
                <div className="font-numeric font-semibold text-sm">21</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-white/60"><span>Prep</span><span>64%</span></div>
              <div className="mt-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-[#FF3B30] to-[#8B5CF6]" style={{ width: "64%" }} />
              </div>
            </div>
            <ul className="mt-4 space-y-1.5 text-xs">
              {[
                ["Arrays & Strings", true],
                ["System Design basics", true],
                ["Leadership Principles", false],
                ["OOP + Concurrency", false],
              ].map(([label, done]) => (
                <li key={String(label)} className="flex items-center gap-2 text-white/70">
                  {done
                    ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    : <Circle className="h-3.5 w-3.5 text-white/30" />}
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Daily goal */}
          <div className="lg:col-span-2 rounded-[22px] glass-card p-5 flex flex-col">
            <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">Daily Goal</div>
            <div className="relative mx-auto mt-3">
              <GoalRing pct={donePct} />
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <div className="font-numeric text-2xl font-bold">{donePct}%</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">done</div>
                </div>
              </div>
            </div>
            <ul className="mt-2 space-y-2">
              {goals.map(g => (
                <li key={g.id}>
                  <button
                    onClick={() => setGoals(gs => gs.map(x => x.id === g.id ? { ...x, done: !x.done } : x))}
                    className="w-full flex items-center gap-2 text-left text-xs text-white/75 hover:text-white"
                  >
                    {g.done
                      ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      : <Circle className="h-4 w-4 text-white/30 shrink-0" />}
                    <span className={g.done ? "line-through text-white/40" : ""}>{g.label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-white/50 hover:text-white/80">
              <Plus className="h-3 w-3" /> Add goal
            </button>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="mt-8">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-heading text-2xl">Quick actions</h2>
            <Link to="/chat" className="text-xs text-white/60 hover:text-white">All tools →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {quickActions.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="group relative overflow-hidden rounded-2xl glass-card p-4 hover:-translate-y-0.5 hover:border-white/25 transition"
              >
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-40 blur-2xl group-hover:opacity-80 transition" style={{ background: `radial-gradient(circle, ${q.from}, transparent 70%)` }} />
                <div className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10" style={{ background: `linear-gradient(135deg, ${q.from}33, ${q.to2}22)` }}>
                  <q.icon className="h-5 w-5 text-white" />
                </div>
                <div className="relative mt-4 font-semibold text-sm">{q.label}</div>
                <div className="relative text-xs text-white/55">{q.desc}</div>
                <ArrowRight className="relative mt-3 h-4 w-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition" />
              </Link>
            ))}
          </div>
        </section>

        {/* TOP COMPANIES */}
        <section className="mt-8">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-heading text-2xl">Top hiring companies</h2>
            <Link to="/companies" className="text-xs text-white/60 hover:text-white">Browse all →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {topCompanies.map(c => (
              <Link key={c.name} to="/companies" className="group rounded-2xl glass-card p-4 hover:-translate-y-0.5 hover:border-white/25 transition text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] font-heading text-xl" style={{ color: c.color }}>
                  {c.name[0]}
                </div>
                <div className="mt-3 text-sm font-semibold">{c.name}</div>
                <div className="text-[11px] text-white/50">{c.tag}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* BOTTOM: AI assistant + activity */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 relative overflow-hidden rounded-[22px] glass-card p-6">
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#8B5CF6]/40 blur-3xl" />
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#FF3B30] to-[#8B5CF6] grid place-items-center shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)]">
                  <Bot className="h-7 w-7 text-white" />
                </div>
                <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-[#0A1020] pulse-online" />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-xl">Hey {firstName}, ready when you are.</div>
                <div className="text-sm text-white/60 mt-1">Ask about companies, salaries, DSA roadmaps, or paste your resume for a rewrite.</div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((p, i) => (
                <Link key={i} to="/chat" className="rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/25 px-3 py-1.5 text-xs text-white/80 transition">
                  {p}
                </Link>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2.5">
                <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
                <input placeholder="Ask Kryx AI…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40" />
              </div>
              <Link to="/chat" className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#FF3B30] to-[#8B5CF6] text-white shadow-[0_10px_30px_-10px_rgba(255,59,48,0.8)] hover:brightness-110 transition">
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[22px] glass-card p-5">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/50">Activity</div>
                <div className="font-heading text-xl mt-0.5">Recent moves</div>
              </div>
              <Link to="/history" className="text-xs text-white/60 hover:text-white">All →</Link>
            </div>
            <ol className="mt-4 relative border-l border-white/10 ml-3 space-y-4">
              {activity.map((a, i) => (
                <li key={i} className="pl-5">
                  <span
                    className="absolute -left-[9px] mt-1 grid h-4 w-4 place-items-center rounded-full border border-white/15"
                    style={{ background: `${a.color}22` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: a.color }} />
                  </span>
                  <div className="flex items-start gap-3">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03]" style={{ color: a.color }}>
                      {a.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-medium">{a.t}</div>
                        <div className="text-[11px] text-white/40 inline-flex items-center gap-1 shrink-0"><Clock className="h-3 w-3" />{a.when}</div>
                      </div>
                      <div className="text-xs text-white/55">{a.d}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}
