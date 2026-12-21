import { BookOpen, History as HistoryIcon, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Composer } from "@/components/chat/Composer";
import { History } from "@/components/chat/History";
import { MessageItem } from "@/components/chat/MessageItem";
import { useChat } from "@/stores/chat";
import type { StudyDoc } from "@/types/chat";

const SUGGESTIONS = [
  ["Explain a concept", "Explain binary search on answers"],
  ["Understand a framework", "How does dependency injection work in Spring?"],
  ["Test yourself", "Quiz me on database normalization"],
  ["Compare approaches", "Compare memoization and tabulation"],
];

export default function TutorPage() {
  const { conversations, activeId, draftDoc, pending, select, send, reply, setDoc, docs, rate } = useChat();
  const [showHistory, setShowHistory] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const closeOnMobile = () => !window.matchMedia("(min-width: 1024px)").matches && setShowHistory(false);
  const active = conversations.find((c) => c.id === activeId);
  const messages = active?.messages ?? [];
  const busy = !!activeId && pending.includes(activeId);
  const failed = !busy && messages.at(-1)?.role === "user";
  const doc = active ? active.doc : draftDoc;
  const end = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // The sidebar's New Chat link arrives with this state
  useEffect(() => {
    if (!location.state?.newChat) return;
    select(null);
    navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate, select]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [activeId, messages.length, busy]);

  const onDoc = useCallback((next: StudyDoc | undefined) => setDoc(next, activeId), [setDoc, activeId]);

  return (
    <div className="relative flex h-full">
      {showHistory && (
        <>
          <button type="button" aria-label="Dismiss history" onClick={() => setShowHistory(false)} className="absolute inset-0 z-10 bg-black/30 lg:hidden" />
          <div onKeyDown={(e) => e.key === "Escape" && setShowHistory(false)} className="absolute inset-y-0 left-0 z-20 w-72 max-w-[85%] border-r lg:static lg:w-64 lg:shrink-0">
            <History onPick={closeOnMobile} onClose={() => setShowHistory(false)} />
          </div>
        </>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b px-4 py-2">
          <button type="button" onClick={() => setShowHistory((v) => !v)} aria-label="Toggle history" aria-expanded={showHistory} className="rounded-lg p-2 hover:bg-muted">
            <HistoryIcon size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-semibold">{active?.title ?? "AI Tutor"}</h1>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <BookOpen size={14} className="shrink-0 text-ai" />
              <select
                aria-label="Study document"
                value={doc?.id ?? ""}
                onChange={(e) => onDoc(docs.find((d) => d.id === e.target.value))}
                className="min-w-0 max-w-64 truncate rounded-md border bg-card px-1 py-1"
              >
                <option value="">No study document</option>
                {(doc && !docs.some((d) => d.id === doc.id) ? [doc, ...docs] : docs).map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              {doc && <button type="button" onClick={() => onDoc(undefined)} aria-label="Remove study document" className="rounded p-1 hover:bg-muted"><X size={14} /></button>}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl space-y-8 px-4 py-6">
            {!messages.length && (
              <div className="pt-[10vh] text-center">
                <h2 className="text-2xl font-semibold tracking-tight">What are you studying today?</h2>
                <p className="mt-2 text-sm text-muted-foreground">Start with a prompt or type your own question. Replies are mock text for now.</p>
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {SUGGESTIONS.map(([label, prompt]) => (
                    <button key={prompt} type="button" onClick={() => send(prompt)} className="rounded-xl border bg-card px-4 py-3 text-left text-sm hover:border-ai">
                      <span className="block text-xs font-medium text-ai">{label}</span>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <MessageItem key={m.id} message={m} onRate={(value) => activeId && rate(activeId, m.id, value)} onRegenerate={i === messages.length - 1 && !busy && activeId ? () => reply(activeId) : undefined} />
            ))}
            {busy && (
              <div role="status" className="animate-pulse space-y-2">
                <p className="text-sm text-ai">Preparing a mock reply…</p>
                <div className="h-3 w-3/4 rounded bg-muted" />
                <div className="h-3 w-1/2 rounded bg-muted" />
              </div>
            )}
            {failed && activeId && (
              <p role="alert" className="text-sm text-red-700">
                No reply received. <button type="button" onClick={() => reply(activeId)} className="underline">Try again</button>
              </p>
            )}
            <div ref={end} />
          </div>
        </div>

        <Composer key={activeId ?? "new"} doc={doc} busy={busy} onSend={send} onDoc={onDoc} />
      </div>
    </div>
  );
}
