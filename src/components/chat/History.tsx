import { SquarePen, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useChat } from "@/stores/chat";
import { cn } from "@/lib/utils";

export function History({ onPick, onClose }: { onPick: () => void; onClose: () => void }) {
  const { conversations, activeId, select, remove } = useChat();
  const [query, setQuery] = useState("");
  const [confirming, setConfirming] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const matches = conversations.filter((c) => [c.title, ...c.messages.map((m) => m.content)].some((t) => t.toLowerCase().includes(q)));
  const choose = (id: string | null) => {
    select(id);
    onPick();
  };

  return (
    <nav aria-label="Conversation history" className="h-full overflow-y-auto bg-card p-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold">History</h2>
        <button type="button" onClick={onClose} aria-label="Close history" className="rounded-lg p-2 hover:bg-muted"><X size={16} /></button>
      </div>
      <button type="button" onClick={() => choose(null)} className="mb-3 flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted">
        <SquarePen size={16} className="text-ai" /> New Chat
      </button>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search chats" aria-label="Search chats" className="mb-3 w-full rounded-lg border px-3 py-2 text-sm" />
      <p className="mb-1 px-2 text-xs text-muted-foreground">
        {!conversations.length ? "Your conversations will appear here." : matches.length ? "Recent chats" : "No chats match your search."}
      </p>
      <ul>
        {matches.map((c) => (
          <li key={c.id} className={cn("flex items-center rounded-lg", c.id === activeId ? "bg-accent" : "hover:bg-muted")}>
            <button type="button" onClick={() => choose(c.id)} aria-current={c.id === activeId} className="min-w-0 flex-1 truncate px-3 py-2 text-left text-sm">{c.title}</button>
            {confirming === c.id ? (
              <button type="button" autoFocus onClick={() => remove(c.id)} onBlur={() => setConfirming(null)} className="px-2 text-xs font-semibold text-red-700">Delete?</button>
            ) : (
              <button type="button" onClick={(e) => { e.stopPropagation(); setConfirming(c.id); }} aria-label={`Delete ${c.title}`} className="p-2 text-muted-foreground"><Trash2 size={14} /></button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
