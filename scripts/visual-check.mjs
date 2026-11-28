// Visual smoke check: screenshots key pages (desktop + mobile) and reports
// console errors, horizontal overflow, text under 12px, and broken images.
// Usage: npm run build && npm run start, then `npm run visual-check`
// (set BASE_URL to target another server). Output: .playwright/screenshots/

import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = new URL("../.playwright/screenshots/", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });

const pages = [
  ["home-en", "/en"],
  ["home-de", "/de"],
  ["products", "/en/products"],
  ["product-detail", "/en/products/clove"],
  ["categories", "/en/categories"],
  ["category-seafood", "/en/categories/seafood"],
  ["faq", "/en/faq"],
  ["blog", "/en/blog"],
];
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };

const browser = await chromium.launch();
const report = [];
for (const [vpName, vp] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`[console] ${page.url()} ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[pageerror] ${page.url()} ${e.message}`));
  for (const [name, path] of pages) {
    if (!path) continue;
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    // trigger scroll-reveal animations
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(600);
    // force-reveal anything still hidden so the screenshot shows all content
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll(".reveal-on-scroll")].filter((el) => getComputedStyle(el).opacity === "0").length
    );
    const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    const smallText = await page.evaluate(() =>
      [...document.querySelectorAll("body *")].filter((el) => {
        const t = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        return t && parseFloat(getComputedStyle(el).fontSize) < 12 && el.offsetParent;
      }).length
    );
    const brokenImgs = await page.evaluate(() =>
      [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src)
    );
    await page.screenshot({ path: `${OUT}${name}-${vpName}.png`, fullPage: true });
    report.push({ vp: vpName, name, status: res.status(), hiddenReveal: hidden, overflowX, smallText, brokenImgs });
  }
  // mobile menu
  if (vpName === "mobile") {
    await page.goto(BASE + "/en", { waitUntil: "networkidle" });
    await page.click('button[aria-controls="mobile-menu"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}mobile-menu.png` });
  }
  // language switch from a product page
  if (vpName === "desktop") {
    await page.goto(BASE + "/en/products/clove", { waitUntil: "networkidle" });
    const deLink = await page.locator('a:text-is("DE")').first().getAttribute("href");
    report.push({ vp: vpName, name: "lang-switch-href", deLink });
    // contact form native validation
    await page.goto(BASE + "/en#contact", { waitUntil: "networkidle" });
    const opts = await page.$$eval("#product option", (o) => o.map((x) => x.value));
    report.push({ vp: vpName, name: "contact-options", opts });
  }
  report.push({ vp: vpName, errors });
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
