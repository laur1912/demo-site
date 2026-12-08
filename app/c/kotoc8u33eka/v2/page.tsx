import type { Metadata } from "next";
import { anchor, services, ocdGroup, steps, faqs, photos, img, team } from "../_shared/content";
import { anchorJsonLd } from "../_shared/schema";
import { Lifebuoy } from "../_shared/Lifebuoy";
import { VersionSwitch } from "../_shared/VersionSwitch";
import { ahGrot } from "../_shared/fonts";
import { WaterCheck, TeamStrip, InsuranceStickers } from "./Interactive";
import "./v2.css";

const title = "Anchor Health Counseling | Online Therapy in Illinois and Colorado";
const description =
  "Online therapy for adults, couples, families and teens across Illinois and Colorado. 36 licensed therapists, most major PPO plans, and a reply within 24 hours.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
};

const slabs = [
  {
    id: "you",
    tone: "blue",
    kicker: "Individual therapy",
    title: "For you",
    body: "One-on-one sessions for adults 18 and up. Bring the anxiety, the grief, the career crossroads or the thing you haven't said out loud yet.",
    list: ["Anxiety and panic", "Depression", "Trauma and PTSD", "ADHD", "Burnout"],
    photo: photos.journal,
  },
  {
    id: "two",
    tone: "sun",
    kicker: "Couples and family therapy",
    title: "For the two of you",
    body: "Partners working on communication and trust, and families when the whole house feels the strain. Twelve of our clinicians see couples.",
    list: ["Communication", "Rebuilding trust", "Big transitions", "Parenting stress"],
    photo: photos.couple,
  },
  {
    id: "teen",
    tone: "lime",
    kicker: "Teen and adolescent therapy",
    title: "For your teen",
    body: "Help with school stress, identity, friendships and mood, with therapists who see clients as young as 10.",
    list: ["School stress", "Identity", "Peer pressure", "Anxiety and mood"],
    photo: photos.teen,
  },
  {
    id: "group",
    tone: "ink",
    kicker: "Group therapy",
    title: "For a group",
    body: ocdGroup.blurb,
    list: ocdGroup.facts,
    photo: photos.floor,
  },
];

export default function AnchorV2() {
  const jsonLd = anchorJsonLd("https://demos.marketinglmr.com/c/kotoc8u33eka/v2", description);
  return (
    <div className={`v2 ${ahGrot.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <VersionSwitch current={2} />
      <a href="#main" className="v2-skip">Skip to content</a>

      <p className="v2-announce">
        Now forming: a 12-week OCD group using ERP, Mondays at 6 PM CT. <a href="#group">Get on the list :)</a>
      </p>

      <header className="v2-header">
        <a href="#top" className="v2-brand" aria-label="Anchor Health Counseling home">
          <Lifebuoy size={36} a="#056dfa" b="#fff" stroke="#0e1a2b" />
          <span>anchor health</span>
        </a>
        <nav aria-label="Main" className="v2-nav">
          <a href="#services">Services</a>
          <a href="#team">Therapists</a>
          <a href="#insurance">Insurance</a>
          <a href="#faq">FAQ</a>
          <a href={anchor.portal}>Existing clients</a>
        </nav>
        <a href="#start" className="v2-btn v2-btn-outline">Get started</a>
      </header>

      <main id="main">
        <section className="v2-hero" id="top">
          <div className="v2-hero-copy">
            <h1 data-speakable>Rough week? Let&apos;s talk it through.</h1>
            <p className="v2-lede" data-speakable>
              Anchor Health Counseling connects adults, couples, families and teens with licensed therapists online
              across Illinois and Colorado. Send one short form and a real person replies within 24 hours.
            </p>
            <div className="v2-hero-ctas">
              <a href="#start" className="v2-btn v2-btn-blue v2-btn-lg">Start the 5-minute form</a>
              <a href={anchor.phoneHref} className="v2-link">or call {anchor.phone}</a>
            </div>
          </div>
          <div className="v2-hero-art">
            <span className="v2-sun" aria-hidden="true" />
            <div className="v2-hero-photo" style={{ backgroundImage: `url(${img(photos.videoCall.src, 1100)})` }} role="img" aria-label={photos.videoCall.alt} />
            <span className="v2-sticker v2-sticker-1">reply in<br /><b>24 hrs</b></span>
            <div className="v2-float-card">
              <Lifebuoy size={26} a="#ff7a59" b="#fff" stroke="#0e1a2b" />
              <span><b>In network</b> with Aetna, BCBS, UnitedHealthcare, Cigna and 3 more</span>
            </div>
          </div>
        </section>

        <ul className="v2-marquee" aria-label="What we help with">
          {[...services, ...services].map((s, i) => (
            <li key={i} aria-hidden={i >= services.length}>{s.name}</li>
          ))}
        </ul>

        <section className="v2-section" aria-labelledby="water-title">
          <div className="v2-wrap">
            <WaterCheck />
          </div>
        </section>

        <section className="v2-section" id="services" aria-labelledby="services-title">
          <div className="v2-wrap">
            <div className="v2-head">
              <p className="v2-kicker">Therapy services</p>
              <h2 id="services-title">Who&apos;s coming to therapy?</h2>
            </div>
            <div className="v2-slabs">
              {slabs.map((s, i) => (
                <article key={s.id} id={s.id === "group" ? "group" : undefined} className={`v2-slab v2-slab-${s.tone}`} style={{ ["--i" as string]: i }}>
                  <div className="v2-slab-copy">
                    <p className="v2-slab-kicker">{s.kicker}</p>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <ul>
                      {s.list.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                    <a href="#start" className="v2-btn v2-btn-white">{s.id === "group" ? "Ask about the next group" : "Get matched"}</a>
                  </div>
                  <div className="v2-slab-img" style={{ backgroundImage: `url(${img(s.photo.src, 900)})` }} role="img" aria-label={s.photo.alt} />
                </article>
              ))}
            </div>
            <div className="v2-also">
              <h3>Also on our therapists&apos; lists</h3>
              <ul>
                {services.slice(3).map((s) => (
                  <li key={s.name} title={s.line}>{s.name}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="v2-section v2-cream" id="team" aria-labelledby="team-title">
          <div className="v2-wrap">
            <div className="v2-head v2-head-row">
              <div>
                <p className="v2-kicker">Our therapists</p>
                <h2 id="team-title">{team.length} licensed humans, one intake team.</h2>
              </div>
              <p>
                LCSWs, LPCs, LCPCs and more, trained in CBT, ACT, DBT, EMDR and ERP. You don&apos;t have to pick from a
                directory. Tell us what you need and we&apos;ll suggest the right fit.
              </p>
            </div>
            <TeamStrip />
          </div>
        </section>

        <section className="v2-section" id="insurance" aria-labelledby="ins-title">
          <div className="v2-wrap v2-ins-grid">
            <div>
              <p className="v2-kicker">Insurance</p>
              <h2 id="ins-title">Tap your plan.</h2>
              <p className="v2-muted">
                We&apos;re in network with seven PPO plans and check your benefits before your first session. Self-pay
                is ${anchor.selfPay} a session.
              </p>
            </div>
            <InsuranceStickers />
          </div>
        </section>

        <section className="v2-section" id="start" aria-labelledby="start-title">
          <div className="v2-wrap">
            <div className="v2-lime">
              <h2 id="start-title">Start with one form.</h2>
              <p>
                It takes about five minutes and you can send it any time of day. Here&apos;s what happens next.
              </p>
              <ol className="v2-steps">
                {steps.map((s) => (
                  <li key={s.n}>
                    <span>{s.n}</span>
                    <b>{s.title}</b>
                    {s.body}
                  </li>
                ))}
              </ol>
              <a href={anchor.getStarted} className="v2-btn v2-btn-ink v2-btn-lg">Start the intake form</a>
            </div>
          </div>
        </section>

        <section className="v2-section" id="faq" aria-labelledby="faq-title">
          <div className="v2-wrap v2-faq-grid">
            <div>
              <p className="v2-kicker">FAQ</p>
              <h2 id="faq-title">Good questions.</h2>
              <p className="v2-muted v2-quick" data-speakable>
                <b>In short:</b> Anchor Health Counseling is an online therapy practice serving Illinois and Colorado.
                It sees adults, couples, families and teens 10 and up, takes seven major PPO plans plus $125 self-pay,
                and replies to new clients within 24 hours.
              </p>
            </div>
            <div className="v2-faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="v2-footer">
        <div className="v2-wrap">
          <div className="v2-foot-top">
            <div>
              <p className="v2-foot-big">Find your anchor.</p>
              <a href={anchor.getStarted} className="v2-btn v2-btn-sun v2-btn-lg">Get started</a>
            </div>
            <div className="v2-foot-cols">
              <p>
                <b>Say hi</b>
                <a href={anchor.phoneHref}>{anchor.phone}</a>
                <a href={`mailto:${anchor.email}`}>{anchor.email}</a>
                <a href={anchor.instagram}>Instagram</a>
              </p>
              <p>
                <b>Billing</b>
                <a href={`mailto:${anchor.billingEmail}`}>{anchor.billingEmail}</a>
              </p>
              <p>
                <b>Need help now?</b>
                <span>Call or text <a href="tel:988">988</a>, or call 911 in an emergency.</span>
              </p>
            </div>
          </div>
          <p className="v2-wordmark" aria-hidden="true">anchor health</p>
          <p className="v2-credits">Online therapy across Illinois and Colorado. Design preview by LMR Digital Marketing. Photos from Unsplash.</p>
        </div>
      </footer>
    </div>
  );
}
