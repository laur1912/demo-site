import { practice as p } from "./brand";
import { LarkMark } from "./Art";
import s from "./lark.module.css";

// Header and footer for the Two Larks rebrand (versions 2 and 3).
export function LarkHeader() {
  return (
    <header className={s.header}>
      <div className={`${s.wrap} ${s.headRow}`}>
        <a href="#top" className={s.logo} aria-label={`${p.name} home`}>
          <LarkMark size={38} />
          <span>
            <b>Two Larks</b>
            <small>Counseling</small>
          </span>
        </a>
        <nav aria-label="Main" className={s.nav}>
          <a href="#top">Services</a>
          <a href="#top">Therapists</a>
          <a href="#top">Insurance</a>
          <a href="#top">Visit</a>
        </nav>
        <div className={s.headCta}>
          <a href={p.phoneHref} className={s.headPhone}>{p.phone}</a>
          <a href="#book" className={s.btn}>Book a session</a>
        </div>
      </div>
    </header>
  );
}

export function LarkFooter() {
  return (
    <footer className={s.footer}>
      <div className={`${s.wrap} ${s.footGrid}`}>
        <div>
          <div className={s.footLogo}>
            <LarkMark size={44} />
            <span>Two Larks</span>
          </div>
          <p>Couples, individual and family therapy in Columbus, in network with 24 insurance plans.</p>
        </div>
        <div>
          <h2>Visit</h2>
          <p>
            {p.street}
            <br />
            {p.city}, {p.region} {p.postal}
          </p>
          <p>
            <a href={p.phoneHref}>{p.phone}</a>
          </p>
        </div>
        <div>
          <h2>Therapy</h2>
          <ul>
            <li>Couples therapy</li>
            <li>Individual therapy</li>
            <li>Family therapy</li>
            <li>Premarital counseling</li>
          </ul>
        </div>
        <div>
          <h2>Practice</h2>
          <ul>
            <li>Our therapists</li>
            <li>Insurance we take</li>
            <li>Client portal</li>
            <li>Privacy</li>
          </ul>
        </div>
      </div>
      <div className={`${s.wrap} ${s.footBase}`}>
        <p>In crisis? Call or text 988, the Suicide and Crisis Lifeline, any time.</p>
        <p>Sample page made by LMR. Two Larks Counseling is not a real practice; names, plans and numbers are placeholders.</p>
      </div>
    </footer>
  );
}
