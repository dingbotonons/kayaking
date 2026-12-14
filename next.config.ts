import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* No trailing slash is the canonical form: sitemap, canonical tags
     and internal links use /florida (not /florida/). Next redirects
     the slash form to it, consolidating both GSC variants. */
  trailingSlash: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.getyourguide.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "media.tacdn.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
