import Link from "next/link";
import styles from "./switch.module.css";
import { base } from "./content";

// LMR preview bar, not part of the client's design. It makes clear these are
// two options we built for them and lets them flip between the two.
export function DemoSwitch({ current }: { current: 1 | 2 }) {
  return (
    <nav className={styles.switch} aria-label="Home page options">
      <Link className={styles.title} href={base}>
        <span className={styles.eyebrow}>LMR preview</span>
        <span>2 home page options for Annapolis Counseling Center</span>
      </Link>
      <div className={styles.opts}>
        <Link className={styles.item} href={`${base}/v1`} aria-current={current === 1 ? "page" : undefined}>
          <span className={styles.num}>1</span>
          <span className={styles.long}>Your draft, refined</span>
          <span className={styles.short}>Version 1</span>
        </Link>
        <Link className={styles.item} href={`${base}/v2`} aria-current={current === 2 ? "page" : undefined}>
          <span className={styles.num}>2</span>
          <span className={styles.long}>Bolder: harbor and sunrise</span>
          <span className={styles.short}>Version 2</span>
        </Link>
      </div>
    </nav>
  );
}
