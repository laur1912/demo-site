import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Outfit } from "next/font/google";
import { CairnMark, EyeGlyph, HikerGlyph, RidgeScene, SpiralGlyph, TrailMap } from "./Art";
import { brand, facts, faqs, links, toc } from "./content";
import s from "./emdr.module.css";
import { site } from "@/lib/site";

// Sample brand scoped to this page: Cairnline Therapy (made up for the demo).
const display = Outfit({ subsets: ["latin"], variable: "--cl-font-display", weight: ["500", "600", "700", "800"] });
const sans = Geist({ subsets: ["latin"], variable: "--cl-font-sans" });

const answerText =
  "EMDR (Eye Movement Desensitization and Reprocessing) is an evidence-based therapy that helps your brain reprocess painful memories so they lose their emotional charge. I offer EMDR therapy at my Plano office, a short drive from Dallas, and virtually anywhere in Texas, for trauma, PTSD, complex PTSD (C-PTSD) and anxiety.";

export const metadata: Metadata = {
  title: { absolute: "EMDR Therapy in Plano & Dallas, TX | Cairnline Therapy" },
  description:
    "EMDR therapy in Plano for trauma, PTSD, C-PTSD and anxiety with Mara Ellison, LPC. Near Dallas or virtual across Texas. Free 15-min consult.",
  alternates: { canonical: "/services/trauma-emdr" },
};

const pageUrl = `${site.url}/services/trauma-emdr`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: "EMDR Therapy in Plano & Dallas for Trauma and PTSD",
      description: answerText,
      inLanguage: "en-US",
      lastReviewed: brand.reviewed,
      reviewedBy: { "@id": `${pageUrl}#clinician` },
      about: { "@id": `${pageUrl}#therapy` },
      mainEntity: { "@id": `${pageUrl}#faq` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#answer"] },
    },
    {
      "@type": "MedicalTherapy",
      "@id": `${pageUrl}#therapy`,
      name: "Eye Movement Desensitization and Reprocessing (EMDR)",
      alternateName: "EMDR therapy",
      relevantSpecialty: "Psychiatric",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: "EMDR therapy", item: pageUrl },
      ],
    },
    {
      "@type": "Person",
      "@id": `${pageUrl}#clinician`,
      name: "Mara Ellison",
      honorificSuffix: "MA, LPC",
      jobTitle: "Licensed Professional Counselor",
      knowsAbout: ["EMDR", "Trauma", "PTSD", "Complex PTSD", "Anxiety"],
      worksFor: { "@id": `${pageUrl}#clinic` },
    },
    {
      "@type": "MedicalClinic",
      "@id": `${pageUrl}#clinic`,
      name: brand.name,
      telephone: brand.phone,
      priceRange: "$225 per 50-minute session",
      medicalSpecialty: "Psychiatric",
      availableService: { "@id": `${pageUrl}#therapy` },
      address: {
        "@type": "PostalAddress",
        streetAddress: brand.street,
        addressLocality: "Plano",
        addressRegion: "TX",
        postalCode: brand.zip,
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Plano" },
        { "@type": "City", name: "Dallas" },
        { "@type": "State", name: "Texas" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function EmdrPage() {
  return (
    <div className={`${s.page} ${display.variable} ${sans.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Cairnline site header (this page carries its own brand) */}
      <header className={s.siteHeader}>
        <div className={`${s.wrap} ${s.headerInner}`}>
          <Link href="/services/trauma-emdr" className={s.brandname} aria-label={`${brand.name} home`}>
            <CairnMark className={s.mark} title="" />
            <span>
              <b>{brand.name}</b>
              <small>{brand.tagline}</small>
            </span>
          </Link>
          <nav className={s.headerNav} aria-label="Page">
            <a href="#how-it-works">How EMDR works</a>
            <a href="#virtual">Virtual</a>
            <a href="#cost">Cost</a>
            <a href="#faq">FAQ</a>
            <a href="#office">Office</a>
          </nav>
          <a className={s.brandphone} href={`tel:${brand.phoneHref}`}>
            {brand.phone}
          </a>
          <Link className={s.btnLime} href={links.contact}>
            Free consult
          </Link>
        </div>
      </header>

      {/* Hero bento */}
      <section className={s.hero} aria-label="Introduction">
        <div className={`${s.wrap} ${s.bento}`}>
          <div className={`${s.tile} ${s.tileTitle}`}>
            <nav className={s.crumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span>EMDR</span>
            </nav>
            <p className={s.eyebrow}>EMDR Therapy | Trauma Recovery</p>
            <h1>EMDR Therapy in Plano &amp; Dallas for Trauma and PTSD</h1>
            <p className={s.lede}>
              For capable adults who look steady from the outside and still carry the weight of what happened. EMDR
              helps your nervous system settle so old experiences stop steering your days.
            </p>
            <p className={s.byline}>
              Clinically reviewed by {brand.clinician}, EMDR-trained therapist. Last reviewed {brand.reviewedLabel}.
            </p>
            <div className={s.ctas}>
              <Link className={s.btnLime} href={links.contact}>
                Book a free 15-minute consult
              </Link>
              <a className={s.btnGhost} href="#how-it-works">
                How EMDR works
              </a>
            </div>
          </div>
          <div className={`${s.tile} ${s.tileArt}`}>
            <RidgeScene className={s.scene} />
          </div>
          <div className={`${s.tile} ${s.tileStat}`}>
            <EyeGlyph className={s.eye} />
            <p>
              <b>Eye Movement Desensitization and Reprocessing</b>
              Evidence-based, paced by you, and available in person or online.
            </p>
          </div>
          <div className={`${s.tile} ${s.tileWho}`}>
            <span className={s.avatar} aria-hidden="true">
              ME
            </span>
            <p>
              <b>Mara Ellison, MA, LPC</b>
              EMDR-trained therapist, Plano office
            </p>
          </div>
        </div>
      </section>

      {/* Answer box beside TOC */}
      <section className={s.answerRow} aria-label="EMDR at a glance">
        <div className={`${s.wrap} ${s.answerGrid}`}>
          <p className={s.answer} id="answer">
            <b>{answerText}</b>
          </p>
          <nav className={s.toc} aria-label="On this page">
            <p className={s.tocHead}>On this page</p>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Quick facts: short, extractable answers */}
      <section className={s.wrap} aria-label="EMDR quick facts">
        <dl className={s.facts}>
          {facts.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Tailored therapy strip (styled text, not a heading) */}
      <div className={s.wrap}>
        <div className={s.tailored}>
          <span className={s.tailoredLabel}>Tailored therapy for you</span>
          <a href="#how-it-works">Overview &amp; approach</a>
          <a href="#cost">Rates, insurance &amp; location</a>
          <a href="#faq">FAQs</a>
        </div>
      </div>

      <main className={s.main}>
        <section id="signs" className={`${s.section} ${s.wrap} ${s.split}`}>
          <div>
            <p className={s.num}>01</p>
            <h2>What Are the Signs You Need EMDR Therapy?</h2>
          </div>
          <div>
            <p>
              Trauma can follow one event, like a car accident or a sudden loss. It can also build over years of
              living with pressure, criticism or instability. Either way, the signs show up in daily life, often
              behind a very put-together surface.
            </p>
            <ul className={s.marks}>
              <li>Anxiety that spikes for no clear reason, or never fully switches off</li>
              <li>Strain in your relationships, or pulling away from people you love</li>
              <li>Pushing harder at work to stay ahead of a feeling you can&rsquo;t name</li>
              <li>A harsh inner critic, and a sense of being alone with it</li>
              <li>Your body reacting first, with a tight chest, a big startle or broken sleep</li>
            </ul>
            <p>
              I come to your story curious and without assumptions. You decide what we look at and when we look at
              it.
            </p>
          </div>
        </section>

        <section id="how-it-works" className={`${s.section} ${s.dark}`}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <p className={s.num}>02</p>
              <h2>How Does EMDR Therapy Work?</h2>
              <SpiralGlyph className={s.spiral} />
            </div>
            <div>
              <p className={s.big}>
                In EMDR you briefly recall a distressing memory while following bilateral stimulation, such as
                side-to-side eye movements or alternating taps. We work in phases, starting with preparation, so your
                brain can store the memory as something that happened in the past.
              </p>
              <p>
                Trauma lives in how your nervous system took in an experience and adapted to get through it. That is
                why talking about it on its own often leaves the reaction in place. For a single event, our work
                centers on regulation and safety. For layered or complex trauma, we pace things over a longer stretch
                and build stability first.
              </p>
              <p>
                Every plan starts with grounding skills. I draw on mindfulness and attachment-informed work alongside
                the structured EMDR protocol. For the research background, the{" "}
                <a href={links.emdria} target="_blank" rel="noopener noreferrer">
                  EMDR International Association
                </a>{" "}
                keeps a plain-language overview.
              </p>
            </div>
          </div>
        </section>

        <section id="session" className={`${s.section} ${s.wrap}`}>
          <div className={s.sectionHead}>
            <p className={s.num}>03</p>
            <h2>What Happens in an EMDR Session?</h2>
            <p>
              Each session is 50 minutes, and we take the process one stage at a time. Early sessions feel a lot like
              regular talk therapy.
            </p>
          </div>
          <ol className={s.steps}>
            <li>
              <span>Step 1</span>
              <h3>History and goals</h3>
              <p>We map what brings you in, what you want to feel instead, and which memories sit underneath.</p>
            </li>
            <li>
              <span>Step 2</span>
              <h3>Preparation</h3>
              <p>You learn grounding tools you can use anywhere, so you have a way back to calm before we start.</p>
            </li>
            <li>
              <span>Step 3</span>
              <h3>Reprocessing</h3>
              <p>
                You hold a target memory in mind during short sets of eye movements or taps, and notice whatever comes
                up.
              </p>
            </li>
            <li>
              <span>Step 4</span>
              <h3>Closing and check-in</h3>
              <p>We return to calm before you leave, then look at what shifted at the start of the next session.</p>
            </li>
          </ol>
          <p className={s.note}>
            How many sessions you need depends on what we&rsquo;re working with. One recent event usually takes fewer
            sessions than years of layered experiences, and we review progress together as we go.
          </p>
        </section>

        <section id="beyond-trauma" className={`${s.section} ${s.wrap} ${s.split}`}>
          <div>
            <p className={s.num}>04</p>
            <h2>What Can EMDR Help With Besides Trauma?</h2>
          </div>
          <div>
            <p>
              EMDR began as a trauma treatment. It also helps with patterns that grew out of hard experiences, even
              ones you wouldn&rsquo;t call trauma. I use it most often for:
            </p>
            <ul className={s.cards}>
              <li>
                <b>Anxiety and panic.</b> EMDR pairs well with{" "}
                <Link href={links.anxiety}>anxiety therapy</Link> when worry traces back to specific moments.
              </li>
              <li>
                <b>Complex PTSD.</b> Long-term stress or childhood experiences that shaped how safe the world feels.
              </li>
              <li>
                <b>Betrayal and relationship trauma.</b> Affairs and broken trust can hit like a single event. Read
                more about <Link href={links.betrayal}>betrayal trauma</Link> and couples work.
              </li>
              <li>
                <b>Performance pressure.</b> The fear of falling short that keeps high achievers running.
              </li>
            </ul>
          </div>
        </section>

        <section id="virtual" className={`${s.section} ${s.lime}`}>
          <div className={`${s.wrap} ${s.split}`}>
            <div>
              <p className={s.num}>05</p>
              <h2>Can EMDR Therapy Be Done Virtually?</h2>
            </div>
            <div>
              <p className={s.big}>
                Yes. I offer virtual EMDR to clients anywhere in Texas, and it follows the same phases as
                in-office work.
              </p>
              <p>
                Bilateral stimulation happens through self-tapping, such as crossing your arms and tapping your
                shoulders, or by following a dot that moves across your screen. Sessions run on a HIPAA-compliant
                video platform.
              </p>
              <p>
                You&rsquo;ll want a private room where no one will walk in, and a laptop or tablet so the screen is
                large enough to follow. Many clients like doing this work from home, where it&rsquo;s easy to rest
                afterward.
              </p>
            </div>
          </div>
        </section>

        <section id="example" className={`${s.section} ${s.wrap}`}>
          <div className={s.example}>
            <HikerGlyph className={s.hiker} />
            <div>
              <p className={s.flag}>Composite example. Details are combined from several clients and changed.</p>
              <h2>An EMDR Example: Back on the Tollway</h2>
              <p>
                A client came in a year after a highway crash. She was driving again, but gripped the wheel at every
                merge and had started turning down plans in Dallas.
              </p>
              <dl className={s.timeline}>
                <div>
                  <dt>Sessions 1 and 2</dt>
                  <dd>We mapped her triggers and practiced a calm-place exercise until she could use it in the car.</dd>
                </div>
                <div>
                  <dt>Session 3</dt>
                  <dd>
                    We reprocessed the moment of impact. Her distress started at 8 out of 10 and settled near 3 by
                    the end.
                  </dd>
                </div>
                <div>
                  <dt>Later sessions</dt>
                  <dd>
                    We worked on the belief that she was only safe when she was in control, then rehearsed a future
                    drive. A few weeks on, she drove to Dallas for a friend&rsquo;s birthday.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="recovery" className={`${s.section} ${s.wrap} ${s.split}`}>
          <div>
            <p className={s.num}>06</p>
            <h2>What Does Recovery Feel Like?</h2>
          </div>
          <ul className={s.marks}>
            <li>Reminders come and go without taking over your day</li>
            <li>You let go of blaming yourself for what happened</li>
            <li>You feel more present with the people you love</li>
            <li>Your body eases up, and sleep comes easier</li>
            <li>You get to choose how you respond</li>
          </ul>
        </section>

        <section className={`${s.section} ${s.ochre}`}>
          <div className={`${s.wrap} ${s.band}`}>
            <h2>Your Past Does Not Have to Define Your Future.</h2>
            <p>
              Reaching out can be the hardest part. Many people worry they&rsquo;ll have to relive the worst moment out
              loud, or that once they start they won&rsquo;t be able to stop. EMDR doesn&rsquo;t ask you to retell
              every detail, and we build your grounding skills before we touch anything painful. You set the pace.
            </p>
            <Link className={s.btnDark} href={links.contact}>
              Book a free 15-minute consult
            </Link>
          </div>
        </section>

        <section id="cost" className={`${s.section} ${s.wrap}`}>
          <div className={s.sectionHead}>
            <p className={s.num}>07</p>
            <h2>How Much Does EMDR Therapy Cost?</h2>
            <p className={s.big}>$225 per 50-minute session, private pay, superbill available.</p>
          </div>
          <div className={s.bentoCost}>
            <div className={s.costTile}>
              <h3>A Safe Environment for Healing</h3>
              <p>
                In-person sessions happen in my private Plano office. HIPAA-compliant virtual EMDR is open to
                clients elsewhere in Texas.
              </p>
            </div>
            <div className={`${s.costTile} ${s.costPrice}`}>
              <h3>Session Fees &amp; Investment</h3>
              <p className={s.price}>
                $225<small>/ 50 min</small>
              </p>
              <p>Payment is collected at each session.</p>
            </div>
            <div className={s.costTile}>
              <h3>Insurance &amp; Reimbursement</h3>
              <p>
                I&rsquo;m out-of-network and don&rsquo;t bill insurance directly. Each month I send a superbill you can
                submit for possible reimbursement. See <Link href={links.fees}>fees and insurance</Link> for details.
              </p>
            </div>
          </div>
        </section>

        <section id="office" className={`${s.section} ${s.wrap} ${s.split}`}>
          <div>
            <p className={s.num}>08</p>
            <h2>EMDR Therapy Near Dallas: My Plano Office</h2>
            <p>
              My office sits in west Plano, about 25 minutes from downtown Dallas on the Dallas North Tollway, with
              free parking out front. Clients come from Richardson, Frisco, Allen and Addison.
            </p>
            <address className={s.address}>
              {brand.name}
              <br />
              {brand.street}
              <br />
              Plano, TX {brand.zip}
              <br />
              <a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>
            </address>
          </div>
          <div className={s.mapCard}>
            <TrailMap className={s.map} />
          </div>
        </section>

        <section id="faq" className={`${s.section} ${s.wrap}`}>
          <div className={s.sectionHead}>
            <p className={s.num}>09</p>
            <h2>EMDR Therapy FAQ</h2>
          </div>
          <div className={s.faq}>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="meet" className={`${s.section} ${s.dark}`}>
          <div className={`${s.wrap} ${s.meet}`}>
            <figure className={s.portrait}>
              {/* Stock photo (Unsplash License), hotlinked per Unsplash guidelines. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.photo.src}
                alt="Portrait of Mara Ellison, smiling in soft outdoor light"
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
              />
              <CairnMark className={s.portraitMark} title="" />
              <figcaption>
                Stock photo by{" "}
                <a href={brand.photo.creditUrl} target="_blank" rel="noopener noreferrer">
                  {brand.photo.credit}
                </a>{" "}
                on Unsplash
              </figcaption>
            </figure>
            <div>
              <p className={s.flagDark}>Sample clinician</p>
              <h2>Meet Mara Ellison, MA, LPC</h2>
              <p>
                Mara is an EMDR-trained therapist who spent ten years in corporate finance before becoming a
                counselor. She works with high-functioning adults and couples who are ready to move from getting
                through the week to enjoying their lives.
              </p>
              <Link className={s.btnLime} href="/team">
                Read Mara&rsquo;s full bio
              </Link>
            </div>
          </div>
        </section>

        <section id="related" className={`${s.section} ${s.wrap}`}>
          <div className={s.sectionHead}>
            <h2>Related Specialties</h2>
          </div>
          <ul className={s.related}>
            <li>
              <Link href={links.anxiety}>
                <b>Anxiety therapy</b>
                <span>High-functioning anxiety, burnout and perfectionism</span>
              </Link>
            </li>
            <li>
              <Link href={links.depression}>
                <b>Depression therapy</b>
                <span>For low mood that won&rsquo;t lift on its own</span>
              </Link>
            </li>
            <li>
              <Link href={links.betrayal}>
                <b>Couples therapy</b>
                <span>Including recovery after infidelity and broken trust</span>
              </Link>
            </li>
          </ul>
        </section>

        <section className={s.closing}>
          <div className={`${s.wrap} ${s.closingInner}`}>
            <div>
              <h2>Your Next Chapter Begins Here</h2>
              <p>Start with a free 15-minute consult. We&rsquo;ll talk about what&rsquo;s going on and whether EMDR fits.</p>
            </div>
            <Link className={s.btnLime} href={links.contact}>
              Book a free consult
            </Link>
          </div>
          <RidgeScene className={s.closingArt} />
        </section>
      </main>

      <footer className={s.siteFooter}>
        <div className={`${s.wrap} ${s.footerGrid}`}>
          <div>
            <span className={s.brandname}>
              <CairnMark className={s.mark} title="" />
              <span>
                <b>{brand.name}</b>
                <small>{brand.tagline}</small>
              </span>
            </span>
            <p className={s.footNote}>EMDR and trauma therapy in Plano, TX and online across Texas.</p>
          </div>
          <div>
            <p className={s.footHead}>Visit</p>
            <address className={s.footAddr}>
              {brand.street}
              <br />
              Plano, TX {brand.zip}
              <br />
              <a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>
              <br />
              {brand.hours}
            </address>
          </div>
          <div>
            <p className={s.footHead}>On this page</p>
            <ul className={s.footLinks}>
              <li><a href="#how-it-works">How EMDR works</a></li>
              <li><a href="#virtual">Virtual EMDR</a></li>
              <li><a href="#cost">Cost and insurance</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className={`${s.wrap} ${s.footBottom}`}>
          <p>
            <b>In crisis?</b> Call or text 988 (Suicide &amp; Crisis Lifeline) any time. For an emergency, call 911.
          </p>
          <p>Sample site. {brand.name} and {brand.clinician} are made up for this demo.</p>
        </div>
      </footer>
    </div>
  );
}
