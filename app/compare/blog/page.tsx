import type { Metadata } from "next";
import Link from "next/link";
import { lmrFontVars } from "@/lib/lmr-fonts";
import { SiteFooter, SiteHeader } from "@/app/blog/components/Chrome";
import { ArticleView } from "@/app/blog/components/ArticleView";
import { articleJsonLd } from "@/app/blog/components/schema";
import { sbSans, sbSerif } from "@/app/blog/fonts";
import { getPost } from "@/app/blog/posts";
import { BeforePost } from "./BeforePost";
import { CompareClient } from "./CompareClient";
import { proof } from "./proof";
import "@/app/blog/blog.css";
import "./compare.css";

export const metadata: Metadata = {
  title: { absolute: "Blog post: before and after | LMR 2027 website examples" },
  description: "A typical older therapy blog post next to the same topic in LMR's guide format with AEO extras, with numbered notes on what changed.",
  robots: { index: false, follow: false },
};

const SLUG = "postpartum-mental-health-care-gap";

export default function CompareBlogPage() {
  const post = getPost(SLUG)!;
  const schemaJson = JSON.stringify(articleJsonLd(post), null, 2);

  return (
    <div className={`cb ${lmrFontVars}`}>
      <header className="cb-head">
        <div className="cb-wrap">
          <p className="cb-kicker">Compare · Blog</p>
          <h1>A blog post, before and after</h1>
          <p className="cb-lede">
            One practice, one topic, two versions. Before is the kind of post most therapy sites still have. After is the same
            subject in our guide format with the AEO extras. Each number on the post matches a note, and tapping either one jumps to the other.
          </p>
          <p className="cb-links">
            <Link href={`/blog/${SLUG}`}>Open the live after post</Link>
            <Link href="/blog">See the whole blog</Link>
            <a href="#proof">Ranking proof</a>
          </p>
        </div>
      </header>

      <div className="cb-wrap">
        <CompareClient
          schemaJson={schemaJson}
          before={<BeforePost />}
          after={
            <div className={`sb sb-embed ${sbSerif.variable} ${sbSans.variable}`}>
              <SiteHeader />
              <ArticleView post={post} embed />
              <SiteFooter />
            </div>
          }
        />

        <section className="cb-proof" id="proof" aria-labelledby="proof-h">
          <h2 id="proof-h">Ranking proof</h2>
          {proof.length === 0 ? (
            <div className="cb-proof-empty">
              <p>
                <b>Waiting on Search Console numbers.</b> This slot shows how LMR&apos;s own posts moved after we upgraded them to this
                format in 2026: average Google position and clicks for the three months before and after each upgrade. Nothing goes
                here until the real numbers are pulled.
              </p>
              <div className="cb-tbl-wrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Post</th>
                      <th scope="col">Upgraded</th>
                      <th scope="col" className="num">Avg. position before</th>
                      <th scope="col" className="num">Avg. position after</th>
                      <th scope="col" className="num">Clicks before</th>
                      <th scope="col" className="num">Clicks after</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2].map((i) => (
                      <tr key={i} aria-hidden="true">
                        <td>
                          <span className="cb-skel" />
                        </td>
                        <td>
                          <span className="cb-skel cb-skel-sm" />
                        </td>
                        <td className="num">
                          <span className="cb-skel cb-skel-sm" />
                        </td>
                        <td className="num">
                          <span className="cb-skel cb-skel-sm" />
                        </td>
                        <td className="num">
                          <span className="cb-skel cb-skel-sm" />
                        </td>
                        <td className="num">
                          <span className="cb-skel cb-skel-sm" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="cb-tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Post</th>
                    <th scope="col">Upgraded</th>
                    <th scope="col" className="num">Avg. position before</th>
                    <th scope="col" className="num">Avg. position after</th>
                    <th scope="col" className="num">Clicks before</th>
                    <th scope="col" className="num">Clicks after</th>
                  </tr>
                </thead>
                <tbody>
                  {proof.map((r) => (
                    <tr key={r.url}>
                      <td>
                        <a href={r.url} target="_blank" rel="noopener">
                          {r.post}
                        </a>
                      </td>
                      <td>{r.upgraded}</td>
                      <td className="num">{r.positionBefore.toFixed(1)}</td>
                      <td className="num">{r.positionAfter.toFixed(1)}</td>
                      <td className="num">{r.clicksBefore.toLocaleString("en-US")}</td>
                      <td className="num">{r.clicksAfter.toLocaleString("en-US")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="cb-small">Source once filled: Google Search Console for marketinglmr.com.</p>
        </section>
      </div>
    </div>
  );
}
