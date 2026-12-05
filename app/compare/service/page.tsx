import type { Metadata } from "next";
import { routes } from "./brand";
import { scorecard, versions } from "./data";
import { Viewer } from "./Viewer";
import { Merge } from "./Merge";
import { AeoExplorer } from "./AeoExplorer";
import { PickVersion } from "./PickVersion";
import h from "./hub.module.css";

export const metadata: Metadata = {
  title: { absolute: "Service page three ways: before, new look, new look + AEO | LMR" },
  description: "One couples therapy page for a sample insurance-friendly practice, shown as a dated original, a rebrand, and a rebrand built for AEO.",
  robots: { index: false, follow: false },
};

export default function CompareService() {
  return (
    <main className={h.hub}>
      <header className={h.top}>
        <div className={h.wrap}>
          <p className={h.kicker}>Compare · Service page</p>
          <h1 className={h.h1}>
            One couples page, <span className={h.mark}>three ways</span>
          </h1>
          <p className={h.sub}>
            Two Larks is a made-up Columbus group practice that takes 24 insurance plans. Here is its couples therapy page as it looked before, with a new brand only, and with the new brand plus everything that helps Google and AI tools quote it.
          </p>

          <ol className={h.vcards}>
            {versions.map((v) => (
              <li key={v.key}>
                <PickVersion v={v.key} className={h.vcard} data-v={v.key}>
                  <span className={h.vNum}>{v.n}</span>
                  <b>{v.label}</b>
                  <span>{v.line}</span>
                </PickVersion>
              </li>
            ))}
          </ol>

          <div className={h.scoreWrap}>
            <table className={h.score}>
              <caption className={h.srOnly}>What each version has</caption>
              <thead>
                <tr>
                  <th scope="col"><span className={h.srOnly}>Measure</span></th>
                  {versions.map((v) => <th key={v.key} scope="col">{v.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {scorecard.map(([k, a, b, c]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td className={h.win}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </header>

      <div className={h.wrap}>
        <Viewer />
      </div>

      <section className={h.dark} aria-labelledby="merge-h">
        <div className={h.wrap}>
          <Merge />
        </div>
      </section>

      <section className={h.light} aria-labelledby="aeo-h">
        <div className={h.wrap}>
          <p className={h.kicker}>Version 03, up close</p>
          <h2 id="aeo-h" className={h.h2}>
            What <span className={h.mark}>AEO</span> adds
          </h2>
          <p className={h.sub}>
            Same brand as version 02. Pick an item to see the old wording next to the new, then jump to it on the live page with labels switched on.
          </p>
          <AeoExplorer />
        </div>
      </section>

      <footer className={h.foot}>
        <div className={h.wrap}>
          <p>
            Pages: <a href={routes.before}>Before</a> · <a href={routes.newLook}>New look</a> · <a href={routes.aeo}>New look + AEO</a>. Two Larks Counseling, its therapists, address and phone number are made up for this sample.
          </p>
        </div>
      </footer>
    </main>
  );
}
