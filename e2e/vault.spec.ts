import { expect, test } from '@playwright/test';

test('first launch seeds exactly once and command palette searches', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop-only command palette workflow');
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Tất cả ghi chú' })).toBeVisible();
  await expect(page.getByText('Dexie.js Transaction Pattern', { exact: true })).toHaveCount(1);

  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Tìm kiếm toàn ứng dụng' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Tìm tài nguyên hoặc bộ sưu tập' }).fill('Tailwind');
  await expect(page.getByRole('dialog', { name: 'Tìm kiếm toàn ứng dụng' })
    .getByText('Tailwind CSS Documentation', { exact: true })).toBeVisible();
});

test('text resource lifecycle persists after reload', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Mobile navigation is exercised separately');
  await page.goto('/');
  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('button', { name: 'Note' }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Resource');
  await page.getByPlaceholder('Một ý tưởng, prompt hay điều cần nhớ...').fill('Persisted text resource');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByText('E2E Resource', { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByText('E2E Resource', { exact: true })).toBeVisible();

  const resourceArticle = page.getByRole('heading', { name: 'E2E Resource', exact: true }).locator('xpath=ancestor::article');
  await resourceArticle.getByRole('button', { name: 'Chỉnh sửa' }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Resource Updated');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByText('E2E Resource Updated', { exact: true })).toBeVisible();
});

test('mobile viewport has no horizontal overflow', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile-only viewport workflow');
  await page.goto('/');
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
  await expect(page.getByRole('button', { name: 'Thêm ghi chú' })).toBeVisible();
});
