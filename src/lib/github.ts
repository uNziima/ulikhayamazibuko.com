// "Latest commits" on the Work page: the newest commit on each of my most
// recently pushed public repos. GitHub is asked at most once an hour; the
// answer is kept in Cloudflare's cache. If GitHub is down or rate-limits us,
// the section simply doesn't show.

const API = "https://api.github.com";
const USER = "uNziima";
const HOUR = 3600;

export type Commit = {
  repo: string;
  repoUrl: string;
  message: string;
  sha: string;
  url: string;
  date: string;
};

type Repo = { name: string; html_url: string; fork: boolean; archived: boolean; pushed_at: string };
type RepoCommit = { sha: string; html_url: string; commit: { message: string; author: { date: string } | null; committer: { date: string } | null } };

/** Repos that aren't projects: the profile README repo and coursework scratchpads */
const SKIP = new Set([USER.toLowerCase(), "ulikhaya-m", "csharp-learning"]);
/** Projects kept off the site on purpose: every Daily Loaf repo */
const SKIP_PREFIXES = ["dailyloaf"];

async function getJson<T>(path: string, token?: string): Promise<T> {
  const url = API + path;
  const cache = typeof caches !== "undefined" && "default" in caches ? (caches as unknown as { default: Cache }).default : null;
  const key = new Request(url);
  const hit = await cache?.match(key);
  if (hit) return (await hit.json()) as T;

  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "ulikhayamazibuko.com",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
  const body = await res.text();
  await cache?.put(key, new Response(body, { headers: { "Content-Type": "application/json", "Cache-Control": `public, max-age=${HOUR}` } }));
  return JSON.parse(body) as T;
}

/** Picks which repos to show: newest pushes first, no forks, archives or skipped repos. */
export function pickRepos(repos: Repo[], limit: number): Repo[] {
  return repos
    .filter((r) => !r.fork && !r.archived && !SKIP.has(r.name.toLowerCase()) && !SKIP_PREFIXES.some((p) => r.name.toLowerCase().startsWith(p)))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, limit);
}

/** First line of a commit message, without a trailing full stop. */
export function headline(message: string): string {
  return message.split("\n")[0].trim().replace(/\.$/, "");
}

export async function latestCommits(limit = 4, token?: string): Promise<Commit[]> {
  try {
    const repos = pickRepos(await getJson<Repo[]>(`/users/${USER}/repos?sort=pushed&per_page=20&type=owner`, token), limit);
    const results = await Promise.all(
      repos.map(async (r) => {
        const [c] = await getJson<RepoCommit[]>(`/repos/${USER}/${r.name}/commits?per_page=1`, token);
        if (!c) return null;
        return {
          repo: r.name,
          repoUrl: r.html_url,
          message: headline(c.commit.message),
          sha: c.sha.slice(0, 7),
          url: c.html_url,
          date: c.commit.committer?.date ?? c.commit.author?.date ?? r.pushed_at,
        } satisfies Commit;
      }),
    );
    return results.filter((c): c is Commit => c !== null).sort((a, b) => b.date.localeCompare(a.date));
  } catch (err) {
    console.error("latest commits unavailable", err);
    return [];
  }
}

/** "today", "yesterday", "3 days ago", "2 weeks ago", "4 months ago" */
export function timeAgo(iso: string, now = new Date()): string {
  const days = Math.floor((now.getTime() - new Date(iso).getTime()) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  const years = Math.floor(days / 365);
  return years === 1 ? "a year ago" : `${years} years ago`;
}
