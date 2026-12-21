import { ArrowUp, FileText, Paperclip, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useChat } from "@/stores/chat";
import type { StudyDoc } from "@/types/chat";

interface Props {
  doc?: StudyDoc;
  busy: boolean;
  onSend: (text: string) => void;
  onDoc: (doc: StudyDoc | undefined) => void;
}

const item = "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-muted";
const MAX_BYTES = 20 * 1024 * 1024;
const uid = () => Math.random().toString(36).slice(2, 10);
/** File previews live only for this browser session; files are never uploaded or stored. */
const previews = new Map<string, string>();

export function Composer({ doc, busy, onSend, onDoc }: Props) {
  const [text, setText] = useState("");
  const [upload, setUpload] = useState<{ file: File; progress: number } | null>(null);
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  const docs = useChat((s) => s.docs);
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const url = doc && previews.get(doc.id);

  // Simulated progress until a real upload endpoint exists
  useEffect(() => {
    if (!upload) return;
    const timer = setTimeout(() => {
      if (upload.progress < 100) return setUpload({ ...upload, progress: upload.progress + 20 });
      const id = uid(); // randomUUID is unavailable over plain HTTP on a phone
      previews.set(id, URL.createObjectURL(upload.file));
      onDoc({ id, name: upload.file.name, size: upload.file.size });
      setUpload(null);
    }, 150);
    return () => clearTimeout(timer);
  }, [upload, onDoc]);

  const pick = (file?: File) => {
    if (!file) return;
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf || file.size > MAX_BYTES) return setError("Choose a PDF no larger than 20 MB.");
    setError("");
    setUpload({ file, progress: 0 });
  };

  const submit = () => {
    if (!text.trim() || busy || upload) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-3">
      {error && <p role="alert" className="mb-2 text-sm text-red-700">{error}</p>}
      <div className="rounded-3xl border bg-card p-2 focus-within:border-primary">
        {(upload || doc) && (
          <div className="mx-1 mb-1 flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-sm">
            <FileText size={16} className="shrink-0 text-ai" />
            <div className="min-w-0 flex-1">
              <p className="truncate">{upload ? upload.file.name : `Studying: ${doc?.name}`}</p>
              {upload ? (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <progress value={upload.progress} max={100} aria-label="Simulated upload progress" className="h-1 flex-1" />
                  {upload.progress}% (simulated)
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">{((doc?.size ?? 0) / 1024 / 1024).toFixed(2)} MB, kept on this device</p>
              )}
            </div>
            {url && !upload && <button type="button" onClick={() => dialog.current?.showModal()} className="text-primary underline">Preview</button>}
            <button type="button" aria-label="Remove document" onClick={() => (upload ? setUpload(null) : onDoc(undefined))}><X size={16} /></button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <input ref={input} type="file" accept="application/pdf,.pdf" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
          <div className="relative" onKeyDown={(e) => e.key === "Escape" && setMenu(false)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}>
            <button type="button" aria-label="Attachment options" aria-expanded={menu} onClick={(e) => { e.currentTarget.focus(); setMenu(!menu); }} className="grid size-10 place-items-center rounded-full hover:bg-muted">
              <Paperclip size={18} />
            </button>
            {menu && (
              <div className="absolute bottom-12 left-0 z-20 max-h-64 w-64 overflow-y-auto rounded-xl border bg-card p-1 text-sm shadow-lg">
                <button type="button" onClick={() => { setMenu(false); input.current?.click(); }} className={item}>
                  <Upload size={16} /> Upload PDF (max 20 MB)
                </button>
                <p className="border-t px-3 pt-2 text-xs text-muted-foreground">{docs.length ? "Choose an attached PDF" : "No PDFs attached yet"}</p>
                {docs.map((d) => (
                  <button key={d.id} type="button" onClick={() => { setMenu(false); onDoc(d); }} className={item}>
                    <FileText size={16} className="shrink-0 text-ai" /> <span className="truncate">{d.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <textarea
            value={text}
            rows={1}
            aria-label="Message"
            placeholder="Ask about what you’re studying"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            className="field-sizing-content max-h-40 min-w-0 flex-1 resize-none bg-transparent py-2 outline-none"
          />
          <button type="button" aria-label="Send" onClick={submit} disabled={!text.trim() || busy || !!upload} className="grid size-10 place-items-center rounded-full bg-primary text-white disabled:opacity-40">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Demo mode: replies are mock text, not AI. PDFs are not read or uploaded.</p>
      <dialog ref={dialog} aria-label="PDF preview" className="m-auto h-[85dvh] w-[min(90vw,56rem)] rounded-xl p-3">
        <div className="mb-2 flex justify-between text-sm">
          <a href={url} target="_blank" rel="noreferrer" className="text-primary underline">Open in new tab</a>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <iframe src={url} title={doc?.name ?? "PDF"} className="h-[calc(100%-2rem)] w-full" />
      </dialog>
    </div>
  );
}
