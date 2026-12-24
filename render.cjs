const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  try {
    const bundle = await require("esbuild").build({
      entryPoints: ["src/Sculpture.ts"],
      bundle: true,
      globalName: "art",
      write: false,
    });
    const p = await b.newPage({ viewport: { width: 1100, height: 1100 } });
    p.on("console", (m) => console.log(m.text().slice(0, 120)));
    await p.addScriptTag({ content: bundle.outputFiles[0].text });
    await p.evaluate(async () => {
      const { mount } = art;
      document.body.innerHTML =
        '<canvas style="width:1080px;height:1080px"></canvas>';
      window.model = mount(document.querySelector("canvas"), false);
    });
    for (let i = 0; i < 7; i++)
      for (let theme of ["dark", "light"]) {
        let data = await p.evaluate(
          ([i, t]) => {
            model.draw(i, 0, t === "dark", 0);
            return document
              .querySelector("canvas")
              .toDataURL("image/webp", 0.92);
          },
          [i, theme],
        );
        fs.writeFileSync(
          "public/" + theme + i + ".webp",
          Buffer.from(data.split(",")[1], "base64"),
        );
        console.log(i, theme, data.length);
      }
  } finally {
    await b.close();
  }
})();
