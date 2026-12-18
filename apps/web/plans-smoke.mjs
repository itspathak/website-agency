import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4186, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
const p = await browser.newPage({ viewport: { width: 1440, height: 1150 } });
try {
  p.setDefaultTimeout(6500);
  const visit = async (s) => {
    await p.goto("http://127.0.0.1:4186/" + s);
    await p.locator("h1").waitFor();
  };
  const click = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  await visit("client/login");
  await p.getByLabel("Email").fill("client@example.com");
  await p.getByLabel("Password").fill("studio");
  await click("Sign in");
  await p.locator("article").waitFor();
  await visit("client/website-templates");
  for (const [i, n] of [4, 9, 60].entries()) {
    await p.locator(".planStrip button").nth(i).click();
    const input = p.getByLabel("Website pages");
    assert.equal(await p.locator(".cards .shot").count(), 20);
    await input.fill(String(n));
    assert(await input.evaluate((e) => e.checkValidity()));
    if (i < 2) {
      await input.fill(String(n + 1));
      assert(
        await p
          .getByText("Request quote", { exact: true })
          .first()
          .isDisabled(),
      );
      await input.fill(String(n));
    }
  }
  await p.locator(".planStrip button").first().click();
  await p.waitForTimeout(1400);
  await p.screenshot({ path: "../../docs/basic-gallery.jpg", quality: 92 });
  await click("Explore design");
  await p.waitForTimeout(1000);
  const frame = p.frameLocator(".viewer iframe");
  await frame.getByText("About", { exact: true }).click();
  await frame.locator("#story").waitFor();
  await frame.getByText("Villas", { exact: true }).first().click();
  await frame.locator("#offer").waitFor();
  await frame.getByText("Contact", { exact: true }).click();
  await frame.locator("#visit").waitFor();
  await frame.getByText("Home", { exact: true }).click();
  await frame.locator("main").waitFor();
  await click("Close");
  await p.locator(".filters select").first().selectOption("Restaurant");
  await p.locator(".filters select").nth(1).selectOption("HTML");
  assert.equal(await p.locator(".cards .shot").count(), 2);
  await click("Request quote");
  assert(
    await p.evaluate(() =>
      JSON.parse(localStorage.studio).some(
        (x) =>
          x.module === "Leads" && x.Plan === "1.0 Basic" && x.PageCount === "4",
      ),
    ),
  );
  await p.setViewportSize({ width: 390, height: 850 });
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  console.log(
    "20 designs on each plan, caps, 4-page navigation, client lead and mobile width passed",
  );
} catch (e) {
  console.log((await p.locator("body").innerText()).slice(0, 700));
  throw e;
} finally {
  await browser.close();
  server.httpServer.close();
}
