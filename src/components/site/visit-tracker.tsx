"use client";

import { useEffect } from "react";

const SEEN_KEY = "portfolio:visit-notified";
const IGNORE_KEY = "portfolio:ignore-visits";
const WINDOW_MS = 12 * 60 * 60 * 1000; // one alert per browser every 12h

/**
 * Tells the server someone opened the site so it can email the owner.
 * Visit the site once with ?me to stop alerts for your own browser.
 */
export function VisitTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has("me")) localStorage.setItem(IGNORE_KEY, "1");
      if (localStorage.getItem(IGNORE_KEY)) return;

      const last = Number(localStorage.getItem(SEEN_KEY) || 0);
      if (Date.now() - last < WINDOW_MS) return;
      localStorage.setItem(SEEN_KEY, String(Date.now()));
    } catch {
      // storage blocked — still report, server rate-limits per IP
    }

    const payload = JSON.stringify({
      path: window.location.pathname + window.location.hash,
      referrer: document.referrer || null,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: `${window.screen.width}×${window.screen.height}`,
    });
    fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, []);

  return null;
}
