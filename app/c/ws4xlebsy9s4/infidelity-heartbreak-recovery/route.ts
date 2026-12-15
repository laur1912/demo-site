import { connection } from "next/server";
import { infidelity, infidelityEyebrow } from "../_lib/drafts";
import { applyDraft, htmlResponse, LIVE_ORIGIN } from "../_lib/preview";

// Page-specific fixes for the Infidelity page, kept here so the shared preview code stays unchanged.
// They run on the live HTML before applyDraft, so the shared swap then fills in every field.

const FAQ_HEADING = "Infidelity Counseling FAQ";
const OFFICE_HEADING = "Infidelity Counseling Near Dallas: My Plano Office";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** End index (just past the matching </div>) of the div whose opening tag starts at `start`. */
function divEnd(html: string, start: number) {
  const re = /<div\b|<\/div>/gi;
  re.lastIndex = html.indexOf(">", start) + 1;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    depth += m[0].toLowerCase() === "</div>" ? -1 : 1;
    if (depth === 0) return m.index + m[0].length;
  }
  return -1;
}

function prepare(live: string, faqCount: number) {
  let html = live;
  const report: Record<string, number> = {};

  // 1. Repeated template heading becomes styled text (Site-Wide Fixes).
  let n = 0;
  html = html.replace(/<h2(\b[^>]*)>(\s*Tailored Therapy For You\s*)<\/h2>/i, (_m, attrs, text) => (n++, `<div${attrs}>${text}</div>`));
  report.tailoredText = n;

  // 2. Eyebrow above the H1, using the site's existing text classes.
  n = 0;
  const h1At = html.search(/<h1\b/i);
  if (h1At >= 0) {
    const wrapAt = html.lastIndexOf("<div", h1At);
    const at = wrapAt >= 0 && h1At - wrapAt < 200 ? wrapAt : h1At;
    html = `${html.slice(0, at)}<div class="mg-bottom-small text-neutral-700">${esc(infidelityEyebrow)}</div>${html.slice(at)}`;
    n = 1;
  }
  report.eyebrow = n;

  // 3. Office heading in the Rates tab gets its new wording.
  n = 0;
  html = html.replace(/(<h2\b[^>]*>)\s*My Office Location[\s\S]*?(<\/h2>)/i, (_m, a, b) => (n++, `${a}${esc(OFFICE_HEADING)}${b}`));
  report.officeHeading = n;

  // 4. FAQ: own H2, and extra accordion items (copies of the last one) so every FAQ has a slot.
  const itemRe = /<div\b[^>]*class="[^"]*\baccordion-item-wrapper\b[^"]*"[^>]*>/gi;
  const starts: number[] = [];
  let m: RegExpExecArray | null;
  while ((m = itemRe.exec(html))) starts.push(m.index);
  report.faqSlotsLive = starts.length;
  if (starts.length) {
    const last = starts[starts.length - 1];
    const end = divEnd(html, last);
    if (end > 0 && faqCount > starts.length) {
      const item = html.slice(last, end);
      const extra = Array.from({ length: faqCount - starts.length }, () => `<div class="divider"></div>${item}`).join("");
      html = html.slice(0, end) + extra + html.slice(end);
    }
    report.faqSlots = Math.max(starts.length, faqCount);
    const gridAt = html.lastIndexOf("<div", starts[0] - 1);
    if (gridAt >= 0) {
      html = `${html.slice(0, gridAt)}<h2 class="display-7">${esc(FAQ_HEADING)}</h2>${html.slice(gridAt)}`;
      report.faqHeading = 1;
    }
  }
  return { html, report };
}

// ---- Layout pass (round 2): visual sections, cards, highlighted lists, pull quotes, images, clickable TOC.
// Runs after applyDraft. Changes markup and styling only; every word of the approved copy stays as is.

type Img = { src: string; alt: string; position?: string };
type LayoutConfig = {
  images: Record<string, Img>; // H2 text -> image placed after the section's first paragraph
  pullQuotes: string[]; // exact paragraph inner HTML to show as a pull quote
  extraAnchors: string[]; // H2 texts outside the Overview (Rates, FAQ) that the TOC links to
};

const LAYOUT_CSS = `<style id="lmr-layout">
.lmr-intro{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:24px;align-items:stretch;margin:0 0 32px}
.w-richtext .lmr-intro blockquote{margin:0;padding:36px 40px;font-size:21px;line-height:1.5;text-align:left;border-radius:20px;display:flex;align-items:center}
.w-richtext .lmr-intro blockquote,.w-richtext .lmr-intro blockquote strong{color:#fff}
.lmr-toc{background:#f7f2ef;border:1px solid #ede2da;border-radius:20px;padding:28px 32px}
.w-richtext .lmr-toc p{margin:0 0 10px}
.w-richtext .lmr-toc ol{margin:0;padding-left:1.3em}
.w-richtext .lmr-toc li{margin:6px 0;font-size:16px;line-height:1.4}
.w-richtext .lmr-toc a{color:#5b6d5e;text-decoration:underline;text-underline-offset:3px}
.w-richtext .lmr-toc a:hover,.w-richtext .lmr-toc a:focus-visible{color:#181717}
.lmr-band{border-radius:20px;padding:44px 48px;margin:0 0 24px}
.lmr-band--a{background:#f7f2ef}
.lmr-band--b{background:#fff;border:1px solid #ede2da}
.w-richtext .lmr-band>h2:first-child{margin-top:0}
.w-richtext .lmr-band>:last-child{margin-bottom:0}
.lmr-figure{margin:28px 0;border-radius:16px;overflow:hidden;background:#ede2da}
.lmr-figure img{display:block;width:100%;height:360px;object-fit:cover;object-position:center}
.lmr-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin:24px 0 0}
.lmr-cards--4{grid-template-columns:repeat(2,minmax(0,1fr))}
.lmr-card{background:#fff;border:1px solid #ede2da;border-top:4px solid #5b6d5e;border-radius:16px;padding:24px 24px 20px}
.lmr-band--b .lmr-card{background:#f7f2ef}
.w-richtext .lmr-card h3{margin-top:0}
.w-richtext .lmr-card p:last-child{margin-bottom:0}
.w-richtext ul.lmr-hl{list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0 24px}
.w-richtext ul.lmr-hl li{background:#fff;border-left:4px solid #5b6d5e;border-radius:12px;padding:16px 18px;margin:0}
.lmr-band--b ul.lmr-hl li{background:#f7f2ef}
.w-richtext ul.lmr-hl li>strong:first-child{display:block;margin-bottom:4px}
.w-richtext blockquote.lmr-pull{background:none;color:#5b6d5e;font-style:italic;text-align:left;font-size:23px;line-height:1.45;padding:8px 0 8px 24px;border-left:4px solid #5b6d5e;border-radius:0;margin:32px 0}
.w-richtext blockquote.lmr-pull em{font-style:italic}
.w-richtext .lmr-band h2{font-size:34px;line-height:1.2}
.w-richtext .lmr-band h3{font-size:22px;line-height:1.3}
.w-richtext .lmr-band p,.w-richtext .lmr-band li{font-size:18px;line-height:1.65}
.w-richtext .lmr-card p,.w-richtext ul.lmr-hl li{font-size:17px;line-height:1.6}
@media (max-width:991px){.lmr-intro{grid-template-columns:1fr}}
@media (max-width:767px){.lmr-band{padding:28px 20px;border-radius:16px}.w-richtext ul.lmr-hl{grid-template-columns:1fr}.lmr-cards,.lmr-cards--4{grid-template-columns:1fr}.lmr-figure img{height:230px}.w-richtext .lmr-intro blockquote{padding:28px 24px;font-size:20px}.lmr-toc{padding:22px 22px}.w-richtext blockquote.lmr-pull{font-size:20px}.w-richtext .lmr-band h2{font-size:28px}.w-richtext .lmr-band p,.w-richtext .lmr-band li{font-size:17px}}
</style>`;

// Clickable TOC: switch to the target's tab first (Rates, FAQ), then scroll.
const TOC_SCRIPT = `<script>
(function(){
  function go(h,push){
    var pane=h.closest('.w-tab-pane');
    if(pane&&!pane.classList.contains('w--tab-active')){
      var tab=document.querySelector('.w-tab-link[data-w-tab="'+pane.getAttribute('data-w-tab')+'"]');
      if(tab)tab.click();
    }
    var tries=0;
    (function wait(){
      var ready=!pane||(pane.classList.contains('w--tab-active')&&getComputedStyle(pane).opacity==='1');
      if(ready||tries++>40){h.style.scrollMarginTop='100px';h.scrollIntoView({behavior:'smooth',block:'start'});if(push)history.replaceState(null,'','#'+h.id);[700,1400].forEach(function(t){setTimeout(function(){if(Math.abs(h.getBoundingClientRect().top-100)>24)h.scrollIntoView({block:'start'});},t);});}
      else setTimeout(wait,50);
    })();
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.lmr-toc a[href^="#"]');
    if(!a)return;
    var h=document.getElementById(a.getAttribute('href').slice(1));
    if(!h)return;
    e.preventDefault();go(h,true);
  });
  window.addEventListener('load',function(){
    var id=location.hash.slice(1);var h=id&&document.getElementById(id);
    if(h&&h.closest('.lmr-band,.w-tab-pane'))go(h,false);
  });
})();
</script>`;

const slug = (t: string) =>
  t.toLowerCase().replace(/&amp;/g, "and").replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const textOf = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();

/** Start and end (just past </div>) of the first div with class w-richtext, and its inner range. */
function richTextRange(html: string) {
  const m = /<div\b[^>]*class="[^"]*\bw-richtext\b[^"]*"[^>]*>/i.exec(html);
  if (!m) return null;
  const innerStart = m.index + m[0].length;
  const end = divEnd(html, m.index);
  if (end < 0) return null;
  return { innerStart, innerEnd: end - "</div>".length };
}

function cardify(section: string) {
  const first = section.search(/<h3\b/i);
  if (first < 0) return { html: section, n: 0 };
  const head = section.slice(0, first);
  const subs = section.slice(first).split(/(?=<h3\b)/i);
  const oneP = /^<h3\b[^>]*>[\s\S]*?<\/h3>\s*<p>[\s\S]*?<\/p>\s*$/i;
  if (subs.length < 2 || !subs.every((s) => oneP.test(s.trim()))) return { html: section, n: 0 };
  return {
    html: `${head}<div class="lmr-cards lmr-cards--${subs.length}">${subs.map((s) => `<div class="lmr-card">${s.trim()}</div>`).join("")}</div>`,
    n: subs.length,
  };
}

function layout(html: string, cfg: LayoutConfig) {
  const report: Record<string, number> = {};
  const r = richTextRange(html);
  if (!r) return { html, report };
  let inner = html.slice(r.innerStart, r.innerEnd);

  // Pull quotes: an exact paragraph becomes a quote; any quote after the first (the answer box) is styled as one.
  let pq = 0;
  for (const p of cfg.pullQuotes) {
    const from = `<p>${p}</p>`;
    if (inner.includes(from)) {
      inner = inner.replace(from, `<blockquote>${p}</blockquote>`);
    }
  }
  let bq = 0;
  inner = inner.replace(/<blockquote>/gi, (m) => (bq++ === 0 ? m : (pq++, `<blockquote class="lmr-pull">`)));
  report.pullQuotes = pq;

  // Highlighted lists: unordered lists whose items start with a bold label.
  let hl = 0;
  inner = inner.replace(/<ul>(\s*<li><strong>)/gi, (_m, rest) => (hl++, `<ul class="lmr-hl">${rest}`));
  report.highlightLists = hl;

  // Split into the intro (answer box + TOC) and one band per H2.
  const firstH2 = inner.search(/<h2\b/i);
  const intro = firstH2 >= 0 ? inner.slice(0, firstH2) : inner;
  const sections = firstH2 >= 0 ? inner.slice(firstH2).split(/(?=<h2\b)/i) : [];
  const ids: Record<string, string> = {};
  let cards = 0;
  let imgs = 0;
  const bands = sections.map((sec, i) => {
    const hm = /^<h2\b[^>]*>([\s\S]*?)<\/h2>/i.exec(sec);
    const title = hm ? textOf(hm[1]) : "";
    const id = slug(title);
    ids[title] = id;
    let s = hm ? sec.replace(/^<h2\b[^>]*>/i, `<h2 id="${id}">`) : sec;
    const c = cardify(s);
    s = c.html;
    cards += c.n;
    const img = cfg.images[title];
    if (img) {
      const fig = `<div class="lmr-figure"><img src="${img.src}" alt="${img.alt.replace(/"/g, "&quot;")}" loading="lazy"${img.position ? ` style="object-position:${img.position}"` : ""}></div>`;
      const pEnd = s.indexOf("</p>");
      const hEnd = s.indexOf("</h2>");
      const at = pEnd >= 0 && (s.search(/<div class="lmr-cards/) < 0 || pEnd < s.search(/<div class="lmr-cards/)) ? pEnd + 4 : hEnd + 5;
      s = s.slice(0, at) + fig + s.slice(at);
      imgs++;
    }
    return `<section class="lmr-band lmr-band--${i % 2 === 0 ? "a" : "b"}" aria-labelledby="${id}">${s.trim()}</section>`;
  });
  report.bands = bands.length;
  report.cards = cards;
  report.images = imgs;

  // Anchors for headings outside the Overview (Rates and FAQ tabs).
  for (const t of cfg.extraAnchors) ids[t] = slug(t);

  // Intro: answer box beside a TOC card whose items link to their sections.
  let links = 0;
  let introHtml = intro.trim();
  const tocM = /<p><strong>On this page<\/strong><\/p>\s*<ol>([\s\S]*?)<\/ol>/i.exec(introHtml);
  if (tocM) {
    const items = tocM[1].replace(/<li>([\s\S]*?)<\/li>/gi, (m, label) => {
      const t = textOf(label);
      const key = Object.keys(ids).find((k) => k === t || k.endsWith(t));
      if (!key) return m;
      links++;
      return `<li><a href="#${ids[key]}">${label}</a></li>`;
    });
    const toc = `<nav class="lmr-toc" aria-label="On this page"><p><strong>On this page</strong></p><ol>${items}</ol></nav>`;
    const before = introHtml.slice(0, tocM.index).trim();
    const after = introHtml.slice(tocM.index + tocM[0].length).trim();
    introHtml = `<div class="lmr-intro">${before}${toc}</div>${after}`;
  }
  report.tocLinks = links;

  inner = `${introHtml}${bands.join("")}`;
  html = html.slice(0, r.innerStart) + inner + html.slice(r.innerEnd);

  // ids on the Rates and FAQ headings
  let ext = 0;
  for (const t of cfg.extraAnchors) {
    const escT = t.replace(/&/g, "&amp;").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    html = html.replace(new RegExp(`<h2(\\s[^>]*)?>\\s*${escT}\\s*</h2>`, "i"), (_m, attrs = "") => (ext++, `<h2${attrs} id="${slug(t)}">${t.replace(/&/g, "&amp;")}</h2>`));
  }
  report.extraAnchors = ext;

  html = html.replace("</head>", `${LAYOUT_CSS}</head>`).replace("</body>", `${TOC_SCRIPT}</body>`);
  return { html, report };
}

const LAYOUT: LayoutConfig = {
  images: {
    "What to Expect in Infidelity Counseling": {
      src: "https://cdn.prod.website-files.com/696fd49ab2a6f9e132fc6931/6af60f87fdc41ef0e349476e_office%202.avif",
      alt: "Calm, private therapy office at Willow & Stone Counseling in Plano, TX.",
    },
    "Can a Marriage Survive Infidelity?": {
      src: "https://cdn.prod.website-files.com/696fd49bb2a6f9e132fc699f/6a345d48caa0f83b35f2cf4b_pexels-rdne-9065261.avif",
      alt: "Partner resting a supportive hand on the shoulder of a distressed partner.",
    },
    "The Transformation: What Life Looks Like After the Work": {
      src: "https://cdn.prod.website-files.com/696fd49ab2a6f9e132fc6931/69822302742a34495cb00c7d_stock%2022.avif",
      alt: "A willow tree with long hanging branches reflected in a calm lake with mist and distant hills in the background.",
    },
  },
  pullQuotes: ["The goal is not self-condemnation. The goal is change that is credible and lasting."],
  extraAnchors: ["How Much Does Affair Recovery Counseling Cost?", FAQ_HEADING],
};

export async function GET() {
  await connection();
  let live: string;
  try {
    const res = await fetch(LIVE_ORIGIN + infidelity.livePath, {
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
  const pre = prepare(live, infidelity.faqs.length);
  const drafted = applyDraft(pre.html, infidelity);
  const { html, report: layoutReport } = layout(drafted.html, LAYOUT);
  const report = { ...drafted.report, ...layoutReport };
  const res = htmlResponse(html);
  res.headers.set(
    "X-Preview-Swaps",
    Object.entries({ ...pre.report, ...report }).map(([k, v]) => `${k}=${v}`).join(";"),
  );
  return res;
}
