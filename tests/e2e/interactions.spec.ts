import { expect, test } from "@playwright/test";

// The interactive parts, driven the way a keyboard or screen reader user would.

test("Say hi opens the contact sheet, and Escape returns focus to the button", async ({ page }) => {
  await page.goto("/");
  const sayHi = page.getByRole("button", { name: "Say hi" }).first();
  await sayHi.click();
  const sheet = page.getByRole("dialog", { name: "Say hi" });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(sayHi).toBeFocused();
});

test("the phone menu opens, lists every page and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phones only");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  const menu = page.locator("#phone-menu");
  for (const name of ["Ventures", "Work", "Services", "About"]) await expect(menu.getByRole("link", { name })).toBeVisible();
  await menu.getByRole("link", { name: "Work" }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("Work tabs move with the arrow keys and show one case study at a time", async ({ page }) => {
  await page.goto("/work");
  const first = page.getByRole("tab", { name: /KwaBafundi/ });
  await expect(first).toHaveAttribute("aria-selected", "true");
  await first.focus();
  await page.keyboard.press("ArrowRight");
  const second = page.getByRole("tab", { name: /Fantasy Football ZA/ });
  await expect(second).toBeFocused();
  await expect(second).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("The scoring engine can’t touch the database.");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: /Rosebank/ })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(first).toBeFocused();
});

test("the package helper recommends the right package and never steps down for budget", async ({ page }) => {
  await page.goto("/services");
  await page.getByLabel("How many pages do you need?").selectOption({ label: "6 to 8" });
  await page.getByLabel("Should customers book or request quotes on the site?").selectOption({ label: "Yes" });
  await expect(page.getByText("1 question to go.")).toBeVisible();
  await page.getByLabel("What budget do you have for the build?").selectOption({ label: "Under R5,000" });
  await expect(page.getByText("Business fits best")).toBeVisible();
  await expect(page.getByText(/above the budget you picked/)).toBeVisible();
  await expect(page.getByText("Your fit")).toBeVisible();
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page.getByLabel("How many pages do you need?")).toBeFocused();
  await expect(page.getByText("Your fit")).toBeHidden();
});

test("the care plan slider announces each plan and updates the price", async ({ page }) => {
  await page.goto("/services");
  const slider = page.getByRole("slider", { name: "Slide to compare plans" });
  await expect(slider).toHaveAttribute("aria-valuetext", "Standard, R1,000 a month");
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuetext", "Priority, R2,000 a month");
  await page.getByRole("button", { name: "Backend and systems" }).click();
  await expect(slider).toHaveAttribute("aria-valuetext", "Standard, R1,500 a month");
  await expect(page.getByText("System Standard", { exact: true })).toBeVisible();
});

test("the moving tool row can be paused", async ({ page }) => {
  await page.goto("/");
  const pause = page.getByRole("button", { name: "Pause the moving tool row" });
  await pause.click();
  await expect(pause).toHaveAttribute("aria-pressed", "true");
});

test("an enquiry is checked, sent and confirmed", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("link", { name: "Ask about Professional" }).click();
  const form = page.getByRole("dialog", { name: "Send me a message" });
  await expect(form).toBeVisible();
  await expect(form.getByLabel("Your name")).toBeFocused();
  await expect(form.getByLabel("Message")).toHaveValue("I'm interested in the Professional package.");

  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByText("Please add your name.")).toBeVisible();
  await expect(form.getByLabel("Your name")).toBeFocused();

  await form.getByLabel("Your name").fill("Playwright Test");
  await form.getByLabel("Email or WhatsApp number").fill("test@example.com");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("dialog", { name: "Message sent" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: "Ask about Professional" })).toBeFocused();
});
