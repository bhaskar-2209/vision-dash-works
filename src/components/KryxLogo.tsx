import { Link } from "@tanstack/react-router";

export function KryxLogo({ size = 40, withWord = false }: { size?: number; withWord?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group">
      <span
        className="grid place-items-center rounded-xl bg-black text-primary font-black italic shadow-lg shadow-primary/20 ring-1 ring-primary/40 group-hover:scale-105 transition"
        style={{ width: size, height: size, fontSize: size * 0.6, fontStyle: "italic" }}
      >
        X
      </span>
      {withWord && (
        <span className="font-black italic tracking-tight text-xl">
          KRYX<span className="text-primary">.</span>AI
        </span>
      )}
    </Link>
  );
}
