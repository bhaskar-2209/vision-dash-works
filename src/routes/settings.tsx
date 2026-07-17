import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Moon, Sun, LogOut, Check } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · Kryx AI" }] }),
  component: SettingsPage,
});

const targetCompanies = ["Amazon", "Google", "Microsoft", "Flipkart", "Swiggy", "Adobe", "Uber", "Atlassian", "Stripe"];
const roles = ["Frontend", "Backend", "Full-Stack", "ML", "Data", "Product"];

function SettingsPage() {
  const [name, setName] = useState("Arjun Ramesh");
  const [college, setCollege] = useState("IIT Roorkee");
  const [companies, setCompanies] = useState<string[]>(["Amazon", "Microsoft"]);
  const [role, setRole] = useState("Full-Stack");
  const [ctc, setCtc] = useState<[number, number]>([20, 45]);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const navigate = useNavigate();

  function toggleCompany(c: string) {
    setCompanies((arr) => arr.includes(c) ? arr.filter((x) => x !== c) : [...arr, c]);
  }

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-3xl mx-auto pt-16 md:pt-8 space-y-6">
      <header>
        <h1 className="font-display text-4xl">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Profile, placement preferences, and appearance.</p>
      </header>

      {/* Profile */}
      <section className="rounded-2xl border border-border bg-elev-1/60 p-5">
        <h2 className="font-display text-xl mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full kryx-gradient text-white text-xl font-semibold">AR</div>
          <div className="text-sm">
            <div className="font-medium">{name}</div>
            <div className="text-muted-foreground text-xs">arjun.r@iitr.ac.in · CSE · '26</div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 mt-5">
          <Field label="Full name" value={name} onChange={setName} />
          <Field label="College" value={college} onChange={setCollege} />
        </div>
      </section>

      {/* Preferences */}
      <section className="rounded-2xl border border-border bg-elev-1/60 p-5">
        <h2 className="font-display text-xl mb-4">Placement preferences</h2>

        <label className="text-xs text-muted-foreground">Target companies</label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {targetCompanies.map((c) => {
            const on = companies.includes(c);
            return (
              <button
                key={c}
                onClick={() => toggleCompany(c)}
                className={`text-xs px-3 py-1.5 rounded-full border transition inline-flex items-center gap-1.5 ${
                  on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-elev-2 text-muted-foreground hover:text-foreground"
                }`}
              >
                {on && <Check className="h-3 w-3 text-primary" />} {c}
              </button>
            );
          })}
        </div>

        <label className="text-xs text-muted-foreground mt-5 block">Preferred role</label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`text-xs px-3 py-1.5 rounded-full border transition ${role === r ? "kryx-gradient text-white border-transparent" : "border-border bg-elev-2 text-muted-foreground hover:text-foreground"}`}
            >{r}</button>
          ))}
        </div>

        <label className="text-xs text-muted-foreground mt-5 block">Target CTC range (LPA)</label>
        <div className="mt-2 flex items-center gap-3">
          <input
            type="range" min={5} max={80} value={ctc[0]}
            onChange={(e) => setCtc([+e.target.value, Math.max(+e.target.value, ctc[1])])}
            className="flex-1 accent-[color:var(--kryx)]"
          />
          <input
            type="range" min={5} max={80} value={ctc[1]}
            onChange={(e) => setCtc([Math.min(ctc[0], +e.target.value), +e.target.value])}
            className="flex-1 accent-[color:var(--kryx)]"
          />
          <div className="text-sm font-semibold w-24 text-right">₹{ctc[0]}–{ctc[1]} L</div>
        </div>
      </section>

      {/* Theme */}
      <section className="rounded-2xl border border-border bg-elev-1/60 p-5">
        <h2 className="font-display text-xl mb-4">Appearance</h2>
        <div className="inline-flex rounded-xl border border-border bg-elev-2 p-1 text-sm">
          <button
            onClick={() => setTheme("dark")}
            className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-2 ${theme === "dark" ? "kryx-gradient text-white" : "text-muted-foreground"}`}
          ><Moon className="h-3.5 w-3.5" /> Dark</button>
          <button
            onClick={() => setTheme("light")}
            className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-2 ${theme === "light" ? "kryx-gradient text-white" : "text-muted-foreground"}`}
          ><Sun className="h-3.5 w-3.5" /> Light</button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Light mode ships next sprint.</p>
      </section>

      <section className="rounded-2xl border border-border bg-elev-1/60 p-5">
        <button
          onClick={() => navigate({ to: "/login" })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/40 bg-primary/10 text-primary hover:bg-primary/15 transition text-sm"
        ><LogOut className="h-4 w-4" /> Log out</button>
      </section>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-elev-2 border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-primary/60"
      />
    </label>
  );
}
