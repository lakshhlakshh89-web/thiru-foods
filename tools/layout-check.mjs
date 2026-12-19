import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox'],
});

for (const [name, viewport] of Object.entries({
  desktop: { width: 1440, height: 900 },
  tablet: { width: 820, height: 1180 },
  mobile: { width: 390, height: 844 },
})) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  const data = await page.evaluate(() => ({
    bodyScrollWidth: document.body.scrollWidth,
    windowWidth: window.innerWidth,
    h1FontSize: getComputedStyle(document.querySelector('h1')).fontSize,
    h1FontFamily: getComputedStyle(document.querySelector('h1')).fontFamily,
    sections: document.querySelectorAll('section').length,
    images: document.querySelectorAll('img').length,
    brokenImages: [...document.querySelectorAll('img')].filter((img) => !img.complete || img.naturalWidth === 0).length,
  }));
  console.log(name, JSON.stringify(data));
  await page.close();
}

await browser.close();
