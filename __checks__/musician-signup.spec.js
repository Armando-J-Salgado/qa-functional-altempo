//@ts-check
import { faker } from '@faker-js/faker';
const { test, expect } = require('@playwright/test');


test('Musician can register end-to-end', async ({ page }) => {

    // 1. Ir a homepage
    await page.goto('https://altempo.dev/');

    //2. Comprobar que al no tener autenticación redirige a signin 
    await expect(page).toHaveURL('https://altempo.dev/signin');

    //3. Usar botón registrarse
    const locatorRegisterButton = page.getByRole('button', {name: 'Registrarse'});
    
    await locatorRegisterButton.click();

    //4.Ir a página de signup
    await page.goto('https://altempo.dev/signup');
    await expect(page).toHaveURL('https://altempo.dev/signup');
    await page.waitForLoadState('domcontentloaded');

    //5. Seleccionar perfil músico
    const locatorMusicianButton = page.locator('button', {has: page.locator('h2', {hasText: 'Músico'})});

    await locatorMusicianButton.click();

    //6. Seleccionar áreas de interés
    let locatorButtonContinue = page.getByRole('button', {name: 'Selecciona al menos una opción'});
    await expect(locatorButtonContinue).toBeDisabled();

    for (let i = 0; i < 4; i++) {
        const card = page.locator('.card-hunter').nth(i);
        
        //Activación
        await card.click();
        locatorButtonContinue = page.getByRole('button', {name: 'Continuar'});
        await expect(locatorButtonContinue).toBeEnabled();

        //Desactivación
        await card.click();
        locatorButtonContinue = page.getByRole('button', {name: 'Selecciona al menos una opción'});
        await expect(locatorButtonContinue).toBeDisabled();        
    }

    const card = page.locator('.card-hunter').nth(0);
    await card.click();
    locatorButtonContinue = page.getByRole('button', {name: 'Continuar'});
    await locatorButtonContinue.click()

    
    //7. Forms input

    //Fake data
    const id = Date.now();
    const username = `test_user_${id}`;
    const email = `test_${id}@hotmail.com`;
    const password = 'Test@1234';
    const fullName = faker.person.fullName();

    //Name
    const locatorNameInput = page.locator('#name');
    await page.locator('#name').count();
    await locatorNameInput.fill(fullName);

    //Username
    const locatorUsernameInput = page.locator('#username');
    await locatorUsernameInput.fill(username);

    //Email
    const locatorEmailInput = page.locator('input[name="email"]');
    await locatorEmailInput.fill(email);

    //Password
    const locatorPasswordInput = page.locator('input[name="password1"]');
    await locatorPasswordInput.fill(password);

    const locatorConfirmPasswordInput = page.locator('input[name="password2"]');
    await locatorConfirmPasswordInput.fill(password);

    //Country
    const locatorSelectCountry = page.locator('.select').nth(0);
    await locatorSelectCountry.click();

    const country = 'El Salvador';
    const locatorCountryOption = page.locator('.option', {hasText: country});
    await locatorCountryOption.click();

    //Genre
    const locatorSelectGenre = page.locator('.select').nth(1);
    await locatorSelectGenre.click();

    const genre = 'Masculino';
    const locatorGenreOption = page.locator('.option', {hasText: genre});
    await locatorGenreOption.click();

    //How did you
    const locatorSelectHow = page.locator('.select').nth(2);
    await locatorSelectHow.click();

    const howDidYou = 'Redes sociales';
    const locatorHowOption = page.locator('.option', {hasText: howDidYou});
    await locatorHowOption.click();

    //Calendar input
    const locatorDateInput = page.locator('.datepicker-input').nth(0);
    await locatorDateInput.click();

    //Calendar year
    const locatorYearButton = page.locator('.year-selector-btn').nth(0);
    await locatorYearButton.click();

    const locatorYearOptionButton = page.getByRole('button', {name: '1975'});
    await locatorYearOptionButton.click();

    //Calendar month
    const locatorMonthNextButton = page.locator('.month-nav-btn').nth(0);
    const locatorMonthPrevButton = page.locator('.month-nav-btn').nth(1);

    await locatorMonthNextButton.click();
    await locatorMonthPrevButton.click();

    //Calendar day
    const locatorDayButton = page.locator('button.day-btn', {hasText: '1'}).nth(0);
    await locatorDayButton.click();

    //8. Submit forms
    const locatorSubmitButton = page.getByRole('button', {name: 'Crear usuario'});
    await locatorSubmitButton.click();

    //9. Registro
    const fs = require('fs');
    const userData = {
        fullName,
        email,
        username,
        createdAt: new Date().toISOString()
    };

    const filePath = 'created-users.json';
    let users = [];

    if (fs.existsSync(filePath)) {
        users = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }

    users.push(userData);

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    //10. Verificación del correo electrónico
    await expect(page).toHaveURL('https://altempo.dev/verify-email-check');
});