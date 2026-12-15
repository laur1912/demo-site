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
  if (LMR.test(site.host ?? "")) err(`${tag}: host "${site.host}" is an LMR or Vercel hostname. Use the client's own subdomain.`);
  if (seenSlug.has(site.slug)) err(`${tag}: slug is used twice.`);
  if (seenHost.has(site.host)) err(`${tag}: host "${site.host}" is used twice.`);
  seenSlug.add(site.slug);
  seenHost.add(site.host);
  if (!site.client) err(`${tag}: add "client" (the client's name).`);

  const dir = join(liveDir, site.slug ?? "");
  if (!existsSync(join(dir, "index.html"))) {
    err(`${tag}: public/live/${site.slug}/index.html is missing. The hostname would show a not-found page.`);
    continue;
  }

  const files = walk(dir);
  const fileSet = new Set(files);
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
    if (/GTM-X{4,}/.test(html)) warn(`${where}: Google Tag Manager id is still the placeholder, so tracking is off.`);
    if (/portalId:\s*["']0{6,}["']/.test(html)) warn(`${where}: HubSpot form ids are still placeholders.`);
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
