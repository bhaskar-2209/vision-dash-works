import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { KryxLogo } from "@/components/KryxLogo";
import { Mail, Lock, User, GraduationCap, Building, CalendarDays, ArrowRight } from "lucide-react";
import { saveProfile, readProfile } from "@/lib/profile";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in · Kryx AI" }] }),
  component: LoginPage,
});

function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (mode === "signup" && !fullName.trim()) return setError("Please enter your full name.");
    setError(null);

    if (mode === "signup") {
      saveProfile({
        fullName: fullName.trim(),
        email: email.trim(),
        college: college.trim() || undefined,
        branch: branch.trim() || undefined,
        gradYear: gradYear.trim() || undefined,
      });
    } else {
      // Login: preserve existing profile if the email matches, else derive a minimal one from email.
      const existing = readProfile();
      if (existing && existing.email.toLowerCase() === email.trim().toLowerCase()) {
        saveProfile(existing);
      } else {
        const derivedName = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        saveProfile({ fullName: derivedName, email: email.trim() });
      }
    }
    navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-10 overflow-hidden border-r border-border">
        <div className="absolute inset-0 kryx-gradient opacity-[0.10]" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <KryxLogo size={44} withWord />
        <div className="relative max-w-md">
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight">
            Placement Intelligence <span className="italic kryx-text-gradient">AI.</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Trained on placement data from 200+ colleges. Company prep, package trends, resume review, and mock interviews — in one dashboard.
          </p>
          <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
            <div><div className="text-2xl font-bold text-foreground">200+</div>Colleges</div>
            <div><div className="text-2xl font-bold text-foreground">14k</div>Interviews indexed</div>
            <div><div className="text-2xl font-bold text-foreground">98%</div>Accuracy</div>
          </div>
        </div>
        <div className="relative text-xs text-muted-foreground">© Auto Kryx Technologies · Confidential</div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6"><KryxLogo size={38} withWord /></div>

          <div className="inline-flex rounded-full border border-border p-1 bg-elev-1 text-sm">
            <button
              onClick={() => setMode("login")}
              className={`px-4 py-1.5 rounded-full transition ${mode === "login" ? "kryx-gradient text-white" : "text-muted-foreground"}`}
            >Log in</button>
            <button
              onClick={() => setMode("signup")}
              className={`px-4 py-1.5 rounded-full transition ${mode === "signup" ? "kryx-gradient text-white" : "text-muted-foreground"}`}
            >Sign up</button>
          </div>

          <h2 className="mt-6 font-display text-3xl">
            {mode === "login" ? "Welcome back." : "Create your account."}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "login" ? "Log in to continue your prep." : "Get personalised placement intelligence."}
          </p>

          <button className="mt-6 w-full flex items-center justify-center gap-3 border border-border bg-elev-1 hover:bg-elev-2 py-2.5 rounded-lg text-sm font-medium transition">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29 34.9 26.6 36 24 36c-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4-4 5.3l6.2 5.2C41.6 35 44 30 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
            Continue with Google
          </button>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" /> or use email <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && (
              <>
                <Field icon={User} placeholder="Full name" value={fullName} onChange={setFullName} />
                <div className="grid grid-cols-2 gap-3">
                  <Field icon={Building} placeholder="College" value={college} onChange={setCollege} />
                  <Field icon={GraduationCap} placeholder="Branch" value={branch} onChange={setBranch} />
                </div>
                <Field icon={CalendarDays} placeholder="Year of graduation" value={gradYear} onChange={setGradYear} />
              </>
            )}
            <Field icon={Mail} type="email" placeholder="you@college.edu" value={email} onChange={setEmail} />
            <Field icon={Lock} type="password" placeholder="Password (min 8 chars)" value={password} onChange={setPassword} />

            {error && <div className="text-xs text-primary">{error}</div>}

            <button className="w-full mt-2 flex items-center justify-center gap-2 kryx-gradient text-white py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-primary/25 hover:brightness-110 transition">
              {mode === "login" ? "Log in" : "Create account"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            By continuing you agree to Kryx's Terms & Privacy. Backend auth is stubbed for this build.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon, placeholder, type = "text", value, onChange,
}: {
  icon: typeof Mail; placeholder: string; type?: string;
  value?: string; onChange?: (v: string) => void;
}) {
  return (
    <label className="flex items-center gap-3 border border-border bg-elev-1 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 rounded-lg px-3 py-2.5 transition">
      <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </label>
  );
}
