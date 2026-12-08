import type { NextConfig } from "next";

/** The Memories photos' manifest in S3/CloudFront; see app/_lib/memories.ts. */
const memoriesManifest = process.env.MEMORIES_MANIFEST_URL;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Allow our own decorative SVG assets (placeholder couple cut-out) through next/image.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Only the manifest's own folder, e.g. https://d1abc23xyz.cloudfront.net/memories/**
    remotePatterns: memoriesManifest ? [new URL("./**", memoriesManifest)] : [],
  },
  // The invitation lives in app/[lang]. English keeps the plain address `/`; Gujarati is at `/gu`.
  async rewrites() {
    return [{ source: "/", destination: "/en" }];
  },
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: false }];
  },
};

export default nextConfig;
