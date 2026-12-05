import type { Metadata } from "next";
import Image from "next/image";
import couplesPhoto from "@/public/images/couples/couples.jpg";
import { practice as p } from "../brand";
import { EmbedFlag } from "../EmbedFlag";
import s from "./before.module.css";

// Version 1, "before": the kind of couples page a lot of practices still have.
// Template layout, keyword-stuffed headings, generic copy, insurance buried,
// no schema, no answers under headings. Deliberately dated on purpose.

export const metadata: Metadata = {
  title: { absolute: "Couples Counseling | Two Larks Counseling Group | Columbus Ohio Therapist" },
  description: "Two Larks Counseling Group offers couples counseling and marriage counseling services in Columbus Ohio. Call today!",
  robots: { index: false, follow: false },
};

const nav = ["Home", "About Us", "Our Team", "Services", "Specialties", "Groups & Workshops", "Blog", "Contact"];

export default function Before() {
  return (
    <div className={s.page}>
      <EmbedFlag />
      <div className={s.util}>
        <div className={s.wrap}>
          <span>📞 Call Us: {p.phone}</span>
          <span className={s.utilLinks}>
            <a href="#">Client Portal</a> | <a href="#">Fees/Insurance</a> | <a href="#">Careers</a> | <a href="#">Cart (0)</a>
          </span>
        </div>
      </div>
      <header className={s.header}>
        <div className={`${s.wrap} ${s.headRow}`}>
          <a href="#" className={s.logo}>
            <span className={s.logoIcon} aria-hidden="true">♥</span>
            <span>
              <b>Two Larks</b>
              <small>Counseling Group, LLC</small>
            </span>
          </a>
          <nav aria-label="Main" className={s.nav}>
            {nav.map((n) => (
              <a key={n} href="#" className={n === "Services" ? s.navOn : undefined}>
                {n}
                {["About Us", "Services", "Specialties"].includes(n) ? " ▾" : ""}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className={s.banner}>
          <div className={s.wrap}>
            <h1>Couples Therapy</h1>
            <h2>Couples Counseling and Marriage Counseling in Columbus Ohio, Dublin, Westerville, Upper Arlington, Hilliard, Worthington and all of Central Ohio</h2>
            <a href="#" className={s.btn}>SCHEDULE AN APPOINTMENT TODAY!</a>
          </div>
        </section>

        <div className={`${s.wrap} ${s.body}`}>
          <p className={s.crumbs}>
            <a href="#">Home</a> » <a href="#">Services</a> » Couples Therapy
          </p>

          <p>
            <b>Every relationship goes through ups and downs.</b> At Two Larks Counseling Group our couples counselors in Columbus Ohio are here to help you and your partner.
          </p>
          <p>
            Relationships take work. Our caring and compassionate therapists provide a safe space for couples to grow. Couples counseling Columbus Ohio can help you get back on track!
          </p>

          <div className={s.two}>
            <div>
              <h3 className={s.h}>Common Challenges</h3>
              <ul className={s.list}>
                <li><b>Communication</b> issues</li>
                <li><b>Trust</b> issues</li>
                <li><b>Infidelity</b></li>
                <li><b>Intimacy</b></li>
                <li><b>Parenting</b> disagreements</li>
                <li><b>Finances</b></li>
                <li><b>Life Transitions</b></li>
              </ul>
            </div>
            <div className={s.photo}>
              <Image src={couplesPhoto} alt="couples counseling columbus ohio" sizes="(max-width: 760px) 100vw, 400px" />
            </div>
          </div>

          <div className={s.ctaBox}>
            <p>Ready to get started? Call us today at <b>{p.phone}</b> or click below!</p>
            <a href="#" className={s.btn}>CONTACT US</a>
          </div>

          <h3 className={s.h}>How Couples Counseling Can Help</h3>
          <ul className={s.list}>
            <li>Improve communication</li>
            <li>Resolve conflict</li>
            <li>Rebuild trust</li>
            <li>Strengthen your bond</li>
          </ul>

          <h3 className={s.h}>Our Approach</h3>
          <h4>Gottman Method</h4>
          <p>The Gottman Method is a research based approach to couples therapy.</p>
          <h4>Emotionally Focused Therapy (EFT)</h4>
          <p>EFT is an evidence based approach that focuses on emotions and attachment.</p>
          <h4>Discernment Counseling</h4>
          <p>For couples who are unsure about the future of their relationship.</p>

          <h3 className={s.h}>Get Started In 3 Easy Steps</h3>
          <ol className={s.steps}>
            <li><span>1</span>Call or Email Us</li>
            <li><span>2</span>Schedule Your Appointment</li>
            <li><span>3</span>Begin Your Journey!</li>
          </ol>

          <h3 className={s.h}>FAQ&apos;s</h3>
          <details className={s.faq}><summary>Do you take insurance?</summary><p>We accept most major insurance. Please call our office for details.</p></details>
          <details className={s.faq}><summary>How long are sessions?</summary><p>Sessions are typically 50-60 minutes.</p></details>
          <details className={s.faq}><summary>Do you offer telehealth?</summary><p>Yes!</p></details>

          <h3 className={s.h}>Learn More</h3>
          <div className={s.blogs}>
            {["5 Tips For A Healthier Relationship", "Is It Time For Couples Counseling?", "Communication 101"].map((t) => (
              <a key={t} href="#" className={s.blog}>
                <span className={s.thumb} aria-hidden="true" />
                <b>{t}</b>
                <small>Read More »</small>
              </a>
            ))}
          </div>
          <p className={s.center}><a href="#" className={s.btnGrey}>Load More</a></p>
        </div>
      </main>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footCols}`}>
          <div>
            <h4>Contact Us</h4>
            <p>{p.street}<br />{p.city}, {p.region} {p.postal}<br />Phone: {p.phone}<br />Fax: (614) 555-0199</p>
          </div>
          <div>
            <h4>Services</h4>
            <p>Individual Counseling<br />Couples Counseling<br />Family Counseling<br />Teen Counseling</p>
          </div>
          <div>
            <h4>Helpful Links</h4>
            <p>Client Portal<br />Careers<br />Privacy Policy<br />Sitemap</p>
          </div>
        </div>
        <p className={s.copy}>Copyright © 2019 Two Larks Counseling Group, LLC. All Rights Reserved. | Sample page made by LMR. Two Larks is not a real practice.</p>
      </footer>
    </div>
  );
}
