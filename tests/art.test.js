import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { chromium } from '@playwright/test';
import { teams } from '../src/campaign/teams.js';

const pieces = ['normal', 'kick', 'happy', 'dizzy', 'body', 'leg', 'boot', 'portrait', 'celebration'];
const images = ['ball', 'goal', 'stadium',
  ...Object.keys(teams).flatMap(player => pieces.map(piece => `${player}/${piece}`))];

test('Chromium decodifica el arte, con transparencias y red abierta', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  let bytes = 0;
  for (const name of images) {
    const file = await readFile(new URL(`../assets/${name}.webp`, import.meta.url));
    bytes += file.length;
    assert.equal(file.toString('ascii', 8, 12), 'WEBP', name);
    const { width, height, corners, solid, openMeshPixels, mesh } = await page.evaluate(async src => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const { width, height } = img;
      const ctx = new OffscreenCanvas(width, height).getContext('2d');
      ctx.drawImage(img, 0, 0);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const alpha = i => pixels[i * 4 + 3];
      const size = width * height;
      const corners = [0, width - 1, size - width, size - 1].map(alpha);
      let solid = 0, openMeshPixels = 0, mesh = 0;
      for (let i = 0; i < size; i++) {
        if (alpha(i) > 200) solid++;
        const x = (i % width) / width, y = Math.floor(i / width) / height;
        if (x > 0.5 && x < 0.75 && y > 0.35 && y < 0.65) {
          if (alpha(i) === 0) openMeshPixels++;
          if (alpha(i) > 150) mesh++;
        }
      }
      return { width, height, corners, solid, openMeshPixels, mesh };
    }, `data:image/webp;base64,${file.toString('base64')}`);
    assert.ok(solid > width * height * 0.1, name);
    const opaque = name === 'stadium' || name.endsWith('/portrait');
    for (const cornerAlpha of corners) assert.equal(cornerAlpha, opaque ? 255 : 0, name);
    if (name === 'ball') assert.equal(width, height);
    if (name === 'goal') {
      assert.ok(openMeshPixels > 0);
      assert.ok(mesh > 0);
    }
  }
  assert.ok(bytes < 320_000 * Object.keys(teams).length, `${bytes} bytes de arte para la plantilla`);
});
