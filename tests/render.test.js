import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { draw } from '../src/render.js';

test('el balón gira sobre su centro y los postes se reflejan en las líneas de gol', async t => {
  assert.equal(typeof draw, 'function');
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const source = await readFile(new URL('../src/render.js', import.meta.url), 'utf8');
  const images = {};
  for (const key of ['stadium', 'goal', 'ball']) {
    const bytes = await readFile(new URL(`../assets/${key}.webp`, import.meta.url));
    images[key] = `data:image/webp;base64,${bytes.toString('base64')}`;
  }
  const result = await page.evaluate(async ({ source, images }) => {
    const { draw } = await import(`data:text/javascript,${encodeURIComponent(source)}`);
    const canvas = document.createElement('canvas');
    canvas.width = 2560;
    canvas.height = 1440;
    const ctx = canvas.getContext('2d');
    const assets = {};
    for (const [key, src] of Object.entries(images)) {
      const img = new Image();
      img.src = src;
      await img.decode();
      assets[key] = img;
    }
    const world = { players: [], phase: 'play', ball: { x: 550, y: 300, r: 22, angle: 0 } };
    const sample = (x, y, size = 1) => [...ctx.getImageData(x * 2, y * 2, size, size).data];
    draw(ctx, world, assets);
    const before = sample(528, 278, 88);
    world.ball.angle = 1.1;
    draw(ctx, world, assets);
    const sampleBall = sample(528, 278, 88);
    return {
      spun: before.some((v, i) => Math.abs(v - sampleBall[i]) > 50),
      center: sample(550, 300),
      posts: [110, 1170].map(x => sample(x, 390))
    };
  }, { source, images });
  assert.ok(result.spun);
  assert.ok(result.center[0] < 60);
  for (const pixel of result.posts) assert.ok(pixel.slice(0, 3).every(v => v > 180));
});
