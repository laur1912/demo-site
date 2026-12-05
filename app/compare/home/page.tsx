import type { Metadata } from "next";
import Link from "next/link";
import { lmrFontVars } from "@/lib/lmr-fonts";
import beforeImg from "@/public/images/compare/empowered-home-before.jpg";
import CompareHome from "./CompareHome";
import { callouts } from "./callouts";
import s from "./compare-home.module.css";

export const metadata: Metadata = {
  title: { absolute: "Homepage before and after: Empowered Therapy | LMR 2027 website examples" },
  description:
    "The Empowered Therapy homepage today next to LMR's 2027 redesign, with numbered notes on what changed for AEO, design and accessibility.",
};

export default function CompareHomePage() {
  const aeo = callouts.filter((c) => c.tag === "AEO").length;
  return (
    <div className={`${s.page} ${lmrFontVars}`}>
      <header className={s.head}>
        <div className={s.wrap}>
          <p className={s.kicker}>Homepage before and after</p>
          <h1>Empowered Therapy, Chicago</h1>
          <p className={s.lede}>
            On the left is the homepage live today. On the right is the 2027 redesign, running live, so you can click,
            scroll and try it. Same brand, same facts, rebuilt so people and AI tools can find the answers.
          </p>
          <ul className={s.stats}>
            <li>
              <b>{callouts.length}</b> changes noted
            </li>
            <li>
              <b>{aeo}</b> for AEO
            </li>
            <li>
              <b>10</b> questions in FAQ schema (was 0)
            </li>
          </ul>
        </div>
      </header>
      <main className={s.wrap}>
        <CompareHome callouts={callouts} beforeImg={beforeImg} afterHref="/empowered" />
        <p className={s.foot}>
          Before: screenshot of empoweredtherapy.org taken December 5, 2026, with the admin toolbar removed. Phone numbers
          on the live site rotate for call tracking. <Link href="/">See all examples</Link>
        </p>
      </main>
    </div>
  );
}
