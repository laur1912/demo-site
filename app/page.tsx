import type { Metadata } from "next";
import Link from "next/link";
import { examples, gallery } from "@/lib/gallery";
import { lmrFontVars } from "@/lib/lmr-fonts";
import { AeoExplorer } from "@/components/gallery/AeoExplorer";
import styles from "@/components/gallery/lmr.module.css";

export const metadata: Metadata = {
  title: { absolute: gallery.name },
  description: gallery.blurb,
};

const OPTIONS = [
  {
    name: "New look",
    body: "Every page rebuilt with a modern layout and the same copy. It helps the people who already find you book a consult.",
  },
  {
    name: "New look + AEO",
    body: "We research every page first and decide to keep, rewrite, merge or delete it. The pages that stay are rewritten so Google and AI tools can quote them.",
  },
  {
    name: "New look + AEO + blog",
    tag: "We recommend",
    body: "Everything in the middle option, the new design on every blog post, and your top posts rewritten in our guide format. Posts are where most search visits land.",
  },
];

const STEPS = [
  { name: "AEO audit", body: "We review every page you have today and send a page plan with your final price." },
  { name: "Design", body: "You approve a home page design and the inner page designs before we build." },
  { name: "Build", body: "Pages are rebuilt on a private preview link so you can review each one." },
  { name: "Launch", body: "We go live and point any merged or removed pages to their new home." },
];

export default function GalleryHome() {
  return (
    <div className={`${styles.page} ${lmrFontVars}`}>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>From LMR</p>
            <h1>See what a 2027 website could do for your practice</h1>
            <p className={styles.lede}>
              People looking for a therapist now ask ChatGPT and Google&apos;s AI answers who to call, often before
              they click a single link. These sample pages show how we rebuild a site for that, with a modern design
              that makes booking easy and AEO copy that gives those tools clear answers to quote.
            </p>
            <div className={styles.actions}>
              <a href="#examples" className={styles.btn}>
                Browse the examples
              </a>
              <a href="#aeo" className={styles.btnLine}>
                How AEO changes a page
              </a>
            </div>
          </div>
          <figure className={styles.answer} aria-label="Illustration of an AI answer quoting a practice website">
            <div className={styles.ask}>Where can I get EMDR therapy in Plano?</div>
            <div className={styles.reply}>
              <span className={styles.replyLabel}>AI answer</span>
              <p>
                <b>Cairnline Therapy</b> offers EMDR in Plano and Dallas. Their EMDR page explains how the therapy
                works and what to expect when you start.
              </p>
              <span className={styles.source}>Source: cairnline / emdr-therapy</span>
            </div>
            <figcaption>Illustration using one of the sample practices below.</figcaption>
          </figure>
        </div>
      </header>

      <section className={styles.band} id="examples">
        <div className={styles.wrap}>
          <h2>The examples</h2>
          <p className={styles.sub}>
            Each one uses a different practice&apos;s brand, so you can see the range. Open any page and use it like a
            visitor would.
          </p>
          <ul className={styles.grid}>
            {examples.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className={styles.card}>
                  <span className={styles.swatch} aria-hidden="true">
                    {(e.swatch ?? ["#061826", "#BFE6D2", "#904C77"]).map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                  {e.kind ? <span className={styles.kind}>{e.kind}</span> : null}
                  <b>{e.title}</b>
                  <span className={styles.brand}>{e.brand}</span>
                  {e.note ? <span className={styles.note}>{e.note}</span> : null}
                  <span className={styles.open}>Open example</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.band} ${styles.soft}`} id="aeo">
        <div className={styles.wrap}>
          <h2>What AEO adds to a page</h2>
          <p className={styles.sub}>
            AEO (answer engine optimization) means writing each page so search engines and AI tools can pull a clear
            answer from it and name your practice. Tap each change to see where it sits on a page.
          </p>
          <AeoExplorer />
        </div>
      </section>

      <section className={styles.band} id="options">
        <div className={styles.wrap}>
          <h2>Three ways to update your site</h2>
          <p className={styles.sub}>Your proposal prices all three for your site, based on how many pages you have.</p>
          <ul className={styles.options}>
            {OPTIONS.map((o) => (
              <li key={o.name} className={o.tag ? styles.rec : undefined}>
                {o.tag ? <span className={styles.tag}>{o.tag}</span> : null}
                <h3>{o.name}</h3>
                <p>{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.band} ${styles.soft}`} id="process">
        <div className={styles.wrap}>
          <h2>How a project runs</h2>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.name}>
                <span className={styles.num}>{i + 1}</span>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.wrap}>
          <h2>Ready to talk about your site?</h2>
          <p>Reply to your proposal email or reach out to your LMR account manager. We start with an audit of the pages you have today.</p>
          <a href="https://marketinglmr.com/" className={styles.btnMint}>
            Visit marketinglmr.com
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <span>&copy; 2026 LMR</span>
          <span>Example pages use sample practice details for illustration.</span>
        </div>
      </footer>
    </div>
  );
}
