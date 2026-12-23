import { test, expect } from '@playwright/test';

const fullscreen = page => page.evaluate(() => Boolean(document.fullscreenElement));

test('en móvil, un toque en cualquier sitio entra en pantalla completa', async ({ page, isMobile }) => {
  await page.goto('/');
  const cover = page.getByRole('button', { name: 'Toca para jugar' });
  if (!isMobile) {
    await expect(cover).toBeHidden();
    return;
  }
  await expect(cover).toBeVisible();
  await page.touchscreen.tap(20, 20);
  await expect(cover).toBeHidden();
  await expect.poll(() => fullscreen(page)).toBe(true);
});

test('dentro del salón no hay portada: la pantalla completa la pide el salón', async ({ page }) => {
  await page.goto('/');
  await page.setContent('<iframe src="/" style="width:400px;height:700px"></iframe>');
  const game = page.frameLocator('iframe');
  await expect(game.getByRole('button', { name: '1 jugador' })).toBeVisible();
  await expect(game.getByRole('button', { name: 'Toca para jugar' })).toBeHidden();
});

test('instalado en la pantalla de inicio abre a pantalla completa y apaisado', async ({ page }) => {
  await page.goto('/');
  const href = await page.locator('link[rel=manifest]').getAttribute('href');
  const response = await page.request.get(`/${href}`);
  const manifest = await response.json();
  expect(manifest.display).toBe('fullscreen');
  expect(manifest.orientation).toBe('landscape');
  for (const { src } of manifest.icons) expect((await page.request.get(`/${src}`)).ok()).toBe(true);
});
