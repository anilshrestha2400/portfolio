"use client";

import { useCallback, useEffect, useRef } from "react";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  execute: (id: string) => void;
  reset: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadScript() {
  if (window.turnstile) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`
    );
    const s = existing ?? document.createElement("script");
    s.addEventListener("load", () => resolve());
    s.addEventListener("error", () => reject(new Error("Turnstile failed to load")));
    if (!existing) {
      s.src = SCRIPT_SRC;
      s.async = true;
      document.head.appendChild(s);
    }
  });
}

/**
 * Invisible Cloudflare Turnstile check. Returns a function that resolves to a
 * fresh one-time token (or undefined when Turnstile isn't configured).
 */
export function useTurnstile(active: boolean) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetId = useRef<string | null>(null);
  const pending = useRef<((token: string | undefined) => void) | null>(null);

  useEffect(() => {
    if (!SITE_KEY || !active || widgetId.current) return;
    let cancelled = false;
    loadScript()
      .then(() => {
        if (cancelled || !window.turnstile || !containerRef.current) return;
        widgetId.current = window.turnstile.render(containerRef.current, {
          sitekey: SITE_KEY,
          size: "invisible",
          execution: "execute",
          appearance: "interaction-only",
          callback: (token: string) => {
            pending.current?.(token);
            pending.current = null;
          },
          "error-callback": () => {
            pending.current?.(undefined);
            pending.current = null;
          },
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [active]);

  const getToken = useCallback(async () => {
    if (!SITE_KEY) return undefined;
    for (let i = 0; i < 50 && !widgetId.current; i++) {
      await new Promise((r) => setTimeout(r, 100));
    }
    const ts = window.turnstile;
    const id = widgetId.current;
    if (!ts || !id) return undefined;
    return new Promise<string | undefined>((resolve) => {
      pending.current = resolve;
      ts.reset(id);
      ts.execute(id);
      setTimeout(() => {
        if (pending.current === resolve) {
          pending.current = null;
          resolve(undefined);
        }
      }, 15_000);
    });
  }, []);

  return { containerRef, getToken };
}
