const { test, expect } = require('@playwright/test');

test('handle browser events', async ({ page }, testInfo) => {
  await page.goto('/');
  // Upload a small file without reading the disk.
  await page.getByLabel('Upload note').setInputFiles({
    name: 'note.txt', mimeType: 'text/plain',
    buffer: Buffer.from('Practice note')
  });
  await expect(page.locator('#filename')).toHaveText('note.txt');
  await page.locator('#tools').screenshot({ path: testInfo.outputPath('upload.png') });

  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Confirm action' }).click();
  await expect(page.locator('#confirmation')).toHaveText('Confirmed');

  const downloadPromise = page.waitForEvent('download');
  await page.getByText('Download receipt').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('receipt.txt');

  const tabPromise = page.waitForEvent('popup');
  await page.getByText('Open help tab').click();
  const tab = await tabPromise;
  await expect(tab.getByRole('heading', { name: 'Help' })).toBeVisible();
  await tab.close();
});

// Lab activity
test('dismissing the dialog shows "Cancelled"', async ({ page }) => {
  await page.goto('/');
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Confirm action' }).click();
  await expect(page.locator('#confirmation')).toHaveText('Cancelled');
});
