const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--no-sandbox"],
  });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(15000);
    p.on("pageerror", (e) => console.error(e.message));
    const visit = async (path) => {
      await p.goto("http://127.0.0.1:4173" + path);
      await p.waitForSelector("main");
    };
    await visit("/");
    for (const w of [1440, 1024, 768, 430, 390, 360, 320]) {
      await p.setViewportSize({ width: w, height: 820 });
      await p.waitForTimeout(120);
      console.log(
        w,
        await p.evaluate(() => [
          document.body.scrollWidth,
          document.querySelector("h1").getBoundingClientRect().height,
        ]),
      );
      if (w === 1440 || w === 360)
        await p.screenshot({ path: "/tmp/" + w + ".png" });
    }
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    console.log(
      await p.evaluate(async () =>
        (await axe.run()).violations.map((v) => [
          v.id,
          v.nodes[0].target,
          v.nodes.length,
        ]),
      ),
    );
    const click = (t) => p.getByText(t).first().click();
    await click("I want more direct bookings.");
    await click("Let's solve this ↗");
    await p.waitForSelector("form");
    for (let i = 0; i < 6; i++) await p.locator("button[type=submit]").click();
    await p.getByLabel("Name", { exact: true }).fill("Sample");
    await p.getByLabel("Email address").fill("demo@example.org");
    await p.locator("button[type=submit]").click();
    console.log(await p.locator("pre").innerText());
    await click("Submit enquiry ↗");
    await p.waitForTimeout(250);
    console.log(await p.locator("[role=status]").textContent());
    for (const x of require("fs")
      .readFileSync("dist/sitemap.xml", "utf8")
      .matchAll(/<loc>(.*?)<\/loc>/g)) {
      const path = new URL(x[1]).pathname;
      await visit(path);
      if (
        await p.evaluate(
          () =>
            document.body.scrollWidth > innerWidth ||
            document.body.innerText.includes("interrupted") ||
            !document.querySelector("link[rel=canonical]"),
        )
      )
        console.log("check", path);
    }
    console.log("done");
  } finally {
    await b.close();
  }
})();
