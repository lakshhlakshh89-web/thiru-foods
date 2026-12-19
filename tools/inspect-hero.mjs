import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';
const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);

const data = await page.evaluate(() => {
  const h1 = document.querySelector('h1');
  const hero = document.querySelector('section');
  const fades = [...document.querySelectorAll('.hero-fade')];
  const lines = [...document.querySelectorAll('.hero-line > span')];
  const info = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      text: (el.textContent || '').trim().slice(0, 60),
      opacity: s.opacity,
      visibility: s.visibility,
      display: s.display,
      color: s.color,
      transform: s.transform,
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
    };
  };
  return {
    heroText: h1 ? info(h1) : null,
    fades: fades.map(info),
    lines: lines.map(info),
    heroImageCount: hero?.querySelectorAll('img').length ?? 0,
    heroHTML: hero?.innerHTML.slice(0, 800) ?? '',
  };
});
console.log(JSON.stringify(data, null, 2));
await browser.close();
