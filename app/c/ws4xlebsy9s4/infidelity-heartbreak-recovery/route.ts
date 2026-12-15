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
  const { html, report } = applyDraft(pre.html, infidelity);
  const res = htmlResponse(html);
  res.headers.set(
    "X-Preview-Swaps",
    Object.entries({ ...pre.report, ...report }).map(([k, v]) => `${k}=${v}`).join(";"),
  );
  return res;
}
