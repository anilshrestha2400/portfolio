"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Loader2, RotateCcw, Sparkles, X } from "lucide-react";
import { OPEN_CHAT_EVENT } from "./open-chat";
import { useTurnstile } from "./use-turnstile";

type Msg = { role: "user" | "assistant"; content: string };

const starters = [
  "What's Anil's tech stack?",
  "Tell me about his current role",
  "Which projects has he shipped?",
  "How can I hire Anil?",
];

/** Inline formatting: **bold**, `code` and links. */
function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`"))
      return (
        <code key={i} className="rounded bg-muted px-1 font-mono text-[12px]">
          {part.slice(1, -1)}
        </code>
      );
    if (/^https?:\/\//.test(part))
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
          {part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        </a>
      );
    return <span key={i}>{part}</span>;
  });
}

/**
 * Minimal, safe Markdown: paragraphs, "-"/"*"/"•" bullet lists, "1." numbered
 * lists and "#" headings, plus inline formatting. No raw HTML is ever rendered.
 */
function renderText(text: string) {
  type Block =
    | { kind: "p"; lines: string[] }
    | { kind: "ul" | "ol"; items: string[] }
    | { kind: "h"; text: string };
  const blocks: Block[] = [];
  const last = () => blocks[blocks.length - 1];

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) {
      blocks.push({ kind: "p", lines: [] });
      continue;
    }
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    const heading = line.match(/^#{1,6}\s+(.*)$/);
    if (bullet || numbered) {
      const kind = bullet ? "ul" : "ol";
      const item = (bullet ?? numbered)![1];
      const prev = last();
      if (prev && prev.kind === kind) prev.items.push(item);
      else blocks.push({ kind, items: [item] });
    } else if (heading) {
      blocks.push({ kind: "h", text: heading[1] });
    } else {
      const prev = last();
      if (prev && prev.kind === "p") prev.lines.push(line);
      else blocks.push({ kind: "p", lines: [line] });
    }
  }

  return blocks
    .filter((b) => (b.kind === "p" ? b.lines.length > 0 : true))
    .map((b, i) => {
      if (b.kind === "ul" || b.kind === "ol") {
        const List = b.kind;
        return (
          <List
            key={i}
            className={`my-2 space-y-1 pl-5 first:mt-0 last:mb-0 marker:text-muted-foreground ${
              b.kind === "ul" ? "list-disc" : "list-decimal"
            }`}
          >
            {b.items.map((item, j) => (
              <li key={j} className="pl-0.5">
                {renderInline(item)}
              </li>
            ))}
          </List>
        );
      }
      if (b.kind === "h")
        return (
          <p key={i} className="mb-1 mt-3 font-semibold first:mt-0">
            {renderInline(b.text)}
          </p>
        );
      if (b.kind !== "p") return null;
      return (
        <p key={i} className="my-2 first:mt-0 last:mb-0">
          {b.lines.map((l, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {renderInline(l)}
            </span>
          ))}
        </p>
      );
    });
}

export function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const { containerRef: turnstileRef, getToken } = useTurnstile(open);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || loading) return;
      const history: Msg[] = [...messages, { role: "user", content }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setInput("");
      setLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      try {
        const turnstileToken = await getToken();
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, turnstileToken }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "The assistant is unavailable right now.");
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages([...history, { role: "assistant", content: acc }]);
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setMessages([
          ...history,
          {
            role: "assistant",
            content:
              err instanceof Error ? err.message : "Something went wrong.",
          },
        ]);
      } finally {
        setLoading(false);
        abortRef.current = null;
      }
    },
    [messages, loading, getToken]
  );

  // Open via ⌘K / Ctrl+K, Escape to close, or the custom event from buttons.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = (e: Event) => {
      setOpen(true);
      const prompt = (e as CustomEvent<{ prompt?: string }>).detail?.prompt;
      if (prompt) setInput(prompt);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setLoading(false);
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => setOpen(true)}
            aria-label="Open AI assistant"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-foreground px-4 py-3 text-sm font-medium text-background shadow-lg shadow-black/20 transition-transform hover:scale-[1.03]"
          >
            <Sparkles className="h-4 w-4" />
            Ask my AI
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="AI assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/30 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[400px]"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-accent-soft text-accent">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">Ask about Anil</p>
                <p className="text-xs text-muted-foreground">
                  AI assistant · answers from his portfolio
                </p>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={reset}
                  aria-label="New conversation"
                  className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col justify-end">
                  <p className="text-sm text-muted-foreground">
                    Hi! I can answer questions about Anil&apos;s experience,
                    projects, skills and availability.
                  </p>
                  <div className="mt-4 grid gap-2">
                    {starters.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="rounded-lg border border-border px-3 py-2 text-left text-sm transition-colors hover:border-accent hover:bg-accent-soft"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m, i) => (
                  <div key={i} className={m.role === "user" ? "flex justify-end" : "flex"}>
                    <div
                      className={
                        m.role === "user"
                          ? "max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3.5 py-2 text-sm text-background"
                          : "max-w-[90%] text-sm leading-relaxed"
                      }
                    >
                      {m.role === "assistant" && !m.content && loading ? (
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                      ) : m.role === "assistant" ? (
                        renderText(m.content)
                      ) : (
                        m.content
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-border p-3"
            >
              <div className="flex items-end gap-2 rounded-xl border border-border bg-background px-3 py-2 focus-within:border-accent">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  rows={1}
                  maxLength={1500}
                  placeholder="Ask anything about Anil…"
                  className="max-h-32 flex-1 resize-none bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-foreground text-background transition-opacity disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
              <div ref={turnstileRef} className="empty:hidden" />
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                AI can make mistakes — confirm details with Anil directly.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
