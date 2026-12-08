import type { Metadata } from "next";
import { anchor, services, ocdGroup, steps, faqs, photos, img, team } from "../_shared/content";
import { anchorJsonLd } from "../_shared/schema";
import { Lifebuoy } from "../_shared/Lifebuoy";
import { VersionSwitch } from "../_shared/VersionSwitch";
import { ahSerif, ahSans } from "../_shared/fonts";
import { ScrollRail, HeaderState, VennScroll, WhoPicker, InsuranceBubbles } from "./Interactive";
import "./v1.css";

const title = "Anchor Health Counseling | Online Therapy in Illinois and Colorado";
const description =
  "Licensed therapists for adults, couples, families and teens, online across Illinois and Colorado. In network with Aetna, BCBS, UnitedHealthcare, Cigna, TRICARE, Medicare and CHAMPVA. Reply within 24 hours.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
};

const featured = [
  { ...services[0], photo: photos.floor, who: "Adults 18+" },
  { ...services[1], photo: photos.couple, who: "Partners" },
  { ...services[2], photo: photos.teen, who: "Ages 10 to 17" },
];

export default function AnchorV1() {
  const jsonLd = anchorJsonLd("https://demos.marketinglmr.com/c/kotoc8u33eka/v1", description);
  return (
    <div className={`v1 ${ahSerif.variable} ${ahSans.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <VersionSwitch current={1} />
      <a href="#main" className="v1-skip">Skip to content</a>
      <HeaderState />
      <ScrollRail />

      <header className="v1-header">
        <a href="#top" className="v1-brand" aria-label="Anchor Health Counseling home">
          <Lifebuoy size={34} />
          <span>Anchor Health<small>Counseling</small></span>
        </a>
        <nav aria-label="Main" className="v1-nav">
          <a href="#therapy">Therapy</a>
          <a href="#team">Our team</a>
          <a href="#groups">Groups</a>
          <a href="#insurance">Insurance</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="v1-header-cta">
          <a href={anchor.phoneHref} className="v1-phone">{anchor.phone}</a>
          <a href="#start" className="v1-btn v1-btn-sun v1-btn-sm">Get matched</a>
        </div>
      </header>

      <main id="main">
        <section className="v1-hero" id="top">
          <div className="v1-hero-copy">
            <p className="v1-eyebrow">Online therapy across Illinois and Colorado</p>
            <h1 data-speakable>
              Feel more like <em>yourself</em> again.
            </h1>
            <p className="v1-lede" data-speakable>
              Anchor Health Counseling is a team of {team.length} licensed therapists who see adults, couples, families and
              teens by secure video. We take most major PPO plans and reply to every intake within 24 hours.
            </p>
            <div className="v1-hero-ctas">
              <a href="#start" className="v1-btn v1-btn-sun">Get matched with a therapist</a>
              <a href="#insurance" className="v1-btn v1-btn-ghost">Check my insurance</a>
            </div>
            <ul className="v1-hero-facts">
              <li><strong>{team.length}</strong> licensed therapists</li>
              <li><strong>24 hr</strong> reply to intake</li>
              <li><strong>Ages 10+</strong> teens to adults</li>
              <li><strong>${anchor.selfPay}</strong> self-pay</li>
            </ul>
          </div>
          <div className="v1-orbs" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="orb orb-3" />
            <span className="orb orb-4" />
          </div>
          <a href="#how" className="v1-down" aria-label="Scroll to how matching works">
            <svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true"><path d="M2 2l12 12L26 2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </a>
        </section>

        <div id="how">
          <VennScroll />
        </div>

        <section className="v1-paper v1-section" id="team" aria-labelledby="who-title">
          <div className="v1-wrap">
            <div className="v1-head">
              <p className="v1-eyebrow v1-eyebrow-ink">Our team</p>
              <h2 id="who-title">Who is the therapy for?</h2>
              <p>Pick one and see who on our team can help. Every name here is a real Anchor Health clinician.</p>
            </div>
            <WhoPicker />
          </div>
        </section>

        <section className="v1-section v1-paper" id="therapy" aria-labelledby="therapy-title">
          <div className="v1-wrap">
            <div className="v1-head v1-head-split">
              <div>
                <p className="v1-eyebrow v1-eyebrow-ink">Therapy services</p>
                <h2 id="therapy-title">What we help with</h2>
              </div>
              <p>
                Our clinicians use evidence-based methods like CBT, ACT, DBT and EMDR, and every plan starts from your
                goals.
              </p>
            </div>
            <div className="v1-featured">
              {featured.map((s) => (
                <article key={s.name} className="v1-card">
                  <div className="v1-card-img" style={{ backgroundImage: `url(${img(s.photo.src, 900)})` }} role="img" aria-label={s.photo.alt} />
                  <div className="v1-card-body">
                    <span className="v1-tag">{s.who}</span>
                    <h3>{s.name}</h3>
                    <p>{s.line}</p>
                  </div>
                </article>
              ))}
            </div>
            <ol className="v1-list">
              {services.slice(3).map((s, i) => (
                <li key={s.name}>
                  <span className="v1-num">{String(i + 4).padStart(2, "0")}</span>
                  <h3>{s.name}</h3>
                  <p>{s.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="v1-ink v1-section" id="insurance" aria-labelledby="ins-title">
          <div className="v1-wrap v1-ins-grid">
            <div>
              <p className="v1-eyebrow">Insurance</p>
              <h2 id="ins-title">Do you take my insurance?</h2>
              <p className="v1-ink-p">
                Probably. We're in network with seven major PPO plans, and our team verifies your benefits before your
                first session so the bill isn't a surprise. Questions about billing go to{" "}
                <a href={`mailto:${anchor.billingEmail}`}>{anchor.billingEmail}</a>.
              </p>
            </div>
            <InsuranceBubbles />
          </div>
        </section>

        <section className="v1-section v1-paper" id="groups" aria-labelledby="group-title">
          <div className="v1-wrap">
            <div className="v1-group">
              <div className="v1-group-orb" aria-hidden="true" />
              <div className="v1-group-copy">
                <span className="v1-pill">Group therapy</span>
                <h2 id="group-title">{ocdGroup.name}</h2>
                <p>{ocdGroup.blurb}</p>
                <p className="v1-small">Led by {ocdGroup.lead}. Every member has a short screening call first.</p>
                <a href="#start" className="v1-btn v1-btn-ink">Ask about the next group</a>
              </div>
              <ul className="v1-group-facts">
                {ocdGroup.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="v1-section v1-paper v1-places" aria-labelledby="places-title">
          <div className="v1-wrap">
            <div className="v1-head">
              <p className="v1-eyebrow v1-eyebrow-ink">Where we see clients</p>
              <h2 id="places-title">Online therapy in two states</h2>
            </div>
            <div className="v1-place-grid">
              <article className="v1-place">
                <div className="v1-place-img" style={{ backgroundImage: `url(${img(photos.chicago.src, 1000)})` }} role="img" aria-label={photos.chicago.alt} />
                <h3>Online therapy in Illinois</h3>
                <p>From Chicago and the suburbs to Peoria and Springfield. Most of our clinicians are licensed in Illinois, which gives you the widest choice of times.</p>
              </article>
              <article className="v1-place">
                <div className="v1-place-img" style={{ backgroundImage: `url(${img(photos.colorado.src, 1000)})` }} role="img" aria-label={photos.colorado.alt} />
                <h3>Online therapy in Colorado</h3>
                <p>Denver, Boulder, Colorado Springs or a cabin with good Wi-Fi. Our Colorado-licensed therapists see adults one-on-one.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="v1-section v1-paper" id="start" aria-labelledby="steps-title">
          <div className="v1-wrap">
            <div className="v1-head">
              <p className="v1-eyebrow v1-eyebrow-ink">Getting started</p>
              <h2 id="steps-title">From first form to first session</h2>
            </div>
            <ol className="v1-steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="v1-step-dot" aria-hidden="true">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="v1-steps-cta">
              <a href={anchor.getStarted} className="v1-btn v1-btn-blue">Start the intake form</a>
              <span>or call <a href={anchor.phoneHref}>{anchor.phone}</a></span>
            </div>
          </div>
        </section>

        <section className="v1-section v1-paper" id="faq" aria-labelledby="faq-title">
          <div className="v1-wrap v1-faq-grid">
            <div>
              <p className="v1-eyebrow v1-eyebrow-ink">Questions</p>
              <h2 id="faq-title">Straight answers</h2>
              <div className="v1-quick" data-speakable>
                <p className="v1-quick-label">The short version</p>
                <p>
                  Anchor Health Counseling offers online therapy in Illinois and Colorado for adults, couples, families
                  and teens 10 and up. It takes Aetna, BCBS, UnitedHealthcare, Cigna, TRICARE, Medicare and CHAMPVA PPO
                  plans, self-pay is $125 a session, and the team replies to new clients within 24 hours.
                </p>
              </div>
            </div>
            <div className="v1-faq">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="v1-final" aria-labelledby="final-title">
          <div className="v1-orbs v1-orbs-final" aria-hidden="true">
            <span className="orb orb-1" />
            <span className="orb orb-2" />
            <span className="orb orb-3" />
          </div>
          <div className="v1-final-copy">
            <h2 id="final-title">Find your anchor.</h2>
            <p>Five minutes on the form today. A reply from our team by this time tomorrow.</p>
            <a href={anchor.getStarted} className="v1-btn v1-btn-sun">Get matched with a therapist</a>
          </div>
        </section>
      </main>

      <footer className="v1-footer">
        <div className="v1-wrap v1-foot-grid">
          <div>
            <a href="#top" className="v1-brand">
              <Lifebuoy size={30} />
              <span>Anchor Health<small>Counseling</small></span>
            </a>
            <p>Virtual therapy across Illinois and Colorado.</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p><a href={anchor.phoneHref}>{anchor.phone}</a><br /><a href={`mailto:${anchor.email}`}>{anchor.email}</a><br />Billing: <a href={`mailto:${anchor.billingEmail}`}>{anchor.billingEmail}</a></p>
          </div>
          <div>
            <h3>Explore</h3>
            <p><a href="#therapy">Therapy services</a><br /><a href="#team">Our team</a><br /><a href="#groups">OCD group</a><br /><a href="#faq">FAQ</a></p>
          </div>
          <div>
            <h3>In crisis?</h3>
            <p>Call or text <a href="tel:988">988</a> any time for the Suicide and Crisis Lifeline, or call 911.</p>
          </div>
        </div>
        <p className="v1-credits">Design preview by LMR Digital Marketing. Photos from Unsplash.</p>
      </footer>
    </div>
  );
}
