const { chromium } = require("C:/Users/yashg/AppData/Local/Temp/agentraa-playwright/node_modules/playwright");
const path = require("node:path");

const baseUrl = "http://localhost:3000/";
const screenshotRoot = path.join(process.cwd(), "docs", "mobile-first-redesign", "screenshots", "after");
const viewports = [
  ["mobile", 320, 700], ["mobile", 360, 800], ["mobile", 375, 812],
  ["mobile", 390, 844], ["mobile", 414, 896], ["mobile", 430, 932],
  ["tablet", 768, 1024], ["tablet", 1024, 768],
  ["desktop", 1280, 800], ["desktop", 1440, 900], ["desktop", 1920, 1080],
];
const sectionIds = ["hero", "what-we-solve", "solutions", "how-it-works", "our-work", "contact"];

async function main() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    args: ["--no-sandbox"],
  });
  const viewportResults = [];
  const browserErrors = [];
  const baselineScreenshots = [];

  try {
    for (const [kind, width, height] of viewports) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: kind === "mobile",
        hasTouch: kind === "mobile",
      });
      await page.goto("https://www.agentraa.me/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const screenshotPath = path.join(
        process.cwd(), "docs", "mobile-first-redesign", "screenshots", "before",
        `public-${kind}-${width}x${height}.png`
      );
      await page.screenshot({ path: screenshotPath, fullPage: true, animations: "disabled" });
      baselineScreenshots.push({ viewport: `${width}x${height}`, screenshotPath });
      await page.close();
    }

    for (const [kind, width, height] of viewports) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: kind === "mobile",
        hasTouch: kind === "mobile",
      });
      page.on("pageerror", (error) => browserErrors.push(error.message));
      await page.goto(baseUrl, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      const audit = await page.evaluate((requested) => {
        const root = document.documentElement;
        const viewportWidth = window.innerWidth;
        const sections = [...document.querySelectorAll("main > section")];
        const overflow = [...document.querySelectorAll("body *")]
          .map((element) => ({ element, rect: element.getBoundingClientRect() }))
          .filter(({ element, rect }) => rect.width > 0 && rect.height > 0 &&
            (rect.left < -1 || rect.right > viewportWidth + 1))
          .slice(0, 8)
          .map(({ element, rect }) => ({
            tag: element.tagName,
            id: element.id,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          }));
        return {
          requested,
          effective: [window.innerWidth, window.innerHeight],
          documentWidth: root.scrollWidth,
          horizontalOverflow: root.scrollWidth > viewportWidth,
          headerHeight: Math.round(document.querySelector("header").getBoundingClientRect().height),
          logo: [
            Math.round(document.querySelector("header img").getBoundingClientRect().width),
            Math.round(document.querySelector("header img").getBoundingClientRect().height),
          ],
          heroHeight: Math.round(document.querySelector("#hero").scrollHeight),
          heroButtons: [...document.querySelector("#hero").querySelectorAll("a")].map((link) => ({
            text: link.textContent.trim(),
            height: Math.round(link.getBoundingClientRect().height),
            left: Math.round(link.getBoundingClientRect().left),
            right: Math.round(link.getBoundingClientRect().right),
          })),
          contentMaxWidth: Math.round(document.querySelector("main > section > div").getBoundingClientRect().width),
          sections: sections.map((section) => ({
            id: section.id || "hero",
            height: Math.round(section.scrollHeight),
            overflow: section.scrollWidth > section.clientWidth,
          })),
          formControls: [...document.querySelectorAll("#contact input:not([type=hidden]), #contact textarea")]
            .map((control) => ({
              name: control.name,
              width: Math.round(control.getBoundingClientRect().width),
              right: Math.round(control.getBoundingClientRect().right),
            })),
          overflow,
        };
      }, `${width}x${height}`);

      const sectionScrolls = [];
      for (const sectionId of sectionIds) {
        const section = page.locator(`#${sectionId}`);
        await section.scrollIntoViewIfNeeded();
        sectionScrolls.push(await section.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return {
            id: element.id,
            top: Math.round(rect.top),
            height: Math.round(rect.height),
            intersectsViewport: rect.bottom > 0 && rect.top < window.innerHeight,
          };
        }));
      }
      await page.locator("footer").scrollIntoViewIfNeeded();
      const footer = await page.locator("footer").evaluate((element) => ({
        height: Math.round(element.getBoundingClientRect().height),
        logoLoaded: element.querySelector("img")?.complete && element.querySelector("img")?.naturalWidth > 0,
        width: element.scrollWidth,
        clientWidth: element.clientWidth,
      }));
      await page.evaluate(() => window.scrollTo(0, 0));
      if ((kind === "mobile" && (width === 320 || width === 390)) ||
          (kind === "desktop" && width === 1440)) {
        await page.screenshot({
          path: path.join(screenshotRoot, `${kind}-${width}x${height}-viewport.png`),
          fullPage: false,
          animations: "disabled",
        });
      }
      await page.screenshot({
        path: path.join(screenshotRoot, `${kind}-${width}x${height}.png`),
        fullPage: true,
        animations: "disabled",
      });
      viewportResults.push({ audit, sectionScrolls, footer });
      await page.close();
    }

    const mobile = await browser.newPage({
      viewport: { width: 320, height: 700 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    await mobile.goto(baseUrl, { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: "Open mobile menu" }).click();
    const drawer = await mobile.locator("#mobile-navigation").evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return {
        left: Math.round(rect.left), right: Math.round(rect.right),
        width: Math.round(rect.width), height: Math.round(rect.height),
        linkHeights: [...element.querySelectorAll("nav a")].map((link) =>
          Math.round(link.getBoundingClientRect().height)
        ),
      };
    });
    await mobile.getByRole("navigation", { name: "Mobile navigation links" })
      .getByRole("link", { name: "Contact" }).click();
    await mobile.waitForFunction(() => location.hash === "#contact");
    await mobile.waitForFunction(() => Math.abs(
      document.querySelector("#contact").getBoundingClientRect().top -
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
    ) < 2);
    const mobileContactNav = await mobile.evaluate(() => ({
      hash: location.hash,
      menuClosed: !document.querySelector("#mobile-navigation"),
      contactTop: Math.round(document.querySelector("#contact").getBoundingClientRect().top),
      contactBottom: Math.round(document.querySelector("#contact").getBoundingClientRect().bottom),
      viewportHeight: window.innerHeight,
      blankFormIsInvalid: !document.querySelector("#contact form").checkValidity(),
    }));

    await mobile.route("**/api/contact", (route) => route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({ error: "QA-only mocked error" }),
    }));
    await mobile.locator("#contact-name").fill("Responsive QA");
    await mobile.locator("#contact-email").fill("qa@example.com");
    await mobile.locator("#contact-problem").fill("Mocked responsive form validation check.");
    const filledFormIsValid = await mobile.locator("#contact form").evaluate((form) => form.checkValidity());
    await mobile.getByRole("button", { name: "Send Inquiry" }).click();
    await mobile.getByText("QA-only mocked error").waitFor({ state: "visible" });
    const errorState = await mobile.getByText("QA-only mocked error").innerText();
    await mobile.unroute("**/api/contact");
    await mobile.route("**/api/contact", (route) => route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true }),
    }));
    await mobile.getByRole("button", { name: "Send Inquiry" }).click();
    await mobile.getByText("Inquiry Received").waitFor({ state: "visible" });
    const successState = await mobile.getByText("Inquiry Received").isVisible();

    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await desktop.goto(baseUrl, { waitUntil: "networkidle" });
    const desktopNavigation = await desktop.evaluate(() => ({
      navVisible: getComputedStyle(document.querySelector('[aria-label="Primary navigation"]')).display !== "none",
      desktopCtaVisible: [...document.querySelectorAll("header a")].some((link) =>
        link.textContent.includes("Discuss Your Project") && link.getBoundingClientRect().width > 0
      ),
      heroButtons: [...document.querySelector("#hero").querySelectorAll("a")].map((link) => ({
        text: link.textContent.trim(),
        height: Math.round(link.getBoundingClientRect().height),
        right: Math.round(link.getBoundingClientRect().right),
      })),
    }));
    await desktop.locator('#hero a[href="#solutions"]').click();
    await desktop.waitForFunction(() => location.hash === "#solutions");
    const solutionsCtaWorks = desktop.url().endsWith("#solutions");
    await desktop.locator('#hero a[href="#contact"]').click();
    await desktop.waitForFunction(() => location.hash === "#contact");
    const heroContactCtaWorks = desktop.url().endsWith("#contact");
    await desktop.locator('header a[href="#contact"]').last().click();
    await desktop.waitForFunction(() => location.hash === "#contact");
    const headerContactCtaWorks = desktop.url().endsWith("#contact");
    await desktop.getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Our Work" }).click();
    await desktop.waitForFunction(() => location.hash === "#our-work");
    const desktopAnchorWorks = await desktop.evaluate(() => ({
      hash: location.hash,
      top: Math.round(document.querySelector("#our-work").getBoundingClientRect().top),
    }));

    console.log(JSON.stringify({
      viewportResults,
      interactions: { drawer, mobileContactNav, filledFormIsValid, errorState, successState, desktopNavigation, solutionsCtaWorks, heroContactCtaWorks, headerContactCtaWorks, desktopAnchorWorks },
      browserErrors,
      baselineScreenshots,
    }));
  } finally {
    const closing = browser.close().catch(() => {});
    await Promise.race([closing, new Promise((resolve) => setTimeout(resolve, 2000))]);
  }
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
