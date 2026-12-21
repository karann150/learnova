import { Check, Copy, FileText, RotateCcw, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import type { Message } from "@/types/chat";
import "highlight.js/styles/github.css";

const action = "flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted";
const prose =
  "space-y-3 leading-7 [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h1]:text-xl [&_h1]:font-semibold [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:text-sm [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:px-2 [&_th]:border [&_th]:px-2";

export function MessageItem({ message, onRegenerate, onRate }: { message: Message; onRegenerate?: () => void; onRate: (value: "up" | "down") => void }) {
  const [copied, setCopied] = useState<boolean | null>(null);

  if (message.role === "user")
    return <div className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-accent px-4 py-2.5">{message.content}</div>;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <article className="min-w-0">
      <p className="mb-1 text-sm font-semibold text-ai">Learnova</p>
      <div className={prose}>
        <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>{message.content}</Markdown>
      </div>
      {message.citations?.length ? (
        <details className="mt-3 rounded-lg border bg-card px-3 py-2 text-sm">
          <summary className="cursor-pointer font-medium">
            <FileText size={14} className="mr-1 inline text-ai" />
            Sources ({message.citations.length}, sample)
          </summary>
          <ul className="mt-2 divide-y">
            {message.citations.map((c) => (
              <li key={`${c.document}-${c.page}`} className="py-2">
                <p className="break-all font-medium">{c.document}</p>
                <p className="text-xs text-muted-foreground">Page {c.page}</p>
                <blockquote className="mt-1 border-l-2 border-ai pl-2 text-muted-foreground">{c.excerpt}</blockquote>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
      <div className="mt-2 flex flex-wrap items-center gap-1">
        <button type="button" onClick={copy} className={action}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied === null ? "Copy" : copied ? "Copied" : "Copy failed"}
        </button>
        {onRegenerate && (
          <button type="button" onClick={onRegenerate} className={action}><RotateCcw size={14} /> Regenerate</button>
        )}
        {(["up", "down"] as const).map((value) => {
          const Icon = value === "up" ? ThumbsUp : ThumbsDown;
          const on = message.feedback === value;
          return (
            <button key={value} type="button" onClick={() => onRate(value)} aria-pressed={on} aria-label={value === "up" ? "Helpful" : "Not helpful"} className={`${action} ${on ? "bg-accent text-primary" : ""}`}>
              <Icon size={14} />
            </button>
          );
        })}
        {message.feedback && <span role="status" className="text-xs text-muted-foreground">Saved on this device only</span>}
      </div>
    </article>
  );
}
