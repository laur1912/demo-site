# demo-site

LMR's demo site, plus live client landing pages on client subdomains. One GitHub repo, one Vercel project (`demo-site`), many hostnames.

| What | Where it lives | Who sees it |
| --- | --- | --- |
| Demo gallery and sample pages | `app/`, `lib/gallery.ts` | demos.marketinglmr.com |
| Client demos and draft rounds | `public/c/<client>-<random>/` and `public/p/<client>-<random>/` | the client's branded address, `<client>-<deliverable>.clients.marketinglmr.com`, tied to the branch in Vercel (or demos.marketinglmr.com once merged) |
| **Live client pages** | `public/live/<slug>/` | the client's own subdomain, for example `start.clientdomain.com` |
| Team guides | `public/guides/<name>/` | demos.marketinglmr.com/guides/<name> |
| The hostname map | `clients/sites.json` | nobody (config) |

## Team guides

Internal how-to pages for the LMR team live in `public/guides/<name>/` and are served at `https://demos.marketinglmr.com/guides/<name>`. They are plain HTML, always `noindex`, not listed in the gallery and not reachable from any client subdomain.

| Guide | Address | Files |
| --- | --- | --- |
| Landing pages on a client subdomain | https://demos.marketinglmr.com/guides/landing-pages | `public/guides/landing-pages/` |
| New team guides (index of the three below) | https://demos.marketinglmr.com/guides/whats-new | `public/guides/whats-new/` |
| Landing page tools in the task app (brief + assignments) | https://demos.marketinglmr.com/guides/landing-page-tools | `public/guides/landing-page-tools/` |
| SEO page assignments | https://demos.marketinglmr.com/guides/seo-page-assignments | `public/guides/seo-page-assignments/` |
| Dashboard: AI Visibility and SEO tabs | https://demos.marketinglmr.com/guides/dashboard-tabs | `public/guides/dashboard-tabs/` |

- A guide names roles ("you", "the Account Director"), never the teammate it was first written for, so anyone can pick it up.
- Images use the full path (`/guides/<name>/img/...`) because the address has no trailing slash.
- Screenshots have account names, client names and ids blurred before they are committed.
- The four Dec 29 guides are built by `night-shift/2026-12-28-night/guides/src/build.py` in the project files (it also builds the claude.ai copies). Edit the source there and copy `vercel/` here, or edit the HTML here and port the change back.
- The task app links to the landing page guide from one constant (`LANDING_PAGE_GUIDE_URL` in `lmr-tasks/src/landingPageGuide.js`). If the address changes, change it there too.

## How a client subdomain works

1. `clients/sites.json` has one entry per client: a `host` (the subdomain) and a `slug` (the folder under `public/live/`).
2. A visitor on that host can only see that folder. `/` serves `index.html`, `/anxiety` serves `anxiety.html`, `/assets/logo.webp` serves `assets/logo.webp`.
3. Nothing else in the repo is reachable from a client host: the gallery, other clients and all drafts return the neutral not-found page.
4. A host that points at this project but is not in the map yet shows a neutral "being set up" page.
5. Every response is `noindex` unless the request is on a client host whose entry has `"index": true`.

The routing is built in `clients/routing.ts` and used by `next.config.ts`. It uses Next.js `rewrites`, `redirects` and `headers` with host conditions. No middleware and no server code runs per request.

## Rules

- **Production changes need approval.** Anything under `public/live/`, `clients/` or `next.config.ts` changes only through a pull request that Lauren or the account director approves and merges. Never commit those paths straight to `main`.
- **Drafts never go in `public/live/`.** Build them under `public/c/<client>-<random>/` on a branch (see `/mnt/project-files/prompts/landing-page-prompt.md`). They are invisible on the client's subdomain by design.
- **Never send anything to a client automatically.** Claude drafts, a person sends.
- **LMR's own landing pages** are the one live folder on an LMR hostname: `public/live/lmr/` on `hello.marketinglmr.com`. Its entry in `clients/sites.json` has `"lmrOwn": true`, which is the only way the build check accepts a `marketinglmr.com` host. `start.marketinglmr.com` belongs to the proposal app and `demos.marketinglmr.com` to the gallery, so neither can be used. The form id for these pages is one line in `public/live/lmr/assets/lmr-config.js`.
- Merging to `main` deploys every client at once. The build check below is what keeps one client's mistake from breaking another's page.

## Layout of a live folder

```
public/live/<slug>/
  index.html        -> https://<host>/
  anxiety.html      -> https://<host>/anxiety
  thank-you.html    -> https://<host>/thank-you
  assets/           -> css, js, images (webp)
```

- Page files sit directly in the folder (flat). No `anxiety/index.html`.
- Links and assets have **no leading slash**: `href="anxiety"`, `src="assets/logo.webp"`, `href="./"` for the main page. That makes the same files work on the client host and on a preview link.
- Every page has `<link rel="canonical" href="https://<host>/...">`.
- `public/live/example-practice/` is a made-up sample that shows all of this. Its host ends in `.test`, which can never be a real domain.

## Going live with a new client

1. Branch `live-<slug>-<date>` from `main`.
2. Copy the approved pages into `public/live/<slug>/` in the layout above.
3. Swap preview parts for live parts: remove any preview bar, paste `clients/snippets/tracking-head.html` into each `<head>`, replace the preview form with `clients/snippets/hubspot-form.html`, paste `clients/snippets/hubspot-tracking.html` before `</body>` on every page, add `thank-you.html` with `clients/snippets/thank-you-conversion.html` after its tracking head, and set `LIVE_HOST` in all of them.
4. Add the entry to `clients/sites.json`, including `googleTagId` (that client's Google Ads tag id) and `hubspotPortalId` (the id of that client's own HubSpot account).
5. Run `node scripts/check-client-sites.mjs`, then open a pull request. Check the preview at `<preview-url>/live/<slug>/index.html`.
6. Lauren or the account director merges. Only then add the domain in Vercel and send the client the DNS record (below).

## New versions for a client that is already live

1. Build the new versions as drafts under `public/c/<client>-<random>/<round>/` on a branch. Share the branch preview link. The live subdomain does not change.
2. After written approval, open a pull request `live-<slug>-<date>` that replaces the files in `public/live/<slug>/`. Keep the same file names so ad final URLs keep working.
3. Merge = swap. Roll back by pressing **Revert** on the merged pull request in GitHub and merging the revert. That touches only this client.
4. Emergency only: Vercel > project `demo-site` > **Instant Rollback** on the Production Deployment tile. It rolls back every client and pauses automatic deploys until someone promotes a deployment again (the **Manage** button on the same tile).

## Tracking on a subdomain

- LMR's standard is two pieces from the client's Google Ads account: the site-wide Google tag on every page (`clients/snippets/tracking-head.html`, `GOOGLE_TAG_ID`, starts with `AW-`) and the conversion event snippet on the thank-you page (`clients/snippets/thank-you-conversion.html`, `CONVERSION_SEND_TO`). `googleTagId` in `clients/sites.json` records the client's tag, and the build check stops if a page in the folder uses a different one or if the event snippet is on any page other than `thank-you.html`.
- A client can keep all of this in one shared file instead of a snippet per page: `public/live/<slug>/assets/tracking.js`, loaded in each page's `<head>` (Awake & Rooted does this). It holds `LIVE_HOST`, the client's Google Analytics id (`GA4_ID`, recorded as `ga4Id` in `clients/sites.json`) and one line for Google Ads, `ADS_SEND_TO`, which takes the conversion's `send_to` value. Filling in that line turns on the Google Ads tag on every page and the conversion on the thank-you page, and `googleTagId` in `clients/sites.json` must then hold the same AW- id. The build check reads the file.
- Tag Manager is the exception, for a client who already runs their tags through it: fill in `GTM_ID` instead of `GOOGLE_TAG_ID` and have the conversion tag fire on the `lp_form_submit` event or a page view of `/thank-you`. Never fill in both.
- Either way, Google's tags set their cookies on the top-level domain, so `start.clientdomain.com` and `www.clientdomain.com` share the ad click id with no cross-domain setup. Cross-domain linking is only needed when the landing page and the conversion page are on different domains, which is why live pages never stay on a `vercel.app` or `marketinglmr.com` address.
- Every client subdomain has its own `thank-you.html`. The HubSpot form redirects to it after a successful submit (`redirectUrl` in the embed), and that page is where the conversion is counted: the event snippet fires there. The thank-you page is never on another domain.
- Each client has their own HubSpot account. The form ids and the HubSpot tracking code on a client's pages come from that client's HubSpot and go on that client's pages only. `hubspotPortalId` in `clients/sites.json` records the account, and the build check stops if a page in the folder uses a different one.
- On WordPress sites the HubSpot plugin adds the tracking code. These pages are not WordPress, so the client's tracking code is added with `clients/snippets/hubspot-tracking.html`. Copy the `src` and `id` from the client's HubSpot (Settings > Tracking & Analytics > Tracking code > Embed code).
- Google Ads setup, done by a person in the client's HubSpot: connect the client's Google Ads account under HubSpot's ads settings, as for any other client. Nothing in this repository does that step.
- HubSpot: add the client's root domain under Settings > Tracking & Analytics > Tracking Code > Advanced Tracking > Additional site domains, and leave "Limit cookies to subdomains" off.
- The snippets load tracking only when `location.hostname` equals `LIVE_HOST`, so previews never record visits or conversions.

## The build check

`npm run build` first runs `scripts/check-client-sites.mjs`. It stops the build when `clients/sites.json` is wrong, a live folder is missing, a link or asset in a live page does not exist, a link starts with `/`, the canonical tag or `LIVE_HOST` points at the wrong host, a page uses a HubSpot account other than the client's own, a page with a HubSpot form has no `thank-you.html`, or an indexable site still has a noindex tag. A stopped build changes nothing that is live.

## Testing host routing

Locally:

```
npm run build && npx next start -p 4312
curl -s -H "Host: start.example-practice.test" http://127.0.0.1:4312/anxiety | grep "<title>"
```

On a branch preview (not production), send the header instead of changing DNS:

```
curl -s -H "x-lmr-test-host: start.example-practice.test" https://<preview-url>/anxiety | grep "<title>"
```

## Vercel and DNS (people steps)

- Add the domain: Vercel > project `demo-site` > Settings > Domains > **Add Existing** > type `start.clientdomain.com`. Owners and Members can do this.
- Vercel shows a **CNAME** record. Each project has its own CNAME value, so copy the one shown. The client adds: type CNAME, name `start`, value as shown.
- If the domain is in use on another Vercel account, Vercel also shows a **TXT** record at `_vercel` on the root domain. The client adds that too.
- SSL is issued automatically after DNS resolves. If the domain shows Invalid Configuration, look for another A, AAAA or CNAME record on the same name at the client's DNS host. If the certificate does not issue, a CAA record on the client's domain may not allow Let's Encrypt.
