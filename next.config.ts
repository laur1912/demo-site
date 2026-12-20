import type { NextConfig } from "next";
import { clientHeaders, clientRedirects, clientRewrites, loadClientSites } from "./clients/routing";

// Client subdomains (start.clientdomain.com -> public/live/<slug>/). See README.md.
const clientSites = loadClientSites();
const clientRoutes = clientRewrites(clientSites);

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Liben landing page preview: static HTML in public/c/liben-5d1139949d35, served at folder URLs
  rewrites() {
    return {
      beforeFiles: clientRoutes.beforeFiles as never[],
      afterFiles: [
        { source: "/c/liben-5d1139949d35", destination: "/c/liben-5d1139949d35/index.html" },
        { source: "/c/liben-5d1139949d35/:v/:page", destination: "/c/liben-5d1139949d35/:v/:page/index.html" },
        // Team guides: static HTML in public/guides/<name>/, served at /guides/<name>. See README.md.
        { source: "/guides/:name([a-z0-9-]+)", destination: "/guides/:name/index.html" },
        // Live client folders viewed by path on a preview: /live/<slug>/anxiety -> anxiety.html
        { source: "/live/:slug/:page([^/.]+)", destination: "/live/:slug/:page.html" },
      ],
      fallback: clientRoutes.fallback as never[],
    };
  },
  redirects() {
    return [
      ...(clientRedirects(clientSites) as never[]),
      // /live/<slug> has no trailing slash, so relative links would break. Send it to the file.
      { source: "/live/:slug([^/._][^/.]*)", destination: "/live/:slug/index.html", permanent: false },
    ];
  },
  headers() {
    return [
      ...(clientHeaders(clientSites) as never[]),
      { source: "/c/liben-5d1139949d35/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/c/ws4xlebsy9s4/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
