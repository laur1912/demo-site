import type { Metadata } from "next";
import Image from "next/image";
import { bm, services, steps, faqs, conditions, photos, states, BASE } from "../content";
import { jsonLd } from "../schema";
import { rozha, instrument } from "../fonts";
import { Sun, Reveal, DemoSwitch } from "../Shared";
import { Header, CareDesk, ConditionIndex, ReviewWall } from "./Interactive";
import "../demo.css";
import "./v2.css";

const title = "Blissful Minds | Psychiatry & Weight Loss by Video in NM, WA & AZ";
const description =
  "Feel like yourself again. Psychiatry and weight loss care by video for New Mexico, Washington and Arizona, with same-day, after-hours and weekend appointments.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: `${BASE}/v2` },
  openGraph: { title, description, type: "website" },
};

const u = (src: string, w: number) => `${src}?auto=format&fit=crop&w=${w}&q=70`;
const headline = ["Feel", "like", "yourself", "again."];
const ticker = conditions.map((c) => c.name.replace(" (opioids & alcohol)", ""));

export default function BlissfulV2() {
  return (
    <div className={`v2 ${rozha.variable} ${instrument.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(`${BASE}/v2`, true)) }} />
      <Reveal root=".v2" />
      <a className="v2-skip" href="#main">Skip to content</a>
      <p className="v2-strip">
        <Sun className="strip-sun" /> Same-day video visits in New Mexico, Washington and Arizona. <a href={bm.schedule}>Book online →</a>
      </p>
      <Header />

      <main id="main">
        {/* Hero */}
        <section className="v2-hero" id="top" aria-labelledby="hero-h">
          <div className="rise" aria-hidden="true">
            <div className="glow" />
            <Sun className="big-sun" />
          </div>
          <div className="v2-wrap hero-grid">
            <div className="copy">
              <p className="eyebrow">Psychiatry &amp; weight loss telemedicine</p>
              <h1 id="hero-h">
                {headline.map((w, i) => (
                  <span key={w}><span className="w" style={{ animationDelay: `${0.12 + i * 0.13}s` }}>{w}</span>{" "}</span>
                ))}
              </h1>
              <p className="lede" data-speakable>
                Blissful Minds treats anxiety, depression, ADHD and more with medication and psychotherapy, and runs a medical weight loss program. Every visit happens by video, from home, for patients in New Mexico, Washington and Arizona.
              </p>
              <div className="ctas">
                <a className="v2-btn solid" href={bm.schedule}>Book your first visit <span aria-hidden="true">→</span></a>
                <a className="v2-btn line" href="#how">See how it works</a>
              </div>
            </div>
            <div id="desk"><CareDesk /></div>
          </div>
        </section>

        {/* Ticker */}
        <div className="v2-ticker" aria-label="Conditions we treat">
          <div className="track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 || undefined}>
                {ticker.map((t) => <li key={t}>{t}<Sun className="tsun" /></li>)}
              </ul>
            ))}
          </div>
        </div>

        {/* Two doors */}
        <section className="v2-care" id="care" aria-labelledby="care-h">
          <div className="v2-wrap">
            <div className="sec-hd" data-rv>
              <p className="eyebrow">Our care</p>
              <h2 id="care-h">Two ways in. One team that stays with you.</h2>
            </div>
            <div className="doors">
              {services.map((s, i) => (
                <article key={s.key} className={`door d${i}`} data-rv>
                  <div className="arch">
                    <Image src={u((i ? photos.shore : photos.mug).src, 1200)} alt={(i ? photos.shore : photos.mug).alt} fill sizes="(max-width: 860px) 100vw, 45vw" />
                  </div>
                  <div className="door-copy">
                    <span className="num" aria-hidden="true">0{i + 1}</span>
                    <span className="chip">{s.ages}</span>
                    <h3>{s.name}</h3>
                    <p>{s.body}</p>
                    <a className="v2-link arrow" href={s.href}>More about {s.short.toLowerCase()} <span aria-hidden="true">→</span></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="v2-how" id="how" aria-labelledby="how-h">
          <div className="v2-wrap">
            <div className="sec-hd split" data-rv>
              <div>
                <p className="eyebrow">How it works</p>
                <h2 id="how-h">From intake to your pharmacy, without leaving home.</h2>
              </div>
              <p>One patient described it well: forms online, the visit on an iPhone, and the prescription called straight into the pharmacy.</p>
            </div>
            <svg className="path" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 110 C 250 -20, 750 -20, 1000 110" /></svg>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} data-rv style={{ transitionDelay: `${i * 0.08}s` }}>
                  <span className="n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Conditions */}
        <section className="v2-cond" id="conditions" aria-labelledby="cond-h">
          <div className="v2-wrap">
            <div className="sec-hd split" data-rv>
              <div>
                <p className="eyebrow">What we treat</p>
                <h2 id="cond-h">Find what you&rsquo;re dealing with.</h2>
              </div>
              <p>Every concern here is treated without shame or judgement. Pick one to read how care at Blissful Minds would start.</p>
            </div>
            <div data-rv><ConditionIndex /></div>
          </div>
        </section>

        {/* Reviews */}
        <section className="v2-rev" aria-labelledby="rev-h">
          <div className="v2-wrap">
            <div className="sec-hd split" data-rv>
              <div>
                <p className="eyebrow">Patient reviews</p>
                <h2 id="rev-h">In their words.</h2>
              </div>
              <p className="score"><span aria-hidden="true">★★★★★</span> Six five-star patient reviews</p>
            </div>
            <div data-rv><ReviewWall /></div>
          </div>
        </section>

        {/* FAQ: all answers visible, two columns */}
        <section className="v2-faq" id="faq" aria-labelledby="faq-h">
          <div className="v2-wrap">
            <div className="sec-hd" data-rv>
              <p className="eyebrow">Quick answers</p>
              <h2 id="faq-h">What people ask before booking.</h2>
            </div>
            <dl className="qa">
              {faqs.map((f, i) => (
                <div key={f.q} data-rv>
                  <dt><span aria-hidden="true">Q{i + 1}</span>{f.q}</dt>
                  <dd data-speakable={i < 3 || undefined}>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="v2-end" aria-labelledby="end-h">
          <div className="v2-wrap">
            <div className="end-card" data-rv>
              <Sun className="set-sun" />
              <h2 id="end-h">Your first visit can be today.</h2>
              <p>Same-day, after-hours and weekend appointments by video. Start the intake online or call the office for your state.</p>
              <div className="ctas">
                <a className="v2-btn sun" href={bm.schedule}>Start your online intake <span aria-hidden="true">→</span></a>
              </div>
              <ul className="phones">
                {states.map((s) => (
                  <li key={s.ab}><small>{s.name}</small><a href={`tel:+1${s.phone.replace(/\D/g, "")}`}>{s.phone}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="v2-foot">
        <div className="v2-wrap">
          <div className="top">
            <p className="fmark"><Sun className="mark-sun" /> Blissful Minds</p>
            <p>Psychiatry and weight loss telemedicine for New Mexico, Washington and Arizona.</p>
          </div>
          <div className="cols">
            {states.map((s) => (
              <address key={s.ab}>
                <b>{s.name}</b>
                {s.street}<br />{s.locality}, {s.ab} {s.postal}<br />
                <a href={`tel:+1${s.phone.replace(/\D/g, "")}`}>{s.phone}</a> · Fax {s.fax}
              </address>
            ))}
            <div>
              <b>Practice</b>
              <a href={bm.about}>About</a><a href={bm.newPatients}>New patients</a><a href={bm.currentPatients}>Current patients</a><a href={bm.blog}>Blog</a><a href={bm.contact}>Contact</a>
            </div>
          </div>
          <div className="base">
            <span>© Blissful Minds LLC · <a href={bm.privacy}>Privacy Policy</a> · Policy on Controlled Substances · <a href={`mailto:${bm.email}`}>{bm.email}</a></span>
            <span><a href={bm.facebook}>Facebook</a> · <a href={bm.instagram}>Instagram</a> · Site by LMR Digital Marketing · Photos: Unsplash</span>
          </div>
        </div>
      </footer>
      <DemoSwitch current={2} />
    </div>
  );
}
