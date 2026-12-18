import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4189, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(4000);
  p.on("pageerror", (e) => console.log(e.message));
  const visit = async (route) => {
    await p.goto("http://127.0.0.1:4189/" + route);
    await p.locator("h1").waitFor();
  };
  const click = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  await visit("login");
  await p.getByLabel("Email").fill("admin@example.com");
  await p.getByLabel("Password").fill("studio");
  await click("Sign in");
  await p.locator("article").waitFor();
  const links = await p.locator("nav button").allTextContents();
  for (const name of links) {
    await p.locator("nav").getByText(name, { exact: true }).click();
    await p.getByRole("heading", { level: 1, name, exact: true }).waitFor();
  }
  console.log(links.length, "routes");
  await visit("employees");
  await click("Add record");
  for (const [i, v] of [
    "Test User",
    "test@example.com",
    "123456789",
    "South",
  ].entries())
    await p.locator("dialog input").nth(i).fill(v);
  await click("Save changes");
  await p.getByText("Test User", { exact: true }).waitFor();
  await visit("payments");
  await click("Details");
  assert.equal(await p.locator("fieldset input").first().isDisabled(), true);
  await click("Close");
  await click("Add record");
  await p.getByLabel("Name *").fill("test");
  await p.locator("dialog select").first().selectOption({ index: 1 });
  await p.getByLabel("Amount *").fill("999999");
  await p.getByLabel("Kind *").selectOption("Advance");
  await p.getByLabel("Date *").fill("2026-12-01");
  await p.getByLabel("Reference *").fill("new");
  await click("Save changes");
  await p.getByRole("alert").waitFor();
  await p.getByLabel("Amount *").fill("1");
  await p.getByLabel("Reference *").fill("DEMO-0");
  await click("Save changes");
  assert.equal(await p.locator("dialog").count(), 1);
  await visit("template-library");
  await p.getByLabel("Technology", { exact: true }).selectOption("WordPress");
  assert.equal(await p.locator(".shot").count(), 3);
  await click("Preview");
  await click("Mobile");
  await click("Close");
  for (const width of [390, 768, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    for (const route of [
      "dashboard",
      "projects",
      "template-library",
      "technology-compatibility",
      "website-technologies",
      "payments",
    ]) {
      await visit(route);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route + " overflow " + width,
      );
    }
  }
  console.log("smoke passed");
} finally {
  await browser.close();
  server.httpServer.close();
}

