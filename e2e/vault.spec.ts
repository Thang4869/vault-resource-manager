import { expect, test } from '@playwright/test';

test('first launch seeds exactly once and command palette searches', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop-only command palette workflow');
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Tất cả ghi chú' })).toBeVisible();
  await expect(page.getByText('Dexie.js Transaction Pattern', { exact: true })).toHaveCount(1);

  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Tìm kiếm toàn ứng dụng' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Tìm hành động hoặc tiêu đề tài nguyên' }).fill('Tailwind');
  const palette = page.getByRole('dialog', { name: 'Tìm kiếm toàn ứng dụng' });
  await expect(palette.getByText('Copy: Tailwind CSS Documentation', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(palette).toHaveClass(/vault-modal-panel--exiting/);
  await expect(palette).toHaveCount(0);
});

test('color cards progressively collapse across all density tiers', async ({ page }) => {
  await page.goto('/');
  const colorCard = page.locator('.vault-adaptive-workspace .vault-resource-item--color').first();
  await expect(colorCard).toBeVisible();
  const gridTrigger = page.getByRole('button', { name: 'Điều chỉnh lưới' });
  await gridTrigger.click();
  const gridDialog = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });

  await gridDialog.getByRole('button', { name: '3×3', exact: true }).click();
  await expect(colorCard).toHaveAttribute('data-color-mode', 'full');
  await expect(colorCard.locator('.vault-card-color')).toContainText(/#[0-9a-f]{6}/i);

  await gridDialog.getByRole('button', { name: '5×5', exact: true }).click();
  await expect(colorCard).toHaveAttribute('data-color-mode', 'swatch-hex');
  await expect(colorCard.locator('.vault-card-color')).toContainText(/#[0-9a-f]{6}/i);

  await gridDialog.getByRole('button', { name: '7×7', exact: true }).click();
  await expect(colorCard).toHaveAttribute('data-color-mode', 'swatch-title');
  await expect(colorCard.locator('.vault-card-heading')).toBeHidden();
  await expect(colorCard.locator('.vault-card-color-label')).toBeVisible();

  await gridDialog.getByRole('button', { name: '9×9', exact: true }).click();
  await expect(colorCard).toHaveAttribute('data-color-mode', 'swatch-only');
  await expect(colorCard.locator('.vault-card-heading')).toBeHidden();
  await expect(colorCard.locator('.vault-card-color')).toHaveText('');
  await expect(colorCard.locator('.vault-card-menu-trigger')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(gridDialog).toHaveCount(0);
  await colorCard.locator('.vault-card-color').click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('text resource lifecycle persists after reload', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Mobile navigation is exercised separately');
  await page.goto('/');
  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: 'Note', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Resource');
  await page.getByPlaceholder('Một ý tưởng, prompt hay điều cần nhớ...').fill('Persisted text resource');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByText('E2E Resource', { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByText('E2E Resource', { exact: true })).toBeVisible();

  const resourceArticle = page.getByRole('heading', { name: 'E2E Resource', exact: true }).locator('xpath=ancestor::article');
  await resourceArticle.hover();
  await resourceArticle.getByRole('button', { name: 'Thao tác' }).click();
  await page.getByRole('menuitem', { name: 'Chỉnh sửa' }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Resource Updated');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByText('E2E Resource Updated', { exact: true })).toBeVisible();

  const updatedArticle = page.getByRole('heading', { name: 'E2E Resource Updated', exact: true }).locator('xpath=ancestor::article');
  await updatedArticle.hover();
  await updatedArticle.getByRole('button', { name: 'Thao tác' }).click();
  await page.getByRole('menuitem', { name: 'Xóa' }).click();
  await expect(page.getByText('E2E Resource Updated', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Hoàn tác' }).click();
  await expect(page.getByText('E2E Resource Updated', { exact: true })).toBeVisible();
});

test('duplicates resources and supports bulk selection', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop bulk workflow');
  await page.goto('/');

  const firstArticle = page.getByRole('heading', { name: 'Dexie.js Transaction Pattern', exact: true }).locator('xpath=ancestor::article').first();
  await firstArticle.hover();
  await firstArticle.getByRole('button', { name: 'Thao tác' }).click();
  await page.getByRole('menuitem', { name: 'Nhân đôi' }).click();
  await expect(page.getByText('Dexie.js Transaction Pattern — Copy', { exact: true })).toBeVisible();

  const checkboxes = page.getByRole('checkbox');
  await checkboxes.nth(0).check();
  await checkboxes.nth(1).check();
  await expect(page.getByText(/Đã chọn 2/)).toBeVisible();
  await page.getByRole('button', { name: 'Yêu thích đã chọn' }).click();

  const gridTrigger = page.getByRole('button', { name: 'Điều chỉnh lưới' });
  await gridTrigger.click();
  const gridDialog = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });
  await expect(gridDialog).toBeVisible();
  await gridDialog.getByRole('button', { name: '5×5', exact: true }).click();
  await expect(gridTrigger).toContainText('5×5');
  await expect(page.locator('.vault-app')).toHaveAttribute('data-grid-density', 'balanced');
});

test('offline create and reload remains usable', async ({ page, context, isMobile }) => {
  test.skip(isMobile, 'Desktop offline workflow');
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: 'Note', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('Offline E2E');
  await page.getByPlaceholder('Một ý tưởng, prompt hay điều cần nhớ...').fill('Created without a network');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByText('Offline E2E', { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByText('Offline E2E', { exact: true })).toBeVisible();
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

test('paper workspace stays within iPhone, flyout, desktop and wide viewports at every grid density', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Viewport matrix runs in desktop Chromium');
  await page.goto('/');
  const viewports = [
    { width: 390, height: 844 },
    { width: 410, height: 620 },
    { width: 1280, height: 720 },
    { width: 1440, height: 900 }
  ];
  const presets = ['3×3', '5×5', '7×7', '9×9'];
  const gridButton = page.getByRole('button', { name: 'Điều chỉnh lưới' });

  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') {
      await page.getByRole('button', { name: 'Chuyển sang giao diện tối' }).click();
      await expect(page.locator('.vault-app')).toHaveAttribute('data-theme', 'dark');
    }
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await gridButton.click();
      const gridDialog = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });
      await expect(gridDialog).toBeVisible();
      for (const preset of presets) {
        await gridDialog.getByRole('button', { name: preset, exact: true }).click();
        await expect(gridButton).toContainText(preset);
        const gridColumns = await page.locator('.vault-resource-grid').evaluate((grid) => {
          const style=getComputedStyle(grid);
          return style.columnCount!=='auto'?Number(style.columnCount):style.gridTemplateColumns.trim().split(/\s+/).length;
        });
        const requestedColumns = Number(preset[0]);
        const expectedColumns = viewport.width < 640 ? Math.min(requestedColumns, 3) : requestedColumns;
        expect(gridColumns, `${theme} ${viewport.width}×${viewport.height} ${preset} effective columns`)
          .toBe(expectedColumns);
        const gridCounts = await page.locator('.vault-resource-grid').evaluate((grid) => ({
          rows: Number(grid.getAttribute('aria-rowcount')),
          columns: Number(grid.getAttribute('aria-colcount')),
          cells: grid.querySelectorAll('[role="gridcell"]').length,
          emptyCells: grid.querySelectorAll('.vault-grid-empty-cell').length
        }));
        expect(gridCounts.rows, `${preset} row count`).toBe(requestedColumns);
        expect(gridCounts.columns, `${preset} column count`).toBe(requestedColumns);
        expect(gridCounts.cells, `${preset} real resource cells`).toBeGreaterThan(0);
        expect(gridCounts.emptyCells, `${preset} synthetic empty cells`).toBe(0);
        expect(await page.locator('.vault-resource-grid .vault-resource-item').count()).toBeGreaterThan(0);

        const popover = await gridDialog.boundingBox();
        expect(popover, `${theme} ${viewport.width}×${viewport.height} popover bounds`).not.toBeNull();
        if (popover) {
          expect(popover.x).toBeGreaterThanOrEqual(0);
          expect(popover.x + popover.width).toBeLessThanOrEqual(viewport.width + 1);
          expect(popover.y + popover.height).toBeLessThanOrEqual(viewport.height + 1);
        }
        const dimensions = await page.evaluate(() => ({
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: document.documentElement.clientWidth,
          cardsOutOfBounds: Array.from(document.querySelectorAll<HTMLElement>('.vault-resource-item'))
            .filter((card) => {
              const bounds = card.getBoundingClientRect();
              const tier = card.dataset.cardTier;
              const type = card.dataset.resourceType;
              const microMustBeSquare = tier === 'micro' && Math.abs(bounds.width - bounds.height) > 1;
              const compactColorMustBeFourThree = tier === 'compact' && type === 'color'
                && Math.abs(bounds.width / Math.max(bounds.height, 1) - 4 / 3) > .18;
              return bounds.left < -1 || bounds.right > window.innerWidth + 1 || card.clientWidth === 0
                || microMustBeSquare || compactColorMustBeFourThree;
            })
            .map((card) => card.querySelector('h3')?.textContent)
        }));
        expect(dimensions.documentWidth, `${theme} ${viewport.width}×${viewport.height} ${preset} page overflow`)
          .toBeLessThanOrEqual(dimensions.viewportWidth + 1);
        expect(dimensions.cardsOutOfBounds, `${theme} ${viewport.width}×${viewport.height} ${preset} card overflow`)
          .toEqual([]);      }      await page.keyboard.press('Escape');      await expect(gridDialog).toHaveCount(0);    }
  }
});

test('flyout keeps resource previews readable at every grid preset', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Flyout sizing runs in desktop Chromium');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const app = page.locator('.vault-app');
  await page.getByRole('button', { name: 'Thu về Flyout' }).click();
  await expect(app).toHaveAttribute('data-window-mode', 'flyout');
  const waitForMotionToSettle = async () => {
    await page.evaluate(async () => {
      const activeAnimations = document.getAnimations().filter((animation) =>
        animation.playState === 'running' &&
        animation.effect?.getComputedTiming().iterations !== Infinity
      );
      await Promise.all(activeAnimations.map((animation) => animation.finished.catch(() => undefined)));
    });
  };
  await waitForMotionToSettle();

  const gridTrigger = page.getByRole('button', { name: 'Điều chỉnh lưới' });
  const gridDialog = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });
  const grid = page.locator('.vault-resource-grid');

  for (const preset of ['3×3', '5×5', '7×7', '9×9']) {
    if (!(await gridDialog.isVisible())) {
      await gridTrigger.click();
      await expect(gridDialog).toBeVisible();
    }
    await expect(gridDialog).toBeVisible();
    const presetButton = gridDialog.getByRole('button', { name: preset, exact: true });
    await expect(presetButton).toBeVisible();
    await presetButton.click();
    await expect(gridTrigger).toContainText(preset);
    await expect(gridTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(gridDialog).toBeVisible();

    const columns = await grid.evaluate((element) => {
      const style=getComputedStyle(element);
      return style.columnCount!=='auto'?Number(style.columnCount):style.gridTemplateColumns.trim().split(/\s+/).length;
    });
    const expectedSize = Number(preset[0]);
    expect(columns, `${preset} flyout effective columns`).toBe(Math.min(expectedSize, 3));
    await expect(grid).toHaveAttribute('aria-rowcount', String(expectedSize));
    await expect(grid).toHaveAttribute('aria-colcount', String(expectedSize));
    const cells = await grid.locator('[role="gridcell"]').count();
    expect(cells, `${preset} real flyout cells`).toBeGreaterThan(0);
    await expect(grid.locator('.vault-grid-empty-cell')).toHaveCount(0);
    const firstCell = grid.locator('.vault-resource-grid-item').first();
    const previewMetrics = await firstCell.evaluate((cell) => {
      const card = cell.querySelector<HTMLElement>('.vault-resource-item');
      const preview = cell.querySelector<HTMLElement>('.vault-card-scroll');
      return {
        cellWidth: cell.getBoundingClientRect().width,
        resourceType: card?.getAttribute('data-resource-type'),
        colorMode: card?.getAttribute('data-color-mode'),
        previewDisplay: preview ? getComputedStyle(preview).display : 'missing',
        previewOverflow: preview ? getComputedStyle(preview).overflowY : 'missing',
        cardFits: Boolean(card && card.scrollHeight <= card.clientHeight + 1)
      };
    });
    expect(previewMetrics.cardFits, `${preset} flyout card overflow`).toBe(true);
    const compactColorSwatch = previewMetrics.resourceType === 'color' &&
      ['swatch-title', 'swatch-only'].includes(previewMetrics.colorMode ?? '');
    if (compactColorSwatch) {
      expect(previewMetrics.previewDisplay).not.toBe('none');
    } else if (previewMetrics.cellWidth <= 56) {
      expect(previewMetrics.previewDisplay).toBe('none');
    } else {
      expect(previewMetrics.previewOverflow).toBe('hidden');
    }
    await waitForMotionToSettle();
    if (preset === '9×9' && !compactColorSwatch) {
      expect(previewMetrics.previewDisplay).toBe('none');
    }

    await page.keyboard.press('Escape');
    const tailwindCard = page.getByRole('heading', { name: 'Tailwind CSS Documentation', exact: true })
      .locator('xpath=ancestor::article');
    await tailwindCard.locator('.vault-card-title-open').click();
    await expect(page.getByLabel('Mô tả ngắn · không bắt buộc')).toHaveValue(
      'Tài liệu tra cứu utility classes và responsive breakpoints.'
    );
    await page.getByRole('button', { name: 'Đóng', exact: true }).click();
    await expect(page.locator('.vault-modal-overlay')).toHaveCount(0);
  }
});

test('resource modal resets drafts when switching between create and edit sessions', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop modal lifecycle workflow');
  await page.goto('/');

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: 'Note', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('Modal lifecycle resource');
  await page.getByPlaceholder('Một ý tưởng, prompt hay điều cần nhớ...').fill('Original content');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();

  const created = page.getByRole('heading', { name: 'Modal lifecycle resource', exact: true })
    .locator('xpath=ancestor::article');
  await created.hover();
  await created.getByRole('button', { name: 'Thao tác' }).click();
  await page.getByRole('menuitem', { name: 'Chỉnh sửa' }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('Unsaved draft must not leak');
  await page.getByRole('button', { name: 'Đóng', exact: true }).click();

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: 'Note', exact: true }).click();
  await expect(page.getByPlaceholder('Điều bạn muốn ghi nhớ...')).toHaveValue('');
  await expect(page.getByPlaceholder('Một ý tưởng, prompt hay điều cần nhớ...')).toHaveValue('');
  await page.getByRole('button', { name: 'Đóng', exact: true }).click();

  const seeded = page.getByRole('heading', { name: 'Dexie.js Transaction Pattern', exact: true })
    .locator('xpath=ancestor::article').first();
  await seeded.hover();
  await seeded.getByRole('button', { name: 'Thao tác' }).click();
  await page.getByRole('menuitem', { name: 'Chỉnh sửa' }).click();
  await expect(page.getByPlaceholder('Điều bạn muốn ghi nhớ...')).toHaveValue('Dexie.js Transaction Pattern');
});

test('mobile users can create and edit a local note with touch controls', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile-only touch workflow');
  await page.goto('/');

  await page.getByRole('button', { name: 'Thêm ghi chú' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Note', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('Mobile touch workflow');
  await page.getByPlaceholder('Một ý tưởng, prompt hay điều cần nhớ...').fill('Created on a mobile viewport');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByText('Mobile touch workflow', { exact: true })).toBeVisible();

  const article = page.getByRole('heading', { name: 'Mobile touch workflow', exact: true })
    .locator('xpath=ancestor::article');
  await article.getByRole('button', { name: 'Thao tác' }).click();
  await page.getByRole('menuitem', { name: 'Chỉnh sửa' }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('Mobile touch workflow updated');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByText('Mobile touch workflow updated', { exact: true })).toBeVisible();
});

test('all remaining resource types can be created and persisted locally', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop resource-type acceptance workflow');
  await page.goto('/');
  await page.getByRole('button', { name: 'Điều chỉnh lưới' }).click();
  await page.getByRole('dialog', { name: 'Tùy chỉnh lưới' }).getByRole('button', { name: '3×3', exact: true }).click();

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('button', { name: 'Link', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Link Resource');
  await page.getByPlaceholder('https://example.com').fill('https://example.com/docs');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByRole('heading', { name: 'E2E Link Resource', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('button', { name: 'Màu', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Color Resource');
  await page.getByPlaceholder('#6E5B45 hoặc rgb(110, 91, 69)').fill('#1A2B3C');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByRole('heading', { name: 'E2E Color Resource', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('dialog').getByRole('button', { name: 'Code', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Code Resource');
  await page.getByPlaceholder('Dán đoạn mã tại đây...').fill('export const answer = 42;');
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByRole('heading', { name: 'E2E Code Resource', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('button', { name: 'Ảnh', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('E2E Image Resource');
  await page.getByPlaceholder('Thêm một chút ngữ cảnh...').fill('Offline image preview and file details');
  const imageBuffer = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC',
    'base64'
  );
  await page.locator('input[type="file"]').setInputFiles({
    name: 'tiny.png',
    mimeType: 'image/png',
    buffer: imageBuffer
  });
  await expect(page.getByAltText('Xem trước ảnh')).toBeVisible();
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByRole('heading', { name: 'E2E Image Resource', exact: true })).toBeVisible();
  await expect(page.getByText('Offline image preview and file details', { exact: true })).toBeVisible();
  await expect(page.getByText('image/png', { exact: true })).toBeVisible();
  await expect(page.getByText(`${imageBuffer.byteLength} B`, { exact: true })).toBeVisible();

  await page.reload();
  for (const title of [
    'E2E Link Resource',
    'E2E Color Resource',
    'E2E Code Resource',
    'E2E Image Resource'
  ]) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
});


test('resource action menu is opaque and remains inside the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await page.goto('/');
  const article = page.getByRole('heading', { name: 'Dexie.js Transaction Pattern', exact: true })
    .locator('xpath=ancestor::article').first();
  await article.hover();
  await article.getByRole('button', { name: 'Thao tác' }).click();

  const menu = page.getByRole('menu', { name: 'Thao tác cho Dexie.js Transaction Pattern' });
  await expect(menu).toBeVisible();
  const metrics = await menu.evaluate((element) => {
    const style = getComputedStyle(element);
    const bounds = element.getBoundingClientRect();
    const color = style.backgroundColor;
    const channels = color.match(/[0-9.]+/g)?.map(Number) ?? [];
    return {      backgroundColor: color,
      alpha: channels.length >= 4 ? channels[3] : 1,      left: bounds.left,
      top: bounds.top,      right: bounds.right,
      bottom: bounds.bottom,      zIndex: Number(style.zIndex)
    };
  });

  expect(metrics.alpha).toBeGreaterThanOrEqual(0.95);
  expect(metrics.left).toBeGreaterThanOrEqual(0);
  expect(metrics.top).toBeGreaterThanOrEqual(0);
  expect(metrics.right).toBeLessThanOrEqual(391);
  expect(metrics.bottom).toBeLessThanOrEqual(641);
  expect(metrics.zIndex).toBeGreaterThanOrEqual(60);
});


test('quick capture saves a note without opening the full editor', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop quick-capture disclosure workflow');
  await page.goto('/');
  const quickCapture = page.getByRole('textbox', { name: 'Ghi nháp nhanh' });
  await expect(quickCapture).toBeVisible();
  await quickCapture.fill('E2E quick capture note');
  await quickCapture.press('Enter');
  await expect(page.getByRole('heading', { name: 'E2E quick capture note', exact: true })).toBeVisible();
  await expect(quickCapture).toHaveValue('');

  const toast = page.locator('.vault-dynamic-pill');
  await expect(toast).toBeVisible();
  await toast.getByRole('button', { name: 'Đóng thông báo' }).click();
  await expect(toast).toHaveCount(0);
});

test('resource action menu supports keyboard navigation and escape', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const article = page.getByRole('heading', { name: 'Dexie.js Transaction Pattern', exact: true })
    .locator('xpath=ancestor::article').first();
  const trigger = article.getByRole('button', { name: 'Thao tác' });
  await article.hover();
  await trigger.click();
  const menu = page.getByRole('menu', { name: 'Thao tác cho Dexie.js Transaction Pattern' });
  const items = menu.getByRole('menuitem');
  await expect(items.first()).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(items.nth(1)).toBeFocused();
  await page.keyboard.press('End');
  await expect(items.last()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveClass(/vault-resource-menu--exiting/);
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
});


test('mobile resource sheet follows the visual viewport and keeps save actions reachable', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Touch-device modal ergonomics');
  await page.goto('/');
  const addButton = page.getByRole('button', { name: 'Thêm ghi chú' });
  await addButton.click();

  const dialog = page.getByRole('dialog', { name: 'Tạo ghi chú mới' });
  await expect(dialog).toBeVisible();
  await expect(dialog).toBeFocused();

  const viewport = await page.evaluate(() => ({
    height: window.visualViewport?.height ?? window.innerHeight,
    width: window.visualViewport?.width ?? window.innerWidth,
    activeTag: document.activeElement?.tagName
  }));
  expect(viewport.activeTag).toBe('DIV');

  const overlayBounds = await page.locator('.vault-modal-overlay').boundingBox();
  const dialogBounds = await dialog.boundingBox();
  expect(overlayBounds).not.toBeNull();
  expect(dialogBounds).not.toBeNull();
  if (overlayBounds && dialogBounds) {
    expect(overlayBounds.y).toBeGreaterThanOrEqual(0);
    expect(overlayBounds.y + overlayBounds.height).toBeLessThanOrEqual(viewport.height + 1);
    expect(dialogBounds.height).toBeLessThanOrEqual(viewport.height);
    expect(dialogBounds.y + dialogBounds.height).toBeLessThanOrEqual(overlayBounds.y + overlayBounds.height + 1);
  }

  const title = page.getByLabel('Tiêu đề *');
  await title.click();
  await expect(title).toBeFocused();
  const saveButton = page.getByRole('button', { name: 'Lưu ghi chú' });
  await expect(saveButton).toBeVisible();
  await expect(saveButton).toBeInViewport();

  // A reduced visual viewport emulates the space left when the iOS keyboard is open.
  await page.setViewportSize({ width: 390, height: 480 });
  const keyboardViewportHeight = await page.evaluate(() =>
    window.visualViewport?.height ?? window.innerHeight
  );
  expect(keyboardViewportHeight).toBeLessThanOrEqual(480);
  const resizedOverlay = await page.locator('.vault-modal-overlay').boundingBox();
  const resizedDialog = await dialog.boundingBox();
  expect(resizedOverlay).not.toBeNull();
  expect(resizedDialog).not.toBeNull();
  if (resizedOverlay && resizedDialog) {
    expect(resizedOverlay.y + resizedOverlay.height).toBeLessThanOrEqual(keyboardViewportHeight + 1);
    expect(resizedDialog.height).toBeLessThanOrEqual(keyboardViewportHeight);
    expect(resizedDialog.y + resizedDialog.height).toBeLessThanOrEqual(keyboardViewportHeight + 1);
  }
  await expect(saveButton).toBeInViewport();

  await page.getByRole('button', { name: 'Đóng' }).click();
  await expect(dialog).toHaveClass(/vault-modal-panel--exiting/);
  await expect(dialog).toHaveCount(0);
  await expect(addButton).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('position', 'fixed');
});

test('resource modal traps keyboard focus and restores the opener', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop keyboard focus workflow');
  await page.goto('/');
  const addButton = page.getByRole('button', { name: 'Ghi chú mới' }).first();
  await addButton.click();

  const dialog = page.getByRole('dialog', { name: 'Tạo ghi chú mới' });
  await expect(page.getByLabel('Tiêu đề *')).toBeFocused();

  const firstFocusable = dialog.getByRole('button', { name: 'Đóng' });
  const saveButton = dialog.getByRole('button', { name: 'Lưu ghi chú' });
  await firstFocusable.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(saveButton).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(firstFocusable).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveClass(/vault-modal-panel--exiting/);
  await expect(dialog).toHaveCount(0);
  await expect(addButton).toBeFocused();
});


test('grid popover closes with Escape and restores trigger focus', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Điều chỉnh lưới' });
  await trigger.click();
  const popover = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });
  await expect(popover).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(popover).toHaveCount(0);
  await expect(trigger).toBeFocused();
});


test('quick capture stores plain text and resource actions have one entry point', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop quick capture workflow');
  await page.goto('/');
  const quickCapture = page.getByRole('textbox', { name: 'Ghi nháp nhanh' });
  await quickCapture.fill('A plain scratchpad note without a URL or code');
  await quickCapture.press('Enter');
  await expect(page.getByRole('heading', { name: 'A plain scratchpad note without a URL or code', exact: true })).toBeVisible();
  await expect(quickCapture).toHaveValue('');

  const article = page.getByRole('heading', { name: 'A plain scratchpad note without a URL or code', exact: true })
    .locator('xpath=ancestor::article');
  await expect(article.getByRole('button', { name: 'Thao tác' })).toHaveCount(1);
  await expect(article.locator('.vault-card-actions')).toHaveCount(0);
});

test('flyout preserves the selected grid dimensions at compact window size', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop flyout viewport workflow');
  await page.goto('/');
  await page.setViewportSize({ width: 410, height: 620 });
  await page.getByRole('button', { name: 'Thu về Flyout' }).click();
  await expect(page.locator('.vault-app')).toHaveAttribute('data-window-mode', 'flyout');
  const grid = page.locator('.vault-resource-grid');
  await expect(grid).toHaveAttribute('aria-colcount', '5');
  await expect(grid).toHaveAttribute('aria-rowcount', '5');
  await expect.poll(() => grid.evaluate((element) => {
    const style = getComputedStyle(element);
    return style.columnCount !== 'auto'
      ? Number(style.columnCount)
      : style.gridTemplateColumns.trim().split(/\s+/).length;
  })).toBe(3);
  const firstCard = page.locator('.vault-resource-item').first();
  await expect(firstCard).toBeVisible();
  await expect(firstCard.locator('.vault-card-title')).toBeVisible();
});

test('arrange mode moves cards by keyboard and persists their positions', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop keyboard arrangement workflow');
  await page.goto('/');

  const grid = page.locator('.vault-resource-grid');
  const cards = grid.locator('.vault-resource-grid-item');
  await expect(page.getByRole('heading', { name: 'Dexie.js Transaction Pattern', exact: true })).toBeVisible();
  await expect(grid).toBeVisible();
  await expect.poll(() => cards.count()).toBeGreaterThan(1);

  const initialOrder = await cards.evaluateAll((items) =>
    items.map((item) => item.getAttribute('data-resource-id'))
  );
  expect(initialOrder.length).toBeGreaterThan(1);
  expect(initialOrder.every(Boolean)).toBe(true);

  await page.getByRole('button', { name: 'Điều chỉnh lưới' }).click();
  const gridDialog = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });
  await gridDialog.getByRole('button', { name: 'Bật sắp xếp thẻ' }).click();
  await expect(grid).toHaveAttribute('data-arranging', 'true');
  await expect(cards.first()).toHaveAttribute('tabindex', '0');
  await cards.first().press('Alt+ArrowRight');

  const movedOrder = [initialOrder[1], initialOrder[0], ...initialOrder.slice(2)];
  await expect.poll(() => cards.evaluateAll((items) =>
    items.map((item) => item.getAttribute('data-resource-id'))
  )).toEqual(movedOrder);

  await page.reload();
  await expect.poll(() => page.locator('.vault-resource-grid-item').evaluateAll((items) =>
    items.map((item) => item.getAttribute('data-resource-id'))
  )).toEqual(movedOrder);
});
test('resource cards keep note, image, color, link and code content readable at every density', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop card-density acceptance workflow');  await page.goto('/');

  const createResource = async (type: string, title: string, field: string, value: string) => {    await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: type, exact: true }).click();
    await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill(title);    await page.getByPlaceholder(field).fill(value);
    await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  };

  const noteContent = 'A long note with multiple lines that must remain readable at every grid density.\nSecond line with additional content.';
  const linkUrl = 'https://example.com/a/very/long/path/that/must-wrap-without-clipping';
  const codeContent = 'export function readableCard() {\n  return "no clipping";\n}';
  await createResource('Note', 'Card content regression note', 'Một ý tưởng, prompt hay điều cần nhớ...', noteContent);
  await createResource('Link', 'Card content regression link', 'https://example.com', linkUrl);
  await createResource('Màu', 'Card content regression color', '#6E5B45 hoặc rgb(110, 91, 69)', '#6E5B45');
  const colorResourceId = await page.getByRole('heading', { name: 'Card content regression color', exact: true })
    .locator('xpath=ancestor::article').getAttribute('data-resource-id');
  expect(colorResourceId).toBeTruthy();
  await createResource('Code', 'Card content regression code', 'Dán đoạn mã tại đây...', codeContent);

  await page.getByRole('button', { name: 'Ghi chú mới' }).first().click();
  await page.getByRole('button', { name: 'Ảnh', exact: true }).click();
  await page.getByPlaceholder('Điều bạn muốn ghi nhớ...').fill('Card content regression image');
  await page.locator('input[type="file"]').setInputFiles({
    name: 'card-regression.png',
    mimeType: 'image/png',
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aWcAAAAASUVORK5CYII=', 'base64')
  });
  await page.getByRole('button', { name: 'Lưu ghi chú' }).click();
  await expect(page.getByRole('heading', { name: 'Card content regression image', exact: true })).toBeVisible();

  await expect(page.locator('.vault-app')).toHaveAttribute('data-view-mode', 'cards');
  const presets = ['3×3', '5×5', '7×7', '9×9'];
  const gridTrigger = page.getByRole('button', { name: 'Điều chỉnh lưới' });
  await gridTrigger.click();
  const gridDialog = page.getByRole('dialog', { name: 'Tùy chỉnh lưới' });
  for (const preset of presets) {
    await gridDialog.getByRole('button', { name: preset, exact: true }).click();
    const grid = page.locator('.vault-resource-grid');
    await expect(grid).toHaveAttribute('data-grid-preset', preset.replace('×', 'x'));
    await expect(grid).toHaveAttribute('data-layout-mode', 'grid');
    for (const title of [
      'Card content regression note',
      'Card content regression link',
      'Card content regression color',
      'Card content regression code',
      'Card content regression image'
    ]) {
      const card = title === 'Card content regression color'
        ? page.locator(`article[data-resource-id="${colorResourceId}"]`)
        : title.endsWith('image')
          ? page.locator(`article[data-resource-type="image"][title="${title}"]`)
          : page.getByRole('heading', { name: title, exact: true }).locator('xpath=ancestor::article');
      await expect(card).toBeVisible();
      const metrics = await card.locator('.vault-card-body').evaluate((body) => {
        const scroll = body.closest('.vault-card-scroll');
        const article = body.closest('article');
        const tile = article?.closest('.vault-resource-grid-item');
        const bounds = tile?.getBoundingClientRect();
        const grid = tile?.parentElement;
        const viewport = grid?.parentElement;
        const gridStyle = grid ? getComputedStyle(grid) : null;
        const viewportStyle = viewport ? getComputedStyle(viewport) : null;
        const style = scroll ? getComputedStyle(scroll) : null;
        return {
          gridAutoRows: gridStyle?.gridAutoRows,
          tileSize: gridStyle?.getPropertyValue('--adaptive-tile-size').trim(),
          gridDisplay: gridStyle?.display,
          viewportWidth: viewport?.clientWidth ?? 0,
          containerType: viewportStyle?.containerType,
          overflowY: style?.overflowY,
          previewScrollHeight: scroll?.scrollHeight ?? 0,
          previewClientHeight: scroll?.clientHeight ?? 0,
          cardScrollHeight: article?.scrollHeight ?? 0,
          cardClientHeight: article?.clientHeight ?? 0,
          width: bounds?.width ?? 0,
          height: bounds?.height ?? 0
        };
      });
      expect(metrics.overflowY, title).toBe('hidden');
      expect(metrics.previewScrollHeight, `${title} preview ${JSON.stringify(metrics)}`)
        .toBeLessThanOrEqual(metrics.previewClientHeight + 1);
      expect(metrics.cardScrollHeight, `${title} card ${JSON.stringify(metrics)}`)
        .toBeLessThanOrEqual(metrics.cardClientHeight + 1);
      if (preset === '9×9' || (preset === '7×7' && title.endsWith('image'))) {
        expect(Math.abs(metrics.width - metrics.height), `${title} ${preset} tile ratio ${JSON.stringify(metrics)}`).toBeLessThanOrEqual(1);
      }
      if (preset === '7×7' && title.endsWith('color')) {
        expect(Math.abs(metrics.width / Math.max(metrics.height, 1) - 4 / 3)).toBeLessThan(.18);
      }
      if (title.endsWith('image')) {
        const imageMetrics = await card.evaluate((article) => {
          const selectors = ['article', '.relative', '.vault-card-scroll', '.vault-card-image-scroll', '.vault-card-body', '.vault-card-image', '.vault-card-image-frame', 'img'];
          return selectors.map((selector) => {
            const element = selector === 'article' ? article : article.querySelector<HTMLElement>(selector);
            const style = element ? getComputedStyle(element) : null;
            const bounds = element?.getBoundingClientRect();
            return { selector, display: style?.display, visibility: style?.visibility, width: bounds?.width, height: bounds?.height };
          });
        });
        await expect(card.locator('img'), `${preset} image metrics: ${JSON.stringify(imageMetrics)}`).toBeVisible();
        await expect(card.locator('img')).toHaveCSS('object-fit', 'cover');
        if (preset === '9×9') {
          await expect(card.locator('.vault-card-image-frame')).toHaveCSS('aspect-ratio', '1 / 1');
        }
      }
    }
    const linkCard = page.getByRole('heading', { name: 'Card content regression link', exact: true })
      .locator('xpath=ancestor::article');
    const linkUrl = linkCard.locator('.vault-card-url');
    await expect(linkUrl).toHaveCSS('white-space', 'nowrap');
    await expect(linkUrl).toHaveCSS('text-overflow', 'ellipsis');
  }
  await page.keyboard.press('Escape');

  for (const [title, placeholder, content] of [
    ['Card content regression note', 'Một ý tưởng, prompt hay điều cần nhớ...', noteContent],
    ['Card content regression link', 'https://example.com', linkUrl],
    ['Card content regression code', 'Dán đoạn mã tại đây...', codeContent]
  ]) {
    const card = page.getByRole('heading', { name: title, exact: true }).locator('xpath=ancestor::article');
    await card.locator('.vault-card-title-open').click();
    await expect(page.getByPlaceholder(placeholder)).toHaveValue(content);
    await page.getByRole('button', { name: 'Đóng', exact: true }).click();
  }
});

test('quick scratchpad accepts pasted images and preserves pasted text', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop clipboard workflow');
  await page.goto('/');
  const quickCapture = page.getByRole('textbox', { name: 'Ghi nháp nhanh' });
  await quickCapture.fill('Clipboard text is captured after Enter');
  await quickCapture.press('Enter');
  await expect(page.getByRole('heading', { name: 'Clipboard text is captured after Enter', exact: true })).toBeVisible();

  await quickCapture.evaluate((input) => {
    const data = new DataTransfer();
    const bytes = Uint8Array.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
      0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
      0x89, 0x00, 0x00, 0x00, 0x0b, 0x49, 0x44, 0x41,
      0x54, 0x78, 0x9c, 0x63, 0x00, 0x01, 0x00, 0x00,
      0x05, 0x00, 0x01, 0x0a, 0x0d, 0x0a, 0x2d, 0xb4,
      0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44,
      0xae, 0x42, 0x60, 0x82
    ]);
    data.items.add(new File([bytes], 'quick-capture.png', { type: 'image/png' }));
    input.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: data }));
  });
  await expect(page.locator('[data-resource-type="image"]')).toBeVisible();
});