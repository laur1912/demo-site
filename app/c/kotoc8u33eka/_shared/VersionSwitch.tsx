import Link from "next/link";

const BASE = "/c/kotoc8u33eka";

// Floating pill so reviewers always know there are two versions and can jump between them.
export function VersionSwitch({ current }: { current: 1 | 2 }) {
  return (
    <nav className="ah-vs" aria-label="Demo versions">
      <Link href={BASE} className="ah-vs-all">Two versions for Anchor Health</Link>
      <Link href={`${BASE}/v1`} aria-current={current === 1 ? "page" : undefined}>Version 1: Overlap</Link>
      <Link href={`${BASE}/v2`} aria-current={current === 2 ? "page" : undefined}>Version 2: Check the water</Link>
    </nav>
  );
}
