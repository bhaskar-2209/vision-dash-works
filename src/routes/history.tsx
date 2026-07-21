import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MessageSquare, Trash2, X } from "lucide-react";
import historyData from "@/data/mock/history.json";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "Chat History · Kryx AI" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const [items, setItems] = useState(historyData);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  const grouped = items.reduce<Record<string, typeof items>>((acc, it) => {
    (acc[it.group] ??= []).push(it);
    return acc;
  }, {});

  function del(id: string) {
    setItems((arr) => arr.filter((i) => i.id !== id));
    setConfirmDel(null);
  }

  return (
    <div className="p-4 md:p-8 lg:p-10 max-w-3xl mx-auto pt-16 md:pt-8">
      <header className="mb-6">
        <h1 className="font-display text-4xl">Chat History</h1>
        <p className="text-muted-foreground text-sm mt-1">Every Kryx conversation, restorable in one click.</p>
      </header>

      {Object.entries(grouped).map(([group, list]) => (
        <section key={group} className="mb-6">
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mb-2">{group}</div>
          <div className="rounded-2xl border border-border bg-elev-1/60 divide-y divide-border">
            {list.map((h) => (
              <div key={h.id} className="flex items-center gap-3 pr-3 hover:bg-elev-2/60 transition first:rounded-t-2xl last:rounded-b-2xl">
                <Link to="/chat/$id" params={{ id: h.id }} className="flex items-center gap-3 flex-1 min-w-0 px-4 py-3.5">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary shrink-0">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{h.title}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                      <span className="rounded-full bg-elev-2 px-2 py-0.5 border border-border">{h.topic}</span>
                      {h.when}
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => setConfirmDel(h.id)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition"
                  aria-label="Delete"
                ><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </section>
      ))}

      {items.length === 0 && (
        <div className="text-center py-12 text-sm text-muted-foreground">No chats yet. Start one from AI Chat.</div>
      )}

      {confirmDel && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setConfirmDel(null)}>
          <div className="w-full max-w-sm rounded-2xl border border-border bg-elev-1 p-5 animate-fade-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl">Delete this chat?</h3>
                <p className="text-xs text-muted-foreground mt-1">This can't be undone.</p>
              </div>
              <button onClick={() => setConfirmDel(null)} className="p-1.5 rounded hover:bg-accent"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-5 flex gap-2 justify-end">
              <button onClick={() => setConfirmDel(null)} className="px-3 py-1.5 rounded-lg text-sm border border-border">Cancel</button>
              <button onClick={() => del(confirmDel)} className="px-3 py-1.5 rounded-lg text-sm bg-primary text-primary-foreground">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
