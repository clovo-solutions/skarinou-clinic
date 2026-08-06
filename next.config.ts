import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // This project lives in ~/Desktop, which is synced by iCloud Drive. iCloud
  // races with Next's rapid writes/deletes in the build dir and evicts files
  // mid-build (causing intermittent "missing manifest / page.js" errors). The
  // ".nosync" suffix tells iCloud to skip this folder entirely.
  //
  // Only apply this locally: CI/Vercel have no iCloud, and Vercel's Next.js
  // builder expects the default ".next" output dir — a custom distDir makes it
  // fail with 'output directory ".next" was not found'.
  distDir: process.env.VERCEL || process.env.CI ? ".next" : ".next.nosync",
  // Pin the tracing root to this project (a stray lockfile in $HOME otherwise
  // makes Next.js infer the wrong workspace root).
  outputFileTracingRoot: __dirname,
  images: {
    formats: ["image/avif", "image/webp"],
    // Allow our own local SVG avatars to be served via next/image. Locked down
    // with a strict CSP + attachment disposition so they can't execute scripts.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default withNextIntl(nextConfig);
