import { connection } from "next/server";
import { emdr } from "../_lib/drafts";
import { applyDraft, htmlResponse, LIVE_ORIGIN } from "../_lib/preview";

// Client-requested changes for the EMDR page, kept here so the shared drafts and preview code
// (used by the other pages in this folder) stay unchanged.

const HERO =
  "EMDR therapy at Willow & Stone Counseling offers a personalized approach to healing from trauma, PTSD, complex PTSD (C-PTSD), and anxiety for adults in the Dallas area or in Plano (just north of Dallas), and across Texas. As an EMDR-trained therapist, I work with people who appear composed on the outside but feel overwhelmed, exhausted, or on edge within. Together, we work to process painful experiences, restore emotional safety, and make room for meaningful change.";

const TITLE_NOTE =
  '"EMDR Therapy in [Location] for Trauma & PTSD" has better search intent than "EMDR Therapy for Trauma & PTSD in [Location]." This will capture folks in your area rather than just anyone interested in EMDR.';

const FAQ_NOTE =
  "It's important to include commonly asked questions specifically about EMDR to capture folks searching using AI. We highly recommend keeping these here to increase your chances of showing up for EMDR-related topics.";

// The same seven questions as the home page demo.
const GENERAL_FAQS = [
  {
    q: "Do you accept insurance for therapy?",
    a: "I do not accept insurance directly, but I can still help you use your benefits. I am an out-of-network provider at Willow & Stone Counseling. This means you pay for the session at the time of service. I can then give you a document called a superbill. You can send this superbill to your insurance company for possible reimbursement. Being out-of-network allows me to protect your privacy. It also lets me focus on your care without limits from insurance plans.",
  },
  {
    q: "Do you offer in-person and online therapy?",
    a: "Yes. I see clients in person at my Plano office and online anywhere in Texas. You choose the format that suits you.",
  },
  {
    q: "Do you see clients from Dallas in person?",
    a: "Yes. My Plano office is just north of Dallas, near the Dallas North Tollway and the President George Bush Turnpike, and I see clients from Dallas and across the Dallas-Fort Worth area.",
  },
  {
    q: "Is therapy for high achievers right for me?",
    a: "Willow & Stone Counseling may be a good fit if you look successful on the outside but feel exhausted, overwhelmed, or disconnected inside. I work with professionals, leaders, first-generation adults, and people with high-functioning anxiety, on burnout, perfectionism, and unresolved trauma.",
  },
  {
    q: "How much does a therapy session cost?",
    a: "Individual and EMDR sessions are $225 for 50 minutes. Couples sessions are $245 for 50 minutes. I keep a limited number of sliding-scale spots for clients facing financial hardship.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Willow & Stone Counseling requires at least 24 hours' notice to reschedule or cancel a therapy appointment. Appointments canceled with less than 24 hours' notice may be subject to a late cancellation fee. I understand that unexpected circumstances arise, so please contact me as soon as possible if you cannot attend your scheduled session.",
  },
  {
    q: "How do I schedule a free therapy consultation?",
    a: "You can schedule a complimentary 15-minute phone consultation with Willow & Stone Counseling by completing the contact form on my website. During this conversation, we will discuss your needs, treatment goals, and whether my approach feels like a good fit. There is no obligation to schedule a full therapy session until you feel ready.",
  },
];

const NOTE_CSS = `<style>
.client-note{display:flex;gap:14px;align-items:flex-start;max-width:660px;margin:16px 0;padding:14px 18px;background:#fff6d6;border:1.5px dashed #a87b00;border-left:6px solid #a87b00;color:#3d2e00;font:400 15px/1.5 Satoshi,Arial,sans-serif;text-align:left}
.client-note b{flex:none;background:#7a5900;color:#fff;font-size:12px;line-height:1;padding:7px 10px;border-radius:99px;font-weight:700}
@media (max-width:479px){.client-note{flex-direction:column;gap:8px}}
</style>`;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const note = (text: string) =>
  `<div class="client-note" role="note"><b>Note for Gergana</b><span>${esc(text)}</span></div>`;

/** One accordion row in the site's own markup, closed to start. `id` ties it to the site's open/close animation. */
function faqRow(f: { q: string; a: string }, id: string, i: number, total: number) {
  const space = '<div class="space-extra-large"></div>';
  return `<div data-w-id="${id}" class="accordion-item-wrapper">${i ? space : ""}<div class="accordion-heading"><div class="overflow-hidden"><h3 class="display-7">${esc(f.q)}</h3></div><div class="accordion-button"><div class="accordion-line"></div><div style="transform:rotateZ(90deg);transform-style:preserve-3d" class="accordion-line vertical"></div></div></div><div style="height:0px;opacity:0" class="accordion-body"><div class="inner-container _660px _100-tablet"><p class="mg-top-12px">${esc(f.a)}</p></div></div>${i < total - 1 ? space : ""}</div>`;
}

function revise(html: string) {
  const report: Record<string, number> = {};
  const swap = (key: string, re: RegExp, fn: (...m: string[]) => string) => {
    let n = 0;
    html = html.replace(re, (...m) => (n++, fn(...(m as string[]))));
    report[key] = n;
  };

  // Row ids of the EMDR FAQ, read before the new section goes in.
  const ids = [...html.matchAll(/data-w-id="([^"]+)"[^>]*class="accordion-item-wrapper"/g)].map((m) => m[1]);

  swap("noteCss", /<\/head>/i, (m) => `${NOTE_CSS}${m}`);
  swap("titleNote", /<h1\b[\s\S]*?<\/h1>\s*<\/div>/i, (m) => `${m}${note(TITLE_NOTE)}`);
  swap("faqTab", /(<h3 class="service-tab">)\s*FAQ(?:&#x27;|&#39;|'|’)s\s*(<\/h3>)/i, (_m, a, b) => `${a}EMDR FAQ&#x27;s${b}`);
  swap("faqNote", /<div data-w-tab="FAQS" class="w-tab-pane[^"]*"><div class="inner-container _790px center">/i, (m) => `${m}${note(FAQ_NOTE)}`);

  // General FAQ after Related Specialties, right before the "Your Next Chapter Begins Here" section.
  const ctaAt = html.indexOf("Your Next Chapter Begins Here");
  const at = ctaAt < 0 ? -1 : html.lastIndexOf("<section", ctaAt);
  report.generalFaq = 0;
  if (at >= 0 && ids.length) {
    const rows = GENERAL_FAQS.map((f, i) => faqRow(f, ids[i % ids.length], i, GENERAL_FAQS.length)).join('<div class="divider"></div>');
    html = `${html.slice(0, at)}<section class="section top-bottom-90px"><div class="w-layout-blockcontainer container-default w-container"><div class="inner-container _1600 center"><div class="text-center"><div class="overflow-hidden mg-bottom-12px"><h2 class="display-9">Frequently Asked Questions</h2></div><p style="margin-bottom:48px">Don't let questions stand in the way of getting the care you deserve.</p></div></div><div class="inner-container _1600 center v2"><div class="w-layout-grid grid-1-column gap-row-none">${rows}</div></div></div></section>${html.slice(at)}`;
    report.generalFaq = GENERAL_FAQS.length;
  }
  return { html, report };
}

export async function GET() {
  await connection();
  let live: string;
  try {
    const res = await fetch(LIVE_ORIGIN + emdr.livePath, {
      cache: "no-store",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; LMR-preview/1.0)" },
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    live = await res.text();
  } catch (e) {
    return htmlResponse(
      `<!doctype html><meta name="robots" content="noindex"><title>Preview unavailable</title><p style="font-family:system-ui;padding:40px">This preview could not load right now (${esc(String(e))}). Please refresh in a minute.</p>`,
      502,
    );
  }
  const draft = {
    ...emdr,
    heroDescription: HERO,
    overviewHtml: emdr.overviewHtml.replace("Some people seek EMDR counseling after", "Some people seek EMDR therapy after"),
  };
  const first = applyDraft(live, draft);
  const { html, report } = revise(first.html);
  const res = htmlResponse(html);
  res.headers.set(
    "X-Preview-Swaps",
    Object.entries({ ...first.report, ...report }).map(([k, v]) => `${k}=${v}`).join(";"),
  );
  return res;
}
