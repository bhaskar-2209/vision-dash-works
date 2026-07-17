import { createFileRoute } from "@tanstack/react-router";
import trends from "@/data/mock/trends.json";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

export const Route = createFileRoute("/trends")({
  head: () => ({ meta: [{ title: "Package Trends · Kryx AI" }] }),
  component: TrendsPage,
});

const COLORS = ["#FF3B30", "#E94560", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6"];

function TrendsPage() {
  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-[1400px] mx-auto pt-16 md:pt-8">
      <header className="mb-6">
        <h1 className="font-display text-4xl">Package Trends</h1>
        <p className="text-muted-foreground text-sm mt-1">6 years of placement analytics from 200+ colleges.</p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPI label="Avg CTC 2025" value="₹12.4L" delta="+6.9%" up />
        <KPI label="Top CTC" value="₹58L" delta="+11.5%" up />
        <KPI label="Total offers" value="12,180" delta="+4.1%" up />
        <KPI label="Service IT" value="-8%" delta="Declining" up={false} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-elev-1/60 p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-display text-xl">Package trend · 2020 → 2025</h2>
            <span className="text-xs text-muted-foreground">LPA</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={trends.packageTrend}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF3B30" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#FF3B30" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E94560" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#E94560" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="year" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip contentStyle={{ background: "#1a1a20", border: "1px solid #ffffff20", borderRadius: 8 }} />
                <Area type="monotone" dataKey="top" name="Top pkg" stroke="#E94560" strokeWidth={2} fill="url(#g2)" />
                <Area type="monotone" dataKey="avg" name="Avg pkg" stroke="#FF3B30" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-elev-1/60 p-5">
          <h2 className="font-display text-xl mb-4">Role distribution</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={trends.roleDistribution} dataKey="pct" nameKey="role" innerRadius={45} outerRadius={80} paddingAngle={2}>
                  {trends.roleDistribution.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#1a1a20", border: "1px solid #ffffff20", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-xs">
            {trends.roleDistribution.map((r, i) => (
              <div key={r.role} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
                <span>{r.role}</span>
                <span className="ml-auto text-muted-foreground">{r.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-elev-1/60 p-5">
          <h2 className="font-display text-xl mb-4">Top companies by offers</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={trends.topCompaniesByOffers} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid stroke="#ffffff10" horizontal={false} />
                <XAxis type="number" stroke="#888" fontSize={11} />
                <YAxis dataKey="company" type="category" stroke="#888" fontSize={11} width={72} />
                <Tooltip contentStyle={{ background: "#1a1a20", border: "1px solid #ffffff20", borderRadius: 8 }} />
                <Bar dataKey="offers" fill="#FF3B30" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-border bg-elev-1/60 p-5">
          <h2 className="font-display text-xl mb-4">Sector-wise YoY growth</h2>
          <div className="space-y-3">
            {trends.sectorGrowth.map((s) => {
              const positive = s.delta >= 0;
              const pct = Math.min(100, Math.abs(s.delta) * 3);
              return (
                <div key={s.sector}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{s.sector}</span>
                    <span className={positive ? "text-emerald-400" : "text-primary"}>
                      {positive ? "+" : ""}{s.delta}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-elev-2 overflow-hidden">
                    <div className={`h-full ${positive ? "bg-emerald-500" : "bg-primary"}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value, delta, up }: { label: string; value: string; delta: string; up: boolean }) {
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <div className="rounded-2xl border border-border bg-elev-1/60 p-5">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      <div className={`mt-1 inline-flex items-center gap-1 text-xs ${up ? "text-emerald-400" : "text-primary"}`}>
        <Icon className="h-3.5 w-3.5" /> {delta}
      </div>
    </div>
  );
}
