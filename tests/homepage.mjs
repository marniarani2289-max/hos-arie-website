import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  for (const [path, lang] of [
    ["/", "en"],
    ["/id", "id"],
  ]) {
    await page.goto(new URL(path, base).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator(".hs-home").getAttribute("lang"), lang);
    assert.equal(await page.locator("h1").count(), 1);
    for (const width of [
      305, 320, 360, 375, 390, 414, 540, 768, 769, 800, 900, 1024, 1025, 1080, 1152,
      1153, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 800 });
      const issues = await page.evaluate(() =>
        [...document.querySelectorAll(".hs,.hs *")]
          .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.outerHTML.slice(0, 90)),
      );
      assert.deepEqual(issues, [], lang + " at " + width);
      assert.ok((await page.locator(".hs-primary").boundingBox()).y < 750);
    }
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      const menu = page.locator(".hs-trigger");
      await menu.click();
      const field = page.getByRole("searchbox");
      await field.fill("JMCS");
      assert.equal(await page.locator(".hs-grid a").count(), 1);
      await field.fill("zzzz99999");
      await page.locator(".hs-empty button").click();
      assert.equal(await field.inputValue(), "");
      await field.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      assert.ok(await menu.evaluate((el) => document.activeElement === el));
      await page.locator(".hs-sources summary").click();
      assert.equal(await page.locator(".hs-sources dt").count(), 3);
      await page.locator(".hs-sources summary").click();
    }
  }
  await page.goto(new URL("/dashboard", base).href);
  const form = page.locator('form[action="/auth/sign-in"]');
  await form.waitFor({ state: "visible" });
  assert.equal(new URL(page.url()).pathname, "/login");
  assert.equal(
    await form.locator('input[name="next"]').inputValue(),
    "/dashboard",
  );
  for (const width of [305, 320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    const fits = await form.evaluate(
      (f) =>
        f.scrollWidth <= f.clientWidth + 1 &&
        [
          ...f.querySelectorAll("input:enabled:not([type=hidden]), button"),
        ].every((el) => {
          const b = el.getBoundingClientRect();
          return (
            b.width > 0 &&
            b.left >= 0 &&
            b.right <= document.documentElement.clientWidth + 1
          );
        }),
    );
    assert.ok(fits, "login form at " + width);
  }
  assert.equal(await form.locator("input:required:invalid").count(), 2);
  console.log("Homepage and guest login checks passed");
} finally {
  await browser.close();
}
