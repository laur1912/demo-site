import Link from "next/link";
import { routes, site } from "@/lib/site";

// Temporary home page until the homepage thread ships its design.
export default function Home() {
  return (
    <main style={{ padding: "96px 24px", maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--serif)", fontWeight: 300, color: "var(--night)", fontSize: 48 }}>
        {site.practiceName}
      </h1>
      <p>
        <Link href={routes.couples} style={{ color: "var(--persimmon-text)", fontWeight: 600 }}>
          Couples therapy
        </Link>
      </p>
    </main>
  );
}
