"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/portfolio";
import { openChat } from "./open-chat";

const links = [
  { href: "#experience", label: "Experience", index: "01" },
  { href: "#projects", label: "Projects", index: "02" },
  { href: "#toolbox", label: "Toolbox", index: "03" },
  { href: "#education", label: "Education", index: "04" },
  { href: "#contact", label: "Contact", index: "05" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Close the mobile menu with Escape or when the AI chat opens.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("portfolio:open-chat", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("portfolio:open-chat", close);
    };
  }, [open]);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isMac =
    mounted && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-background/80 backdrop-blur-lg"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-medium"
        >
          <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground text-background">
            AS
          </span>
          <span className="hidden whitespace-nowrap sm:inline">{personalInfo.name}</span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="mr-1 font-mono text-[11px] text-accent">
                  {l.index}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openChat()}
            className="hidden items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap md:flex"
          >
            <Sparkles className="h-4 w-4 text-accent" />
            Ask my AI
            <kbd className="rounded border border-border px-1.5 font-mono text-[10px]">
              {isMac ? "⌘" : "Ctrl"} K
            </kbd>
          </button>
          <button
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {mounted && resolvedTheme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
          <a
            href="#contact"
            className="hidden rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 sm:inline-block"
          >
            Let&apos;s talk
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-md hover:bg-muted xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border px-5 py-4 xl:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-md px-2 py-3 text-base hover:bg-muted"
                >
                  <span className="font-mono text-xs text-accent">
                    {l.index}
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  openChat();
                }}
                className="flex w-full items-center gap-3 rounded-md px-2 py-3 text-base hover:bg-muted"
              >
                <Sparkles className="h-4 w-4 text-accent" />
                Ask my AI
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
