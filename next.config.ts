import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Everything the site loads (scripts, styles, fonts, images, videos) is served from its own origin.
// 'unsafe-inline' scripts are needed by Next.js without nonces (which would make every page dynamic).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

// Baseline security headers for every page.
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // HTTPS only for two years. No includeSubDomains, so mail or other subdomains without HTTPS keep working.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Ship the (small, Tailwind-generated) CSS inside the HTML instead of a render-blocking
  // stylesheet request. Most visitors are first-timers, so they gain more than they lose on caching.
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Hero videos and their posters are large and rarely change, so let browsers keep a local copy.
  // Repeat visits then play straight from disk. Rename a file when replacing it to update instantly.
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  // The WordPress site only had "/" indexed; these catch URLs WordPress generated
  // automatically so old links and crawlers land somewhere useful. See docs/MIGRATION.md.
  async redirects() {
    return [
      { source: "/home-2", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-sitemap-:rest(.*).xml", destination: "/sitemap.xml", permanent: true },
      { source: "/author/:slug*", destination: "/about", permanent: true },
      // Carpet and upholstery were one page before being split into two services.
      { source: "/services/carpet-upholstery-cleaning", destination: "/services#carpet-cleaning", permanent: true },
      // Each service used to have its own page; they now live as sections of /services.
      { source: "/services/:slug", destination: "/services#:slug", permanent: true },
      { source: "/wp-admin/:path*", destination: "/", permanent: false },
      { source: "/wp-login.php", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
