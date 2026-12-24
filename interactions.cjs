const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    p.setDefaultTimeout(45000);
    const open = (path) =>
      p.goto("http://127.0.0.1:4173" + path, { waitUntil: "domcontentloaded" });
    await p.addInitScript(() =>
      Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 2 }),
    );
    await open("/");
    await p.waitForSelector(".overture", { state: "hidden" });
    await p.getByLabel("Switch theme").click();
    await p.waitForSelector("html:not(.dark)");
    await p.reload();
    assert.equal(await p.locator(".overture").count(), 0);
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    console.log(
      "Light",
      await p.evaluate(async () =>
        (await axe.run()).violations.map((v) => [
          v.id,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ]),
      ),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await open("/services");
    for (let i = 0; i < 11; i++) {
      await p.locator(".line").nth(i).click();
      const d = p.locator(".d" + i);
      await d.waitFor();
      const btns = d.locator("button");
      if (await btns.count()) await d.locator("button:enabled").last().click();
      if (i === 7) await d.locator("input").first().fill("New brunch");
      if (i === 8)
        assert.equal(
          await d.locator(".qr").getAttribute("href"),
          "/work/third-pour",
        );
      if (i === 10) await d.locator("input").first().fill("80");
      console.log("Preview", i);
    }
    for (const path of ["underleaf", "third-pour", "northline", "lot-57"]) {
      await open("/work/" + path);
      await p.locator(".demo button").last().click();
      console.log(path);
    }
  } finally {
    await b.close();
  }
})();
