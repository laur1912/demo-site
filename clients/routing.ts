// Client subdomains: one Vercel project, many client hostnames.
//
// clients/sites.json maps a hostname (for example start.clientdomain.com) to a
// folder under public/live/<slug>/. A request that arrives on that hostname can
// only ever see that folder. Everything else in this repo (the demo gallery,
// other clients, draft rounds under /c/ and /p/) is unreachable from it.
//
// Drafts never need this file: they live under public/c/ or public/p/ on a
// branch and are viewed on the branch preview link or demos.marketinglmr.com.

import { readFileSync } from "node:fs";
import { join } from "node:path";

export type ClientSite = {
  slug: string; // folder name under public/live/
  host: string; // the client subdomain, lowercase, no https://
  client: string; // client name, for humans
  index?: boolean; // true = let search engines index it. Default false (ad landing pages).
  approvedBy?: string;
  liveSince?: string;
};

type RouteHas = { type: "host" | "header"; key?: string; value?: string };

const here = process.cwd();

export function loadClientSites(): ClientSite[] {
  const raw = JSON.parse(readFileSync(join(here, "clients", "sites.json"), "utf8"));
  return (raw.sites ?? []) as ClientSite[];
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&");

// Hosts that belong to LMR and show the demo gallery as usual.
export const LMR_HOSTS = [
  "(?:.*\\.)?marketinglmr\\.com",
  ".*\\.vercel\\.app",
  "localhost(?::\\d+)?",
  "127\\.0\\.0\\.1(?::\\d+)?",
];

// Outside production (branch previews, local), a request can pretend to arrive
// on a client hostname by sending the header "x-lmr-test-host: <hostname>".
// That is how a pull request preview is tested before any DNS exists.
// Production ignores the header.
const TEST_HEADER = "x-lmr-test-host";
const allowTestHeader = process.env.VERCEL_ENV !== "production";

function matchers(host: string): RouteHas[][] {
  const list: RouteHas[][] = [[{ type: "host", value: esc(host) }]];
  if (allowTestHeader) list.push([{ type: "header", key: TEST_HEADER, value: esc(host) }]);
  return list;
}

// Paths that are already inside /live/ (or Next's own assets) are left alone,
// because beforeFiles rewrites keep running after a match.
const NOT_INTERNAL = "(?!live/|_next/)";

export function clientRewrites(sites: ClientSite[]) {
  const beforeFiles: object[] = [];
  const fallback: object[] = [];

  for (const site of sites) {
    const dir = `/live/${site.slug}`;
    for (const has of matchers(site.host)) {
      beforeFiles.push(
        // start.client.com/            -> index.html
        { source: "/", has, destination: `${dir}/index.html` },
        // start.client.com/anxiety     -> anxiety.html (clean URLs, one level)
        { source: `/:page(${NOT_INTERNAL}[^/.]+)`, has, destination: `${dir}/:page.html` },
        // start.client.com/assets/x.css, /anxiety.html, anything deeper
        { source: `/:path(${NOT_INTERNAL}.+)`, has, destination: `${dir}/:path` },
      );
      // Anything that is not a real file in the client's folder gets the neutral
      // not-found page, never LMR's gallery.
      fallback.push({ source: "/:path*", has, destination: "/live/_shared/404.html" });
    }
  }

  // A hostname that points at this project but is not in sites.json yet shows a
  // neutral holding page instead of LMR's demo gallery.
  const known: RouteHas[] = [
    ...LMR_HOSTS.map((value) => ({ type: "host" as const, value })),
    ...sites.map((s) => ({ type: "host" as const, value: esc(s.host) })),
  ];
  if (allowTestHeader) known.push({ type: "header", key: TEST_HEADER });
  beforeFiles.push({
    source: `/:path(${NOT_INTERNAL}.*)`,
    missing: known,
    destination: "/live/_shared/unassigned.html",
  });

  // On LMR hosts a missing file under /live/ also gets the neutral page.
  fallback.push({ source: "/live/:path*", destination: "/live/_shared/404.html" });

  return { beforeFiles, fallback };
}

export function clientRedirects(sites: ClientSite[]) {
  const out: object[] = [];
  for (const site of sites) {
    for (const has of matchers(site.host)) {
      // The internal folder path is never a public URL on the client's hostname.
      out.push({ source: "/live/:path*", has, destination: "/", permanent: false });
    }
  }
  return out;
}

export function clientHeaders(sites: ClientSite[]) {
  // Everything is noindex unless the request is on a client hostname whose
  // entry says "index": true. Previews, demos.marketinglmr.com and drafts are
  // therefore always noindex.
  const indexable = sites.filter((s) => s.index === true);
  const missing: RouteHas[] = indexable.map((s) => ({ type: "host", value: esc(s.host) }));
  return [
    {
      source: "/:path*",
      ...(missing.length ? { missing } : {}),
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ];
}
