const { test, expect } = require('@playwright/test');
const viewports = require('../test-data/viewports.json');

for (const size of viewports) {
  test(`${size.name} viewport ${size.width}x${size.height}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: size.width, height: size.height });
    await page.goto('/');
    await expect(page.getByPlaceholder('Search products')).toBeVisible();
    await expect(page.locator('.product')).toHaveCount(3);
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: window.innerWidth
    }));
    expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
    await page.screenshot({ path: testInfo.outputPath(`${size.name}.png`) });
  });
}
