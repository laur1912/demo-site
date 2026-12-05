import Link from "next/link";
import type { ReactNode } from "react";

// Tiny inline formatter for post text: **bold** and [label](href).
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => renderPart(part, i))}
    </>
  );
}

function renderPart(part: string, key: number): ReactNode {
  if (part.startsWith("**") && part.endsWith("**")) {
    return <strong key={key}>{part.slice(2, -2)}</strong>;
  }
  const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
  if (link) {
    const [, label, href] = link;
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link key={key} href={href}>
          {label}
        </Link>
      );
    }
    return (
      <a key={key} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
        {label}
      </a>
    );
  }
  return part;
}

// Plain text version for schema and meta tags.
export function plain(text: string) {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
