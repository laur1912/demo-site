import type { Metadata } from "next";
import Image from "next/image";
import { clinician, practice as site, routes } from "./content";
import PageEffects from "./PageEffects";
import { BrandFooter, BrandHeader } from "./BrandChrome";
import couplesPhoto from "@/public/images/couples/couples.jpg";
import embracePhoto from "@/public/images/couples/practice-space.jpg";
import "./couples.css";

const clinicianFull = `${clinician.name}, ${clinician.credentials}`;

export const metadata: Metadata = {
  // Absolute title: this page carries its own brand, not the shared site name.
  title: { absolute: `Couples Therapy in Bellingham and Across Washington State | ${site.name}` },
  description: `Couples therapy in ${site.city} and online anywhere in Washington. Gottman tools, Emotionally Focused Therapy, clinical sexology and mediation with ${clinicianFull}.`,
  alternates: { canonical: routes.couples },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Couples Therapy in Bellingham and Across Washington State",
    description: "Gottman tools, Emotionally Focused Therapy, clinical sexology and mediation, by secure video anywhere in Washington.",
    url: routes.couples,
    images: [{ url: couplesPhoto.src, width: couplesPhoto.width, height: couplesPhoto.height }],
  },
};

const faqs = [
  {
    q: "Is Gottman or EFT better?",
    a: "Neither is better for every couple. Gottman tools are great when you need structure for calmer arguments and quicker repair, and EFT helps when the hurt runs deeper than the fight itself. Most couples I see get some of both, and we figure out the mix together.",
  },
  {
    q: "What percentage of couples survive couples therapy?",
    a: "I don’t quote a single number, because every couple and every study measures success differently. What I pay attention to is whether both of you are willing to try something new for a few months. That willingness tends to matter more than how rough things feel on day one.",
  },
  {
    q: "Can we do couples therapy online if we live in different WA cities?",
    a: "Yes. Sessions happen by secure video, so each of you can log in from wherever you are. The one rule is that you both need to be physically in Washington State during the session.",
  },
  {
    q: "Do we have to be married to do couples therapy?",
    a: "No. I work with dating, engaged, married, separated and blended-family couples. If you’re in a relationship and want it to feel better, you’re in the right place.",
  },
  {
    q: "What if only one of us is ready to start?",
    a: "That’s more common than you’d think. The partner who’s ready can book the free consult, and we’ll talk about ways to invite the other person in without pressure. Sometimes a few individual sessions come first.",
  },
];

const toc = [
  ["look", "What it looks like"],
  ["signs", "Signs it’s time"],
  ["gottman-eft", "Gottman & EFT"],
  ["mediation", "Mediation"],
  ["intimacy", "Intimacy"],
  ["who", "Who I work with"],
  ["first-session", "First session"],
  ["marriage", "Marriage counseling"],
  ["cost", "Cost & insurance"],
  ["faq", "FAQ"],
] as const;

const pageUrl = new URL(routes.couples, site.url).toString();
const businessId = `${pageUrl}#practice`;
const clinicianId = `${pageUrl}#clinician`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: "Couples Therapy in Bellingham and Across Washington State",
      about: { "@id": `${pageUrl}#service` },
      mainEntity: { "@id": `${pageUrl}#faq` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Couples therapy", item: pageUrl },
      ],
    },
    {
      "@type": "MedicalBusiness",
      "@id": businessId,
      name: site.name,
      url: pageUrl,
      telephone: site.phone,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Bellingham", addressRegion: "WA", addressCountry: "US" },
      areaServed: { "@type": "State", name: site.state },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "15:00",
      },
      employee: { "@id": clinicianId },
    },
    {
      "@type": "Person",
      "@id": clinicianId,
      name: clinician.name,
      honorificSuffix: clinician.credentials,
      jobTitle: "Licensed Independent Clinical Social Worker",
      worksFor: { "@id": businessId },
      knowsAbout: ["Gottman Method", "Emotionally Focused Therapy", "Clinical sexology", "Mediation"],
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Couples Therapy",
      serviceType: "Couples therapy",
      url: pageUrl,
      provider: { "@id": businessId },
      areaServed: [
        { "@type": "City", name: site.city },
        { "@type": "State", name: site.state },
      ],
      availableChannel: { "@type": "ServiceChannel", name: "Secure video sessions" },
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

export default function CouplesTherapyPage() {
  return (
    <div className="couples-brand" id="top">
      <BrandHeader />
      <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="dct dcc-hero" aria-labelledby="dcc-h1">
        <div className="dct-wrap">
          <div>
            <p className="dcc-crumbs">
              <a href={routes.home}>Home</a> / Couples therapy
            </p>
            <h1 id="dcc-h1">
              <span>
                <i>Couples Therapy in Bellingham</i>
              </span>
              <span>
                <i>and Across Washington State</i>
              </span>
            </h1>
            <p className="dcc-answer">
              <a href={routes.home}>{site.name}</a> offers couples therapy for partners in Bellingham
              and anywhere in Washington State, by secure video. {clinicianFull}, uses Gottman relationship tools,
              Emotionally Focused Therapy, advanced clinical sexology training and mediation skills to help you stop
              the same fight on repeat and feel like a team again.
            </p>
            <div className="dct-actions">
              <a className="dct-btn dct-btn-primary" href={routes.contact}>
                Book a free couples consult
              </a>
              <a className="dct-btn dct-btn-line" href="#first-session">
                What the first session is like
              </a>
            </div>
            <ul className="dcc-chips" aria-label="Approaches">
              <li>Gottman Method tools</li>
              <li>Emotionally Focused Therapy</li>
              <li>Clinical sexology</li>
              <li>Mediation</li>
            </ul>
          </div>
          <div className="dcc-window">
            <Image
              src={couplesPhoto}
              alt="Two people reaching for each other's hands in a field of tall grass"
              priority
              sizes="(max-width: 980px) 300px, 400px"
              placeholder="blur"
            />
          </div>
        </div>
        <div className="dcc-divider" aria-hidden="true" />
      </section>

      <section className="dct dcc-body">
        <div className="dct-wrap">
          <aside className="dcc-rail">
            <h2>On this page</h2>
            <nav className="dcc-toc" aria-label="On this page">
              {toc.map(([id, label]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="dcc-card">
              <span className="dcc-mono" aria-hidden="true">
                {clinician.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <b>{clinicianFull}</b>
              <span>
                {clinician.experience} {clinician.license}.
              </span>
              <a className="dct-btn dct-btn-dark" href={routes.contact}>
                Book a free consult
              </a>
            </div>
          </aside>

          <div className="dcc-main">
            <section className="dcc-sec dct-reveal" id="look">
              <span className="dcc-num">01</span>
              <h2>What Does Couples Therapy With {site.name} Look Like?</h2>
              <p className="dcc-lede">
                Couples therapy with me is a weekly or every-other-week video session where both of you get room to
                breathe and be heard.
              </p>
              <p>
                I’m based in Bellingham and see couples online anywhere in Washington, so you can log in from your
                living room, your car in the driveway, or two different cities. We start with a free consult, then
                spend the first few sessions learning how the two of you work: where you connect easily and where
                things tend to go sideways.
              </p>
              <p>
                From there we get practical. You’ll learn to spot the moment a conversation starts to tip into a
                fight, slow it down, and find your way back to each other. Stuff happens in every relationship. My job
                is to help you clean it up together, with a little humor along the way, and leave sessions feeling
                lighter than when you walked in.
              </p>
            </section>

            <section className="dcc-sec dct-reveal" id="signs">
              <span className="dcc-num">02</span>
              <h2>Signs It’s Time for Couples Counseling</h2>
              <p>
                Couples counseling in Washington helps at almost any stage, and you don’t need to wait for a crisis.
                Many couples reach out when they notice one or more of these:
              </p>
              <ul className="dcc-signs">
                <li>You have the same argument over and over, and nobody wins.</li>
                <li>You feel more like roommates or co-workers than partners.</li>
                <li>Trust has been broken by an affair, a secret or a slow pile-up of letdowns.</li>
                <li>Small comments turn into big blowups, or one of you shuts down completely.</li>
                <li>Desire or physical closeness has faded and it’s hard to talk about.</li>
                <li>You’re grieving a loss together and grieving it very differently.</li>
                <li>A new baby has turned your routines, sleep and roles upside down.</li>
                <li>One of you is wondering whether to stay, and you want help deciding with care.</li>
              </ul>
              <p>
                If you’re already separating,{" "}
                divorce counseling{" "}
                can help you end things with less damage, especially when kids are involved.
              </p>
            </section>

            <section className="dcc-sec dct-reveal" id="gottman-eft">
              <span className="dcc-num">03</span>
              <h2>Gottman or EFT? How I Work With Couples</h2>
              <p>
                Neither one is better for every couple, so I use both. Gottman tools give you structure for calmer
                conflict and faster repair. Emotionally focused couples therapy goes underneath the fight to the fear
                of losing each other. Together they cover what you do and why you do it.
              </p>
              <div className="dcc-compare">
                <article className="dcc-method">
                  <h3>The Gottman Method</h3>
                  <p className="dcc-tag">Research-based relationship skills</p>
                  <p>
                    Built on decades of research by Drs. John and Julie Gottman, this approach gives couples a shared
                    language and concrete skills.
                  </p>
                  <ul>
                    <li>
                      <b>The Four Horsemen</b>Criticism, contempt, defensiveness and stonewalling, and the antidote to
                      each one.
                    </li>
                    <li>
                      <b>The magic ratio</b>Stable couples show about five positive moments for every negative one
                      during conflict. We work on tipping your balance.
                    </li>
                    <li>
                      <b>The Sound Relationship House</b>A map of friendship, trust and commitment we use to see where
                      your foundation needs shoring up.
                    </li>
                  </ul>
                </article>
                <article className="dcc-method">
                  <h3>Emotionally Focused Therapy</h3>
                  <p className="dcc-tag">Attachment-based, feelings first</p>
                  <p>EFT sees most fights as two people trying, clumsily, to feel safe with each other.</p>
                  <ul>
                    <li>
                      <b>Finding your cycle</b>Often one partner pursues and the other pulls away. Once you can see the
                      pattern, you can fight it together.
                    </li>
                    <li>
                      <b>The feelings underneath</b>Anger is usually protecting something softer, like fear of being
                      left or of not being enough.
                    </li>
                    <li>
                      <b>New ways to reach</b>You practice asking for closeness in ways your partner can hear and
                      answer.
                    </li>
                  </ul>
                </article>
              </div>
              <div className="dcc-aside">
                <h3>What is evidence-based couples therapy?</h3>
                <p>
                  It means the methods have been tested in published research with real couples, and Gottman and EFT
                  are two of the most studied. I also bring in body-based tools for co-regulation, helping both of
                  your nervous systems settle so a hard talk can stay a talk. If you want to go deeper on why you
                  react the way you do, read more about{" "}
                  attachment therapy
                  .
                </p>
              </div>
            </section>

            <section className="dcc-sec dct-reveal" id="mediation">
              <span className="dcc-num">04</span>
              <h2>Mediation and Conflict Resolution</h2>
              <div className="dcc-split">
                <div className="dcc-col">
                  <p>
                    Some couples need help deciding something specific. My mediation training gives us a neutral,
                    structured way to work through it, so both of you leave with a decision you can live with.
                  </p>
                  <p>
                    This conflict resolution counseling also helps after a big fight. We slow down what happened, name
                    what each person needed, and practice a repair you can use the next time things heat up.
                  </p>
                </div>
                <div className="dcc-list">
                  <h3>Couples often bring</h3>
                  <ul>
                    <li>Co-parenting plans and schedules</li>
                    <li>Money, spending and saving</li>
                    <li>Moving, careers and whose turn it is</li>
                    <li>Family boundaries and holidays</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="dcc-sec dct-reveal" id="intimacy">
              <div className="dcc-intimacy">
                <span className="dcc-num">05</span>
                <h2>Intimacy and Sexual Connection</h2>
                <p>
                  Desire shifts over the life of a relationship, and most couples were never taught how to talk about
                  it. With advanced training in clinical sexology, I help partners bring up sex with less shame and
                  more curiosity. Here are some of the things we might explore together:
                </p>
                <ul className="dcc-intimacy-list">
                  <li>
                    <b>Your sexual diet</b>What each of you needs around mood, timing and purpose, and where those
                    needs line up or pull apart.
                  </li>
                  <li>
                    <b>What counts as sex</b>The stages of arousal and connection, and the different definitions of
                    sex each partner brings into the relationship.
                  </li>
                  <li>
                    <b>Spontaneous or scheduled</b>Why planning time for intimacy can feel unromantic at first, and how
                    it often takes the pressure off.
                  </li>
                  <li>
                    <b>Your body and your story</b>Making sense of your own sexual development and getting more
                    comfortable in your body.
                  </li>
                  <li>
                    <b>Intimacy as spiritual</b>Room for couples who experience closeness as something sacred or
                    meaningful beyond the physical.
                  </li>
                  <li>
                    <b>Midlife changes</b>Hormonal shifts for women through perimenopause and menopause, and for men,
                    changes in libido and sexual performance anxiety.
                  </li>
                </ul>
                <p>
                  For some couples this is one part of the work. If it’s the main reason you’re reaching out, learn
                  more about online sex therapy.
                </p>
              </div>
            </section>

            <section className="dcc-sec dct-reveal" id="who">
              <span className="dcc-num">06</span>
              <div className="dcc-who">
                <div className="dcc-who-photo">
                  <Image
                    src={embracePhoto}
                    alt="A couple sitting close together on a bed, one partner wrapping their arms around the other"
                    fill
                    sizes="(max-width: 980px) 380px, 320px"
                    placeholder="blur"
                  />
                </div>
                <div className="dcc-col">
                  <h2>Who I Work With</h2>
                  <p>
                    I work with adult couples across Washington, married or not, at any stage of commitment. Most of
                    the people I see are BIPOC, and many couples come to me because they’re navigating two cultures,
                    two families or two very different ideas of how conflict should sound.
                  </p>
                  <p>
                    LGBTQ+ couples are welcome here, and you won’t have to explain the basics. If finding a{" "}
                    BIPOC therapist{" "}
                    who gets how race, generation and gender show up at home matters to you, that’s a big part of my
                    practice.
                  </p>
                </div>
              </div>
            </section>

            <section className="dcc-sec dct-reveal" id="first-session">
              <span className="dcc-num">07</span>
              <h2>What Happens in the First Couples Session?</h2>
              <p>
                In the first couples session, we get to know each other and what brought you in, and you leave with a
                clearer picture of what we’ll work on. It happens over secure video, and there’s no pressure to have
                the perfect words.
              </p>
              <ol className="dcc-steps">
                <li>
                  <h3>Free consult</h3>
                  <p>A short call to talk through what’s going on and see if we’re a good fit.</p>
                </li>
                <li>
                  <h3>First session together</h3>
                  <p>Each of you shares your side, and I ask about your history as a couple.</p>
                </li>
                <li>
                  <h3>A little time apart</h3>
                  <p>Often I meet with each partner once on their own, so I understand both of you.</p>
                </li>
                <li>
                  <h3>A plan you shape</h3>
                  <p>We agree on goals and a rhythm for sessions that fits your schedules.</p>
                </li>
              </ol>
            </section>

            <section className="dcc-sec dct-reveal" id="marriage">
              <span className="dcc-num">08</span>
              <h2>Marriage Counseling in Bellingham and Online</h2>
              <p>
                If you’re looking for marriage counseling in Bellingham, I offer the same approach for married
                partners, whether you’ve been together two years or thirty. Sessions are online, so busy Whatcom
                County couples can skip the drive and the babysitter scramble. Couples elsewhere in the state meet
                with me the same way.
              </p>
            </section>

            <section className="dcc-sec dct-reveal" id="cost">
              <span className="dcc-num">09</span>
              <h2>Cost and Insurance for Couples Therapy</h2>
              <p>
                I’m in network with Kaiser and Premera. Couples sessions are covered differently from plan to plan, so
                we’ll check your benefits together during the free consult before you commit to anything. If you’re
                searching for a{" "}
                <a className="dcc-link" href={routes.faq}>
                  therapist that takes Kaiser insurance
                </a>
                , the FAQ has the full list of plans and fees.
              </p>
              <dl className="dct-facts">
                <div>
                  <dt>Insurance</dt>
                  <dd>Currently accepting Kaiser and Premera</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>Secure video sessions anywhere in Washington</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{site.hours}</dd>
                </div>
                <div>
                  <dt>First step</dt>
                  <dd>A free consult call</dd>
                </div>
              </dl>
            </section>

            <section className="dcc-sec dct-reveal" id="faq">
              <span className="dcc-num">10</span>
              <h2>Couples Therapy FAQ</h2>
              <div className="dcc-faq">
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>
                      <h3>{f.q}</h3>
                      <span className="dct-pm" aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="dct dcc-cta">
        <div className="dct-wrap">
          <div className="dcc-cta-card dct-reveal">
            <h2>Ready to feel like a team again?</h2>
            <p>
              Book a free consult. We’ll talk about what’s going on between you and figure out the next step
              together, no diagnosis required.
            </p>
            <div className="dct-actions">
              <a className="dct-btn dct-btn-primary" href={routes.contact}>
                Book a free consult
              </a>
              <a className="dct-btn dct-btn-ghost" href={routes.about}>
                Meet {clinician.firstName}
              </a>
            </div>
          </div>
        </div>
      </section>

      </main>
      <BrandFooter />
      <PageEffects ctaHref={routes.contact} />
    </div>
  );
}
