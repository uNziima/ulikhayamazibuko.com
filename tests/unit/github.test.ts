import { describe, expect, it } from "vitest";
import { headline, pickRepos, timeAgo } from "@/lib/github";

const repo = (name: string, pushed: string, extra: Partial<{ fork: boolean; archived: boolean }> = {}) => ({
  name,
  html_url: `https://github.com/uNziima/${name}`,
  fork: false,
  archived: false,
  pushed_at: pushed,
  ...extra,
});

describe("pickRepos", () => {
  it("keeps the most recently pushed projects and skips forks, archives, non-projects and Daily Loaf", () => {
    const picked = pickRepos(
      [
        repo("old-project", "2026-01-01T00:00:00Z"),
        repo("uNziima", "2026-12-10T00:00:00Z"),
        repo("forked", "2026-12-12T00:00:00Z", { fork: true }),
        repo("archived", "2026-12-11T00:00:00Z", { archived: true }),
        repo("newest", "2026-12-15T00:00:00Z"),
        repo("csharp-learning", "2026-12-14T00:00:00Z"),
        repo("dailyloaf-backend", "2026-12-16T00:00:00Z"),
        repo("DailyLoaf-web", "2026-12-13T00:00:00Z"),
        repo("middle", "2026-06-01T00:00:00Z"),
      ],
      2,
    );
    expect(picked.map((r) => r.name)).toEqual(["newest", "middle"]);
  });
});

describe("headline", () => {
  it("keeps the first line and drops a trailing full stop", () => {
    expect(headline("feat: add the form.\n\nLonger body here")).toBe("feat: add the form");
  });
});

describe("timeAgo", () => {
  const now = new Date("2026-12-19T12:00:00Z");
  const ago = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString();
  it("reads naturally", () => {
    expect(timeAgo(ago(0), now)).toBe("today");
    expect(timeAgo(ago(1), now)).toBe("yesterday");
    expect(timeAgo(ago(5), now)).toBe("5 days ago");
    expect(timeAgo(ago(20), now)).toBe("2 weeks ago");
    expect(timeAgo(ago(100), now)).toBe("3 months ago");
    expect(timeAgo(ago(400), now)).toBe("a year ago");
  });
});
