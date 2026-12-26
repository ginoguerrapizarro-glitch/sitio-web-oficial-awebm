// Captura los sitios publicados de src/data/projects.ts en public/proyectos.
// Requiere Node 22.18+ y, una sola vez:
//   npm i -D playwright && npx playwright install chromium
import { chromium } from "playwright";
import { projects } from "../src/data/projects.ts";

const browser = await chromium.launch();
for (const p of projects) {
  if (!p.url) {
    console.log(`- ${p.name}: sin URL, se omite.`);
    continue;
  }
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  try {
    await page.goto(p.url, { waitUntil: "load", timeout: 45_000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `public/proyectos/${p.slug}.png` });
    console.log(`✓ ${p.name}: revisa la imagen y pon image: "/proyectos/${p.slug}.png"`);
  } catch (e) {
    console.log(`✗ ${p.name}: ${e.message.split("\n")[0]}`);
  }
  await page.close();
}
await browser.close();
