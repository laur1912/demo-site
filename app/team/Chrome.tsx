import Link from "next/link";
import { basePath, brand } from "./data";

export function FernMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="currentColor" />
      <path d="M20 31 V12" stroke="#FBF4EC" strokeWidth="2" strokeLinecap="round" />
      {[14, 18, 22, 26].map((y, i) => (
        <g key={y} fill="#F2A77C">
          <ellipse cx={20 - (7 - i)} cy={y} rx={6 - i} ry="2.2" transform={`rotate(-24 ${20 - (7 - i)} ${y})`} />
          <ellipse cx={20 + (7 - i)} cy={y} rx={6 - i} ry="2.2" transform={`rotate(24 ${20 + (7 - i)} ${y})`} />
        </g>
      ))}
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="fc-header">
      <div className="fc-wrap fc-header-inner">
        <Link href={basePath} className="fc-logo" aria-label={`${brand.fullName}, our therapists`}>
          <FernMark className="fc-logo-mark" />
          <span>
            <b>{brand.name}</b>
            <small>{brand.tagline}</small>
          </span>
        </Link>
        <nav className="fc-nav" aria-label="Main">
          <a href="#">Who we help</a>
          <Link href={basePath} aria-current="page">
            Our therapists
          </Link>
          <a href={`${basePath}#fees`}>Fees &amp; insurance</a>
          <a href={`${basePath}#faq`}>FAQ</a>
        </nav>
        <a className="fc-phone" href={`tel:${brand.phoneHref}`}>
          {brand.phone}
        </a>
        <a className="fc-btn" href={`${basePath}#consult`}>
          Free 15-min call
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="fc-footer">
      <div className="fc-wrap fc-footer-grid">
        <div>
          <p className="fc-footer-brand">
            <FernMark className="fc-logo-mark" /> {brand.fullName}
          </p>
          <p>Therapy for fertility, pregnancy, postpartum and the early years of parenting, across Minnesota.</p>
          <p>
            <a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>
            <br />
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <br />
            {brand.hours}
          </p>
        </div>
        {brand.offices.map((o) => (
          <address key={o.id}>
            <b>{o.label}</b>
            <br />
            {o.street}
            <br />
            {o.city}, MN {o.zip}
          </address>
        ))}
        <div className="fc-crisis">
          <b>Need help right now?</b>
          <p>
            Call or text <a href="tel:988">988</a> for the Suicide and Crisis Lifeline, or the National Maternal Mental
            Health Hotline at <a href="tel:18338526262">1-833-852-6262</a>. Both answer any time of day.
          </p>
        </div>
      </div>
      <div className="fc-wrap fc-footer-fine">
        <span>Sample practice made for the LMR demo. People, licenses and addresses are fictional.</span>
        <span>Clinician photos are Unsplash stock images of models, credited on each bio page.</span>
      </div>
    </footer>
  );
}
