import { useEffect, useState } from "react";

export type Profile = {
  fullName: string;
  email: string;
  college?: string;
  branch?: string;
  gradYear?: string;
};

const KEY = "kryx.profile";
const EVENT = "kryx:profile-change";

export const GUEST: Profile = { fullName: "Guest User", email: "" };

export function getInitials(fullName: string | undefined | null): string {
  const name = (fullName || "").trim();
  if (!name) return "GU";
  const parts = name.split(/\s+/).filter(Boolean);
  const letters = parts.length === 1
    ? parts[0].slice(0, 2)
    : parts[0][0] + parts[parts.length - 1][0];
  return letters.toUpperCase();
}

export function readProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Profile;
    if (!p || typeof p.fullName !== "string") return null;
    return p;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function clearProfile() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function useProfile(): { profile: Profile; isGuest: boolean; initials: string } {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setProfile(readProfile());
    const update = () => setProfile(readProfile());
    window.addEventListener(EVENT, update);
    window.addEventListener("storage", (e) => { if (e.key === KEY) update(); });
    return () => {
      window.removeEventListener(EVENT, update);
    };
  }, []);

  const resolved = profile ?? GUEST;
  return {
    profile: resolved,
    isGuest: !profile,
    initials: getInitials(resolved.fullName),
  };
}
