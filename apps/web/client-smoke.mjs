import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4187, strictPort: true },
});
const browser = await chromium.launch({ channel: "msedge" });
const p = await browser.newPage();
try {
  p.setDefaultTimeout(4500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("dialog", (d) => d.accept());
  const visit = async (s) => {
    await p.goto("http://127.0.0.1:4187/client/" + s);
    await p.locator("h1").waitFor();
  };
  const click = (name) =>
    p.getByRole("button", { name, exact: true }).first().click();
  await visit("login");
  await p.getByLabel("Email").fill("client@example.com");
  await p.getByLabel("Password").fill("studio");
  await click("Sign in");
  await p.locator("article").waitFor();
  const names = await p.locator("nav button").allTextContents();
  for (const name of names) {
    await p.locator("nav").getByText(name, { exact: true }).click();
    await p
      .locator("h1")
      .filter({ hasText: name === "Dashboard" ? "Welcome" : name })
      .waitFor();
  }
  console.log(names.length, "client routes");
  await visit("my-quotations");
  await click("Accept quotation");
  await p.getByText("NL-202 accepted").waitFor();
  await visit("payments");
  await p.getByLabel("Select record").selectOption({ label: "NL-202" });
  await click("Simulate failure");
  await p.getByText("Mock payment failed", { exact: false }).waitFor();
  await p.getByText("Simulate advance", { exact: false }).click();
  await p.getByText("Mock payment recorded").waitFor();
  assert.equal(
    await p.getByText("Simulate balance", { exact: false }).count(),
    0,
  );
  await click("Website requirements →");
  await p.locator("form input[type=text]").first().waitFor();
  for (const el of await p.locator("form input[type=text]").all())
    await el.fill("Sample");
  await click("Save draft");
  await click("Submit requirements");
  await p.getByText("NL-202 requirements submitted").waitFor();
  console.log("quote, payment and requirements passed");
  await visit("website-preview");
  await click("Preview version");
  await click("Mobile");
  await click("Close");
  await click("Request changes");
  for (const el of await p.locator("form input[type=text]").all())
    await el.fill("Update banner");
  await p.locator("form select").selectOption("Normal");
  await click("Submit change request");
  await p.getByText("Revision requested").waitFor();
  await visit("website-preview");
  await click("Preview version");
  await click("Close");
  assert(await p.getByText("Approve final version").isDisabled());
  await p.goto("http://127.0.0.1:4187/change-requests");
  await click("Edit");
  await p.locator("dialog select").selectOption("Completed");
  await click("Save changes");
  await p.locator("dialog").waitFor({ state: "hidden" });
  await visit("website-preview");
  await click("Preview version");
  await click("Close");
  await click("Approve final version");
  await p.getByText("Final version approved").waitFor();
  await visit("payments");
  await p.getByLabel("Select record").selectOption({ label: "NL-200" });
  await p.getByText("Simulate balance", { exact: false }).click();
  await p.getByText("Paid in full", { exact: false }).waitFor();
  await visit("website-content");
  await p.getByLabel("Approved text").fill("Updated intro");
  await click("Send edits for review");
  await p.getByText("Content sent for review").waitFor();
  console.log("revision, approval, balance and edit passed");
  for (const width of [390, 768, 1440]) {
    await p.setViewportSize({ width, height: 890 });
    for (const route of [
      "dashboard",
      "website-templates",
      "my-quotations",
      "website-preview",
      "website-requirements",
      "payments",
      "website-content",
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
  assert.deepEqual(errors, []);
  console.log("responsive passed");
} catch (e) {
  console.log((await p.locator("body").innerText()).slice(-450));
  throw e;
} finally {
  await browser.close();
  server.httpServer.close();
}
