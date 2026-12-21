"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { experiences, personalInfo, projects, stats } from "@/data/portfolio";
import { openChat } from "./open-chat";

const rotatingWords = [
  "SaaS products",
  "e-commerce stores",
  "booking platforms",
  "AI-powered features",
];

const suggestions = [
  "What has Anil built with Next.js?",
  "Is Anil available for freelance work?",
  "Summarize Anil's experience",
];

/* ---------- code window ---------- */

type Token = [string, string?];
const K = "text-violet-600 dark:text-violet-400"; // keyword
const P = "text-sky-700 dark:text-sky-300"; // property
const S = "text-emerald-700 dark:text-emerald-400"; // string
const N = "text-amber-600 dark:text-amber-300"; // number
const C = "text-muted-foreground italic"; // comment
const D = "text-muted-foreground"; // punctuation

const codeLines: Token[][] = [
  [["const ", K], ["developer", P], [" = {", D]],
  [["  name", P], [": ", D], ['"Anil Shrestha"', S], [",", D]],
  [["  role", P], [": ", D], ['"Full Stack Developer"', S], [",", D]],
  [["  stack", P], [": [", D], ['"Next.js"', S], [", ", D], ['"React"', S], [", ", D], ['"TS"', S], [", ", D], ['"Node"', S], ["],", D]],
  [["  shipped", P], [": ", D], ["18", N], [",", D], ["  // live products", C]],
  [["  experience", P], [": ", D], ['"5+ years"', S], [",", D]],
  [["  openTo", P], [": [", D], ['"remote"', S], [", ", D], ['"freelance"', S], ["],", D]],
  [["};", D]],
];
const lineLengths = codeLines.map((l) => l.reduce((n, [t]) => n + t.length, 0));
const totalChars = lineLengths.reduce((a, b) => a + b, 0);

function CodeWindow() {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduce) {
      setTyped(totalChars);
      return;
    }
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setTyped((n) => {
          if (n >= totalChars) {
            clearInterval(id);
            return n;
          }
          return n + 2;
        });
      }, 22);
    }, 600);
    return () => {
      clearTimeout(start);
      if (id) clearInterval(id);
    };
  }, [reduce]);

  let remaining = typed;
  let cursorPlaced = false;

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-surface/90 shadow-2xl shadow-black/10 backdrop-blur dark:shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          developer.ts
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        {codeLines.map((line, li) => {
          const visible = Math.max(0, Math.min(remaining, lineLengths[li]));
          remaining -= lineLengths[li];
          let left = visible;
          const showCursor =
            !cursorPlaced &&
            (visible < lineLengths[li] || li === codeLines.length - 1);
          if (showCursor) cursorPlaced = true;
          return (
            <div key={li} className="flex">
              <span className="mr-4 w-4 shrink-0 select-none text-right text-muted-foreground/50">
                {li + 1}
              </span>
              <span className="whitespace-pre">
                {line.map(([text, cls], ti) => {
                  const part = text.slice(0, Math.max(0, left));
                  left -= text.length;
                  return part ? (
                    <span key={ti} className={cls}>
                      {part}
                    </span>
                  ) : null;
                })}
                {showCursor && (
                  <span className="ml-px inline-block h-4 w-[7px] translate-y-[3px] animate-[blink_1s_steps(1)_infinite] bg-accent" />
                )}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}

/* ---------- stats ---------- */

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !target) return;
    if (reduce) {
      setN(target);
      return;
    }
    const duration = 1200;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target]);

  return <span ref={ref}>{match ? `${n}${suffix}` : value}</span>;
}

/* ---------- hero ---------- */

export function Hero() {
  const current = experiences[0];
  const [wordIndex, setWordIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = setInterval(
      () => setWordIndex((i) => (i + 1) % rotatingWords.length),
      2400
    );
    return () => clearInterval(id);
  }, []);

  // Soft spotlight that follows the cursor.
  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  const showcase = projects.slice(0, 6);

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden pt-28 pb-16 md:pt-36"
    >
      {/* Background layers */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 70%) var(--my, 30%), var(--accent-soft), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="#experience"
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Now: {current.position} at {current.company}
              <ArrowRight className="h-3 w-3" />
            </a>

            <p className="font-mono text-sm text-accent">
              Hi, I&apos;m {personalInfo.name} 👋
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              I design &amp; build{" "}
              <span className="sr-only">
                SaaS products, e-commerce stores, booking platforms and AI-powered features{" "}
              </span>
              <span aria-hidden="true" className="relative block h-[1.2em] overflow-hidden">
                <span
                  className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ transform: `translateY(-${wordIndex * 1.2}em)` }}
                >
                  {rotatingWords.map((w, i) => (
                    <span
                      key={w}
                      className="block h-[1.2em] whitespace-nowrap bg-gradient-to-r from-accent via-fuchsia-500 to-sky-500 bg-clip-text text-transparent"
                    >
                      {w}
                    </span>
                  ))}
                </span>
              </span>
              <span className="text-muted-foreground">
                that people love to use.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {personalInfo.bio}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {personalInfo.availability}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                See my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={personalInfo.resume}
                download="Anil-Shrestha-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <button
                onClick={() => openChat()}
                className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent-soft px-5 py-3 text-sm font-medium text-accent transition-colors hover:border-accent"
              >
                <Sparkles className="h-4 w-4" /> Ask my AI
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => openChat(s)}
                  className="rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: code window + floating chips */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative hidden sm:block"
          >
            <CodeWindow />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-3 rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-lg"
            >
              <span className="font-semibold">▲ Next.js</span>{" "}
              <span className="text-muted-foreground">+ TypeScript</span>
            </motion.div>
            <motion.button
              onClick={() => openChat("What is Anil working on right now?")}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-4 flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-left text-xs shadow-lg transition-colors hover:border-accent"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              <span>
                <span className="block font-semibold">AI assistant online</span>
                <span className="text-muted-foreground">Ask me anything →</span>
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight">
                <CountUp value={s.value} />
              </dd>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Project showcase marquee */}
      <div className="relative mt-14">
        <p className="mx-auto mb-4 max-w-6xl px-5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Recently shipped
        </p>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-5 group-hover:[animation-play-state:paused]">
            {[...showcase, ...showcase].map((p, i) => (
              <a
                key={`${p.id}-${i}`}
                href="#projects"
                aria-hidden={i >= showcase.length || undefined}
                tabIndex={i >= showcase.length ? -1 : undefined}
                className="relative block w-[280px] shrink-0 overflow-hidden rounded-lg border border-border bg-surface transition-transform hover:-translate-y-1 sm:w-[340px]"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={p.image}
                    alt={i < showcase.length ? `${p.title} screenshot` : ""}
                    fill
                    sizes="340px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-3 py-2 text-xs">
                  <span className="shrink-0 font-medium">{p.title}</span>
                  <span className="truncate text-muted-foreground">
                    {p.description}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
