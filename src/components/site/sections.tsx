"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  Download,
  Gauge,
  GraduationCap,
  MapPin,
  MessagesSquare,
  Sparkles,
} from "lucide-react";
import {
  currentlyExploring,
  education,
  experiences,
  personalInfo,
  principles,
  projects,
  skillGroups,
} from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types";
import { SectionHeading } from "./section-heading";
import { openChat } from "./open-chat";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
      {children}
    </span>
  );
}

function initials(name: string) {
  return name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function domain(url?: string) {
  return url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ?? "";
}

/* ============================== Experience ============================== */

export function ExperienceSection() {
  return (
    <section id="experience" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-12 px-5 lg:grid-cols-[300px_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            index="01"
            eyebrow="Experience"
            title="Where I've worked"
            description="From agency e-commerce builds to product work with a US-based remote team."
            compact
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-2xl font-semibold">5+</p>
              <p className="text-xs text-muted-foreground">years in production</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-2xl font-semibold">{experiences.filter((e) => e.id !== "freelance").length}</p>
              <p className="text-xs text-muted-foreground">teams worked with</p>
            </div>
          </div>
          <a
            href={personalInfo.resume}
                download="Anil-Shrestha-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline underline-offset-4"
          >
            <Download className="h-4 w-4" /> Download full resume
          </a>
        </div>

        <ol className="relative">
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-accent via-border to-transparent"
          />
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="relative pb-10 pl-14 last:pb-0"
            >
              <span
                className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl border font-mono text-xs font-semibold ${
                  i === 0
                    ? "border-accent bg-accent text-accent-foreground shadow-[0_0_0_6px_var(--accent-soft)]"
                    : "border-border bg-surface text-muted-foreground"
                }`}
              >
                {initials(exp.company)}
              </span>

              <div className="group rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-xl hover:shadow-black/5 md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.position}</h3>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.duration}
                    </span>
                    {i === 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        Current role
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" /> {exp.location}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.description.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
                {exp.projectIds?.length ? (
                  <div className="mt-6 border-t border-border pt-5">
                    <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Shipped in this role
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {exp.projectIds
                        .map((id) => projects.find((p) => p.id === id))
                        .filter((p): p is Project => Boolean(p))
                        .map((p) => (
                          <a
                            key={p.id}
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/p flex items-center gap-3 rounded-lg border border-border bg-background p-2 transition-colors hover:border-accent/50"
                          >
                            <span className="relative h-10 w-16 shrink-0 overflow-hidden rounded border border-border">
                              <Image
                                src={p.image}
                                alt=""
                                fill
                                sizes="64px"
                                className="object-cover object-top"
                              />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium">
                                {p.title}
                              </span>
                              <span className="block truncate text-[11px] text-muted-foreground">
                                {p.description}
                              </span>
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover/p:text-accent" />
                          </a>
                        ))}
                    </div>
                  </div>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* =============================== Projects =============================== */

function BrowserFrame({
  project,
  sizes,
  priority,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-muted">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="ml-2 truncate rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          {domain(project.liveUrl)}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface p-3 transition-colors hover:border-accent/50 md:grid-cols-[1.25fr_1fr] md:gap-4"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl transition-opacity group-hover:opacity-80"
      />
      <BrowserFrame project={project} sizes="(min-width: 768px) 60vw, 100vw" />
      <div className="relative flex flex-col p-4 md:p-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
            <Sparkles className="h-3 w-3" /> Featured
          </span>
          <span className="text-xs text-muted-foreground">{project.category}</span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {project.description}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {project.longDescription}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-accent">
          Visit {domain(project.liveUrl)}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-3 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5"
    >
      <BrowserFrame
        project={project}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-accent">
              {project.category}
            </p>
            <h3 className="mt-1 text-base font-semibold">{project.title}</h3>
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.longDescription}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.technologies.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  const categories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    projects.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return [...counts.entries()];
  }, []);
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const [featured, ...rest] = filter === "All" ? visible : [undefined, ...visible];

  return (
    <section id="projects" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="02"
          eyebrow="Projects"
          title="Selected work in production"
          description="SaaS, e-commerce, hospitality and community platforms used by real customers every day."
        />

        <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {(["All", ...categories.map(([c]) => c)] as const).map((c) => {
            const active = filter === c;
            const count = c === "All" ? projects.length : categories.find(([k]) => k === c)?.[1];
            return (
              <button
                key={c}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {c}
                <span className={`ml-1.5 font-mono text-[11px] ${active ? "opacity-70" : "opacity-60"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {featured && (
          <motion.div {...reveal} className="mb-6">
            <FeaturedProject project={featured} />
          </motion.div>
        )}

        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((p) => (
              <motion.div
                key={p!.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={p!} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================ Toolbox =============================== */

const ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const coreStack = [
  { name: "React", icon: `${ICON}/react/react-original.svg` },
  { name: "Next.js", icon: `${ICON}/nextjs/nextjs-original.svg`, invert: true },
  { name: "TypeScript", icon: `${ICON}/typescript/typescript-original.svg` },
  { name: "JavaScript", icon: `${ICON}/javascript/javascript-original.svg` },
  { name: "Node.js", icon: `${ICON}/nodejs/nodejs-original.svg` },
  { name: "Tailwind", icon: `${ICON}/tailwindcss/tailwindcss-original.svg` },
  { name: "Redux", icon: `${ICON}/redux/redux-original.svg` },
  { name: "MySQL", icon: `${ICON}/mysql/mysql-original.svg` },
];

const principleIcons = [Gauge, Accessibility, Code2, MessagesSquare];

function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      {...reveal}
      className={`rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
      {children}
    </h3>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border bg-background px-2.5 py-1 text-sm transition-colors hover:border-accent/50"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ToolboxSection() {
  const group = (title: string) =>
    skillGroups.find((g) => g.title === title)?.items ?? [];
  const frontendExtras = group("Frontend").filter(
    (s) => !coreStack.some((c) => s.startsWith(c.name))
  );

  return (
    <section id="toolbox" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="03"
          eyebrow="Toolbox"
          title="What I work with"
          description="A pragmatic stack centred on TypeScript, React and Next.js, and the habits that keep projects healthy."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardTitle>Core stack</CardTitle>
            <ul className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8">
              {coreStack.map((t) => (
                <li
                  key={t.name}
                  className="group flex flex-col items-center gap-2 rounded-xl border border-border bg-background p-3 transition-all hover:-translate-y-0.5 hover:border-accent/50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.icon}
                    alt=""
                    loading="lazy"
                    className={`h-8 w-8 transition-transform group-hover:scale-110 ${t.invert ? "dark:invert" : ""}`}
                  />
                  <span className="text-[11px] text-muted-foreground">{t.name}</span>
                </li>
              ))}
            </ul>
            <Chips items={frontendExtras} />
          </Card>

          <Card className="relative overflow-hidden bg-gradient-to-br from-accent-soft to-surface">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent/25 blur-3xl"
            />
            <CardTitle>AI</CardTitle>
            <Chips items={group("AI")} />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              The assistant on this site runs on OpenAI&apos;s GPT-4.1 mini and
              answers from my portfolio data.
            </p>
            <button
              onClick={() => openChat()}
              className="relative mt-4 inline-flex items-center gap-2 rounded-md bg-foreground px-3.5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Sparkles className="h-4 w-4" /> Try it
            </button>
          </Card>

          <Card>
            <CardTitle>Languages</CardTitle>
            <Chips items={group("Languages")} />
          </Card>
          <Card>
            <CardTitle>Backend & Data</CardTitle>
            <Chips items={group("Backend & Data")} />
          </Card>
          <Card>
            <CardTitle>Tools & Workflow</CardTitle>
            <Chips items={group("Tools & Workflow")} />
          </Card>

          <Card className="lg:col-span-3">
            <CardTitle>How I work</CardTitle>
            <ul className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => {
                const Icon = principleIcons[i % principleIcons.length];
                return (
                  <li key={p.title} className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{p.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {p.description}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* =============================== Education ============================== */

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title="Foundation & continuous learning"
          description="A formal grounding in computer applications, and a habit of learning something new on every project."
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Card className="relative overflow-hidden md:p-8">
            <GraduationCap
              aria-hidden
              className="pointer-events-none absolute -right-6 -bottom-8 h-44 w-44 text-foreground/[0.04]"
            />
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{education.degree}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {education.duration}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {education.institution} · {education.location}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {education.description}
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5" /> Key coursework
            </p>
            <Chips items={education.coursework} />
          </Card>

          <Card className="md:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold">Currently exploring</h3>
                <p className="text-xs text-muted-foreground">What I&apos;m learning now</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {currentlyExploring.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5 text-sm"
                >
                  <span className="font-mono text-[11px] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <Briefcase className="h-3.5 w-3.5" /> Applied on real client work, not just side projects.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
