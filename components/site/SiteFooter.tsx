import Link from "next/link";
import { footerColumns, footerNotes, legalLinks, practice, primaryCta } from "@/lib/site-nav";
import { LogoMark } from "./SiteHeader";
import styles from "./site-chrome.module.css";

export function SiteFooter() {
  const year = practice.copyrightYear;
  return (
    <footer className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Link href="/" className={styles.footerLogo}>
            <LogoMark className={styles.logo} />
            <span>{practice.name}</span>
          </Link>
          <p>{practice.tagline}</p>
          <Link href={primaryCta.href} className={styles.ctaLight}>
            {primaryCta.label}
          </Link>
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={`Footer ${col.title}`} className={styles.footerCol}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={styles.footerCol}>
          <h2>Visit</h2>
          <ul>
            {practice.visit.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <a href={practice.phoneHref}>{practice.phone}</a>
            </li>
            <li>
              <a href={`mailto:${practice.email}`}>{practice.email}</a>
            </li>
            <li className={styles.muted}>{practice.hours}</li>
            <li>
              <Link href="/contact">Contact us</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={`${styles.wrap} ${styles.footerBottomRow}`}>
          <p className={styles.crisis}>{footerNotes.crisis}</p>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              &copy; {year} {practice.name}
            </li>
            <li>{footerNotes.sample}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
