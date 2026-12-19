// Secrets and local-only settings that `wrangler types` can't see, because
// they live in Cloudflare's secret store or in the uncommitted .dev.vars.
interface CloudflareEnv {
  /** Turnstile secret, set with `npx wrangler secret put TURNSTILE_SECRET_KEY` */
  TURNSTILE_SECRET_KEY?: string;
  /** Local testing only: skips Turnstile, and is ignored unless the request comes from localhost */
  TURNSTILE_BYPASS?: string;
  /** Optional read-only GitHub token for the Latest commits feed (raises the rate limit) */
  GITHUB_TOKEN?: string;
}
