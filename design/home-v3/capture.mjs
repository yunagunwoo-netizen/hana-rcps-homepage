// 실제 앱 화면(real/)을 휴대폰 틀에 넣은 screens.html 을 홈페이지 그림으로 찍는다.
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
const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 3 });
await page.goto(pathToFileURL(join(here, "screens.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
for (const id of await page.$$eval(".phone", (all) => all.map((el) => el.id))) {
  const png = join(temp, `${id}.png`);
  await page.locator(`[id="${id}"]`).screenshot({ path: png, omitBackground: true });
  for (const [name, width] of [[`app-${id}`, 828], [`app-${id}-small`, 414]])
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-vf", `scale=${width}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "86", join(out, `${name}.webp`)]);
}
const share = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await share.goto(pathToFileURL(join(here, "og.html")).href, { waitUntil: "networkidle" });
await share.evaluate(() => document.fonts.ready);
await share.screenshot({ path: join(out, "share.png") });
await browser.close();
rmSync(temp, { recursive: true });
