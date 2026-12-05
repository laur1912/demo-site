import Link from "next/link";
import { brand } from "../brand";

export function SaltboxMark({ className }: { className?: string }) {
  // A saltbox house: long sloping roof on one side.
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="var(--sb-ink)" />
      <path d="M10 36V22l14-10 14 14v10Z" fill="var(--sb-sand)" />
      <path d="M8 23 24 11l16 16" stroke="var(--sb-brick)" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="20" y="27" width="7" height="9" rx="1.5" fill="var(--sb-ink)" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sb-header">
      <div className="sb-wrap sb-header-inner">
        <Link href="/blog" className="sb-logo" aria-label={`${brand.name}, ${brand.journal} home`}>
          <SaltboxMark className="sb-mark" />
          <span>
            <b>{brand.name}</b>
            <small>{brand.journal}</small>
          </span>
        </Link>
        <nav aria-label="Site" className="sb-nav">
          <Link href="/blog">Journal</Link>
          <Link href="/blog#therapists">Our therapists</Link>
          <a href="#contact">Contact</a>
          <a href="#contact" className="sb-btn sb-btn-sm">
            Book a free consult
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="sb-footer" id="contact">
      <div className="sb-wrap sb-footer-grid">
        <div>
          <Link href="/blog" className="sb-logo sb-logo-light">
            <SaltboxMark className="sb-mark" />
            <span>
              <b>{brand.name}</b>
              <small>{brand.tagline}</small>
            </span>
          </Link>
          <p>
            Individual, couples and perinatal therapy in the Old Port and by telehealth anywhere in Maine. Free 15-minute phone
            consults.
          </p>
        </div>
        <div>
          <h2>Visit or call</h2>
          <address>
            {brand.street}
            <br />
            {brand.city}, {brand.region} {brand.zip}
            <br />
            <a href={brand.phoneHref}>{brand.phone}</a>
            <br />
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </address>
          <p className="sb-small">{brand.hours}</p>
        </div>
        <div>
          <h2>Read next</h2>
          <ul>
            <li>
              <Link href="/blog/postpartum-mental-health-care-gap">Postpartum care gap</Link>
            </li>
            <li>
              <Link href="/blog/ai-companions-mental-health">AI companions and mental health</Link>
            </li>
            <li>
              <Link href="/blog/exercise-brain-waves-memory">Exercise, brain waves and memory</Link>
            </li>
          </ul>
        </div>
        <div className="sb-footer-crisis">
          <h2>In a crisis?</h2>
          <p>
            We are not an emergency service. Call or text <a href="tel:988">988</a> for the Suicide and Crisis Lifeline, or call 911.
            New and expecting parents can call or text <a href="tel:18338526262">1-833-TLC-MAMA</a> any time.
          </p>
        </div>
      </div>
      <div className="sb-wrap sb-footer-base">
        <p>
          © 2026 {brand.name}. Sample practice built for a website demo. Articles are educational and are not medical advice.
        </p>
      </div>
    </footer>
  );
}
