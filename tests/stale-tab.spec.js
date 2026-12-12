import { test, expect } from '@playwright/test';

// Move the page's clock on, then simulate returning to the tab.
async function returnAfter(page, minutes) {
  await page.evaluate((ms) => {
    window.__sameLoad = true;
    const real = Date.now;
    Date.now = () => real() + ms;
    window.dispatchEvent(new Event('focus'));
  }, minutes * 60_000);
  await page.waitForTimeout(2000);
  return page.evaluate(() => window.__sameLoad !== true); // true = page reloaded
}

for (const path of ['/', '/briefings/', '/announcements/today/']) {
  test(`${path} reloads after days away`, async ({ page }) => {
    await page.goto(path);
    expect(await returnAfter(page, 3 * 24 * 60)).toBe(true);
  });
}

test('home does not reload after a short absence', async ({ page }) => {
  await page.goto('/');
  expect(await returnAfter(page, 5)).toBe(false);
});

test('home does not reload when the site is unreachable', async ({ page }) => {
  await page.goto('/');
  await page.route('**/*', (r) => (r.request().method() === 'HEAD' ? r.abort() : r.continue()));
  expect(await returnAfter(page, 3 * 24 * 60)).toBe(false);
});

test('a typed search is kept', async ({ page }) => {
  await page.goto('/briefings/');
  await page.locator('input').first().fill('BAE');
  expect(await returnAfter(page, 3 * 24 * 60)).toBe(false);
});

test('contact page never reloads', async ({ page }) => {
  await page.goto('/contact/');
  expect(await returnAfter(page, 3 * 24 * 60)).toBe(false);
});
