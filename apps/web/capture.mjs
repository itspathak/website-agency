import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
mkdirSync("public/showcase", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const [key, file] of Object.entries({
    degree: "global-degree-hub/index.htm",
    opus: "opushire-html/index.html",
    teplast: "teplast-project/index.html",
    texas: "texas-html/html/index.html",
  })) {
    for (const width of [1366, 768, 390]) {
      const p = await browser.newPage({ viewport: { width, height: 900 } });
      await p.route("**/*", (r) =>
        r.request().url().endsWith("/bootstrap.min.css") &&
        r.request().url().startsWith("https://cdn.jsdelivr.net/")
          ? r.fulfill({
              path: "node_modules/bootstrap/dist/css/bootstrap.min.css",
              contentType: "text/css",
            })
          : r.request().url().startsWith("file:")
            ? r.continue()
            : r.abort(),
      );
      await p.goto(new URL("../../../" + file, import.meta.url).href);
      await p.addStyleTag({
        content:
          ".preloader,#preloader,.loader-wrapper,.page-loader{display:none!important}.wow,[data-aos]{visibility:visible!important;opacity:1!important;transform:none!important}",
      });
      await p.waitForTimeout(1100);
      console.log(key, width, await p.title());
      await p.screenshot({
        path: "public/showcase/" + key + width + ".jpg",
        quality: 82,
        fullPage: true,
      });
      await p.close();
    }
  }
} finally {
  await browser.close();
}
