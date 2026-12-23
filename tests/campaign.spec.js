import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const button = (page, name) => page.getByRole('button', { name, exact: true });

// Partidos de un segundo con el marcador decidido de antemano.
async function rig(page) {
  const source = await readFile(new URL('../src/world.js', import.meta.url), 'utf8');
  const body = source
    .replace('score: [0, 0]', 'score: [...(window.testScore ?? [0, 0])]')
    .replace('remaining: minutes * 60', 'remaining: window.testScore ? 0.3 : minutes * 60');
  await page.route('**/src/world.js', route => route.fulfill({ contentType: 'text/javascript', body }));
}

async function playMatch(page, score) {
  await page.evaluate(value => { window.testScore = value; }, score);
  await button(page, 'Jugar').click();
  await expect(button(page, 'Continuar')).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => message.type() === 'error' && errors.push(message.text()));
  page.on('response', response => response.status() >= 400 && errors.push(response.url()));
  page.gameErrors = errors;
  await page.addLocatorHandler(button(page, 'Toca para jugar'), cover => cover.click());
  await rig(page);
  await page.goto('/');
});

test.afterEach(async ({ page }) => {
  expect(page.gameErrors).toEqual([]);
});

async function start(page, name) {
  await button(page, 'Campaña').click();
  await expect(page.locator('#team-grid button')).toHaveCount(32);
  await page.locator('#team-grid button', { hasText: name }).click();
  await expect(button(page, 'Empezar')).toBeInViewport({ ratio: 1 });
  await button(page, 'Empezar').click();
}

test('avanzar de ronda, recargar sin perder el progreso y caer eliminado', async ({ page }) => {
  await expect(button(page, 'Continuar')).toBeHidden();
  await start(page, 'Salah');
  await expect(page.locator('#versus-round')).toHaveText('Dieciseisavos');
  await expect(page.locator('#versus-teams')).toContainText('Irvine');
  // La imagen del rótulo debe pedirse dentro de la carpeta del juego, no desde la raíz del dominio.
  await expect(page.locator('#versus')).toHaveAttribute('style', /url\("https?:[^"]+\/assets\/stadium-r32\.webp"\)/);
  await expect(button(page, 'Jugar')).toBeInViewport({ ratio: 1 });
  await playMatch(page, [3, 0]);
  await expect(page.locator('#result')).toHaveText('¡Gana Salah!');
  await expect(button(page, 'Revancha')).toBeHidden();
  await button(page, 'Continuar').click();
  await expect(page.locator('#road li')).toHaveCount(5);
  await expect(page.locator('#road li').first()).toContainText('3 - 0');
  await expect(page.locator('#road li.next')).toContainText('Messi');
  await expect(button(page, 'Siguiente partido')).toBeInViewport({ ratio: 1 });

  await page.reload();
  await button(page, 'Continuar').click();
  await expect(page.locator('#versus-round')).toHaveText('Octavos');
  await playMatch(page, [1, 2]);
  await button(page, 'Continuar').click();
  await expect(page.getByRole('heading', { name: 'Te vas a casa' })).toBeVisible();
  await expect(page.locator('#eliminated')).toContainText('Messi gana 2 - 1 en octavos');
  await expect(page.locator('#eliminated .medal')).toHaveCount(0);
  await page.locator('#eliminated').getByRole('button', { name: 'Menú' }).click();
  await expect(button(page, 'Continuar')).toBeHidden();
  await expect(button(page, 'Campaña')).toBeInViewport({ ratio: 1 });
});

for (const [score, heading, prize] of [
  [[2, 0], '¡España campeón!', 'Medalla de oro'],
  [[0, 1], 'Te vas a casa', 'Medalla de plata']
]) {
  test(`la final entrega la ${prize.toLowerCase()}`, async ({ page }) => {
    await page.evaluate(() => localStorage.setItem('mundial2026.campaign', JSON.stringify({
      team: 'yamal', round: 4, status: 'playing',
      results: ['sabitzer', 'cristiano', 'lukaku', 'mbappe'].map(rival => ({ rival, score: [1, 0] }))
    })));
    await page.reload();
    await button(page, 'Continuar').click();
    await expect(page.locator('#versus-round')).toHaveText('Final');
    await expect(page.locator('#versus-teams')).toContainText('Messi');
    await playMatch(page, score);
    await button(page, 'Continuar').click();
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await expect(page.getByRole('img', { name: prize })).toBeVisible();
  });
}

test('dos selecciones de rojo juegan con camisetas distintas y el partido suelto sigue igual', async ({ page, isMobile }) => {
  await start(page, 'Yamal');
  await expect(page.locator('#versus-teams')).toContainText('Sabitzer');
  await button(page, 'Jugar').click();
  await expect(page.locator('#clock')).toHaveText(/^[12]:\d\d$/);
  await expect(page.locator('#away')).toHaveText('Sabitzer');
  if (isMobile) await button(page, 'Pausa').tap();
  else await page.keyboard.press('p');
  await button(page, 'Salir al menú').click();
  await button(page, '1 jugador').click();
  await button(page, 'Jugar').click();
  await expect(page.locator('#away')).toHaveText('Yamal');
  if (isMobile) await button(page, 'Pausa').tap();
  else await page.keyboard.press('p');
  await expect(page.locator('#paused .back')).toHaveText('Menú');
});
