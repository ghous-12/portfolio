/**
 * One-off / optional favicon asset generator.
 *
 * Not part of `npm run build`. Generated PNGs, ICO, and SVG already live in
 * `public/` and are copied by Vite. Re-run only when regenerating marks:
 *
 *   npm run generate:favicons
 *
 * Requires optional dev packages (not needed for production builds):
 *   npm install -D playwright png-to-ico
 *   npx playwright install chromium
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import pngToIco from "png-to-ico";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");

const sizes = [
  { file: "favicon-48x48.png", size: 48 },
  { file: "favicon-96x96.png", size: 96 },
  { file: "favicon-192x192.png", size: 192 },
  { file: "apple-touch-icon.png", size: 180 },
];

function markHtml(size) {
  const fontSize = Math.round(size * 0.32);
  return `<!doctype html>
<html>
  <head>
    <style>
      @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@800&display=swap");
      html, body {
        margin: 0;
        width: ${size}px;
        height: ${size}px;
        background: #11120d;
        overflow: hidden;
      }
      .mark {
        box-sizing: border-box;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: #fffbf4;
        color: #11120d;
        display: grid;
        place-items: center;
        font-family: Manrope, Arial, sans-serif;
        font-weight: 800;
        font-size: ${fontSize}px;
        letter-spacing: -0.04em;
        line-height: 1;
      }
    </style>
  </head>
  <body>
    <div class="mark">SGM</div>
  </body>
</html>`;
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

try {
  for (const { file, size } of sizes) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(markHtml(size), { waitUntil: "networkidle" });
    await page.waitForTimeout(200);
    const buffer = await page.screenshot({
      type: "png",
      omitBackground: false,
      clip: { x: 0, y: 0, width: size, height: size },
    });
    writeFileSync(join(publicDir, file), buffer);
    console.log(`Wrote ${file} (${size}x${size})`);
  }
} finally {
  await browser.close();
}

const ico = await pngToIco([
  join(publicDir, "favicon-48x48.png"),
  join(publicDir, "favicon-96x96.png"),
]);
writeFileSync(join(publicDir, "favicon.ico"), ico);
console.log("Wrote favicon.ico");

// Keep a matching SVG for modern browsers.
writeFileSync(
  join(publicDir, "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="SGM">
  <rect width="64" height="64" fill="#11120d"/>
  <circle cx="32" cy="32" r="28" fill="#fffbf4"/>
  <text x="32" y="38" text-anchor="middle" font-family="Manrope, Arial, sans-serif" font-size="18" font-weight="800" fill="#11120d" letter-spacing="-0.5">SGM</text>
</svg>
`,
);
console.log("Wrote favicon.svg");
