import Link from "next/link";
import styles from "./switch.module.css";
import { base } from "./content";

// Small floating control so the client can flip between the two designs.
// It also hides the public gallery bar: these pages are private links.
export function DemoSwitch({ current }: { current: 1 | 2 }) {
  return (
    <nav className={styles.switch} aria-label="Design versions">
      <Link className={`${styles.item} ${styles.label}`} href={base}>Annapolis demos</Link>
      <Link className={styles.item} href={`${base}/v1`} aria-current={current === 1 ? "page" : undefined}>
        Version 1
      </Link>
      <Link className={styles.item} href={`${base}/v2`} aria-current={current === 2 ? "page" : undefined}>
        Version 2
      </Link>
    </nav>
  );
}
