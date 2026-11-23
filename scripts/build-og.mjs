import puppeteer from "puppeteer";
import { fileURLToPath } from "node:url";
import path from "node:path";

const source = fileURLToPath(new URL("./og.html", import.meta.url));
const out = path.resolve(path.dirname(source), "../public/assets/img/og.png");

const browser = await puppeteer.launch();

const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.goto(`file://${source}`, { waitUntil: "networkidle0", timeout: 30000 });
await page.screenshot({ path: out });

await browser.close();
