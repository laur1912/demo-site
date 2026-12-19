// Runs before every build (see package.json). It stops a deploy that would
// break a live client subdomain: a bad entry in clients/sites.json, a missing
// folder, a broken link or asset, or tracking pointed at the wrong hostname.
// A failed build never replaces what is live, so the old pages stay up.
//
// Run it yourself:  node scripts/check-client-sites.mjs

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, posix } from "node:path";

const root = process.cwd();
const liveDir = join(root, "public", "live");
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

let sites = [];
try {
  sites = JSON.parse(readFileSync(join(root, "clients", "sites.json"), "utf8")).sites ?? [];
} catch (e) {
  err(`clients/sites.json could not be read as JSON: ${e.message}`);
}

const LMR = /(^|\.)marketinglmr\.com$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/;
const seenSlug = new Set();
const seenHost = new Set();
const seenHs = new Map();

function walk(dir, base = "") {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = base ? `${base}/${name}` : name;
    if (statSync(full).isDirectory()) out.push(...walk(full, rel));
    else out.push(rel);
  }
  return out;
}

for (const site of sites) {
  const tag = `sites.json entry "${site.slug ?? "?"}"`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(site.slug ?? "")) err(`${tag}: slug must be lowercase letters, numbers and hyphens.`);
  if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(site.host ?? "")) err(`${tag}: host "${site.host}" must be a bare lowercase hostname such as start.clientdomain.com (no https://, no slash).`);
  // LMR's own landing pages are the one case where the client's own subdomain is an LMR hostname.
  // The entry must say "lmrOwn": true, and the host must be a single-label subdomain other than demos.
  const lmrOwnOk = site.lmrOwn === true && /^[a-z0-9-]+\.marketinglmr\.com$/.test(site.host ?? "") && !/^(demos|www|start)\./.test(site.host ?? "");
  if (LMR.test(site.host ?? "") && !lmrOwnOk) err(`${tag}: host "${site.host}" is an LMR or Vercel hostname. Use the client's own subdomain.`);
  if (seenSlug.has(site.slug)) err(`${tag}: slug is used twice.`);
  if (seenHost.has(site.host)) err(`${tag}: host "${site.host}" is used twice.`);
  seenSlug.add(site.slug);
  seenHost.add(site.host);
  if (!site.client) err(`${tag}: add "client" (the client's name).`);
  const gTag = String(site.googleTagId ?? "").trim();
  if (gTag && !/^(AW|G|GT)-[A-Za-z0-9]+$/.test(gTag)) err(`${tag}: googleTagId "${gTag}" does not look like a Google tag id (for Google Ads it starts with AW-).`);
  const hsId = String(site.hubspotPortalId ?? "").trim();
  if (hsId && !/^\d+$/.test(hsId)) err(`${tag}: hubspotPortalId must be digits only (the client's HubSpot account id).`);
  if (hsId && seenHs.has(hsId)) warn(`${tag}: HubSpot account ${hsId} is also used by "${seenHs.get(hsId)}". Each client has their own HubSpot account, so check this is right.`);
  if (hsId) seenHs.set(hsId, site.slug);

  const dir = join(liveDir, site.slug ?? "");
  if (!existsSync(join(dir, "index.html"))) {
    err(`${tag}: public/live/${site.slug}/index.html is missing. The hostname would show a not-found page.`);
    continue;
  }

  const files = walk(dir);
  const fileSet = new Set(files);

  // A client can keep its tracking in one shared file, assets/tracking.js, instead of a snippet per page.
  let sharedTracking = false;
  if (fileSet.has("assets/tracking.js")) {
    sharedTracking = true;
    const js = readFileSync(join(dir, "assets", "tracking.js"), "utf8");
    const tw = `public/live/${site.slug}/assets/tracking.js`;
    const host = js.match(/LIVE_HOST\s*=\s*["']([^"']+)["']/)?.[1];
    if (host !== site.host) err(`${tw}: LIVE_HOST is "${host}" but sites.json says "${site.host}". Tracking would stay switched off on the live pages.`);
    const ga4 = js.match(/GA4_ID\s*=\s*["']([^"']*)["']/)?.[1] ?? "";
    const wantGa4 = String(site.ga4Id ?? "").trim();
    if (ga4 && !/^G-[A-Z0-9]+$/.test(ga4)) err(`${tw}: GA4_ID "${ga4}" does not look like a Google Analytics measurement id (G-...).`);
    if (ga4 !== wantGa4) err(`${tw}: GA4_ID is "${ga4}" but sites.json has "ga4Id": "${wantGa4}" for "${site.slug}". They must match.`);
    const sendTo = js.match(/ADS_SEND_TO\s*=\s*["']([^"']*)["']/)?.[1] ?? "";
    if (!sendTo) warn(`${tw}: the Google Ads conversion (ADS_SEND_TO) is not filled in yet, so Google Ads is not counting leads from these pages.`);
    else if (!/^AW-[A-Za-z0-9]+\/[A-Za-z0-9_-]+$/.test(sendTo)) err(`${tw}: ADS_SEND_TO "${sendTo}" should look like AW-123456789/AbCdEfGhIjKl (copy 'send_to' from the event snippet in Google Ads).`);
    else if (sendTo.split("/")[0] !== gTag) err(`${tw}: the conversion is for ${sendTo.split("/")[0]} but sites.json says this client's Google tag is "${gTag}". Put the same AW- id in "googleTagId".`);
    for (const file of files.filter((f) => f.endsWith(".html"))) {
      if (!readFileSync(join(dir, file), "utf8").includes('src="assets/tracking.js"')) err(`public/live/${site.slug}/${file}: does not load assets/tracking.js, so this page is not tracked.`);
    }
  }
  for (const file of files.filter((f) => f.endsWith(".html"))) {
    const where = `public/live/${site.slug}/${file}`;
    if (file.includes("/")) err(`${where}: page files must sit directly in public/live/${site.slug}/ (anxiety.html, not anxiety/index.html), so links work on the hostname and on previews.`);
    const html = readFileSync(join(dir, file), "utf8");

    const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)?.[0] ?? "";
    if (!canonical.includes(`https://${site.host}/`) && !canonical.includes(`https://${site.host}"`)) err(`${where}: needs <link rel="canonical" href="https://${site.host}/..."> pointing at the live hostname.`);

    const noindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
    if (site.index === true && noindex) err(`${where}: sites.json says "index": true but the page still has a noindex robots tag.`);

    for (const m of html.matchAll(/LIVE_HOST\s*=\s*["']([^"']+)["']/g)) {
      if (m[1] !== site.host) err(`${where}: LIVE_HOST is "${m[1]}" but sites.json says "${site.host}". Tracking and the form would stay switched off on the live page.`);
    }
    if (!/LIVE_HOST\s*=/.test(html)) warn(`${where}: no tracking snippet found (clients/snippets/tracking-head.html). Fine only if this client has no tracking.`);
    // Google tracking: the client's Google Ads tag (LMR's standard) or their Tag Manager container.
    const tagIds = [...html.matchAll(/GOOGLE_TAG_ID\s*=\s*["']([^"']*)["']/g)].map((m) => m[1]).filter((v) => v && !/X{4}/.test(v));
    const gtmIds = [...html.matchAll(/GTM_ID\s*=\s*["']([^"']*)["']/g)].map((m) => m[1]).filter((v) => v && !/X{4}/.test(v));
    const sendTos = [...html.matchAll(/CONVERSION_SEND_TO\s*=\s*["']([^"']*)["']/g)].map((m) => m[1]).filter((v) => v && !/X{4}/.test(v));
    if (/LIVE_HOST\s*=/.test(html) && !tagIds.length && !gtmIds.length && !sharedTracking) warn(`${where}: no Google Ads tag id (or Tag Manager id) is filled in, so tracking is off.`);
    if (tagIds.length && gtmIds.length) warn(`${where}: both a Google Ads tag id and a Tag Manager id are filled in. Use one, or conversions can count twice.`);
    for (const id of tagIds) {
      if (!/^(AW|G|GT)-[A-Za-z0-9]+$/.test(id)) err(`${where}: GOOGLE_TAG_ID "${id}" does not look like a Google tag id (for Google Ads it starts with AW-).`);
      if (gTag && id !== gTag) err(`${where}: the Google tag is ${id} but sites.json says this client's tag is ${gTag}. Conversions would go to the wrong Google Ads account.`);
      if (!gTag) err(`${where}: uses Google tag ${id} but sites.json has no "googleTagId" for "${site.slug}". Add the client's tag id there.`);
    }
    for (const st of sendTos) {
      if (file !== "thank-you.html") err(`${where}: the conversion event snippet belongs on thank-you.html only.`);
      if (!/^AW-[A-Za-z0-9]+\/[A-Za-z0-9_-]+$/.test(st)) err(`${where}: CONVERSION_SEND_TO "${st}" should look like AW-123456789/AbCdEfGhIjKl (copy 'send_to' from the event snippet in Google Ads).`);
      else if (gTag && st.split("/")[0] !== gTag) err(`${where}: the conversion snippet is for ${st.split("/")[0]} but this client's Google tag is ${gTag}.`);
    }
    if (file === "thank-you.html" && tagIds.length && !sendTos.length) warn(`${where}: the Google tag is filled in but the conversion event snippet is still the placeholder, so form leads will not count as conversions.`);
    if (/portalId:\s*["']0{6,}["']/.test(html)) warn(`${where}: HubSpot form ids are still placeholders.`);
    // Each client has their own HubSpot account. A page may only use this client's account.
    const formIds = [...html.matchAll(/portalId:\s*["'](\d+)["']/g)].map((m) => m[1]).filter((id) => !/^0+$/.test(id));
    const trackSrcs = [...html.matchAll(/HS_TRACKING_SRC\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]).filter((v) => !/^PASTE-/.test(v));
    if ((formIds.length || trackSrcs.length) && !hsId) err(`${where}: uses a HubSpot account but sites.json has no "hubspotPortalId" for "${site.slug}". Add the client's HubSpot account id there.`);
    for (const id of formIds) if (hsId && id !== hsId) err(`${where}: the form uses HubSpot account ${id} but sites.json says this client's account is ${hsId}. Leads would go to the wrong HubSpot.`);
    for (const src of trackSrcs) {
      if (!/^(https:)?\/\//.test(src)) err(`${where}: HS_TRACKING_SRC must be the src copied from the client's HubSpot embed code (it starts with // or https://).`);
      if (hsId && !(src.match(/\d+/g) ?? []).includes(hsId)) err(`${where}: the HubSpot tracking code is not for account ${hsId}. Use the tracking code from this client's own HubSpot.`);
    }
    if (/HS_TRACKING_SRC\s*=\s*["']PASTE-/.test(html)) warn(`${where}: HubSpot tracking code is still the placeholder, so HubSpot tracking is off.`);
    if (/hbspt\.forms\.create/.test(html)) {
      if (!/redirectUrl\s*:/.test(html)) warn(`${where}: the HubSpot form has no redirectUrl. LMR forms redirect to the thank-you page on the same subdomain.`);
      if (!fileSet.has("thank-you.html")) err(`${where}: has a HubSpot form but public/live/${site.slug}/thank-you.html is missing.`);
    }
    if (/Design preview by LMR|Final preview|Not the live site/i.test(html)) warn(`${where}: still contains preview wording ("Design preview", "Final preview" or "Not the live site").`);

    for (const m of html.matchAll(/\s(?:href|src|poster|action)=["']([^"']*)["']/gi)) {
      const ref = m[1].trim();
      if (!ref || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) continue; // anchors, https:, mailto:, tel:, data:, //cdn
      if (ref.startsWith("/")) {
        err(`${where}: "${ref}" starts with a slash. Use a link without the leading slash ("anxiety", "assets/logo.webp", "./" for the main page) so it works on the hostname and on previews.`);
        continue;
      }
      const clean = posix.normalize(ref.split("#")[0].split("?")[0]);
      if (clean === "." || clean === "./" || clean === "") continue;
      if (clean.startsWith("..")) { err(`${where}: "${ref}" points outside the client's folder.`); continue; }
      const target = clean.replace(/\/$/, "");
      if (!fileSet.has(target) && !fileSet.has(`${target}.html`)) err(`${where}: "${ref}" does not exist in public/live/${site.slug}/.`);
    }
  }
}

if (existsSync(liveDir)) {
  for (const name of readdirSync(liveDir)) {
    if (name.startsWith("_") || !statSync(join(liveDir, name)).isDirectory()) continue;
    if (!seenSlug.has(name)) err(`public/live/${name}/ has no entry in clients/sites.json. Add one or remove the folder.`);
  }
  for (const f of ["_shared/404.html", "_shared/unassigned.html"]) if (!existsSync(join(liveDir, f))) err(`public/live/${f} is missing.`);
}

for (const w of warnings) console.warn(`[client sites] note: ${w}`);
if (errors.length) {
  console.error(`\n[client sites] ${errors.length} problem(s). The build is stopped so nothing live changes:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error("");
  process.exit(1);
}
console.log(`[client sites] ${sites.length} client hostname(s) checked, all good.`);
