import { getCloudflareContext } from "@opennextjs/cloudflare";
import { socials } from "@/content/site";
import { latestCommits, timeAgo } from "@/lib/github";
import { ArrowUpRight } from "../Icons";
import { RailSection } from "../PaperFlow";

// Proof of work in progress: what I last pushed to my public repos
export async function LatestCommits() {
  const { env } = await getCloudflareContext({ async: true });
  const commits = await latestCommits(4, env.GITHUB_TOKEN);
  if (commits.length === 0) return null;
  const github = socials.find((s) => s.icon === "github")!;

  return (
    <RailSection id="commits" title="Latest commits" lede="What I last pushed to my public repos. KwaBafundi's code is private, so it isn't here." last>
      <ul className="mt-6 border-t border-sand lg:mt-8">
        {commits.map((c) => (
          <li key={c.repo} className="grid gap-1.5 border-b border-sand py-4 lg:grid-cols-[220px_minmax(0,1fr)_auto] lg:items-baseline lg:gap-8">
            <a href={c.repoUrl} className="font-display text-lg font-semibold tracking-[-0.01em] no-underline hover:text-clay">
              {c.repo}
            </a>
            <span className="text-[0.9375rem] text-body lg:text-base">{c.message}</span>
            <span className="flex items-center gap-3 text-sm text-slate">
              <time dateTime={c.date}>{timeAgo(c.date)}</time>
              <a href={c.url} aria-label={`Commit ${c.sha} in ${c.repo}`} className="font-mono text-[13px] no-underline hover:text-clay">
                {c.sha}
              </a>
            </span>
          </li>
        ))}
      </ul>
      <a href={github.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium no-underline hover:text-clay">
        See everything on GitHub
        <ArrowUpRight />
      </a>
    </RailSection>
  );
}
