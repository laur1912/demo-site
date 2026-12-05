"use client";

import { useEffect } from "react";

// Lets the comparison viewer switch on "show what AEO adds" labels inside this
// page when it's framed. Only listens to messages from the same origin.
export function HighlightBridge() {
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const d = e.data as { type?: string; on?: boolean };
      if (d?.type !== "aeo-highlight") return;
      document.documentElement.toggleAttribute("data-aeo-on", !!d.on);
    };
    window.addEventListener("message", onMsg);
    window.parent?.postMessage({ type: "aeo-ready" }, window.location.origin);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  return null;
}
