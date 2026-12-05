import Link from "next/link";
import { practice, primaryCta, sampleBar } from "@/lib/site-nav";
import { MainNav } from "./MainNav";
import styles from "./site-chrome.module.css";

export function SampleBar() {
  return (
    <div className={styles.sampleBar}>
      <div className={styles.wrap}>
        <span>{sampleBar.text}</span>{" "}
        <Link href={sampleBar.link.href}>{sampleBar.link.label}</Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <SampleBar />
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerRow}`}>
          <Link href="/" className={styles.brand} aria-label={`${practice.name}, home`}>
            <LogoMark />
            <span className={styles.brandText}>
              <span className={styles.brandName}>{practice.shortName}</span>
              <span className={styles.brandSub}>{practice.subName}</span>
            </span>
          </Link>
          <MainNav />
          <div className={styles.headerActions}>
            <a href={practice.phoneHref} className={styles.phone}>
              {practice.phone}
            </a>
            <Link href={primaryCta.href} className={styles.cta}>
              {primaryCta.label}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export function LogoMark({ className }: { className?: string }) {
  // Ring, eight-point star and a small pine, drawn inline so it needs no image file.
  return (
    <svg className={className ?? styles.logo} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="96" fill="none" stroke="var(--persimmon-soft, #E58448)" strokeWidth="5" />
      <g fill="var(--jade, #2F6B57)">
        <rect x="48" y="48" width="104" height="104" />
        <rect x="48" y="48" width="104" height="104" transform="rotate(45 100 100)" />
      </g>
      <circle cx="100" cy="100" r="44" fill="var(--night-2, #16302A)" />
      <path d="M100 70l-20 30h10l-14 20h48l-14-20h10z" fill="var(--persimmon-soft, #E58448)" />
      <rect x="96" y="120" width="8" height="12" fill="var(--persimmon-soft, #E58448)" />
    </svg>
  );
}
