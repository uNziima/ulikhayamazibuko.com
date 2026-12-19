import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages and share images built at build time are served from the Worker's
// static assets, read-only. Nothing on the site revalidates in the
// background, so no KV or R2 cache is needed. (The Work page's GitHub feed
// keeps its own hourly copy in Cloudflare's cache instead; see lib/github.ts.)
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
