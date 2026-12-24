const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" }),
      errors = [];
    p.setDefaultTimeout(60000);
    p.on("pageerror", (e) => errors.push(e.message));
    const visit = async (path) => {
      await p.goto("http://127.0.0.1:4173" + path);
      await p.waitForSelector("main");
    };
    const click = async (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const capture = async (name) =>
      p.screenshot({ path: "/tmp/" + name + ".png" });
    const layout = async (label) => {
      if (await p.evaluate(() => document.body.scrollWidth > innerWidth + 1))
        errors.push("overflow " + label);
    };
    await visit("/");
    for (const [w, h] of [
      [1440, 900],
      [1920, 1080],
      [1024, 768],
      [768, 1024],
      [430, 932],
      [390, 844],
      [360, 740],
    ]) {
      await p.setViewportSize({ width: w, height: h });
      for (const t of ["dark", "light"]) {
        await p.waitForTimeout(100);
        await layout(w + t);
        await capture(w + t);
        await click("Next scene");
        await p.locator(".detail").waitFor();
        await layout("scene" + w);
        if (w === 390 || w === 1440) await capture("cafe" + w + t);
        await click("Previous scene");
        await p.locator(".detail").waitFor({ state: "hidden" });
        await click("Switch theme");
      }
      console.log(w);
    }
    await click("Navigation");
    await p.locator("nav a").last().click();
    await p.waitForSelector(".remix");
    for (const n of ["Café", "Homestay", "Education"]) {
      await click(n);
      await click("MAKE IT WHYG ↗");
      await p.locator("input[type=range]").fill("50");
      await click("Restart");
    }
    await click("The button we couldn’t justify");
    await click("Put everything back");
    for (const route of ["/start-project", "/contact"]) {
      await visit(route);
      await p.waitForSelector("form");
      if (route != "/contact") {
        await click("New website");
        for (let j = 0; j < 7; j++) {
          if (j === 1) await click("Cafes and restaurants");
          if (j === 3) await click("QR Digital Menu");
          await p.locator("button[type=submit]").click();
        }
      }
      await p.locator("button[type=submit]").click();
      assert(await p.locator("form:invalid").count());
      await p.getByLabel("Name", { exact: true }).fill("Example");
      await p.getByLabel("Email address").fill("test@example.org");
      await p.locator("button[type=submit]").click();
      if (route != "/contact")
        assert.match(await p.locator("pre").innerText(), /QR Digital Menu/);
      await click("Submit enquiry ↗");
      await p
        .getByRole("status")
        .filter({ hasText: /unavailable|could not/i })
        .waitFor();
      await click("Edit requirements");
      console.log(route);
    }
    const paths = [
      ...fs
        .readFileSync("dist/sitemap.xml", "utf8")
        .matchAll(/<loc>(.*?)<\/loc>/g),
    ].map((m) => new URL(m[1]).pathname);
    for (const path of paths) {
      await visit(path);
      await p.waitForSelector("main h1");
      await layout(path);
      const missing = await p
        .locator('a[href^="/"]')
        .evaluateAll((links) => links.map((l) => l.pathname), null);
      for (let link of missing) if (!paths.includes(link)) errors.push(link);
    }
    console.log(paths.length, "routes", errors);
    assert.deepEqual(errors, []);
    await p.setViewportSize({ width: 760, height: 660 });
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.addInitScript(() =>
      Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 4 }),
    );
    await visit("/");
    await p.locator(".live").waitFor({ timeout: 90000 });
    await p.waitForTimeout(2600);
    await capture("live");
    await p.keyboard.press("ArrowRight");
    await p.locator(".detail").waitFor({ timeout: 60000 });
    await p.reload();
    assert.equal(await p.locator(".overture").count(), 0);
    assert.deepEqual(errors, []);
    console.log("WebGL OK");
  } finally {
    await browser.close();
  }
})();
