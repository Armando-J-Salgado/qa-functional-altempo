import { test as setup, expect } from '@playwright/test';

setup('login via UI and save session', async ({ page }) => {

  await page.goto('https://altempo.dev/signin');

  await page.locator('input[name="username"]').fill('test_username_1');
  await page.locator('input[name="password"]').fill('Test@1234');

  await page.getByRole('button', { name: 'Iniciar sesión' }).click();

  await expect(page.locator('text=credenciales')).toBeVisible();

  await expect(page).toHaveURL('https://altempo.dev/music');

  await page.context().storageState({ path: 'auth.json' });
});