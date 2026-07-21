import { Link } from "@tanstack/react-router";

export function KryxLogo({ size = 56, withWord = false }: { size?: number; withWord?: boolean }) {
  return (
   <Link to="/" className="inline-flex items-center gap-2.5 group">
    <img
      src="/logo.png"
      alt="Kryx AI"
      style={{ width: size, height: size }}
    />

    {withWord && (
    <span className="font-black italic tracking-tight text-xl">
        KRYX AI - Skill Seekers
    </span>
  )}
</Link>
  );
}
