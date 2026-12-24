import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { draw, look } from '../src/render.js';

test('el balón gira, la cámara sigue a la pelota y los postes quedan en las líneas de gol', async t => {
  assert.equal(typeof draw, 'function');
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const code = name => readFile(new URL(`../src/${name}.js`, import.meta.url), 'utf8');
  const module = text => `data:text/javascript,${encodeURIComponent(text)}`;
  // Un módulo en data: no resuelve rutas relativas; incrustar el campo.
  const field = JSON.stringify(module(await code('field')));
  const camera = module((await code('camera')).replace("'./field.js'", field));
  const source = (await code('render')).replace("'./field.js'", field)
    .replace("'./camera.js'", JSON.stringify(camera))
    .replace("'./stadium.js'", JSON.stringify(module((await code('stadium')).replace("'./field.js'", field))));
  const images = {};
  for (const key of ['goal', 'ball']) {
    const bytes = await readFile(new URL(`../assets/${key}.webp`, import.meta.url));
    images[key] = `data:image/webp;base64,${bytes.toString('base64')}`;
  }
  const result = await page.evaluate(async ({ source, images }) => {
    const { draw } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
    const canvas = document.createElement('canvas');
    canvas.width = 3200;
    canvas.height = 1800;
    const ctx = canvas.getContext('2d');
    const assets = {};
    for (const [key, src] of Object.entries(images)) {
      const img = new Image();
      img.src = src;
      await img.decode();
      assets[key] = img;
    }
    const world = { players: [], phase: 'play', frame: 0, ball: { x: 550, y: 300, r: 22, angle: 0 } };
    const sample = (x, y, size = 1) => [...ctx.getImageData(x * 2, y * 2, size, size).data];
    draw(ctx, world, assets);
    const before = sample(528, 278, 88);
    world.ball.angle = 1.1;
    draw(ctx, world, assets);
    const sampleBall = sample(528, 278, 88);
    return {
      spun: before.some((v, i) => Math.abs(v - sampleBall[i]) > 50),
      center: sample(550, 300),
      leftPost: sample(110, 545),
      rightPost: rightEnd(),
      arrows: high(-300),
      gone: low()
    };

    // Mundo nuevo: la cámara se coloca sin transición en la portería derecha.
    function rightEnd() {
      draw(ctx, { ...world, ball: { ...world.ball, x: 2600 } }, assets);
      const pixel = sample(2770 - 1280, 545);
      draw(ctx, world, assets);
      return pixel;
    }
    function high(y) {
      world.ball.y = y;
      draw(ctx, world, assets);
      return sample(550, 20);
    }
    // Al volver a entrar el balón, la flecha se borra y queda el fondo.
    function low() {
      world.ball.y = 300;
      draw(ctx, world, assets);
      return sample(550, 20);
    }
  }, { source, images });
  assert.ok(result.spun);
  assert.ok(result.center[0] < 60);
  for (const pixel of [result.leftPost, result.rightPost]) assert.ok(pixel.slice(0, 3).every(v => v > 180));
  // Flecha dorada en el borde superior, en la x del balón.
  const [r, g, b] = result.arrows;
  assert.ok(r > 230 && g > 180 && b < 90, `flecha: ${result.arrows}`);
  assert.notDeepEqual(result.gone, result.arrows);
});

test('al correr hacia atrás se da la vuelta, y para chutar mira de nuevo al rival', () => {
  const player = { facing: 1, vx: -460, kicking: false };
  assert.equal(look(player, 'play'), -1);
  assert.equal(look({ ...player, facing: -1, vx: 460 }, 'golden'), 1);
  assert.equal(look({ ...player, vx: 460 }, 'play'), 1);
  // Parado o casi parado no parpadea de un lado a otro.
  assert.equal(look({ ...player, vx: -20 }, 'play'), 1);
  assert.equal(look({ ...player, kicking: true }, 'play'), 1);
  // Al celebrar el gol el mundo se detiene con la velocidad puesta.
  assert.equal(look(player, 'goal'), 1);
});
