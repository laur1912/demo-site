"use client";

import type { ReactNode } from "react";
import type { VersionKey } from "./data";

// Card button that switches the viewer to a version and scrolls to it.
export function PickVersion({ v, className, children, ...rest }: { v: VersionKey; className?: string; children: ReactNode; "data-v"?: string }) {
  return (
    <button
      type="button"
      className={className}
      {...rest}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("compare:pick", { detail: v }));
        document.getElementById("viewer")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </button>
  );
}
