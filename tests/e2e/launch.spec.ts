import { expect, test } from "@playwright/test";

// What search engines and link previews read, and the reduced-motion promise.

test("robots.txt allows the site, hides the API and points at the sitemap", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Allow: /");
  expect(body).toContain("Disallow: /api/");
  expect(body).toContain("Sitemap: https://ulikhayamazibuko.com/sitemap.xml");
});

test("the sitemap lists the four pages", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const url of ["https://ulikhayamazibuko.com", "https://ulikhayamazibuko.com/work", "https://ulikhayamazibuko.com/services", "https://ulikhayamazibuko.com/about"])
    expect(xml).toContain(`<loc>${url}</loc>`);
});

for (const [path, title] of [
  ["/", "Ulikhaya Mazibuko"],
  ["/work", "Work | Ulikhaya Mazibuko"],
  ["/services", "Services | Ulikhaya Mazibuko"],
  ["/about", "About | Ulikhaya Mazibuko"],
]) {
  test(`${path} has its title, canonical address and share preview`, async ({ page, request }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(`https://ulikhayamazibuko.com${path === "/" ? "" : path}`);
    expect(await page.locator('meta[property="og:site_name"]').getAttribute("content")).toBe("Ulikhaya Mazibuko");
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    const res = await request.get(new URL(image!).pathname + new URL(image!).search);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  });
}

test("structured data names the person and links the profiles", async ({ page }) => {
  await page.goto("/");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(data["@type"]).toBe("Person");
  expect(data["@id"]).toBe("https://ulikhayamazibuko.com/#person");
  expect(data.sameAs).toEqual(expect.arrayContaining(["https://github.com/uNziima"]));
});

test("Services describes UM Freelance with its prices in rand", async ({ page }) => {
  await page.goto("/services");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const service = blocks.map((b) => JSON.parse(b)).find((d) => d["@type"] === "ProfessionalService");
  expect(service.name).toBe("UM Freelance");
  expect(service.hasOfferCatalog.itemListElement.map((o: { price: number }) => o.price)).toEqual([3500, 6500, 10500]);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the tool row stands still and its pause button is gone", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Pause the moving tool row" })).toBeHidden();
    const animation = await page.locator(".marquee-track").evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe("none");
  });

  test("the stickers stay a plain list and Shake is hidden", async ({ page }) => {
    await page.goto("/about");
    const tray = page.getByRole("list", { name: "Things I use and love" });
    await tray.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(page.getByRole("button", { name: "Shake the stickers" })).toBeHidden();
    const position = await tray.locator("li").first().evaluate((el) => getComputedStyle(el).position);
    expect(position).toBe("static");
  });
});
