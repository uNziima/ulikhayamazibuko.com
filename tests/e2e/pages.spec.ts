import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Every page: loads, has one main heading, logs no errors, passes an
// automated WCAG 2.1 AA check, and stays within its download budget.

/** Most bytes a first visit may download, in KB. Mobile data is expensive here. */
const BUDGET_KB = 650;

const pages = ["/", "/work", "/services", "/about"];

for (const path of pages) {
  test.describe(`page ${path}`, () => {
    test("loads with one main heading and no errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        // The Latest commits feed can't always reach GitHub from CI; that's handled
        if (m.type() === "error" && !m.text().includes("latest commits")) errors.push(m.text());
      });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main#main")).toBeVisible();
      expect(errors).toEqual([]);
    });

    test("passes an automated WCAG 2.1 AA check", async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} element(s) — ${v.help}`);
      expect(summary).toEqual([]);
    });

    test(`downloads less than ${BUDGET_KB} KB on a first visit`, async ({ page, context }) => {
      const cdp = await context.newCDPSession(page);
      await cdp.send("Network.enable");
      let bytes = 0;
      cdp.on("Network.loadingFinished", (e) => (bytes += e.encodedDataLength));
      await page.goto(path, { waitUntil: "networkidle" });
      const kb = Math.round(bytes / 1024);
      test.info().annotations.push({ type: "weight", description: `${path}: ${kb} KB` });
      expect(kb).toBeLessThan(BUDGET_KB);
    });
  });
}

test("old .html addresses redirect to their new pages", async ({ request }) => {
  const cases: [string, string][] = [
    ["/index.html", "/"],
    ["/about.html", "/about"],
    ["/services.html", "/services"],
    ["/portfolio.html", "/work"],
    ["/health-check.html", "/services#fit"],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(new URL(res.headers().location, "http://x").pathname + new URL(res.headers().location, "http://x").hash, from).toBe(to);
  }
});

test("unknown pages get the not-found page", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Not found" })).toBeVisible();
});

test("security headers are sent", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["strict-transport-security"]).toContain("max-age=");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["content-security-policy"]).toContain("default-src 'self'");
});
