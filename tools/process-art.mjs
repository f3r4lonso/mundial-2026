import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { roster } from '../src/roster.js';

const root = new URL('../', import.meta.url);
// Límites de las celdas de 1024 × 1024, antes de ajustar al contorno.
const sheet = [
  ['normal', 224, [0, 0, 500, 395]],
  ['kick', 224, [500, 0, 524, 395]],
  ['happy', 224, [0, 395, 500, 370]],
  ['dizzy', 224, [500, 395, 524, 370]],
  ['body', 144, [0, 765, 400, 259]],
  ['leg', 120, [400, 765, 170, 259]],
  ['boot', 144, [570, 765, 454, 259]],
];
const compactHeads = [
  ['normal', 224, [0, 0, 512, 350]],
  ['kick', 224, [512, 0, 512, 350]],
  ['happy', 224, [0, 350, 512, 340]],
  ['dizzy', 224, [512, 350, 512, 340]],
  ['body', 144, [0, 690, 440, 334]],
  ['leg', 120, [440, 690, 235, 334]],
  ['boot', 144, [675, 690, 349, 334]]
];
const haaland = sheet.map(([name, limit, area]) =>
  name === 'kick' || name === 'dizzy'
    ? [name, limit, [470, area[1], 554, area[3]]]
    : [name, limit, area]);
const playerSheets = { bellingham: compactHeads, modric: compactHeads, haaland };

async function convert({ src, pieces, opaque, square }) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return pieces.map(([name, limit, area = [0, 0, image.width, image.height]]) => {
    const [x, y, w, h] = area;
    const layer = document.createElement('canvas');
    layer.width = w;
    layer.height = h;
    const ctx = layer.getContext('2d');
    ctx.drawImage(image, -x, -y);
    let left = 0, top = 0, width = w, height = h;
    if (!opaque) {
      const pixels = ctx.getImageData(0, 0, w, h);
      const p = pixels.data;
      left = w;
      top = h;
      let right = -1, bottom = -1;
      for (let i = 0; i < p.length; i += 4) {
        // El JPEG mezcla el fondo con la tinta. Atenuar el alfa y quitar
        // el exceso común de rojo y azul también dentro de la malla.
        const magenta = Math.min(p[i], p[i + 2]) - p[i + 1];
        const spill = Math.max(0, magenta - 12);
        p[i] -= spill;
        p[i + 2] -= spill;
        p[i + 3] = 255 * (180 - magenta) / 145;
        if (p[i + 3] < 128) continue;
        const col = (i / 4) % w, row = Math.floor(i / 4 / w);
        left = Math.min(left, col);
        top = Math.min(top, row);
        right = Math.max(right, col);
        bottom = Math.max(bottom, row);
      }
      if (right < left) throw new Error(`Recorte vacío: ${name}`);
      ctx.putImageData(pixels, 0, 0);
      left -= 3;
      top -= 3;
      width = right - left + 4;
      height = bottom - top + 4;
      if (square) {
        const side = Math.max(width, height);
        left -= (side - width) / 2;
        top -= (side - height) / 2;
        width = height = side;
      }
    }
    const scale = Math.min(1, limit / Math.max(width, height));
    const output = document.createElement('canvas');
    output.width = Math.round(width * scale);
    output.height = Math.round(height * scale);
    const target = output.getContext('2d');
    target.imageSmoothingQuality = 'high';
    target.drawImage(layer, left, top, width, height, 0, 0, output.width, output.height);
    return [name, output.toDataURL('image/webp', 0.9).split(',')[1]];
  });
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  async function exportArt(source, pieces, folder = '', opaque = false) {
    const jpg = await readFile(new URL(`art-source/${source}.jpg`, root));
    const src = `data:image/jpeg;base64,${jpg.toString('base64')}`;
    const files = await page.evaluate(convert, { src, pieces, opaque, square: source === 'ball' });
    const dir = new URL(`assets/${folder}`, root);
    await mkdir(dir, { recursive: true });
    for (const [name, data] of files) {
      await writeFile(new URL(`${name}.webp`, dir), Buffer.from(data, 'base64'));
    }
  }
  await exportArt('ball', [['ball', 128]]);
  await exportArt('goal', [['goal', 512]]);
  await exportArt('stadium', [['stadium', 1280]], '', true);
  for (const player of Object.keys(roster)) {
    const pieces = playerSheets[player] ?? sheet;
    await exportArt(player, pieces, `${player}/`);
    await exportArt(`${player}-portrait`, [['portrait', 448]], `${player}/`, true);
    await exportArt(`${player}-celebration`, [['celebration', 640]], `${player}/`);
  }
} finally {
  await browser.close();
}
