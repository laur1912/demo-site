import type { Metadata } from "next";
import Image from "next/image";
import { bm, benefits, faqs, photos, BASE } from "../content";
import { jsonLd } from "../schema";
import { rozha, roboto } from "../fonts";
import { Sun, Reveal, DemoSwitch } from "../Shared";
import { Nav, ServicePanels, ConditionCloud, Matcher, StatePicker, ReviewBelt } from "./Interactive";
import "../demo.css";
import "./v1.css";

const title = "Blissful Minds | Psychiatry & Weight Loss Telemedicine in NM, WA & AZ";
const description =
  "Psychiatry and weight loss by telemedicine in New Mexico, Washington and Arizona. Video visits from home, same-day and after-hours scheduling, ages 14 to 69.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: `${BASE}/v1` },
  openGraph: { title, description, type: "website" },
};

const icons: Record<string, React.ReactNode> = {
  video: <><path d="M3 7h12v10H3z" /><path d="m15 11 6-4v10l-6-4" /></>,
  cert: <><circle cx="12" cy="9" r="5" /><path d="m9 13-2 8 5-3 5 3-2-8" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  chat: <path d="M4 5h16v11H8l-4 4z" />,
  tag: <><path d="M3 12V3h9l9 9-9 9z" /><circle cx="8" cy="8" r="1.5" /></>,
  plan: <><path d="M5 3h14v18H5z" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
};
const Icon = ({ k }: { k: string }) => (
  <div className="n"><svg viewBox="0 0 24 24" aria-hidden="true">{icons[k]}</svg></div>
);

const u = (src: string, w: number) => `${src}?auto=format&fit=crop&w=${w}&q=70`;

export default function BlissfulV1() {
  return (
    <div className={`bmd ${rozha.variable} ${roboto.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(`${BASE}/v1`)) }} />
      <Reveal root=".bmd" />
      <a className="bmd-skip" href="#main">Skip to content</a>
      <Nav />

      <main id="main">
        {/* 02 Hero */}
        <section className="bmd-hero" id="top">
          <Image src={u(photos.daisies.src, 2400)} alt="" fill priority sizes="100vw" className="bg" />
          <div className="bmd-wrap">
            <Sun className="sun" />
            <span className="bmd-pill bmd-glass">Telemedicine in New Mexico, Washington & Arizona</span>
            <h1 className="bmd-h">Blissful Minds</h1>
            <p data-speakable>{bm.tagline}</p>
            <div className="cta">
              <a className="bmd-btn" href={bm.schedule}>Schedule appointment →</a>
              <a className="bmd-btn ghost" href="#services">Explore services</a>
            </div>
            <div className="bmd-stats">
              <div className="bmd-glass"><b>3 states</b>NM · WA · AZ</div>
              <div className="bmd-glass"><b>Video visits</b>from the comfort of home</div>
              <div className="bmd-glass"><b>Same-day</b>& after-hours scheduling</div>
            </div>
          </div>
        </section>

        {/* 03 Reforming Minds */}
        <section className="bmd-svc" id="services" aria-labelledby="svc-h">
          <div className="bmd-wrap">
            <div className="bmd-top" data-rv>
              <h2 className="bmd-h" id="svc-h">Reforming Minds</h2>
              <p>Two specialties, each built around an individualized plan from certified providers. Hover or tap to learn more.</p>
            </div>
            <ServicePanels />
          </div>
        </section>

        {/* 04 Changing the narrative */}
        <section className="bmd-narr" id="narrative" aria-labelledby="narr-h">
          <div className="bmd-wrap">
            <div className="l" data-rv>
              <h2 className="bmd-h" id="narr-h">Changing The Narrative</h2>
              <p>Blissful Minds LLC is a distinguished provider of high-quality, affordable, and patient centered mental health and weight loss telemedicine services in New Mexico, Washington and Arizona. We treat a variety of personal challenges, all without shame or stigmatizing judgement.</p>
              <a className="bmd-btn" href={bm.contact}>Speak with an expert →</a>
            </div>
            <div data-rv>
              <ConditionCloud />
              <p className="bmd-draft">Tap any concern to learn more.</p>
            </div>
          </div>
        </section>

        {/* 05 What's on your mind */}
        <section className="bmd-match" id="match" aria-labelledby="match-h">
          <Sun className="bg-sun" />
          <div className="bmd-wrap">
            <div className="hd" data-rv>
              <h2 className="bmd-h" id="match-h">What&rsquo;s on your mind today?</h2>
              <p className="sub">Tap whatever feels closest. We&rsquo;ll show you where care at Blissful Minds would start. There are no forms to fill out here.</p>
            </div>
            <Matcher />
            <p className="bmd-note">This is a starting point, not a diagnosis. Your provider will build your plan with you at your first visit.</p>
          </div>
        </section>

        {/* 06 Enriching lives */}
        <section className="bmd-why" id="why" aria-labelledby="why-h">
          <div className="bmd-wrap">
            <div className="bmd-quote" data-rv>
              <div>
                <Sun className="qsun" />
                <h2 id="why-h">Enriching Lives</h2>
                <blockquote>To enrich a life, one must be fully present in that life to provide full support.</blockquote>
              </div>
              <p>Our wrap-around comprehensive system makes support easily available to you at all times through telemedicine in New Mexico, Washington and Arizona.</p>
            </div>
            <div className="bmd-bento">
              {benefits.map((b, i) =>
                i === 0 ? (
                  <div key={b.icon} className="bmd-b big" data-rv>
                    <div className="t"><Icon k={b.icon} /><h3>{b.text}</h3></div>
                    <div className="ph"><Image src={u(photos.phone.src, 1000)} alt={photos.phone.alt} fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
                  </div>
                ) : (
                  <div key={b.icon} className="bmd-b" data-rv><Icon k={b.icon} /><h3>{b.text}</h3></div>
                ),
              )}
              <div className="bmd-b cta" data-rv>
                <div><h3>Ready when you are.</h3><p>Talk with an expert about mental health or weight loss.</p></div>
                <a className="bmd-btn" href={bm.contact}>Speak with an expert →</a>
              </div>
            </div>
          </div>
        </section>

        {/* 07 States */}
        <section className="bmd-st" id="states" aria-labelledby="st-h">
          <div className="bmd-wrap">
            <div className="bmd-stc" data-rv>
              <h2 className="bmd-h" id="st-h">Where are you joining from?</h2>
              <p className="sub">Pick your state to see your local office, direct line and what time it is there right now.</p>
              <StatePicker />
            </div>
          </div>
        </section>

        {/* New: questions, for answer engines and anxious first-timers */}
        <section className="bmd-faq" id="faq" aria-labelledby="faq-h">
          <div className="bmd-wrap">
            <div className="l" data-rv>
              <h2 className="bmd-h" id="faq-h">Questions before your first visit</h2>
              <p>Straight answers about ages, states, video visits and prescriptions. Still unsure? Call the office for your state.</p>
              <a className="bmd-btn ghost" href={bm.contact}>Ask us anything →</a>
            </div>
            <div className="qs" data-rv>
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary><h3>{f.q}</h3></summary>
                  <p data-speakable={i < 3 || undefined}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 08 Reviews */}
        <section className="bmd-rev" id="reviews" aria-labelledby="rev-h">
          <div className="bmd-wrap hd" data-rv>
            <h2 className="bmd-h" id="rev-h">What patients keep saying.</h2>
            <p><span aria-hidden="true">★★★★★</span> Six five-star reviews</p>
          </div>
          <ReviewBelt />
        </section>

        {/* 09 Get started */}
        <section className="bmd-start" id="start" aria-labelledby="start-h">
          <Image src={u(photos.meadow.src, 2400)} alt="" fill sizes="100vw" className="bg" />
          <div className="bmd-wrap" data-rv>
            <h2 className="bmd-h" id="start-h">Get Started Today</h2>
            <p>Take the first step toward feeling like yourself again, with care that fits your life.</p>
            <a className="bmd-btn" href={bm.schedule}>Start your intake →</a>
          </div>
        </section>
      </main>

      {/* 10 Footer */}
      <footer className="bmd-foot">
        <div className="bmd-wrap">
          <div className="g">
            <div>
              <p className="flogo"><Sun className="logo-sun" /> Blissful <em>Minds</em></p>
              <p className="fl">Psychiatry and weight loss telemedicine in New Mexico, Washington and Arizona.</p>
            </div>
            <div><h4>Care</h4><ul><li><a href="https://blissfulnm.com/psychiatric-services-for-mental-health/">Mental Health</a></li><li><a href="https://blissfulnm.com/weight-loss-medication/">Weight Loss Medication</a></li><li><a href={bm.newPatients}>New Patients</a></li><li><a href={bm.currentPatients}>Current Patients</a></li></ul></div>
            <div><h4>Practice</h4><ul><li><a href={bm.about}>About</a></li><li><a href="#states">Locations</a></li><li><a href={bm.blog}>Blog</a></li><li><a href={bm.contact}>Contact</a></li></ul></div>
            <div><h4>Contact</h4><ul><li><a href={`mailto:${bm.email}`}>{bm.email}</a></li><li>NM <a href="tel:+15059104070">(505) 910-4070</a></li><li>WA <a href="tel:+15092099175">(509) 209-9175</a></li><li>AZ <a href="tel:+14806925387">(480) 692-5387</a></li></ul></div>
          </div>
          <div className="b">
            <span>© Blissful Minds · <a href={bm.privacy}>Privacy Policy</a> · Controlled Substances Policy</span>
            <span><a href={bm.facebook}>Facebook</a> · <a href={bm.instagram}>Instagram</a> · Site by LMR Digital Marketing · Photos: Unsplash</span>
          </div>
        </div>
      </footer>
      <DemoSwitch current={1} />
    </div>
  );
}
