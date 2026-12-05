import type { Metadata } from "next";
import Image from "next/image";
import couplesPhoto from "@/public/images/couples/couples.jpg";
import { insurance, practice as p } from "../brand";
import { LarkFooter, LarkHeader } from "../BrandChrome";
import { Larkspur } from "../Art";
import { EmbedFlag } from "../EmbedFlag";
import { larkDisplay, larkText } from "../fonts";
import s from "../lark.module.css";

// Version 2, "new look": the Two Larks rebrand with the same thin content as
// version 1. Modern layout and type, insurance strip, short FAQ, but no answers
// under headings, no schema and nothing merged in.

export const metadata: Metadata = {
  title: { absolute: "Couples Therapy | Two Larks Counseling" },
  description: "Couples therapy that makes room for both of you. In network with 24 insurance plans.",
  robots: { index: false, follow: false },
};

const achieve = [
  ["Talk without the blowups", "Learn to slow a hard conversation down before it turns."],
  ["Rebuild trust", "Find a way forward after an affair or a broken promise."],
  ["Feel close again", "Make room for affection, sex and fun that got squeezed out."],
  ["Parent as a team", "Get on the same page about kids, stepkids and schedules."],
  ["Handle big changes", "Move, new baby, new job, empty nest."],
  ["Decide what's next", "Get clear together when one of you is unsure."],
] as const;

const promise = [
  ["Matched in 48 hours", "We pair you with a couples therapist who fits your needs and schedule."],
  ["Insurance first", "We check your benefits before you book, so the copay isn't a surprise."],
  ["Evenings and Saturdays", "Appointments that work around two calendars."],
  ["Office or video", "Meet on North High Street or log in from home."],
] as const;

const shortFaq = [
  ["Do we both have to be ready?", "No. One partner can start and the other can join later."],
  ["Is it only for married couples?", "No. We see dating, engaged, married and separated couples."],
  ["Do you take insurance?", "Yes, we're in network with 24 plans."],
  ["How long does it take?", "It depends on the couple. Your therapist will talk through a plan with you."],
] as const;

export default function NewLook() {
  return (
    <div id="top" className={`${s.page} ${larkDisplay.variable} ${larkText.variable}`}>
      <EmbedFlag />
      <LarkHeader />
      <main>
        <section className={s.hero}>
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div>
              <p className={s.eyebrow}>Couples & marriage therapy · Columbus</p>
              <h1 className={s.display}>
                Couples therapy that makes room for <em>both of you</em>
              </h1>
              <p className={s.lede}>
                Whether you&apos;re stuck in the same fight or slowly drifting, a Two Larks therapist helps you find your way back to each other.
              </p>
              <div className={s.ctaRow}>
                <a href="#book" className={s.btn}>Book a session</a>
                <a href={p.phoneHref} className={s.btnGhost}>Call {p.phone}</a>
              </div>
            </div>
            <div className={s.arch}>
              <Image src={couplesPhoto} alt="Two partners reaching for each other's hands in tall grass" priority sizes="(max-width: 860px) 90vw, 440px" />
              <Larkspur className={s.archArt} />
              <span className={s.badge}>
                <b>{insurance.length}</b> insurance plans accepted
              </span>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <h2 className={s.h2}>What you can work on <em>together</em></h2>
            <div className={s.cards}>
              {achieve.map(([t, d]) => (
                <div key={t} className={s.card}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.plum}`}>
          <div className={s.wrap}>
            <h2 className={s.h2}>The Two Larks <em>promise</em></h2>
            <div className={s.promise}>
              {promise.map(([t, d], i) => (
                <div key={t}>
                  <span className={s.num}>0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <h2 className={s.h2}>We take <em>{insurance.length}</em> insurance plans</h2>
            <div className={s.marquee} aria-label="Some of the plans we accept">
              <div className={s.marqueeTrack}>
                {[...insurance.slice(0, 10), ...insurance.slice(0, 10)].map((i, n) => (
                  <span key={n} className={s.pill} aria-hidden={n >= 10 ? true : undefined}>{i.name}</span>
                ))}
              </div>
            </div>
            <p><a href="#top" className={s.textLink}>See all plans</a></p>
          </div>
        </section>

        <section className={`${s.section} ${s.sand}`}>
          <div className={`${s.wrap} ${s.narrow}`}>
            <h2 className={s.h2}>Questions couples ask</h2>
            {shortFaq.map(([q, a]) => (
              <details key={q} className={s.faq}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="book" className={s.ctaBand}>
          <div className={s.wrap}>
            <h2 className={s.display}>Ready when <em>you both</em> are</h2>
            <a href="#top" className={s.btnLight}>Book a session</a>
          </div>
        </section>
      </main>
      <LarkFooter />
    </div>
  );
}
