// 앱 화면 예시(screens.html)를 홈페이지 그림으로 찍는다.
// 필요: Playwright 와 ffmpeg. Playwright 위치는 PLAYWRIGHT 환경변수로 줄 수 있다.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = join(here, "../../public/renewal/assets/home-v3");
const from = process.env.PLAYWRIGHT ? pathToFileURL(process.env.PLAYWRIGHT).href : "playwright";
const loaded = await import(from);
const chromium = loaded.chromium ?? loaded.default.chromium;
const temp = mkdtempSync(join(tmpdir(), "home-v3-"));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2.4 });
await page.goto(pathToFileURL(join(here, "screens.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
for (const id of await page.$$eval("body > [id]", (all) => all.map((el) => el.id))) {
  const png = join(temp, `${id}.png`);
  await page.locator(`#${id}`).screenshot({ path: png, omitBackground: true });
  const save = (name, width) => execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-vf", `scale=${width}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "86", join(out, `${name}.webp`)]);
  if (id === "tablet") { save("tablet", 1680); save("tablet-small", 960); }
  else save(id, id.endsWith("-detail") ? 624 : 768);
}
const share = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await share.goto(pathToFileURL(join(here, "og.html")).href, { waitUntil: "networkidle" });
await share.evaluate(() => document.fonts.ready);
await share.screenshot({ path: join(out, "og.png") });
await browser.close();
rmSync(temp, { recursive: true });
