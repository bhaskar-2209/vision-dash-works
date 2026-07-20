import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home, MessageSquare, Building2, FileText, TrendingUp, Mic,
  History, Settings, Plus, Sparkles, Menu, X,
} from "lucide-react";
import { useState } from "react";
import { KryxLogo } from "./KryxLogo";
import { useProfile } from "@/lib/profile";

type NavItem = { to: string; label: string; icon: typeof Home; exact?: boolean };
const nav: NavItem[] = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/chat", label: "AI Chat", icon: MessageSquare },
  { to: "/companies", label: "Company Prep", icon: Building2 },
  { to: "/resume", label: "Resume Builder", icon: FileText },
  { to: "/trends", label: "Package Trends", icon: TrendingUp },
  { to: "/mock-interview", label: "Mock Interview", icon: Mic },
  { to: "/history", label: "Chat History", icon: History },
  { to: "/settings", label: "Settings", icon: Settings },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="flex-1 px-3 space-y-1 scrollbar-thin overflow-y-auto">
      {nav.map(({ to, label, icon: Icon, exact }) => {
        const active = exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");
        return (
          <Link
            key={to}
            to={to as string}
            onClick={onNavigate}
            className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
              ${active
                ? "bg-primary/10 text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/60"
              }`}
          >
            {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-primary" />}
            <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={active ? 2.4 : 2} />
            <span className={active ? "font-medium" : ""}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function ProfileBadge() {
  const { profile, initials } = useProfile();
  const meta = [profile.college, profile.branch, profile.gradYear && `'${String(profile.gradYear).slice(-2)}`]
    .filter(Boolean)
    .join(" · ");
  return (
    <Link
      to="/settings"
      className="mx-3 mb-3 flex items-center gap-3 rounded-xl border border-border bg-elev-1/70 p-3 hover:bg-elev-2 transition"
    >
      <div className="grid h-9 w-9 place-items-center rounded-full kryx-gradient text-white font-semibold text-sm">
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium truncate">{profile.fullName}</div>
        {meta && <div className="text-xs text-muted-foreground truncate">{meta}</div>}
      </div>
      <Settings className="h-4 w-4 text-muted-foreground" />
    </Link>
  );
}

function SidebarInner({ onClose }: { onClose?: () => void }) {
  return (
    <aside className="flex h-full w-72 flex-col border-r border-border bg-elev-1/60 backdrop-blur-xl">
      <div className="flex items-center justify-between px-5 py-4">
        <KryxLogo size={34} withWord />
        {onClose && (
          <button onClick={onClose} className="md:hidden p-1.5 rounded hover:bg-accent">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="px-3 pb-3">
        <Link
          to="/chat"
          onClick={onClose}
          className="flex items-center justify-center gap-2 w-full kryx-gradient text-white font-medium text-sm py-2.5 rounded-lg shadow-lg shadow-primary/25 hover:brightness-110 transition"
        >
          <Plus className="h-4 w-4" />
          New Chat
        </Link>
      </div>

      <div className="px-5 pb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        <Sparkles className="h-3 w-3" />
        Workspace
      </div>

      <NavList onNavigate={onClose} />

      <div className="mt-2 mx-3 mb-3 rounded-xl border border-border bg-gradient-to-br from-primary/10 to-transparent p-3">
        <div className="text-xs font-semibold">Prep Score</div>
        <div className="mt-1 flex items-baseline gap-1">
          <span className="text-2xl font-bold kryx-text-gradient">78</span>
          <span className="text-xs text-muted-foreground">/ 100</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-elev-2 overflow-hidden">
          <div className="h-full kryx-gradient" style={{ width: "78%" }} />
        </div>
        <div className="mt-1.5 text-[11px] text-muted-foreground">Interview-ready in 3 weeks</div>
      </div>

      <ProfileBadge />
    </aside>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Mobile trigger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-3 left-3 z-40 p-2 rounded-lg glass"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Desktop */}
      <div className="hidden md:block">
        <SidebarInner />
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="relative h-full w-72 animate-fade-up">
            <SidebarInner onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
