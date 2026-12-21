"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { contactInfo, personalInfo } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { openChat } from "./open-chat";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-muted-foreground/70 focus:border-accent focus:ring-4 focus:ring-accent/10";

const topics = ["Full-time role", "Freelance project", "Collaboration", "Just saying hi"];

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Kathmandu",
        hour: "numeric",
        minute: "2-digit",
      });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time ?? "—"}</span>;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(topics[0]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form)), subject: topic };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Let's build something great together"
          description="Hiring, a project in mind, or just a question? I usually reply within a day."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-surface"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -bottom-32 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.25fr]">
            {/* Left: details */}
            <div className="flex flex-col gap-6 border-b border-border p-6 md:p-10 lg:border-r lg:border-b-0">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {personalInfo.availability}
              </span>

              <button
                onClick={copyEmail}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-background p-4 text-left transition-colors hover:border-accent/50"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">
                      {copied ? "Copied to clipboard!" : "Email · click to copy"}
                    </span>
                    <span className="block text-sm font-medium [overflow-wrap:anywhere]">
                      {contactInfo.email.split("@")[0]}
                      <wbr />@{contactInfo.email.split("@")[1]}
                    </span>
                  </span>
                </span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
                )}
              </button>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { href: contactInfo.linkedin, label: "LinkedIn", Icon: Linkedin },
                  { href: contactInfo.github, label: "GitHub", Icon: Github },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-border bg-background p-4 text-sm font-medium transition-colors hover:border-accent/50"
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-accent" /> {label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>

              <div className="mt-auto space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>
                    It&apos;s <span className="font-medium text-foreground"><LocalTime /></span>{" "}
                    in {personalInfo.location} (UTC+5:45)
                  </span>
                </p>
                <button
                  onClick={() => openChat("How can I work with Anil?")}
                  className="flex items-center gap-2 text-left transition-colors hover:text-foreground"
                >
                  <Sparkles className="h-4 w-4 text-accent" />
                  Prefer a quick answer? Ask my AI assistant →
                </button>
              </div>
            </div>

            {/* Right: form */}
            <form onSubmit={onSubmit} className="space-y-5 p-6 md:p-10">
              <fieldset>
                <legend className="mb-2.5 text-xs font-medium">
                  What&apos;s this about?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      aria-pressed={topic === t}
                      className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                        topic === t
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium">Name</span>
                  <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Jane Doe" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium">Email</span>
                  <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="jane@company.com" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium">Message</span>
                <textarea name="message" required rows={5} maxLength={5000} className={`${field} resize-none`} placeholder="Tell me a bit about the role or project, timeline and budget…" />
              </label>
              {/* Honeypot: real visitors never fill this */}
              <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                <p role="status" className="text-sm">
                  {status === "sent" && (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Thanks! Your message is on its way. I&apos;ll reply soon.
                    </span>
                  )}
                  {status === "error" && <span className="text-red-500">{error}</span>}
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const footerLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#toolbox", label: "Toolbox" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border pb-20 sm:pb-0">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2 font-mono text-sm font-medium">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground text-background">
              AS
            </span>
            {personalInfo.name}
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {personalInfo.title} building fast, accessible web products with
            React, Next.js and TypeScript.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Navigate
          </p>
          <ul className="space-y-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Connect
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="text-muted-foreground transition-colors hover:text-foreground">
                Email
              </a>
            </li>
            <li>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                GitHub
              </a>
            </li>
            <li>
              <a href={personalInfo.resume}
                download="Anil-Shrestha-Resume.pdf" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js,
            Tailwind CSS &amp; OpenAI.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 transition-colors hover:text-foreground"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
