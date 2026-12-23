import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { teams } from '../src/campaign/teams.js';

const root = new URL('../', import.meta.url);
// Sin argumentos procesa todo; con ids, solo esos jugadores.
const only = process.argv.slice(2);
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
// Irvine: el torso empieza más abajo para no arrastrar restos de la cabeza de arriba.
const irvine = sheet.map(([name, limit, area]) =>
  name === 'body' ? [name, limit, [0, 778, 400, 246]] : [name, limit, area]);
const playerSheets = { bellingham: compactHeads, modric: compactHeads, haaland, irvine };

async function convert({ src, pieces, opaque, square }) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return pieces.map(([name, limit, area = [0, 0, image.width, image.height]]) => {
    // Los recortes están medidos sobre hojas de 1024 píxeles.
    const unit = opaque || pieces.length === 1 ? 1 : image.width / 1024;
    const [x, y, w, h] = area.map(v => Math.round(v * unit));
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

async function drawTrophy(sources) {
  const [menu, trophy] = await Promise.all(Object.values(sources).map(async src => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  }));
  const canvas = (width, height) => Object.assign(document.createElement('canvas'), { width, height });
  const webp = layer => layer.toDataURL('image/webp', 0.9).split(',')[1];

  const icon = canvas(320, 512);
  icon.getContext('2d').drawImage(trophy, 0, 0, 320, 512);

  const background = canvas(menu.width, menu.height);
  const ctx = background.getContext('2d');
  ctx.drawImage(menu, 0, 0);
  // Tapar la copa antigua con la grada de al lado, difuminando los bordes.
  const patch = canvas(90, 82);
  const soft = patch.getContext('2d');
  soft.drawImage(menu, 1256, 484, 90, 82, 0, 0, 90, 82);
  soft.globalCompositeOperation = 'destination-in';
  soft.filter = 'blur(3px)';
  soft.fillRect(5, 5, 80, 74);
  ctx.drawImage(patch, 1168, 484);
  const glow = ctx.createRadialGradient(1213, 525, 5, 1213, 525, 72);
  glow.addColorStop(0, 'rgba(255, 200, 80, .5)');
  glow.addColorStop(1, 'rgba(255, 200, 80, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(1141, 453, 144, 144);
  ctx.drawImage(trophy, 1178, 455, 70, 112);
  return { trophy: webp(icon), 'menu-bg': webp(background) };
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
  if (!only.length) {
    await exportArt('ball', [['ball', 128]]);
    await exportArt('goal', [['goal', 512]]);
    await exportArt('stadium', [['stadium', 1280]], '', true);
    for (const round of ['r32', 'r16', 'qf']) {
      await exportArt(`stadium-${round}`, [[`stadium-${round}`, 1280]], '', true);
    }
  }
  // "ui" procesa solo las ilustraciones de la campaña.
  if (!only.length || only.includes('ui')) {
    const cutouts = { 'vs-badge': 320, 'medal-gold': 384, 'medal-silver': 384, 'medal-bronze': 384, 'card-frame': 640 };
    for (const [name, limit] of Object.entries(cutouts)) await exportArt(name, [[name, limit]], 'ui/');
    for (const name of ['versus-bg', 'bracket-bg', 'champion-bg', 'eliminated-bg', 'stadium-final']) {
      await exportArt(name, [[name, 1280]], 'ui/', true);
    }
    // El trofeo se dibuja en SVG y sustituye también a la copa del fondo del menú.
    const data = async (file, type) =>
      `data:${type};base64,${(await readFile(new URL(`art-source/${file}`, root))).toString('base64')}`;
    const art = await page.evaluate(drawTrophy, {
      menu: await data('menu-bg.jpg', 'image/jpeg'), trophy: await data('trophy.svg', 'image/svg+xml')
    });
    for (const [name, webp] of Object.entries(art)) {
      await writeFile(new URL(`assets/ui/${name}.webp`, root), Buffer.from(webp, 'base64'));
    }
  }
  for (const player of only.length ? only.filter(id => id !== 'ui') : Object.keys(teams)) {
    const pieces = playerSheets[player] ?? sheet;
    await exportArt(player, pieces, `${player}/`);
    await exportArt(`${player}-portrait`, [['portrait', 448]], `${player}/`, true);
    await exportArt(`${player}-portrait`, [['thumb', 160]], `${player}/`, true);
    await exportArt(`${player}-celebration`, [['celebration', 640]], `${player}/`);
  }
} finally {
  await browser.close();
}
