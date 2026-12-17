// Accessibility and layout check. Run: npm run build && npx vite preview --port 4173, then node e2e/check.cjs
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const fs = require("fs");

const BASE = process.env.BASE || "http://localhost:4173";
const OUT = process.env.OUT || "e2e/screens";
const PAGES = [
  ["home", "/"],
  ["results", "/jobs?q=analyst&where=Dallas"],
  ["results-unclear-place", "/"],
  ["job", "/jobs/1002"],
  ["register-1", "/register?next=%2Fjobs%2F1003%2Fapply"],
  ["register-3", "/register?step=3"],
  ["register-4", "/register?step=4"],
  ["saved", "/saved"],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  let failures = 0;
  for (const [w, h, tag] of [[320, 720, "phone"], [1280, 900, "desktop"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    for (const [name, path] of PAGES) {
      await page.goto(BASE + path);
      if (name === "results-unclear-place") {
        await page.getByLabel("Where").fill("Dalas");
        await page.getByRole("button", { name: "Search jobs" }).click();
      }
      if (name === "register-4") await page.evaluate(() => sessionStorage.setItem("wit-concept-registration", JSON.stringify({ firstName: "Sam", lastName: "Sample", contact: "sam@example.com", zip: "75201", wants: "data analyst", ssnOk: true, agreed: false })));
      if (name === "register-4") await page.reload();
      const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      const h1s = await page.locator("h1").count();
      const bad = res.violations.filter((v) => ["serious", "critical"].includes(v.impact));
      const line = `${tag} ${name}: axe ${res.violations.length} issues (${bad.length} serious or critical), h1=${h1s}, sideways scroll=${overflow}`;
      console.log(line);
      for (const v of res.violations) console.log(`   - ${v.impact} ${v.id}: ${v.nodes.length} nodes`);
      if (bad.length || overflow || h1s !== 1) failures++;
      await page.screenshot({ path: `${OUT}/${tag}-${name}.png`, fullPage: true });
    }
    // Keyboard-only: tab from the top must reach the skip link first.
    await page.goto(BASE + "/");
    await page.keyboard.press("Tab");
    const first = await page.evaluate(() => document.activeElement?.textContent);
    console.log(`${tag} first tab stop: ${first}`);
    if (first !== "Skip to main content") failures++;
    await ctx.close();
  }
  await browser.close();
  console.log(failures ? `FAILED: ${failures}` : "All checks passed");
  process.exit(failures ? 1 : 0);
})();
