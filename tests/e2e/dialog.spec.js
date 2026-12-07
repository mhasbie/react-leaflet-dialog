const { test, expect } = require('@playwright/test');

async function loadFixture(page) {
	const pageErrors = [];
	page.on('pageerror', (error) => pageErrors.push(error.message));
	await page.goto('/');
	await expect(page.locator('.leaflet-container')).toBeVisible();
	return pageErrors;
}

test('opens, closes, and updates content in the real Leaflet dialog', async ({ page }) => {
	const pageErrors = await loadFixture(page);
	const dialog = page.locator('.leaflet-control-dialog');
	await expect(dialog).toBeVisible();
	await expect(page.getByTestId('dialog-content')).toHaveText('Dialog content');

	await page.getByRole('button', { name: 'Close dialog' }).click();
	await expect(dialog).toBeHidden();
	await expect(page.getByTestId('dialog-event')).toHaveText('closed');

	await page.getByRole('button', { name: 'Open dialog' }).click();
	await expect(dialog).toBeVisible();
	await expect(page.getByTestId('dialog-content')).toHaveText('Dialog content');
	await expect(page.getByTestId('dialog-event')).toHaveText('opened');

	await page.getByRole('button', { name: 'Update content' }).click();
	await expect(page.getByTestId('updated-content')).toHaveText('Updated dialog content');
	await expect(page.getByTestId('dialog-event')).toHaveText('updated');

	await dialog.locator('.leaflet-control-dialog-close').click();
	await expect(dialog).toBeHidden();
	await expect(page.getByTestId('dialog-event')).toHaveText('closed');
	expect(pageErrors).toEqual([]);
});

test('resizes the dialog through its browser handle', async ({ page }) => {
	const pageErrors = await loadFixture(page);

	const dialog = page.locator('.leaflet-control-dialog');
	const initialWidth = await dialog.evaluate((element) => element.offsetWidth);
	const resizeHandle = dialog.locator('.leaflet-control-dialog-resizer');
	const handleBounds = await resizeHandle.boundingBox();

	await page.mouse.move(
		handleBounds.x + handleBounds.width / 2,
		handleBounds.y + handleBounds.height / 2
	);
	await page.mouse.down();
	await page.mouse.move(
		handleBounds.x + handleBounds.width / 2 + 40,
		handleBounds.y + handleBounds.height / 2 + 30,
		{ steps: 4 }
	);
	await page.mouse.up();

	await expect.poll(() => dialog.evaluate((element) => element.offsetWidth))
		.toBeGreaterThan(initialWidth);
	expect(pageErrors).toEqual([]);
});
