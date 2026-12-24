import { test, expect } from '@playwright/test';

const button = (page, name) => page.getByRole('button', { name, exact: true });

test.beforeEach(async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  page.on('requestfailed', request => errors.push(`${request.failure()?.errorText} ${request.url()}`));
  page.gameErrors = errors;
  await page.addLocatorHandler(button(page, 'Toca para jugar'), cover => cover.click());
});

test.afterEach(async ({ page }) => {
  expect(page.gameErrors).toEqual([]);
});

async function openMenu(page) {
  await page.goto('/');
  await expect(button(page, '1 jugador')).toBeVisible();
}

async function start(page, players = 1, minutes = 1) {
  await button(page, players === 1 ? '1 jugador' : '2 jugadores').click();
  await expect(page.getByRole('heading', { name: /elige los jugadores/i })).toBeVisible();
  const cards = page.locator('#roster');
  await expect(cards.getByRole('button', { name: /Messi/i })).toBeVisible();
  await cards.getByRole('button', { name: /Yamal/i }).click();
  if (players === 1) {
    for (const name of ['Fácil', 'Normal', 'Difícil']) await expect(button(page, name)).toBeVisible();
    await button(page, 'Difícil').click();
  } else {
    await expect(button(page, 'Difícil')).toBeHidden();
  }
  for (const n of [1, 2, 3]) await expect(button(page, `${n} min`)).toBeVisible();
  await button(page, `${minutes} min`).click();
  await button(page, 'Jugar').click();
  await expect(page.locator('#clock')).toHaveText(new RegExp(`^0?${minutes}:00$`));
  await expect(page.locator('#score')).toBeVisible();
}

// Observar la instancia que utiliza el juego sin sustituir sus manejadores ni sus acciones.
async function observeInput(page) {
  await page.route('**/src/input.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: `
      import { createInput as original } from './input.js?real';
      export * from './input.js?real';
      export function createInput(...args) {
        window.gameInput = original(...args);
        return window.gameInput;
      }`,
  }));
}

test('primera carga con arte, menos de 1,5 MB y campo 16:9 a escala de pantalla', async ({ page }) => {
  await openMenu(page);
  await start(page);
  await page.waitForLoadState('networkidle');
  const resources = await page.evaluate(() => [
    ...performance.getEntriesByType('navigation'),
    ...performance.getEntriesByType('resource'),
  ].map(({ name, encodedBodySize }) => ({ name, encodedBodySize })));
  expect(resources.some(r => /\/assets\/.*\.(webp|png)/.test(r.name) && r.encodedBodySize > 0)).toBe(true);
  expect(resources.some(r => r.name.includes('/art-source/'))).toBe(false);
  const bytes = resources.reduce((sum, r) => sum + r.encodedBodySize, 0);
  expect(bytes).toBeLessThan(1500000);
  const field = page.locator('#field');
  await expect(field).toBeInViewport({ ratio: 0.99 });
  const { width, height, dx, dy } = await field.evaluate(canvas => {
    const { width, height } = canvas.getBoundingClientRect();
    return { width, height, dx: canvas.width - width * devicePixelRatio,
      dy: canvas.height - height * devicePixelRatio };
  });
  expect(width / height).toBeCloseTo(16 / 9, 2);
  expect(Math.abs(dx)).toBeLessThanOrEqual(1);
  expect(Math.abs(dy)).toBeLessThanOrEqual(1);
});

test('silencio persistente y panel de ajustes por F2 y URL', async ({ page, isMobile }) => {
  await openMenu(page);
  await button(page, /Silenciar/i).click();
  await expect(button(page, /Activar sonido/i)).toBeVisible();
  await page.reload();
  await button(page, /Activar sonido/i).click();
  await expect(button(page, /Silenciar/i)).toBeVisible();
  const gravity = page.getByRole('slider', { name: /gravedad/i });
  await expect(gravity).toBeHidden();
  if (!isMobile) {
    await page.keyboard.press('F2');
    await expect(gravity).toBeVisible();
    const initial = await gravity.inputValue();
    await gravity.press('ArrowRight');
    expect(await gravity.inputValue()).not.toBe(initial);
  }
  await page.goto('/?ajustes');
  for (const name of [/gravedad/i, /bote/i, /roce/i, /efecto/i, /comba/i]) {
    await expect(page.getByRole('slider', { name }).first()).toBeVisible();
  }
  await expect(page.getByRole('slider', { name: /comba/i })).toHaveValue('0');
  await expect(button(page, /copiar/i)).toBeVisible();
});

test('dos jugadores: teclado independiente, pausa y pérdida de foco', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Solo teclado compartido');
  await observeInput(page);
  await openMenu(page);
  await start(page, 2, 3);
  for (const key of ['d', 'w', 'ArrowLeft', 'ArrowDown']) await page.keyboard.down(key);
  expect(await page.evaluate(() => window.gameInput.readActions())).toEqual([
    { move: 1, jump: true, kick: false },
    { move: -1, jump: false, kick: true },
  ]);
  await page.keyboard.press('Escape');
  await expect(button(page, 'Reanudar')).toBeVisible();
  expect(await page.evaluate(() => window.gameInput.held())).toEqual([]);
  await page.keyboard.press('p');
  await expect(button(page, 'Reanudar')).toBeHidden();
  await page.keyboard.down('a');
  expect(await page.evaluate(() => window.gameInput.held())).toContain('KeyA');
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await expect(button(page, 'Reanudar')).toBeVisible();
  expect(await page.evaluate(() => window.gameInput.held())).toEqual([]);
  await button(page, 'Menú').click();
  await expect(button(page, '2 jugadores')).toBeVisible();
});

test('multitáctil: correr, saltar y chutar; girar pausa y suelta los mandos', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo pantalla táctil');
  await observeInput(page);
  await openMenu(page);
  const twoPlayers = page.getByRole('button', { name: /2 jugadores/i, includeHidden: true });
  await expect(twoPlayers).toHaveCount(0);
  await start(page, 1, 2);
  const points = [];
  for (const control of ['stick', 'jump', 'kick']) {
    const target = page.locator(`[data-control="${control}"]`);
    await expect(target).toBeInViewport({ ratio: 1 });
    const { x, y, width, height } = await target.boundingBox();
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(64);
    points.push({ x: x + width * (control === 'stick' ? .75 : .5), y: y + height / 2, id: points.length });
  }
  const cdp = await page.context().newCDPSession(page);
  for (let i = 1; i <= points.length; i++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points.slice(0, i) });
  }
  expect(await page.evaluate(() => window.gameInput.readActions()[0])).toEqual({
    move: 1, jump: true, kick: true,
  });
  const [stick, ...buttons] = points;
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ ...stick, x: stick.x - 45 }, ...buttons]
  });
  expect(await page.evaluate(() => window.gameInput.readActions()[0])).toEqual({
    move: -1, jump: true, kick: true,
  });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await button(page, 'Pausa').tap();
  await expect(button(page, 'Reanudar')).toBeVisible();
});

test('en vertical se abre ya girado, sin pedir nada, y el mando sigue al campo', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo pantalla táctil');
  await observeInput(page);
  await page.setViewportSize({ width: 412, height: 915 });
  await openMenu(page);
  await expect(page.getByText(/gira el móvil/i)).toHaveCount(0);
  // El menú cabe entero y se lee de lado.
  for (const name of ['1 jugador']) await expect(button(page, name)).toBeInViewport({ ratio: 1 });
  const menu = await button(page, '1 jugador').boundingBox();
  expect(menu.height).toBeGreaterThan(menu.width);
  await button(page, '1 jugador').tap();
  await expect(button(page, 'Jugar')).toBeInViewport({ ratio: 1 });
  await button(page, 'Jugar').tap();
  await expect(page.locator('#clock')).toBeVisible();

  const field = await page.locator('#field').boundingBox();
  expect(field.height / field.width).toBeCloseTo(16 / 9, 2);
  const pixels = await page.locator('#field').evaluate(c => c.width / c.height);
  expect(pixels).toBeCloseTo(16 / 9, 2);
  for (const control of ['stick', 'jump', 'kick']) {
    await expect(page.locator(`[data-control="${control}"]`)).toBeInViewport({ ratio: 1 });
  }

  // Girado, la derecha del campo es la parte de abajo de la pantalla.
  const { x, y, width, height } = await page.locator('[data-control="stick"]').boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, ratio) => cdp.send('Input.dispatchTouchEvent', {
    type, touchPoints: [{ x: x + width / 2, y: y + height * ratio }]
  });
  const move = () => page.evaluate(() => window.gameInput.readActions()[0].move);
  await touch('touchStart', 0.85);
  expect(await move()).toBe(1);
  await touch('touchMove', 0.15);
  expect(await move()).toBe(-1);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });

  // El primer toque ya había pedido pantalla completa.
  expect(await page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
  await page.evaluate(() => document.exitFullscreen());

  // Al girar el móvil de verdad sigue jugando, sin pausa.
  await page.setViewportSize({ width: 915, height: 412 });
  await expect(page.locator('html')).not.toHaveClass(/rotated/);
  await expect(page.locator('#paused')).toBeHidden();
});

test('se ven los 32 jugadores a la vez y los dos lados eligen en la misma cuadrícula', async ({ page, isMobile }) => {
  await openMenu(page);
  await button(page, isMobile ? '1 jugador' : '2 jugadores').click();
  const cards = page.locator('#roster button');
  await expect(cards).toHaveCount(32);
  for (const card of await cards.all()) await expect(card).toBeInViewport({ ratio: 1 });
  await expect(button(page, 'Jugar')).toBeInViewport({ ratio: 1 });
  const card = name => page.locator('#roster').getByRole('button', { name, exact: true });
  const mine = page.locator('#sides [data-side=left]');
  const theirs = page.locator('#sides [data-side=right]');
  await expect(mine).toContainText(isMobile ? 'Tú' : 'Jugador 1');
  await expect(theirs).toContainText(isMobile ? 'Rival (bot)' : 'Jugador 2');

  await card('Salah').click();
  await expect(mine).toContainText('Salah');
  await theirs.click();
  await card('Modrić').click();
  await expect(theirs).toContainText('Modrić');
  // Elegir al que ya tiene el otro lado los intercambia: nunca hay dos iguales.
  await card('Salah').click();
  await expect(theirs).toContainText('Salah');
  await expect(mine).toContainText('Modrić');

  await button(page, 'Jugar').click();
  await expect(page.locator('#home')).toHaveText('Modrić');
  await expect(page.locator('#away')).toHaveText('Salah');
  await expect(page.getByRole('img', { name: 'Croacia', exact: true })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Egipto', exact: true })).toBeVisible();
  await expect(page.locator('#clock')).toHaveText(/^1:5\d$/);
});

test('partido de un minuto contra el bot, gol, final y revancha', async ({ page, isMobile }) => {
  test.setTimeout(120000);
  await page.clock.install();
  await openMenu(page);
  await start(page);
  if (isMobile) await button(page, 'Pausa').tap();
  else await page.keyboard.press('p');
  await expect(button(page, 'Reanudar')).toBeVisible();
  const clock = page.locator('#clock');
  const pausedTime = await clock.textContent();
  await page.clock.runFor(5000);
  expect(await clock.textContent()).toBe(pausedTime);
  await button(page, 'Reanudar').click();
  await page.clock.runFor(1200);
  await expect(clock).toHaveText(/^0?0:5[89]$/);
  const replay = button(page, 'Revancha');
  let sawGoal = false;
  // runFor conserva los frames de la simulación; el margen incluye celebraciones y gol de oro.
  for (let second = 0; second < 130 && !(await replay.isVisible()); second++) {
    await page.clock.runFor(1000);
    if (await page.locator('#goal').isVisible()) sawGoal = true;
  }
  await expect(replay).toBeVisible();
  expect(sawGoal).toBe(true);
  await replay.click();
  await expect(clock).toHaveText(/^0?1:00$/);
  await expect(page.locator('#score')).toHaveText(/0\D+0/);
  await expect(page.locator('#final')).toBeHidden();
});
