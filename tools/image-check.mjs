import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(baseUrl, { waitUntil: 'networkidle' });

for (let i = 0; i < 22; i += 1) {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(120);
}
await page.waitForTimeout(800);

const broken = await page.evaluate(() => [...document.querySelectorAll('img')]
  .filter((img) => img.complete && img.naturalWidth === 0)
  .map((img) => img.src));
const total = await page.evaluate(() => document.querySelectorAll('img').length);

console.log('BROKEN:', broken);
console.log('TOTAL:', total);
await browser.close();
