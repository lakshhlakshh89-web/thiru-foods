import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', (err) => errors.push(err.message));

await page.goto(baseUrl, { waitUntil: 'networkidle' });
console.log('HOME TITLE:', await page.title());
console.log('HOME H1:', await page.locator('h1').first().innerText());

await page.getByLabel('Search products').first().click();
await page.getByLabel('Search products').last().fill('pongal');
await page.waitForTimeout(300);
console.log('SEARCH RESULTS:', await page.locator('a:has-text("Little Millet Pongal Mix")').count());
await page.keyboard.press('Escape');

await page.goto(`${baseUrl}/shop`, { waitUntil: 'networkidle' });
console.log('SHOP PRODUCTS:', await page.locator('article').count());
const addButtons = page.getByLabel(/Add .* to cart/);
console.log('ADD BUTTONS:', await addButtons.count());
await addButtons.first().click();
await page.waitForTimeout(400);
console.log('CART BADGE:', await page.getByRole('button', { name: /Shopping bag/ }).getAttribute('aria-label'));

await page.goto(`${baseUrl}/checkout`, { waitUntil: 'networkidle' });
console.log('CHECKOUT H1:', await page.locator('h1').first().innerText());

await page.goto(`${baseUrl}/product/little-millet-ghee-cashew-pongal-mix`, { waitUntil: 'networkidle' });
console.log('PRODUCT H1:', await page.locator('h1').first().innerText());
console.log('GALLERY IMAGES:', await page.locator('button[aria-label^="View"]').count());

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await mobile.goto(baseUrl, { waitUntil: 'networkidle' });
await mobile.getByLabel('Open menu').click();
await mobile.waitForTimeout(300);
console.log('MOBILE MENU LINKS:', await mobile.locator('nav[aria-label="Mobile navigation"] a').count());

console.log('ERRORS:', errors);
await browser.close();
