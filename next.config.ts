import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Liben landing page preview: static HTML in public/c/liben-5d1139949d35, served at folder URLs
  rewrites() {
    return [
      { source: "/c/liben-5d1139949d35", destination: "/c/liben-5d1139949d35/index.html" },
      { source: "/c/liben-5d1139949d35/:v/:page", destination: "/c/liben-5d1139949d35/:v/:page/index.html" },
    ];
  },
  headers() {
    return [
      { source: "/c/liben-5d1139949d35/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/c/ws4xlebsy9s4/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
