import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Runs the Next.js build on Cloudflare Workers. Caching options get added here
// when pages start fetching live data (the GitHub feed in a later phase).
export default defineCloudflareConfig({});
