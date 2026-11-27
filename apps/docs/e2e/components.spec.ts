import { expect, test } from '@playwright/test';

const story = (id: string, theme = 'dark') => `/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`;

test('introduction landing renders name, subheading and live specimen', async ({ page }) => {
  await page.goto('/iframe.html?id=introduction--docs&viewMode=docs');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('One set of bricks. Every screen in the family.');
  await expect(page.getByRole('table', { name: 'Protected workloads' })).toBeVisible();
});

test('theme toolbar value sets data-theme on the root element', async ({ page }) => {
  await page.goto(story('actions-button--variants', 'light'));
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('button', { name: 'Run backup' })).toBeVisible();
});

test('modal traps focus and closes on Escape', async ({ page }) => {
  await page.goto(story('overlays-modal--confirm'));
  const trigger = page.getByRole('button', { name: 'Delete snapshot' });
  await trigger.click();
  await expect(page.getByRole('dialog', { name: 'Delete snapshot?' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('command palette filters and runs a command from the keyboard', async ({ page }) => {
  await page.goto(story('navigation-commandpalette--default'));
  await page.getByRole('button', { name: 'Open command palette' }).focus();
  await page.keyboard.press('Control+k');
  const input = page.getByRole('combobox', { name: 'Command palette' });
  await expect(input).toBeFocused();
  await input.fill('restore');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Restore wizard opened')).toBeVisible();
});

test('data table sorts from the header and updates aria-sort', async ({ page }) => {
  await page.goto(story('data-datatable--compact'));
  const header = page.getByRole('columnheader', { name: /Size/ });
  await page.getByRole('button', { name: /Size/ }).click();
  await expect(header).toHaveAttribute('aria-sort', 'ascending');
});
