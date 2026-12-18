import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4186, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 1040 },
    deviceScaleFactor: 1,
  });
  const visit = async (r) => {
    await p.goto("http://127.0.0.1:4186/" + r);
    await p.waitForTimeout(2100);
  };
  const shot = (name) =>
    p.screenshot({ path: "../../docs/" + name + ".jpg", quality: 90 });
  p.on("pageerror", (e) => console.log(e.message));
  await visit("client/login");
  await shot("login-theme");
  await p.getByLabel("Email").fill("client@example.com");
  await p.getByLabel("Password").fill("studio");
  await p.getByRole("button", { name: "Sign in" }).click();
  await p.locator("article").waitFor();
  await visit("client/website-templates");
  await shot("gallery-theme");
  await p.getByRole("button", { name: "Next design" }).click();
  await p.getByRole("button", { name: "Explore design" }).click();
  await p.waitForTimeout(2600);
  await shot("design-preview");
  await p.getByLabel("Close", { exact: true }).click();
  await p.setViewportSize({ width: 390, height: 900 });
  await p.waitForTimeout(500);
  await shot("mobile-theme");
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await p.setViewportSize({ width: 1440, height: 1040 });
  await visit("template-library");
  await p.evaluate(() => {
    document.querySelector("aside").style.display = "none";
    document.querySelector("header").style.display = "none";
    document.querySelector(".workspace").style.margin = 0;
    document.querySelectorAll(".cards section").forEach((s) => {
      if (s.querySelector("img")) s.remove();
      else [...s.children].slice(1).forEach((el) => el.remove());
    });
  });
  await p.setViewportSize({ width: 1440, height: 1980 });
  await p.waitForTimeout(1700);
  await p
    .locator(".cards")
    .screenshot({ path: "../../docs/design-collection.jpg", quality: 94 });
} finally {
  await browser.close();
  server.httpServer.close();
}

