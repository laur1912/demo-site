import type { Draft } from "./drafts";

export const BASE = "/c/ws4xlebsy9s4";
export const LIVE_ORIGIN = "https://www.willowandstonecounseling.com";

const PREVIEW_PATHS: Record<string, string> = {
  "/": `${BASE}/home`,
  "/services/emdr-therapy": `${BASE}/emdr-therapy`,
  "/services/couples-therapy": `${BASE}/couples-therapy`,
  "/specialties/infidelity-heartbreak-recovery": `${BASE}/infidelity-heartbreak-recovery`,
  "/specialties/anxiety-therapy": `${BASE}/anxiety-therapy`,
};

const BANNER_CSS = `<style>
.lmr-preview-badge{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:10px;
background:#F7F3EA;color:#1F3A5F;border:1px solid #C9D6E3;border-left:4px solid #3F7D5C;border-radius:10px;
padding:10px 14px;font:500 13px/1.35 Inter,system-ui,sans-serif;box-shadow:0 6px 20px rgba(31,58,95,.18);max-width:calc(100vw - 32px)}
.lmr-preview-badge a{color:#1F3A5F;font-weight:600;text-decoration:underline;white-space:nowrap}
</style>`;

const BANNER_HTML = (label: string) =>
  `<div class="lmr-preview-badge" role="note"><span><strong>Preview for review.</strong> ${label}</span><a href="${BASE}">All pages</a></div>`;

export function htmlResponse(html: string, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "private, no-store",
    },
  });
}

/** Point the three preview pages at each other; send every other site link to the live site. */
export function rewriteLinks(html: string) {
  return html.replace(/(href|action)="(\/[^"]*)"/g, (_m, attr: string, path: string) => {
    if (path.startsWith("//")) return `${attr}="${path}"`;
    const clean = path.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    const mapped = PREVIEW_PATHS[clean];
    return `${attr}="${mapped ?? LIVE_ORIGIN + path}"`;
  });
}

function addPreviewChrome(html: string, label: string) {
  const head = `<meta name="robots" content="noindex, nofollow">${BANNER_CSS}`;
  html = html.includes("__PREVIEW_HEAD__")
    ? html.replace("__PREVIEW_HEAD__", head)
    : html.replace("</head>", `${head}</head>`);
  html = html.includes("__PREVIEW_BANNER__")
    ? html.replace("__PREVIEW_BANNER__", BANNER_HTML(label))
    : html.replace("</body>", `${BANNER_HTML(label)}</body>`);
  return html;
}

function stripTracking(html: string) {
  return html
    .replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<script[^>]*googletagmanager[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<script[^>]*>(?:(?!<\/script>)[\s\S])*?(?:gtag\(|dataLayer)(?:(?!<\/script>)[\s\S])*<\/script>/gi, "")
    .replace(/<meta[^>]*name="robots"[^>]*>/gi, "");
}

export function finishHome(html: string) {
  return addPreviewChrome(rewriteLinks(html), "This is the Home page as it is live today.");
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replace the inner HTML of the element whose opening tag starts at `start` (balanced div scan). */
function replaceDivInner(html: string, start: number, inner: string) {
  const openEnd = html.indexOf(">", start) + 1;
  const re = /<div\b|<\/div>/gi;
  re.lastIndex = openEnd;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    depth += m[0].toLowerCase() === "</div>" ? -1 : 1;
    if (depth === 0) return { html: html.slice(0, openEnd) + inner + html.slice(m.index), end: openEnd + inner.length };
  }
  return null;
}

export type SwapReport = Record<string, number>;

/** Swap the published CMS copy on a live service page for the unpublished draft copy. */
export function applyDraft(live: string, d: Draft): { html: string; report: SwapReport } {
  const report: SwapReport = {};
  let html = live;
  const count = (k: string, n: number) => (report[k] = n);

  // Head: SEO title and description (plus og/twitter copies)
  let n = 0;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => (n++, `<title>${esc(d.seoTitle)}</title>`));
  count("title", n);
  n = 0;
  html = html.replace(/<meta([^>]*?)(name|property)="(description|og:description|twitter:description)"([^>]*?)>/gi, (_m, _a, attr, name) => {
    n++;
    return `<meta ${attr}="${name}" content="${esc(d.metaDescription)}">`;
  });
  html = html.replace(/<meta([^>]*?)content="[^"]*"([^>]*?)(name|property)="(description|og:description|twitter:description)"([^>]*?)>/gi, (_m, _a, _b, attr, name) => {
    n++;
    return `<meta ${attr}="${name}" content="${esc(d.metaDescription)}">`;
  });
  count("description", n);
  n = 0;
  html = html.replace(/<meta[^>]*(?:property|name)="(og:title|twitter:title)"[^>]*>/gi, (_m, name) => {
    n++;
    return `<meta property="${name}" content="${esc(d.seoTitle)}">`;
  });
  count("ogTitle", n);

  // H1
  n = 0;
  html = html.replace(/(<h1\b[^>]*class="[^"]*\bdisplay-9\b[^"]*"[^>]*>)[\s\S]*?(<\/h1>)/i, (_m, a, b) => (n++, `${a}${esc(d.h1)}${b}`));
  count("h1", n);

  // Hero description: first p.mg-top-12px.mg-bottom-default after the H1
  n = 0;
  const h1At = html.search(/<h1\b/i);
  if (h1At >= 0) {
    const tail = html.slice(h1At).replace(/(<p\b[^>]*class="mg-top-12px mg-bottom-default"[^>]*>)[\s\S]*?(<\/p>)/i, (_m, a, b) => (n++, `${a}${esc(d.heroDescription)}${b}`));
    html = html.slice(0, h1At) + tail;
  }
  count("hero", n);

  // Rich text tabs: Overview & Approach, then Rates
  const blocks = [d.overviewHtml, d.ratesHtml];
  let from = 0;
  n = 0;
  for (const inner of blocks) {
    const re = /<div\b[^>]*class="[^"]*\bw-richtext\b[^"]*"[^>]*>/gi;
    re.lastIndex = from;
    const m = re.exec(html);
    if (!m) break;
    const r = replaceDivInner(html, m.index, inner.trim());
    if (!r) break;
    html = r.html;
    from = r.end;
    n++;
  }
  count("richText", n);

  // FAQs, in order: question h3.display-6 in each accordion heading, answer p.mg-top-12px
  let qn = 0;
  let an = 0;
  let pos = 0;
  for (const f of d.faqs) {
    const headAt = html.indexOf("accordion-heading", pos);
    if (headAt < 0) break;
    const qRe = /(<h3\b[^>]*class="display-6"[^>]*>)[\s\S]*?(<\/h3>)/gi;
    qRe.lastIndex = headAt;
    const q = qRe.exec(html);
    if (!q) break;
    const qNew = `${q[1]}${esc(f.q)}${q[2]}`;
    html = html.slice(0, q.index) + qNew + html.slice(q.index + q[0].length);
    qn++;
    const aRe = /(<p\b[^>]*class="mg-top-12px"[^>]*>)[\s\S]*?(<\/p>)/gi;
    aRe.lastIndex = q.index + qNew.length;
    const a = aRe.exec(html);
    const nextHead = html.indexOf("accordion-heading", q.index + qNew.length);
    if (!a || (nextHead >= 0 && a.index > nextHead)) {
      pos = q.index + qNew.length;
      continue;
    }
    const aNew = `${a[1]}${esc(f.a)}${a[2]}`;
    html = html.slice(0, a.index) + aNew + html.slice(a.index + a[0].length);
    an++;
    pos = a.index + aNew.length;
  }
  count("faqQ", qn);
  count("faqA", an);

  html = stripTracking(html);
  html = rewriteLinks(html);
  html = addPreviewChrome(html, "This page shows the draft copy waiting in Webflow. It is not live yet.");
  return { html, report };
}

export async function renderServicePreview(d: Draft) {
  let live: string;
  try {
    const res = await fetch(LIVE_ORIGIN + d.livePath, {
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
  const { html, report } = applyDraft(live, d);
  const res = htmlResponse(html);
  res.headers.set("X-Preview-Swaps", Object.entries(report).map(([k, v]) => `${k}=${v}`).join(";"));
  return res;
}
