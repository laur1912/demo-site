import { clinician, practice, routes } from "./content";

// Header and footer for this page's own brand, ported from the Divi export.

function BrandMark() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="none" stroke="#E58448" strokeWidth="5" />
      <g fill="#2F6B57">
        <rect x="48" y="48" width="104" height="104" />
        <rect x="48" y="48" width="104" height="104" transform="rotate(45 100 100)" />
      </g>
      <circle cx="100" cy="100" r="44" fill="#16302A" />
      <path d="M82 128V100a18 18 0 0 1 36 0v28z" fill="#E58448" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="dct-brand" href={routes.home} aria-label={`${practice.name}, top of page`}>
      <BrandMark />
      <span>
        <b>{practice.brandWord}</b>
        <small>THERAPY</small>
      </span>
    </a>
  );
}

export function BrandHeader() {
  return (
    <header className="dct dcc-nav">
      <div className="dct-wrap">
        <Brand />
        <nav aria-label="Main">
          <ul>
            <li>
              <a href={routes.about}>About</a>
            </li>
            <li>
              <a href={routes.couples} className="dcc-current" aria-current="page">
                Couples
              </a>
            </li>
            <li>
              <a href="#look">Online therapy</a>
            </li>
            <li>
              <a href="#cost">Insurance &amp; FAQ</a>
            </li>
          </ul>
        </nav>
        <a className="dct-btn dct-btn-primary" href={routes.contact}>
          Book a free consult
        </a>
      </div>
    </header>
  );
}

export function BrandFooter() {
  return (
    <footer className="dct dct-footer" id="contact">
      <div className="dct-wrap">
        <div>
          <Brand />
          <p>{practice.tagline}</p>
        </div>
        <div>
          <h4>Visit</h4>
          <ul>
            <li>
              <a href={routes.about}>About {clinician.firstName}</a>
            </li>
            <li>
              <a href={routes.couples}>Couples therapy</a>
            </li>
            <li>
              <a href="#first-session">First session</a>
            </li>
            <li>
              <a href={routes.faq}>Insurance &amp; FAQ</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <address>
            <ul>
              <li>
                <a href={`mailto:${practice.email}`}>{practice.email}</a>
              </li>
              <li>
                <a href={`tel:${practice.phone.replace(/\D/g, "")}`}>{practice.phone}</a>
              </li>
              <li>{practice.hoursShort}</li>
            </ul>
          </address>
        </div>
        <div className="dct-crisis">
          <span>If you’re in crisis, call or text 988 any time, day or night.</span>
          <span>© 2026 {practice.name}</span>
        </div>
      </div>
    </footer>
  );
}
