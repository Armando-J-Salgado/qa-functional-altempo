//@ts-check
const { test, expect } = require('@playwright/test');
test.use({ storageState: undefined });

test('Musician can sign in end-to-end', async ({ page }) => {
    //1. Acceder a la URL
    await page.goto('https://altempo.dev/signin');
    
    //2. Comprobar que al no tener autenticación redirige a signin 
    await expect(page).toHaveURL('https://altempo.dev/signin');

    //3. Rellenar los inputs
    const locatorUsernameInput = page.locator('input[name="username"]');
    await locatorUsernameInput.fill('test_username_1');

    const locatorPasswordInput = page.locator('input[name="password"]');
    await locatorPasswordInput.fill('Test@1234');

    const locatorRememberMeButton = page.getByRole('button', {name: 'Recuérdame'});
    await locatorRememberMeButton.click();

    //4. Iniciar sesión
    await page.locator('button', {has: page.locator('span', {hasText: 'Iniciar sesión'})}).click();
    await page.goto('https://altempo.dev/music');
});