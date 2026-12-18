import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4188, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
const p = await browser.newPage();
try {
  p.setDefaultTimeout(4500);
  p.on("pageerror", (e) => console.log(e.message));
  const visit = async (s) => {
    await p.goto("http://127.0.0.1:4188/employee/" + s);
    await p.locator("h1").waitFor();
  };
  const click = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  await visit("login");
  await p.getByLabel("Email").fill("aarav@example.com");
  await p.getByLabel("Password").fill("studio");
  await click("Sign in");
  await p.locator("article").waitFor();
  for (const name of await p.locator("nav button").allTextContents()) {
    await p.locator("nav").getByText(name, { exact: true }).click();
    await p
      .locator("h1")
      .filter({ hasText: name === "Dashboard" ? "Welcome" : name })
      .waitFor();
  }
  console.log("navigation passed");
  await visit("template-gallery");
  await p
    .locator("section")
    .filter({ hasText: "Teplast" })
    .getByRole("button", { name: "Preview", exact: true })
    .click();
  for (const s of ["Tablet", "Mobile", "Desktop"]) {
    await click(s);
    await p.waitForFunction(
      () => document.querySelector(".viewer img")?.naturalWidth > 0,
    );
  }
  await click("Close");
  await visit("new-website-order");
  for (const [k, v] of Object.entries({
    Contact: "Sam",
    Email: "sam@example.com",
    Phone: "9999999999",
  }))
    await p.getByLabel(k).fill(v);
  await click("Continue");
  await p.getByLabel("Business").fill("Acme Demo");
  await p.getByLabel("Address").fill("Surat");
  await click("Continue");
  await p.reload();
  for (const name of ["Manufacturing", "HTML", "1.0 Basic", "Teplast"]) {
    await p
      .locator("section")
      .filter({ hasText: name })
      .getByRole("button", { name: "Select", exact: true })
      .first()
      .click();
    await click("Continue");
  }
  await p.getByLabel("Scope").fill("Test project");
  for (let i = 0; i < 5; i++) await click("Continue");
  await click("Forward to admin");
  await p.locator("dialog").waitFor();
  assert(
    await p.evaluate(() =>
      JSON.parse(localStorage.studio).some(
        (x) => x.module === "Approvals" && x.Notes.includes("Acme Demo"),
      ),
    ),
  );
  console.log("handoff passed");
  for (const width of [390, 768, 1440]) {
    await p.setViewportSize({ width, height: 890 });
    for (const route of [
      "dashboard",
      "template-gallery",
      "my-clients",
      "quotations",
      "new-website-order",
      "add-lead",
    ]) {
      await visit(route);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route + width,
      );
    }
  }
  console.log("responsive passed");
} catch (e) {
  console.log((await p.locator("body").innerText()).slice(-300));
  throw e;
} finally {
  await browser.close();
  server.httpServer.close();
}
