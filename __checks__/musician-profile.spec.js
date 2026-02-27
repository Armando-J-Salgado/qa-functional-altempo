//@ts-check
const { test, expect } = require('@playwright/test');


test('Musician can fill profile end-to-end', async ({ page }) => {
    //1.Ubicar la página
    await page.goto('https://altempo.dev/music');
    await expect(page).toHaveURL('https://altempo.dev/music');

    await page.locator('a', {has: page.locator('span', {hasText:'Mi Perfil'})}).click();
    await page.goto('https://altempo.dev/profile');

    //2. Seleccionar editar
    await page.locator('button', {has: page.locator('span', {hasText: 'Editar perfil'})}).click();

    //3. Ir a editar
    await page.goto('https://altempo.dev/edit-profile');

    //4. Modificar datos banda
    const locatorBiography = page.locator('textarea').nth(0);
    await locatorBiography.fill('Test filling biography');

    const locatorInputYears = page.getByLabel('Años de experiencia');
    await locatorInputYears.click();
    await locatorInputYears.type('3');

    const locatorSelectLanguage = page.locator('div.select').nth(0);
    await locatorSelectLanguage.click();
    
    const locatorOptionLanguage = page.locator('div.option', {hasText: 'Spanish'});
    await locatorOptionLanguage.click();

    //5. Modificar fotografías
    const locatorProfileButton = page.getByRole('button', {name: 'Actualizar foto'}).nth(0);
    const locatorFrontpageButton = page.getByRole('button', {name: 'Actualizar foto'}).nth(1);
    const locatorGaleryButton = page.getByRole('button', {name: 'Añadir imagen'});

    await locatorProfileButton.click();
    await page.locator('input[type="file"]').setInputFiles('tests/fixtures/profile-example.jpg');
    let locatorAcceptButton = page.getByRole('button', {name: 'Aceptar'});
    await locatorAcceptButton.click();

    await locatorFrontpageButton.click();
    await page.locator('input[type="file"]').setInputFiles('tests/fixtures/frontpage-example.jpg');
    locatorAcceptButton = page.getByRole('button', {name: 'Aceptar'});
    await locatorAcceptButton.click();    

    await locatorGaleryButton.click();
    await page.locator('input[type="file"]').setInputFiles('tests/fixtures/galery-example.jpg');
    await page.locator('input[name="caption]').fill('Test caption');
    locatorAcceptButton = page.getByRole('button', {name: 'Subir imagen'});
    await locatorAcceptButton.click();

    //6. Añadir género musical
    await page.locator('button', {has: page.locator('span', {hasText: 'Añadir género'})}).click();
    await page.locator('div.select', {has: page.locator('div', {has: page.locator('label', {hasText: 'Selecciona un género'})})}).click();
    await page.locator('div.option', {hasText: 'rock'}).click();
    await page.getByRole('button', {name: 'Guardar'}).click();

    //7. Añadir albúm (Solo verificar urls)
    await page.locator('button', {has: page.locator('span', {hasText: 'Añadir álbum'})}).click();
    await page.getByLabel('URL del álbum/EP').fill('https://open.spotify.com/album/1ATL5GLyefJaxhQzSPVrLX');
    await expect(page.getByText('¡Álbum encontrado en Spotify!')).toBeVisible();
    await expect(page.getByRole('button', {name: 'Guardar'})).toBeEnabled();
    await page.getByRole('button', {name: 'Cancelar'}).click();

    await page.locator('button', {has: page.locator('span', {hasText: 'Añadir single'})}).click();
    await page.getByLabel('Título del Single').fill('Test 01');
    await page.locator('input.input-field').nth(1).fill('https://open.spotify.com/album/1ATL5GLyefJaxhQzSPVrLX');
    await expect(page.getByRole('button', {name: 'Guardar'})).toBeEnabled();
    await page.getByRole('button', {name: 'Cancelar'}).click();

    await page.locator('button', {has: page.locator('span', {hasText: 'Añadir EP'})}).click();
    await page.getByLabel('URL del álbum/EP').fill('https://open.spotify.com/album/1ATL5GLyefJaxhQzSPVrLX');
    await expect(page.getByText('¡Álbum encontrado en Spotify!')).toBeVisible();
    await expect(page.getByRole('button', {name: 'Guardar'})).toBeEnabled();
    await page.getByRole('button', {name: 'Cancelar'}).click();

    await page.locator('button', {has: page.locator('span', {hasText: 'Proponer Nuevo Video'})}).click();
    await page.getByLabel('Título/Descripción del Video').fill('Test 01');
    await page.getByLabel('URL del Video de YouTube').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    await expect(page.getByRole('button', {name: 'Enviar Propuesta'})).toBeEnabled();
    await page.getByRole('button', {name: 'Cancelar'}).click();
    
    //Actualizar
    const locatorUpdateButton = page.getByRole('button', {name: 'Actualizar'});
    await locatorUpdateButton.click();


});