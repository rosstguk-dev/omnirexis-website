// With npm run dev running: node scripts/check-marketing.mjs
// Set BROWSER_CHANNEL=chrome to use installed Chrome instead of Playwright Chromium.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
try {
  for (const width of [390, 1280]) {
    const page = await browser.newPage({
      baseURL: "http://localhost:8080",
      viewport: { width, height: 844 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const submissions = [];
    await page.route("**/api/enquiry", (route) => {
      submissions.push(route.request().postDataJSON());
      return submissions.length === 1
        ? route.fulfill({ status: 503, json: { ok: false, error: "Try again" } })
        : route.fulfill({ json: { ok: true } });
    });
    const button = (name) => page.getByRole("button", { name, exact: true });
    const link = (name) => page.getByRole("link", { name, exact: true });
    await page.goto("/?utm_source=smoke", { waitUntil: "networkidle" });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.match(await link("Start free").getAttribute("href"), /src=site_home&utm_source=smoke/);
    assert.match(
      await page
        .locator("header")
        .getByRole("link", { name: "Book a free call" })
        .getAttribute("href"),
      /^https:\/\/scheduler\.zoom\.us\//,
    );

    if (width < 1024) await button("Open menu").click();
    await button("Who we help").click();
    await page.locator("header").getByText("Gyms", { exact: true }).click();
    await page.waitForURL("**/gyms");
    await link("Omnirexis home").first().click();
    await button("Where should I start?").click();
    assert.equal(await button("Where should I start?").getAttribute("aria-expanded"), "true");
    for (const label of ["Enquiry captured", "Follow-up sent", "Trial booked"]) {
      const trigger = button(`See example: ${label}`);
      await trigger.click();
      await page.getByRole("dialog").getByText(label, { exact: false }).waitFor();
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      await page.waitForFunction(() => document.activeElement?.matches(".signal"));
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
    }
    await button("See how it works").click();
    await button("Next step").click();
    await button("Previous step").click();
    await button("Next step").click();
    await button("Next step").click();
    await link("Get a free check").click();
    await page.waitForURL("**/contact?intent=check");
    await page.getByLabel("Name", { exact: true }).fill("Sample");
    await page.getByLabel("Email", { exact: true }).fill("sample@example.com");
    const send = button("Request my free check");
    await send.click();
    assert.equal(submissions.length, 0);
    await page.getByLabel("Business name").fill("Example gym");
    await send.click();
    await page.getByRole("alert").getByText("Try again").waitFor();
    await send.click();
    await page.getByText("Thanks, we have your enquiry.").waitFor();
    assert.equal(submissions.length, 2);
    assert.deepEqual(submissions[0], submissions[1]);
    assert.equal(submissions[1].intent, "check");
    assert.equal(submissions[1].company, "Example gym");
    assert.match(submissions[1].message, /free enquiry follow-up check/);
    if (width === 390) {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.goto("/facts", { waitUntil: "networkidle" });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`Marketing journey passed at ${width}px`);
  }
} finally {
  await browser.close();
}
