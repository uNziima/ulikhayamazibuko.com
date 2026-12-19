import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const isProd = process.env.NODE_ENV === "production";

// What the browser may load. Anything not listed here is blocked, which stops
// most injected-script and clickjacking attacks. Next.js needs inline scripts
// to hand the page over to React, hence 'unsafe-inline' for scripts.
const csp = [
  "default-src 'self'",
  // Turnstile, the human check on the message form, loads from Cloudflare
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  // Only ever load over HTTPS, for the next 2 years
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "geolocation=(), camera=(), microphone=(), payment=()" },
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
];

const nextConfig: NextConfig = {
  // Don't advertise which framework we run
  poweredByHeader: false,
  // Images are already sized and compressed as WebP, so Next.js serves them as
  // they are instead of needing an image service on Cloudflare
  images: { unoptimized: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // The old static site used .html addresses. Old links, search results and
  // shared posts keep working by sending them to the matching new page.
  async redirects() {
    return [
      // One address for the site: www goes to the main domain, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ulikhayamazibuko.com" }],
        destination: "https://ulikhayamazibuko.com/:path*",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/404.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/portfolio.html", destination: "/work", permanent: true },
      // The health check quiz was replaced by the package helper on Services
      { source: "/health-check.html", destination: "/services#fit", permanent: true },
      { source: "/health-check", destination: "/services#fit", permanent: true },
    ];
  },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings (database, secrets) locally
initOpenNextCloudflareForDev();
